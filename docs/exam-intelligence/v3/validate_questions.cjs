'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const REPO = path.resolve(__dirname, '../../..');
const V3 = path.join(REPO, 'docs/exam-intelligence/v3');
const katex = require(path.join(REPO, 'site/assets/vendor/katex/katex.min.js'));
const inventory = require(path.join(V3, 'EXAM_SOURCE_INVENTORY.json'));
const suppWorkingFile = path.join(V3, 'SUPPLEMENTARY_PAPERS_WORKING.json');
const working = {
  ...require(path.join(V3, 'MARCH_2026_WORKING.json')).records,
  ...require(path.join(V3, 'EARLIER_PAPERS_WORKING.json')).records,
  ...(fs.existsSync(suppWorkingFile) ? require(suppWorkingFile).records : {}),
};

const OPT_EN_RE = /Option\s*\(([a-d])\)/i;
const OPT_TA_RE = /விடை\s*\(([அஆஇஈ])\)/;
const LETTER_IDX = { a: 0, b: 1, c: 2, d: 3 };
const TAMIL_IDX = { 'அ': 0, 'ஆ': 1, 'இ': 2, 'ஈ': 3 };
const TAMIL_RE = /[\u0B80-\u0BFF]/u;

function checkLatex(latex, ctx) {
  assert.equal(typeof latex, 'string', `${ctx}: latex must be string`);
  assert(latex.trim().length > 0, `${ctx}: latex empty`);
  try {
    katex.renderToString(latex, { throwOnError: true, trust: false });
  } catch (err) {
    throw new Error(`${ctx}: KaTeX error in "${latex}": ${err.message}`);
  }
}

function checkFormulaObj(obj, ctx) {
  assert(obj && typeof obj === 'object', `${ctx}: formula must be object`);
  checkLatex(obj.latex, ctx);
  assert(typeof obj.fallback === 'string' && obj.fallback.trim().length > 0, `${ctx}: fallback required`);
}

