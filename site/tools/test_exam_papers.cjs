'use strict';
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const REPO = path.resolve(__dirname, '../..');
const G10_DIR = path.join(REPO, 'site/exam-papers');
const G12_DIR = path.join(REPO, 'development/g12/exam-papers');
const pdfLinks = require('../exam-papers/pdf-links.js');

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
}

function validatePdf(p, baseDir) {
  const filename = `tn-g${p.grade}-${p.year}-${p.session.code.toLowerCase()}-maths.pdf`;
  assert.equal(p.mathsOnlyPdf.path, './pdfs/' + filename);
  assert.equal(p.mathsOnlyPdf.unmodifiedOriginalPages, true);
  assert.equal(p.mathsOnlyPdf.pageCount, p.pageRange.count);
  const pdfPath = path.resolve(baseDir, p.mathsOnlyPdf.path);
  assert(fs.existsSync(pdfPath), 'Missing PDF: ' + pdfPath);
  assert.equal(fs.statSync(pdfPath).size, p.mathsOnlyPdf.fileSizeBytes, 'Byte size mismatch: ' + p.id);
  assert.equal(sha256(pdfPath), p.mathsOnlyPdf.sha256, 'SHA-256 mismatch: ' + p.id);
  assert.equal(fs.readFileSync(pdfPath).subarray(0, 5).toString('ascii'), '%PDF-', 'Invalid PDF: ' + p.id);
  assert.equal(pdfLinks.filename(p), filename);
  assert.equal(pdfLinks.href(p), './pdfs/' + filename);
  assert.equal(pdfLinks.pageNumber(p, p.pageRange.start), 1, 'First source page must open extract page 1');
  assert.equal(pdfLinks.pageNumber(p, p.pageRange.end), p.pageRange.count, 'Last source page must open final Maths page');
  assert.equal(pdfLinks.href(p, p.pageRange.start), './pdfs/' + filename + '#page=1');
  assert.equal(pdfLinks.href(p, p.pageRange.end), './pdfs/' + filename + '#page=' + p.pageRange.count);
  assert.throws(() => pdfLinks.href(p, p.pageRange.start - 1), RangeError,
    'A preceding subject page must never become a Maths PDF destination');
  assert.throws(() => pdfLinks.href(p, p.pageRange.end + 1), RangeError,
    'A following subject page must never become a Maths PDF destination');
  assert.throws(() => pdfLinks.href({ ...p, mathsOnlyPdf: undefined }),
    'Missing local PDF metadata must not silently fall back to an all-subject bundle');
}

