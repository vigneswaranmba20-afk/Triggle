'use strict';
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');

const REPO = path.resolve(__dirname, '../..');
const G10_DIR = path.join(REPO, 'site/exam-papers');
const G12_DIR = path.join(REPO, 'development/g12/exam-papers');

function sha256(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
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
    assert.equal(p.verification.excludesModelAndSupplementary, true);
    assert(p.sourceUrl.startsWith('https://tnegadge.s3'), 'Official TNDGE S3 URL required');
    assert(p.officialSource.pdfUrlWithPage.endsWith('#page=' + p.pageRange.start));
    assert.equal(p.pageRange.count, p.pageRange.end - p.pageRange.start + 1);
    assert(p.pageRange.count >= 10 && p.pageRange.count <= 20);

    if (expectedGrade === 10) {
      assert.equal(p.mathsOnlyPdf, undefined);
      assert.match(p.legacyPdfName, /^tn-g10-20\d{2}-(mar|may)-maths\.pdf$/);
      assert(!fs.existsSync(path.join(baseDir, 'pdfs', p.legacyPdfName)));
    } else {
      // Protected Grade 12 retains the original download behavior.
      const pdfPath = path.resolve(baseDir, p.mathsOnlyPdf.path);
      assert(fs.existsSync(pdfPath), 'Missing PDF: ' + pdfPath);
      const stat = fs.statSync(pdfPath);
      assert.equal(stat.size, p.mathsOnlyPdf.fileSizeBytes, 'Byte size mismatch: ' + p.id);
      assert.equal(sha256(pdfPath), p.mathsOnlyPdf.sha256, 'SHA-256 mismatch: ' + p.id);
      const header = fs.readFileSync(pdfPath).subarray(0, 5).toString('ascii');
      assert.equal(header, '%PDF-', 'Invalid PDF magic header: ' + p.id);
    }

    assert.equal(p.intelligence.status, expectedGrade === 10 && p.year >= 2024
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

const g10 = validateManifest(path.join(G10_DIR, 'manifest.json'), G10_DIR, 10, [2026, 2025, 2024, 2023, 2022]);
const g12 = validateManifest(path.join(G12_DIR, 'manifest.json'), G12_DIR, 12, [2026, 2025, 2024, 2023, 2022]);

// Ensure Grade 12 PDFs are NOT placed inside public site/exam-papers/
assert(!fs.existsSync(path.join(G10_DIR, 'pdfs')), 'Local booklet copies must stay outside the public archive');
const index = JSON.parse(fs.readFileSync(path.join(G10_DIR, 'intelligence.json'), 'utf8'));
assert.equal(index.version, '1.1');
assert.equal(index.questions.length, 138);
assert.equal(new Set(index.questions.map(q => q.id)).size, 138);
for (const year of [2024, 2025, 2026]) {
  const paper = g10.papers.find(p => p.year === year);
  const questions = index.questions.filter(q => q.year === year);
  assert.equal(questions.length, 46);
  for (const q of questions) {
    assert(q.pdfPage >= paper.pageRange.start && q.pdfPage <= paper.pageRange.end);
    assert.match(q.id, /^tn-g10-20\d{2}-q\d{2}[ab]?$/);
    const expectedKeys = ['id', 'year', 'number', 'marks', 'chapter', 'pdfPage'];
    if (q.relationship) expectedKeys.push('relationship');
    assert.deepEqual(Object.keys(q), expectedKeys, 'A public exam record must only contain metadata');
  }
}
const solutions = Object.entries(index.solutions);
const prompts = JSON.parse(fs.readFileSync(path.join(G10_DIR, 'questions.json'), 'utf8'));
assert.deepEqual(Object.keys(prompts).sort(), Object.keys(index.solutions).sort(),
  'Every worked answer must have its original question and vice versa');
const answerOptions = [2, 0, 3, 2, undefined, 2, 0, 3, 1, undefined];
for (const [position, [id, prompt]] of Object.entries(prompts).entries()) {
  assert.equal(prompt.correctOption, answerOptions[position], id);
  for (const lang of ['en', 'ta']) {
    assert(prompt[lang].trim().length > 10, id);
    const tokens = [...prompt[lang].matchAll(/\{\{(\d+)\}\}/g)].map(match => Number(match[1]));
    assert.deepEqual(tokens, prompt.notation.map((_, i) => i), id);
  }
  assert.match(prompt.ta, /[\u0b80-\u0bff]/u);
  const options = prompt.options || [];
  assert.equal(options.length, prompt.correctOption == null ? 0 : 4, id);
  for (const formula of [...prompt.notation, ...options.filter(option => option.latex)]) {
    assert(formula.latex && formula.fallback, id);
  }
}
assert.equal(solutions.length, 10);
for (const [examId, solution] of solutions) {
  const entry = index.questions.find(q => q.id === examId);
  assert(entry && (examId === 'tn-g10-2024-q17' || ['exact', 'partial'].includes(entry.relationship?.kind)));
  assert.deepEqual(Object.keys(solution), ['steps', 'answer']);
  assert(solution.steps.every(step => step.text.en && /[\u0b80-\u0bff]/u.test(step.text.ta)));
  assert(solution.steps.every(step => step.math.latex && step.math.fallback));
  assert(solution.answer.latex && solution.answer.fallback);
}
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

console.log(`PASS Exam Intelligence V2 static verification: 10 bilingual question–answer pairs, ${g10.papers.length} Grade 10 papers + ${g12.papers.length} Grade 12 papers verified (checksums, sizes, schema, zero G12 leaks, zero PDF precache)`);