function validateSessionFile(filePath) {
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  const paper = inventory.papers.find(p => p.id === data.paperId);
  assert(paper, `${filePath}: unknown paperId ${data.paperId}`);
  assert(data.paperCode && typeof data.paperCode === 'string', `${filePath}: missing paperCode`);
  assert(Number.isInteger(data.printedPages) && data.printedPages > 0, `${filePath}: missing printedPages`);

  const expectedIds = paper.records.map(r => r.id);
  const actualIds = Object.keys(data.questions || {});
  const missing = expectedIds.filter(id => !actualIds.includes(id));
  const extra = actualIds.filter(id => !expectedIds.includes(id));
  assert.deepEqual(missing, [], `${data.session}: missing question IDs: ${missing.join(', ')}`);
  assert.deepEqual(extra, [], `${data.session}: extra question IDs: ${extra.join(', ')}`);

  let mcqCount = 0;
  let tableCount = 0;
  let latexCount = 0;
  const diffCounts = { easy: 0, moderate: 0, challenging: 0 };

  for (const rec of paper.records) {
    const qid = rec.id;
    const q = data.questions[qid];
    const work = working[qid];
    assert(work, `${qid}: missing in working solutions`);
    assert(q.verifiedAgainstImage === true, `${qid}: verifiedAgainstImage must be true`);
    assert(rec.pdfPages.includes(q.pdfPage), `${qid}: pdfPage ${q.pdfPage} not in ${JSON.stringify(rec.pdfPages)}`);

    assert(typeof q.en === 'string' && q.en.trim().length > 0, `${qid}: en text required`);
    assert(typeof q.ta === 'string' && q.ta.trim().length > 0 && TAMIL_RE.test(q.ta), `${qid}: Tamil text with Tamil script required`);
    assert(!/refer to.*pdf|see.*pdf|read.*pdf/i.test(q.en), `${qid}: placeholder PDF text forbidden`);

    assert(Array.isArray(q.notation), `${qid}: notation must be array`);
    for (let i = 0; i < q.notation.length; i++) {
      checkFormulaObj(q.notation[i], `${qid}.notation[${i}]`);
      latexCount++;
    }

    const usedEn = new Set(Array.from(q.en.matchAll(/\{\{(\d+)\}\}/g), m => Number(m[1])));
    const usedTa = new Set(Array.from(q.ta.matchAll(/\{\{(\d+)\}\}/g), m => Number(m[1])));
    for (const idx of [...usedEn, ...usedTa]) {
      assert(idx >= 0 && idx < q.notation.length, `${qid}: placeholder {{${idx}}} out of range (len=${q.notation.length})`);
    }
    const usedAll = new Set([...usedEn, ...usedTa]);
    assert.equal(usedAll.size, q.notation.length, `${qid}: unused notation entries (used=${usedAll.size}, len=${q.notation.length})`);
    assert(!/\{\{\d+\}\}/.test(q.en.replace(/\{\{\d+\}\}/g, '')), `${qid}: malformed placeholder`);

    if (rec.marks === 1) {
      mcqCount++;
      assert(Array.isArray(q.options) && q.options.length === 4, `${qid}: MCQ must have 4 options`);
      for (let i = 0; i < 4; i++) {
        const opt = q.options[i];
        if (typeof opt === 'string') {
          assert(opt.trim().length > 0, `${qid}.options[${i}] empty`);
        } else if (opt && typeof opt === 'object' && 'latex' in opt) {
          checkFormulaObj(opt, `${qid}.options[${i}]`);
          latexCount++;
        } else if (opt && typeof opt === 'object' && 'en' in opt && 'ta' in opt) {
          assert(typeof opt.en === 'string' && opt.en.trim().length > 0, `${qid}.options[${i}].en empty`);
          assert(typeof opt.ta === 'string' && TAMIL_RE.test(opt.ta), `${qid}.options[${i}].ta missing Tamil`);
          if (opt.notation) {
            assert(Array.isArray(opt.notation), `${qid}.options[${i}].notation must be array`);
            opt.notation.forEach((f, j) => { checkFormulaObj(f, `${qid}.options[${i}].notation[${j}]`); latexCount++; });
          }
        } else {
          throw new Error(`${qid}.options[${i}]: invalid option format`);
        }
      }
      assert(Number.isInteger(q.correctOption) && q.correctOption >= 0 && q.correctOption < 4,
        `${qid}: correctOption must be 0..3`);
      const mEn = OPT_EN_RE.exec(work.answer.en);
      const mTa = OPT_TA_RE.exec(work.answer.ta);
      if (mEn) {
        assert.equal(LETTER_IDX[mEn[1].toLowerCase()], q.correctOption,
          `${qid}: correctOption ${q.correctOption} disagrees with worked answer "${work.answer.en}"`);
      }
      if (mTa) {
        assert.equal(TAMIL_IDX[mTa[1]], q.correctOption,
          `${qid}: correctOption ${q.correctOption} disagrees with Tamil worked answer "${work.answer.ta}"`);
      }
    } else {
      assert.equal(q.options, undefined, `${qid}: non-MCQ must not have options`);
      assert.equal(q.correctOption, undefined, `${qid}: non-MCQ must not have correctOption`);
    }

    if (q.table) {
      tableCount++;
      assert(Array.isArray(q.table.rows) && q.table.rows.length >= 2, `${qid}: table must have >=2 rows`);
      const cols = q.table.rows[0].length;
      assert(cols >= 2, `${qid}: table must have >=2 columns`);
      if (q.table.headings) {
        assert(Array.isArray(q.table.headings.en) && q.table.headings.en.length === cols, `${qid}: headings.en length mismatch`);
        assert(Array.isArray(q.table.headings.ta) && q.table.headings.ta.length === cols, `${qid}: headings.ta length mismatch`);
      }
      for (const [r, row] of q.table.rows.entries()) {
        assert.equal(row.length, cols, `${qid}: table row ${r} length mismatch`);
        for (const [c, cell] of row.entries()) {
          if (typeof cell === 'string') {
            assert(cell.trim().length > 0, `${qid}: table[${r}][${c}] empty`);
          } else if (cell && typeof cell === 'object' && 'latex' in cell) {
            checkFormulaObj(cell, `${qid}: table[${r}][${c}]`);
            latexCount++;
          } else if (cell && typeof cell === 'object' && 'en' in cell && 'ta' in cell) {
            assert(cell.en.trim() && TAMIL_RE.test(cell.ta), `${qid}: table[${r}][${c}] bilingual invalid`);
          } else {
            throw new Error(`${qid}: table[${r}][${c}] invalid cell`);
          }
        }
      }
    }

    assert(q.difficulty && typeof q.difficulty === 'object', `${qid}: difficulty required`);
    assert(['easy', 'moderate', 'challenging'].includes(q.difficulty.level), `${qid}: invalid difficulty level`);
    assert(typeof q.difficulty.rationale === 'string' && q.difficulty.rationale.trim().length >= 12,
      `${qid}: difficulty rationale required`);
    diffCounts[q.difficulty.level]++;
  }

  console.log(`PASS ${data.session}: ${expectedIds.length} questions (${mcqCount} MCQs, ${tableCount} tables, ${latexCount} KaTeX exprs, difficulty=${JSON.stringify(diffCounts)})`);
}

const args = process.argv.slice(2);
const files = args.length
  ? args.map(a => path.resolve(a))
  : fs.readdirSync(path.join(V3, 'questions'))
      .filter(name => name.endsWith('.json'))
      .sort()
      .map(name => path.join(V3, 'questions', name));

for (const f of files) {
  validateSessionFile(f);
}