function validateManifest(manifestPath, baseDir, expectedGrade, expectedYears) {
  const data = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  assert.equal(data.schemaVersion, '1.0.0');
  assert.equal(data.module, 'exam-intelligence-v1');
  assert.equal(data.organization, 'VER labs');
  assert.equal(data.futureSchemaHooks.v1PublishedIntelligence, expectedGrade === 10);
  assert(Array.isArray(data.papers) && data.papers.length === expectedYears.length, 'Unexpected paper count');

  const years = data.papers.map(p => p.year);
  assert.deepEqual(years, expectedYears, 'Papers must be ordered newest first');

  const ids = new Set();
  for (const p of data.papers) {
    assert(!ids.has(p.id), 'Duplicate paper ID: ' + p.id);
    ids.add(p.id);
    assert.equal(p.grade, expectedGrade);
    assert.equal(p.subject.en, 'Mathematics');
    assert.equal(p.subject.ta, 'கணிதம்');
    assert.equal(p.language.code, 'ta-en');
    assert.equal(p.marks, expectedGrade === 10 ? 100 : 90);
    assert.equal(p.durationMinutes, 180);
    assert.equal(p.verification.status, 'verified');
    assert.equal(p.verification.excludesBusinessMaths, true);
    const isSupp = p.session.code.endsWith('-SUPP');
    assert.equal(p.verification.excludesModelAndSupplementary, !isSupp);
    if (isSupp) {
      assert(p.verification.republicationApproval, 'Supplementary paper requires recorded owner approval');
      assert(p.sourceUrl.startsWith('https://'), 'Verified archive scan URL required');
      assert(p.officialSource.timetableUrl && p.officialSource.timetableUrl.startsWith('https://'), 'DGE timetable URL required');
    } else {
      assert(p.sourceUrl.startsWith('https://tnegadge.s3'), 'Official TNDGE S3 URL required');
    }
    assert(p.officialSource.pdfUrlWithPage.endsWith('#page=' + p.pageRange.start));
    assert.equal(p.pageRange.count, p.pageRange.end - p.pageRange.start + 1);
    assert(p.pageRange.count >= 10 && p.pageRange.count <= 20);

    validatePdf(p, baseDir);
    if (expectedGrade === 10) assert.equal(p.legacyPdfName, pdfLinks.filename(p));

    if (p.answerKey) {
      const media = Object.keys(p.answerKey);
      assert(media.length > 0 && media.every(medium => ['en', 'ta'].includes(medium)),
        `Answer keys must contain one or both supported media on ${p.id}`);
      for (const [medium, entry] of Object.entries(p.answerKey)) {
        assert(entry && typeof entry === 'object', `Missing ${medium} answerKey on ${p.id}`);
        if (entry.unofficial === true) {
          const keyName = `tn-g12-2025-jun-supp-maths-answer-key-unofficial-${medium}.pdf`;
          assert.equal(p.id, 'tn-dge-g12-2025-jun-supp-maths', 'Only the June 2025 independent key is permitted');
          assert.equal(entry.url, './answer-keys/' + keyName, `Local independent PDF required for ${p.id} (${medium})`);
          assert.equal(entry.official, false, 'Independent key is never official');
          assert.equal(entry.sourceType, 'independent');
          assert.equal(entry.publisher, 'VER labs');
          assert.equal(entry.questionPaperSha256, p.mathsOnlyPdf.sha256, 'Key is bound to the June 2025 paper PDF');
          const keyFile = path.join(G10_DIR, 'answer-keys', keyName);
          assert.equal(sha256(keyFile), entry.sha256, `Independent key checksum mismatch (${medium})`);
          assert.equal(fs.statSync(keyFile).size, entry.fileSizeBytes);
          assert.equal(fs.readFileSync(keyFile).subarray(0, 5).toString(), '%PDF-');
          assert.equal(entry.pageCount, 14, 'Recorded page count');
        } else {
        assert.match(entry.url, /^https:\/\/(?:padasalai\.info\/.+\.pdf|drive\.google\.com\/uc\?export=download&id=[A-Za-z0-9_-]+)$/,
          `Direct PDF URL required for ${p.id} (${medium})`);
        }
        assert.equal(typeof entry.official, 'boolean', `Boolean official flag required for ${p.id} (${medium})`);
        assert(typeof entry.publisher === 'string' && entry.publisher.trim().length > 0, `Publisher required for ${p.id} (${medium})`);
        assert.match(entry.verifiedAt, /^20\d{2}-\d{2}-\d{2}$/, `ISO verifiedAt date required for ${p.id} (${medium})`);
        if (entry.medium !== undefined || media.length < 2 || entry.sourceType === 'public-mirror') {
          assert.equal(entry.medium, medium, `Explicit matching medium required for ${p.id} (${medium})`);
        }
        if (entry.sourceType === 'public-mirror') {
          assert.match(entry.sourceUrl, /^https:\/\/[^\s]+$/, `Public mirror source page required for ${p.id} (${medium})`);
          assert.match(entry.sha256, /^[a-f0-9]{64}$/, `Retrieved PDF checksum required for ${p.id} (${medium})`);
          assert(Number.isInteger(entry.pageCount) && entry.pageCount > 0, `PDF page count required for ${p.id} (${medium})`);
        }
        assert.equal(entry.numberingGuide, undefined, `Student-facing numbering guide removed for ${p.id} (${medium})`);
        if (entry.bookletCodes !== undefined) {
          assert(Array.isArray(entry.bookletCodes) && entry.bookletCodes.length > 0,
            `Nonempty booklet code list required for ${p.id} (${medium})`);
          assert(entry.bookletCodes.every(code => typeof code === 'string' && /^[A-Z]+$/.test(code)),
            `Booklet codes must be uppercase source identifiers for ${p.id} (${medium})`);
          assert.equal(new Set(entry.bookletCodes).size, entry.bookletCodes.length,
            `Booklet codes must be unique for ${p.id} (${medium})`);
        }
      }
    }

    assert.equal(p.intelligence.status, expectedGrade === 10
      ? 'published_source_index' : 'reserved_for_v1_1');
    assert.deepEqual(p.intelligence.questions, []);
    assert.deepEqual(p.intelligence.chapterMappings, []);
    assert.deepEqual(p.intelligence.textbookExerciseRefs, []);
    assert.deepEqual(p.intelligence.workedSolutions, []);
    assert.deepEqual(p.intelligence.examYearTags, []);
    assert.equal(p.intelligence.chapterFrequencyAnalysis, null);
  }
  return data;
}

