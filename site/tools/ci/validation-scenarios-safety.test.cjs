'use strict';

const assert = require('node:assert/strict');
const {test} = require('node:test');
const {tasks} = require('./registry.cjs');
const {runner} = require('./schedule.cjs');
const {runValidation, coverageFromHistory} = require('./validation-scenarios.cjs');

const priorLazyFetch = process.env.GIT_NO_LAZY_FETCH;
const report = runValidation();
const selections = report.scenarios.filter(row => row.status === 'passed')
  .map(row => ({id: row.id, event: row.event, selected: report.taskSelections[row.enforced.taskSet]}));
const identity = report.candidate;
const render = 'bash site/tools/ci/tasks.sh trace-render';

function fullHistory() {
  // Synthetic evidence solely for testing the validator, never a real-run claim.
  const provenance = {...identity, runId: '123', attempt: 1};
  return {
    version: 2, ...provenance, v2Mode: 'shadow', strategy: 'shadow',
    lanes: [{
      version: 2, ...provenance, id: 'synthetic-full-fixture', runner,
      planHash: 'a'.repeat(64),
      results: tasks.filter(task => task.id !== 'socrates-preflight')
        .map(task => ({id: task.id, outcome: 'passed', ms: 1})),
    }],
  };
}

test('acceptance scenarios preserve mandatory consumers and replay the actual mixed Spectrum diff', () => {
  assert.equal(report.policyStatus, 'passed', JSON.stringify(report.scenarios.filter(row => row.status === 'failed')));
  assert.equal(report.failedScenarioCount, 0);
  assert.equal(process.env.GIT_NO_LAZY_FETCH, priorLazyFetch, 'Validation leaked its Git setting');
  const ids = new Set(report.scenarios.map(row => row.id));
  for (const required of ['docs', 'g9-sets', 'g9-real-numbers', 'g10-ch2', 'g10-exercise',
    'g10-examples', 'g12-ch6', 'g12-examples', 'g12-difficulty', 'math-icons', 'shared-css',
    'shared-navigation', 'shared-diagram-engine', 'katex-vendor', 'g12-reader', 'g12-infinity',
    'exam-papers', 'media-manifest', 'sw-revision', 'sw-semantic', 'firestore', 'ci-workflow',
    'dependencies', 'changed-test', 'rename', 'delete', 'mode-change', 'unexpected-binary',
    'mixed-grades', 'unknown', 'missing-base', 'untrusted-base', 'original-fbfd5ef']) {
    assert(ids.has(required), 'Missing acceptance scenario: ' + required);
  }
  for (const row of report.scenarios.filter(row => row.id === 'original-fbfd5ef')) {
    assert.equal(row.evidenceKind, 'historical-path-diff-replayed-through-current-policy');
    assert.equal(row.tier, 'Fortress');
    assert(row.changedPaths.includes('development/g12/build.py'));
    assert(row.changedPaths.includes('development/g12/infinity/infinity.js'));
    assert(row.changedPaths.includes('site/exam-papers/student.js'));
    assert.equal(row.fullInventoryRequired, true);
  }
  assert.equal(report.historyCoverage, null);
  assert.equal(report.authorizesEnforcement, false);
  assert.equal(report.measuredSpeedup, null);
});

test('a complete exact-candidate full history corroborates every proposed task without claiming scenario execution', () => {
  const coverage = coverageFromHistory(fullHistory(), identity, selections);
  assert.equal(coverage.status, 'covered');
  assert.deepEqual(coverage.errors, []);
  assert(coverage.scenarios.every(row => row.missingPassingTasks.length === 0));
  assert.match(coverage.interpretation, /scenario edits were not applied/);
  assert.match(coverage.interpretation, /provenance must be verified separately/);
});

test('a normal full web run without TRACE render remains explicitly incomplete for render-requiring scenarios', () => {
  const history = fullHistory();
  history.lanes[0].results = history.lanes[0].results.filter(result => result.id !== render);
  const coverage = coverageFromHistory(history, identity, selections);
  assert.equal(coverage.status, 'incomplete');
  assert.deepEqual(coverage.missingFullTasks, []);
  const missing = coverage.scenarios.filter(row => row.missingPassingTasks.length);
  assert(missing.some(row => row.id === 'trace-input'));
  assert(missing.some(row => row.id === 'missing-base'));
  for (const row of missing) assert.deepEqual(row.missingPassingTasks, [render]);
});

test('stale SHA/tree/fingerprints and targeted histories cannot be relabelled as exact full-run evidence', () => {
  for (const mutate of [
    h => { h.sha = '9'.repeat(40); },
    h => { h.treeSha = '9'.repeat(40); },
    h => { h.toolchainFingerprint = '9'.repeat(64); },
    h => { h.digest = '9'.repeat(64); },
    h => { h.graphDigest = '9'.repeat(64); },
    h => { h.v2Mode = 'enforce'; h.strategy = 'v2-precision'; },
    h => { h.lanes[0].attempt++; },
    h => { h.lanes[0].runId = '124'; },
  ]) {
    const history = fullHistory(); mutate(history);
    assert.equal(coverageFromHistory(history, identity, selections).status, 'invalid');
  }
});

test('failed, missing, duplicated, unknown and differently bound task evidence cannot satisfy full coverage', () => {
  for (const mutate of [
    h => { h.lanes[0].results[0].outcome = 'failed'; },
    h => { h.lanes[0].results.shift(); },
    h => { h.lanes[0].results.push({...h.lanes[0].results[0]}); },
    h => { h.lanes[0].results.push({id: 'invented-task', outcome: 'passed', ms: 1}); },
    h => { h.lanes.push({...h.lanes[0], id: 'second-fixture', planHash: 'b'.repeat(64), results: []}); },
    h => { h.lanes.push(structuredClone(h.lanes[0])); },
  ]) {
    const history = fullHistory(); mutate(history);
    assert.equal(coverageFromHistory(history, identity, selections).status, 'invalid');
  }
});
