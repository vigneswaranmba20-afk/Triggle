'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const katex = require('../../site/assets/vendor/katex/katex.min.js');

global.window = {};
require('./library-ch2-data.js');
const book = window.ChapterTwoBook;
const registry = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'review_registry.json'), 'utf8'));
const ch2QuestionIds = new Set(Object.keys(registry.chapters['2'].reviewedContentVersion));
assert.equal(ch2QuestionIds.size, 148, 'Expected 148 baseline Chapter 2 problem records');

// 1. Validate coverage.csv completeness (all 29 summary entries S1..S11 + D/F/P/T/C rows)
const csvText = fs.readFileSync(
  path.resolve(__dirname, '../../docs/curriculum/grade-12/ch2-library/coverage.csv'),
  'utf8'
).trim();
const rows = csvText.split(/\r?\n/).slice(1);
const ids = new Set(rows.map(r => r.split(',')[0]));
assert.equal(ids.size, rows.length, 'Duplicate IDs in ch2 coverage.csv');

const expectedSummary = [
  'S1', 'S2', 'S3',
  ...Array.from({length: 10}, (_, i) => `S4(${i + 1})`),
  'S5',
  ...Array.from({length: 8}, (_, i) => `S6(${i + 1})`),
  'S7', 'S8',
  'S9(1)', 'S9(2)', 'S9(3)',
  'S10(a)', 'S10(b)',
  'S11'
];
assert.equal(expectedSummary.length, 30);
for (const key of expectedSummary) {
  assert(ids.has(key), 'Missing summary entry in coverage.csv: ' + key);
}
for (let i = 1; i <= 6; i++) {
  assert(ids.has('D2.' + i), 'Missing numbered definition in coverage.csv: D2.' + i);
}

// 2. Validate ChapterTwoBook structure, bilingual parity, inline slots, KaTeX, and links
assert.equal(book.definitions.length, 10);
assert.equal(book.formulas.length, 10);
assert.equal(book.theorems.length, 12);

const destinations = new Set();
const expressionsByRoute = new Map();

function checkTextNode(node, ctx) {
  assert(node.en && node.en.trim(), 'Missing EN text in ' + ctx);
  assert(node.ta && /[\u0b80-\u0bff]/.test(node.ta), 'Missing Tamil text in ' + ctx);
  assert(!/Teacher Reviewed/i.test(node.en), 'Forbidden Teacher Reviewed label in ' + ctx);
  for (const text of [node.en, node.ta]) {
    const slots = [...text.matchAll(/@(\d+)/g)].map(m => Number(m[1]));
    const expected = (node.slots || []).map((_, i) => i);
    assert.deepEqual([...new Set(slots)].sort((a, b) => a - b), expected, `Slot mismatch in ${ctx}: ${text}`);
  }
  for (const latex of (node.slots || [])) {
    katex.renderToString(latex, {throwOnError: true, trust: false});
  }
}

function walkBlocks(blocks, ctx, bucket) {
  for (const b of blocks) {
    if (b.tex) {
      katex.renderToString(b.tex, {throwOnError: true, trust: false});
      bucket.push(b.tex);
    } else if (b.figure) {
      assert(b.en && /[\u0b80-\u0bff]/.test(b.ta), 'Figure caption bilingual check failed: ' + ctx);
    } else if (b.why) {
      assert(b.en && /[\u0b80-\u0bff]/.test(b.ta), 'Why title bilingual check failed: ' + ctx);
      walkBlocks(b.blocks, ctx + ' > why', bucket);
    } else {
      checkTextNode(b, ctx);
      bucket.push(...(b.slots || []));
    }
  }
}