const g10 = validateManifest(path.join(G10_DIR, 'manifest.json'), G10_DIR, 10, [2026, 2026, 2025, 2025, 2024, 2024, 2023, 2022]);
const g12 = validateManifest(path.join(G12_DIR, 'manifest.json'), G12_DIR, 12, [2026, 2026, 2025, 2025, 2024, 2024, 2023, 2022]);

const publicG12 = JSON.parse(fs.readFileSync(path.join(G10_DIR, 'g12/manifest.json'), 'utf8'));
assert.deepEqual(publicG12.papers.map(p => p.id), g12.papers.map(p => p.id));
assert.deepEqual(publicG12.papers.map(p => p.answerKey || null), g12.papers.map(p => p.answerKey || null),
  'Public and development Grade 12 answerKey metadata must match');
const recoveredMarch = publicG12.papers.find(p => p.id === 'tn-dge-g12-2026-mar-maths');
assert.deepEqual(Object.keys(recoveredMarch.answerKey).sort(), ['en', 'ta']);
for (const medium of ['en', 'ta']) {
  assert.equal(recoveredMarch.answerKey[medium].sourceType, 'public-mirror');
  assert.deepEqual(recoveredMarch.answerKey[medium].bookletCodes, ['A', 'B'],
    'March marking schemes retain their original A/B source ordering');
}
assert.equal(fs.existsSync(path.join(G10_DIR, 'guides/g12-2026-mar-booklet-m.pdf')), false,
  'The independent booklet M guide must not ship in the student release');
const archivedGuide = path.join(REPO, 'docs/exam-intelligence/answer-keys/march-2026-booklet-m-reference.pdf');
assert.equal(sha256(archivedGuide), '54d80be4f7527764d7cf3a2f742ee3b8f4e0731a4bb3a0fd2782de23f2482b7e',
  'Preserve the independent guide unchanged in the provenance archive');
const recoveredJuly = publicG12.papers.find(p => p.id === 'tn-dge-g12-2024-jul-supp-maths');
assert.deepEqual(Object.keys(recoveredJuly.answerKey), ['ta'], 'July 2024 must not invent an English-medium key');
assert.equal(recoveredJuly.answerKey.ta.sourceType, 'public-mirror');
const june2025 = publicG12.papers.find(p => p.id === 'tn-dge-g12-2025-jun-supp-maths');
assert.deepEqual(Object.keys(june2025.answerKey).sort(), ['en', 'ta'], 'June 2025 independent key in both media');
for (const medium of ['en', 'ta']) {
  assert.equal(june2025.answerKey[medium].unofficial, true, 'June 2025 key is labelled unofficial');
  assert.equal(june2025.answerKey[medium].official, false);
}
assert.equal(fs.readdirSync(path.join(G10_DIR, 'answer-keys')).length, 2, 'Only the two independent June 2025 PDFs ship in answer-keys');
for (const paper of publicG12.papers) {
  validatePdf(paper, G10_DIR);
  const session = `${paper.year}-${paper.session.code.toLowerCase()}`;
  const pack = JSON.parse(fs.readFileSync(path.join(G10_DIR, 'g12', session + '.json'), 'utf8'));
  if (paper.pdfOnly) {
    assert.equal(pack.pdfOnly, true, paper.id);
    assert.deepEqual(pack.index.questions, [], paper.id);
    assert.deepEqual(pack.index.solutions, {}, paper.id);
    assert.deepEqual(pack.prompts, {}, paper.id);
    continue;
  }
  for (const question of pack.index.questions) {
    for (const page of question.pdfPages || [question.pdfPage]) {
      assert.equal(pdfLinks.pageNumber(paper, page), page - paper.pageRange.start + 1,
        question.id + ' must point to the same source question in the extracted PDF');
    }
  }
}
const expectedPdfs = [...g10.papers, ...publicG12.papers].map(pdfLinks.filename).sort();
assert.deepEqual(fs.readdirSync(path.join(G10_DIR, 'pdfs')).sort(), expectedPdfs,
  'Public downloads must contain exactly the verified Mathematics extracts');
