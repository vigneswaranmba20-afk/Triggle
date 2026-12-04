#!/usr/bin/env node
'use strict';

/**
 * Project Hint Intelligence V1.0 — Reusable Regression & Reliability Validation Suite
 * Organization: VER labs | Product: Samacheer Maths (https://samacheermaths.in)
 */

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { runAudit, loadPublishedRuntime, getPublishedQuestions } = require('./audit_hint_intelligence.cjs');

const REPO_ROOT = path.resolve(__dirname, '..', '..');
const SITE_DIR = path.join(REPO_ROOT, 'site');
const {items: clarifications} = require('../data/textbook-fidelity/aegis-2025-source-clarifications.json');
const expectedPublished = 1610 + clarifications.length;

function run() {
  const ctx = loadPublishedRuntime();
  const api = ctx.TriggleExerciseHints;

  // 1. Deterministic question-level API & disabled unrestricted exercise-level fallback
  assert(api && api.version === '1.0.0', 'Expected TriggleExerciseHints v1.0.0');
  assert.equal(typeof api.resolveForQuestion, 'function', 'Missing resolveForQuestion');
  assert.equal(typeof api.forQuestion, 'function', 'Missing forQuestion');
  assert.equal(api.forExercise(9, '1.1'), null, 'Unrestricted exercise-level fallback must be disabled (G9)');
  assert.equal(api.forExercise(10, '3.1'), null, 'Unrestricted exercise-level fallback must be disabled (G10)');
  assert.equal(
    api.resolveForQuestion(10, { id: 'nonexistent-question-id', exercise: '3.1' }),
    null,
    'Unknown question ID must return null (no generic exercise fallback)'
  );

  // 2. Complete audit across all published Grade 9 and Grade 10 exercise questions
  const audit = runAudit();
  const s = audit.summary;
  assert.equal(s.total_questions, expectedPublished);
  assert.equal(s.sources.exercise_fallback || 0, 0, 'Zero exercise_fallback hints permitted');
  assert.equal(s.sources.missing || 0, 0, 'Zero missing hints permitted');
  assert.equal(s.classifications.Generic || 0, 0, 'Zero Generic hints permitted');
  assert.equal(s.classifications['Inappropriately repetitive'] || 0, 0, 'Zero Inappropriately repetitive hints permitted');
  assert.equal(s.classifications['Answer-revealing'] || 0, 0, 'Zero Answer-revealing hints permitted');
  assert.equal(s.classifications['Translation defective'] || 0, 0, 'Zero Translation defective hints permitted');
  assert.equal(s.classifications.Missing || 0, 0, 'Zero Missing hints permitted');

  for (const [exercise, count] of [['2.9', 20], ['9.3', 10]]) {
    const choices = audit.records.filter(row => row.grade === 9 && row.exercise === exercise);
    assert.equal(choices.length, count, exercise);
    for (const language of ['en', 'ta']) {
      assert.equal(new Set(choices.map(row => row['hint_' + language])).size, count, exercise + ' ' + language);
    }
  }

  // 3. Weighted quality score benchmark >= 95/100 overall and per grade
  assert(s.average_score >= 95.0, `Overall quality score ${s.average_score} < 95.0`);
  assert(s.by_grade[9].average_score >= 95.0, `Grade 9 quality score ${s.by_grade[9].average_score} < 95.0`);
  assert(s.by_grade[10].average_score >= 95.0, `Grade 10 quality score ${s.by_grade[10].average_score} < 95.0`);

  // 4. Verify deterministic bilingual hint resolution across all published questions.
  const published = getPublishedQuestions(ctx);
  for (const row of clarifications) assert.ok(published.some(({grade,item}) => grade === row.grade && item.id === row.id), row.id);
  let resolvedOk = 0;
  for (const { grade, item } of published) {
    const isG9Geo = grade === 9 && String(item.chapter) === '4' && String(item.exercise || '').startsWith('4.');
    const preserved = isG9Geo && ctx.TriggleGrade9Geometry?.preservedHints?.[item.id.slice(9)];
    const r = api.resolveForQuestion(grade, item, preserved);
    assert(r && r.en && r.ta && /[\u0B80-\u0BFF]/.test(r.ta), `Item ${item.id} failed deterministic bilingual hint resolution`);
    resolvedOk++;
  }
  assert.equal(resolvedOk, expectedPublished);

  // 5. Offline registration checks
  const sw = fs.readFileSync(path.join(SITE_DIR, 'service-worker.js'), 'utf8');
  assert(sw.includes('./data/frontier-exercise-hints.js'), 'Missing frontier-exercise-hints.js in service-worker.js');
  const relBuild = fs.readFileSync(path.join(SITE_DIR, 'tools', 'build_student_release.cjs'), 'utf8');
  assert(relBuild.includes('frontier-exercise-hints.js'), 'Missing frontier-exercise-hints.js in build_student_release.cjs');

  console.log(
    `PASS Hint Intelligence V1.0 validation: ${s.total_questions} questions ` +
    `(G9=${s.by_grade[9].total} [${s.by_grade[9].average_score}/100], ` +
    `G10=${s.by_grade[10].total} [${s.by_grade[10].average_score}/100], ` +
    `overall=${s.average_score}/100, unique=${s.unique_en_hints}, ` +
    `0 fallbacks, 0 generic, 0 leaks, 0 translation defects).`
  );
}

if (require.main === module) run();
module.exports = { run };