for (const [group, entries] of Object.entries(book)) {
  for (const item of entries) {
    const route = '#library-2/' + group + '/' + item.id;
    assert(!destinations.has(route), 'Duplicate route: ' + route);
    destinations.add(route);
    assert(item.en && /[\u0b80-\u0bff]/.test(item.ta), 'Entry title bilingual check failed: ' + route);
    assert(item.ref && item.ref.en && /[\u0b80-\u0bff]/.test(item.ref.ta), 'Missing ref in ' + route);
    const exprs = [];
    if (group === 'theorems') {
      assert(item.kind && item.kind.en && /[\u0b80-\u0bff]/.test(item.kind.ta), 'Missing classification in ' + route);
      assert(!/\bTheorem\s+2\.\d/i.test(item.kind.en + ' ' + item.en), 'Invented theorem number in ' + route);
      assert(item.statement.length > 0 && item.examProof.length > 0 && item.guruProof.length >= 4, 'Incomplete theorem sections in ' + route);
      walkBlocks(item.statement, route + ' statement', exprs);
      walkBlocks(item.examProof, route + ' examProof', exprs);
      for (const part of item.guruProof) {
        assert(part.en && /[\u0b80-\u0bff]/.test(part.ta), 'GURU part title bilingual failed: ' + route);
        walkBlocks(part.blocks, route + ' guru:' + part.en, exprs);
      }
      assert(item.helps, 'Missing Where it helps in ' + route);
      checkTextNode(item.helps, route + ' helps');
    } else {
      for (const sec of item.sections) {
        assert(sec.en && /[\u0b80-\u0bff]/.test(sec.ta), 'Section heading bilingual failed: ' + route);
        walkBlocks(sec.blocks, route + ' ' + sec.en, exprs);
      }
    }
    for (const ref of (item.links || [])) {
      assert(ch2QuestionIds.has(ref.id), `Broken non-invasive link ${ref.id} in ${route}`);
      assert(ref.en && /[\u0b80-\u0bff]/.test(ref.ta), 'Link label bilingual failed: ' + route);
    }
    expressionsByRoute.set(route, exprs.join('\n'));
  }
}

assert.equal(destinations.size, 32);
for (const row of rows) {
  const match = row.match(/#library-2\/[^,]+/);
  assert(match && destinations.has(match[0]), 'Ledger route not found in ChapterTwoBook: ' + row);
}

// 3. Spot-check key mathematical conditions & formulas
const checks = {
  '#library-2/definitions/rectangular-form': ['z=x+iy', 'x,y\\in\\mathbb{R}'],
  '#library-2/definitions/polar-form': ['r(\\cos\\theta+i\\sin\\theta)', 'z\\ne0'],
  '#library-2/definitions/argument': ['-\\pi<\\operatorname{Arg}(z)\\le\\pi', '2n\\pi'],
  '#library-2/formulas/square-root': ['\\dfrac{|z|+a}{2}', '\\dfrac{b}{|b|}', 'b\\ne 0'],
  '#library-2/formulas/principal-argument': ['\\pi-\\alpha', '\\alpha-\\pi', '-\\alpha'],
  '#library-2/formulas/de-moivre-powers': ['\\cos n\\theta+i\\sin n\\theta', 'i(\\cos\\theta-i\\sin\\theta)'],
  '#library-2/formulas/roots-and-unity': ['\\dfrac{\\theta+2k\\pi}{n}', '(-1)^{n-1}'],
  '#library-2/theorems/triangle-inequality': ['|z_1+z_2|\\le |z_1|+|z_2|', '|z_1-z_2|\\ge'],
  '#library-2/theorems/de-moivre': ['\\cos n\\theta+i\\sin n\\theta', 'n=-m']
};
for (const [route, tokens] of Object.entries(checks)) {
  const joined = expressionsByRoute.get(route).replace(/&/g, '');
  for (const tok of tokens) {
    assert(joined.includes(tok), `${route} missing required token: ${tok}`);
  }
}

console.log(`PASS ${rows.length} ledger rows, 30/30 book-back summary entries, 10 definitions (incl. D2.1–D2.6), 10 formula sets, 12 theorems/properties (Exam + GURU), KaTeX, bilingual slots, and verified links to 148 baseline Ch2 problems`);