const index = JSON.parse(fs.readFileSync(path.join(G10_DIR, 'intelligence.json'), 'utf8'));
assert.equal(index.version, '1.1');
const indexedG10Papers = g10.papers.filter(p => !p.pdfOnly);
assert.equal(index.questions.length, 46 * indexedG10Papers.length);
assert.equal(new Set(index.questions.map(q => q.id)).size, 46 * indexedG10Papers.length);
const paperKey = paper => paper.id.endsWith('-supp-maths')
  ? paper.id.replace(/^tn-dge-g10-/, '').replace(/-maths$/, '')
  : String(paper.year);
const mainByYear = Object.fromEntries(g10.papers.filter(p => !p.id.endsWith('-supp-maths')).map(p => [p.year, p]));
for (const paper of indexedG10Papers) {
  const isSupp = paper.id.endsWith('-supp-maths');
  const questions = index.questions.filter(q => (q.paperId || mainByYear[q.year].id) === paper.id);
  assert.equal(questions.length, 46, paper.id);
  for (const q of questions) {
    assert(q.pdfPage >= paper.pageRange.start && q.pdfPage <= paper.pageRange.end);
    assert.equal(pdfLinks.pageNumber(paper, q.pdfPage), q.pdfPage - paper.pageRange.start + 1);
    assert.match(q.id, isSupp ? /^tn-dge-g10-20\d{2}-[a-z]{3}-supp-maths-q\d{2}(?:-[ab])?$/ : /^tn-g10-20\d{2}-q\d{2}[ab]?$/);
    const expectedKeys = ['id', 'year', 'number', 'marks', 'chapter', 'pdfPage', 'difficulty', 'requirement'];
    if (q.paperId) expectedKeys.push('paperId');
    if (q.relationship) expectedKeys.push('relationship');
    if (q.requiredFigure) expectedKeys.push('requiredFigure');
    if (q.requiredTable) expectedKeys.push('requiredTable');
    assert.deepEqual(Object.keys(q).sort(), expectedKeys.sort(), 'A public exam record must only contain metadata');
    assert.match(q.difficulty, /^(easy|moderate|challenging)$/);
    const number = Number.parseInt(q.number, 10);
    assert.equal(q.requirement, number > 42 ? 'choose_one_alternative' :
      number <= 14 || number === 28 || number === 42 ? 'compulsory' : 'optional_within_part');
  }
}
const solutions = Object.entries(index.solutions);
const prompts = JSON.parse(fs.readFileSync(path.join(G10_DIR, 'questions.json'), 'utf8'));
assert.deepEqual(Object.keys(prompts).sort(), Object.keys(index.solutions).sort(),
  'Every worked answer must have its original question and vice versa');
