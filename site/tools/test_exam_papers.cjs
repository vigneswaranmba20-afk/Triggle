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
  assert.equal(data.futureSchemaHooks.v1PublishedIntelligence, false);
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

    // Verify mathematics-only PDF exists, matches exact size, checksum, and PDF header
    const pdfPath = path.resolve(baseDir, p.mathsOnlyPdf.path);
    assert(fs.existsSync(pdfPath), 'Missing PDF: ' + pdfPath);
    const stat = fs.statSync(pdfPath);
    assert.equal(stat.size, p.mathsOnlyPdf.fileSizeBytes, 'Byte size mismatch: ' + p.id);
    assert.equal(sha256(pdfPath), p.mathsOnlyPdf.sha256, 'SHA-256 mismatch: ' + p.id);
    const header = fs.readFileSync(pdfPath).subarray(0, 5).toString('ascii');
    assert.equal(header, '%PDF-', 'Invalid PDF magic header: ' + p.id);

    // Ensure no unverified solutions, inferred tags, or artificial frequency stats in V1.0
    assert.equal(p.intelligence.status, 'reserved_for_v1_1');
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
const publicPdfs = fs.readdirSync(path.join(G10_DIR, 'pdfs'));
assert(!publicPdfs.some(name => /g12/i.test(name)), 'Grade 12 PDF leaked into public site/exam-papers/pdfs/');

// Ensure service worker does NOT precache any PDFs
const sw = fs.readFileSync(path.join(REPO, 'site/service-worker.js'), 'utf8');
assert(!/\.pdf['"]/.test(sw), 'site/service-worker.js must not precache PDFs');

console.log(`PASS Exam Intelligence V1.0 static verification: ${g10.papers.length} Grade 10 papers + ${g12.papers.length} Grade 12 papers verified (checksums, sizes, schema, zero G12 leaks, zero PDF precache)`);