const { hasWorked } = require('../exam-papers/practice-availability.js');
const katex = require('../assets/vendor/katex/katex.min.js');
const evidenceDir = path.join(REPO, 'docs/exam-intelligence/g10-practice');
const baseline = require(path.join(evidenceDir, 'v2-prompts.json'));
const baselineAnswers = [2, 0, 3, 2, undefined, 2, 0, 3, 1, undefined];
Object.entries(baseline).forEach(([id], i) => assert.equal(prompts[id].correctOption, baselineAnswers[i], id));
const expected = new Set(Object.keys(baseline));
for (const dir of fs.readdirSync(evidenceDir)) {
  const file = path.join(evidenceDir, dir, 'records.json');
  if (fs.existsSync(file)) Object.keys(require(file)).forEach(id => expected.add(id));
}
assert.deepEqual(new Set(Object.keys(prompts)), expected);
function checkFormulae(value, id) {
  if (!value || typeof value !== 'object') return;
  if (value.latex) {
    assert(value.fallback, id);
    assert.doesNotThrow(() => katex.renderToString(value.latex, { throwOnError: true, trust: false }), id);
  }
  for (const child of Object.values(value)) checkFormulae(child, id);
}
for (const row of index.questions) {
  const prompt = prompts[row.id], solution = index.solutions[row.id];
  assert.equal(hasWorked(row, prompt, solution), expected.has(row.id), row.id);
  if (!prompt) continue;
  checkFormulae([prompt, solution], row.id);
  if (row.marks === 1) assert.equal(prompt.options.length, 4, row.id);
  for (const figure of [prompt.figure, solution.figure].filter(Boolean)) {
    const asset = figure.path || figure.file;
    assert.match(asset, /^figures\/[a-z0-9-]+\.svg$/);
    assert(fs.existsSync(path.join(G10_DIR, asset)), asset);
    const alt = figure.description || figure.alt;
    assert(alt.en && /[\u0b80-\u0bff]/u.test(alt.ta), asset);
  }
}
const overview = require(path.join(G10_DIR, 'chapters/overview.json'));
for (const paper of g10.papers) {
  const key = paperKey(paper);
  const pack = require(path.join(G10_DIR, 'papers', key + '.json'));
  const rows = index.questions.filter(q => (q.paperId || mainByYear[q.year].id) === paper.id);
  assert.deepEqual(pack.index.questions, rows);
  if (paper.pdfOnly) {
    assert.equal(pack.pdfOnly, true, paper.id);
    assert.deepEqual(overview.papers[key], { total: 0, worked: 0, pdfOnly: true });
    continue;
  }
  assert.deepEqual(overview.papers[key], { total: rows.length, worked: Object.keys(pack.index.solutions).length });
  for (const { id } of rows) {
    assert.deepEqual(pack.index.solutions[id], index.solutions[id]);
    assert.deepEqual(pack.prompts[id], prompts[id]);
  }
}
assert.deepEqual(overview.chapters.map(c => c.id), [1, 2, 3, 4, 5, 6, 7, 8]);
for (const chapter of overview.chapters) {
  const pack = require(path.join(G10_DIR, 'chapters', chapter.id + '.json'));
  const rows = index.questions.filter(q => q.chapter === chapter.id);
  assert.deepEqual(pack.index.questions, rows);
  const ids = new Set(rows.map(q => q.id));
  const subset = obj => Object.fromEntries(Object.entries(obj).filter(([id]) => ids.has(id)));
  assert.deepEqual(pack.index.solutions, subset(index.solutions));
  assert.deepEqual(pack.prompts, subset(prompts));
  assert.deepEqual(pack.index.practice, index.practice.filter(item => ids.has(item.references[0])));
  assert.equal(chapter.total, rows.length);
  assert.equal(chapter.worked, rows.filter(row => hasWorked(row, pack.prompts[row.id], pack.index.solutions[row.id])).length);
}
const sample = index.questions.find(row => expected.has(row.id));
const samplePrompt = prompts[sample.id], sampleSolution = index.solutions[sample.id];
for (const partial of [null, { ...sampleSolution, steps: [] }, { ...sampleSolution, answer: {} },
  { ...sampleSolution, releaseState: 'draft' }, { ...sampleSolution, steps: [{ text: { en: 'English only' } }] }]) {
  assert.equal(hasWorked(sample, samplePrompt, partial), false);
}
assert.equal(hasWorked(sample, { ...samplePrompt, ta: samplePrompt.en }, sampleSolution), false);
assert.equal(index.practice.length, 4);
for (const item of index.practice) {
  assert.equal(item.isVerbatim, false);
  assert.equal(item.aiVerified, true);
  assert.equal(item.humanApproved, false);
  assert.equal(item.publication, 'original-practice');
  assert(item.question.en && /[\u0b80-\u0bff]/u.test(item.question.ta));
}
assert(!index.questions.find(q => q.id === 'tn-g10-2026-q35').relationship);


// Ensure service worker does NOT precache any PDFs
const sw = fs.readFileSync(path.join(REPO, 'site/service-worker.js'), 'utf8');
assert(!/\.pdf['"]/.test(sw), 'site/service-worker.js must not precache PDFs');

console.log(`PASS Grade 10 exam static verification: ${solutions.length} bilingual question–answer pairs, ${g10.papers.length} Grade 10 papers + ${g12.papers.length} Grade 12 Mathematics downloads verified (checksums, sizes, local page offsets, exact asset inventory, zero PDF precache)`);
