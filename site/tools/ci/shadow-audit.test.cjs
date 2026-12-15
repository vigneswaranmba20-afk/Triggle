'use strict';
const assert = require('node:assert/strict');
const {test} = require('node:test');
const {createHash} = require('node:crypto');
const {createPlan, expectedJobs} = require('./hyperdrive.cjs');
const {runner} = require('./schedule.cjs');
const {assessShadow} = require('./shadow-audit.cjs');

function fixture() {
  const ctx = {sha: '1'.repeat(40), runId: '100', attempt: 1,
    event: 'pull_request', repository: 'vigneswaranmba20-afk/Triggle'};
  const plan = createPlan(ctx, {baseline: {sha: '2'.repeat(40), runId: '99', attempt: 1}, history: []}, 'web', {
    diffChanges: () => [{status: 'M', paths: ['site/assets/real-numbers-journey.js'],
      fromMode: '100644', toMode: '100644', binary: false}],
    resolveTree: () => '3'.repeat(40), toolchainFingerprint: '4'.repeat(64), v2Mode: 'shadow',
  });
  const planHash = createHash('sha256').update(JSON.stringify(plan)).digest('hex');
  const stage = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64)};
  const evidence = plan.lanes.map(lane => ({
    version: 2, id: lane.id, sha: plan.sha, treeSha: plan.treeSha,
    toolchainFingerprint: plan.toolchainFingerprint, digest: plan.digest,
    runId: plan.runId, attempt: plan.attempt, planHash, runner,
    setupClass: lane.setupClass, setupMs: 1, testMs: lane.tests.length + 2,
    ...(lane.id === 'g12-stage' ? {stageArtifact: stage} : {}),
    ...(plan.g12SharedStage && lane.id.startsWith('g12-preview') ? {
      preparation: {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed',
        ...stage, ms: 1},
    } : {}),
    results: lane.tests.map(id => ({id, outcome: 'passed', ms: 1})),
  }));
  return {plan, planHash, evidence, jobs: expectedJobs(plan)};
}

test('a complete corroborated full run yields a clean diagnostic comparison', () => {
  const f = fixture();
  const result = assessShadow(f.plan, f.planHash, f.evidence, f.jobs);
  assert.equal(result.status, 'clean');
  assert.equal(result.complete, true);
  assert.equal(result.gateEvidencePassed, true);
  assert(result.excludedCount > 0);
});

test('failed excluded task is preserved even when the runner stops early', () => {
  const f = fixture();
  const excluded = new Set(f.plan.shadowComparison.wouldExcludeIds);
  const lane = f.evidence.find(record => record.results.some(task => excluded.has(task.id)));
  const index = lane.results.findIndex(task => excluded.has(task.id));
  const failed = lane.results[index].id;
  lane.results[index].outcome = 'failed';
  lane.results = lane.results.slice(0, index + 1);
  f.jobs[lane.id === 'core' ? 'core' : lane.id.startsWith('g12-') ? 'g12-preview' : 'full-browser'] = 'failure';
  const result = assessShadow(f.plan, f.planHash, f.evidence, f.jobs);
  assert.equal(result.status, 'missed-failure');
  assert.deepEqual(result.shadowMissedFailures, [failed]);
  assert.equal(result.gateEvidencePassed, false);
});

test('missing lanes, malformed JSON and skipped jobs cannot become zero-miss approval', () => {
  const f = fixture();
  f.evidence.pop();
  const result = assessShadow(f.plan, f.planHash, f.evidence, {...f.jobs, core: 'skipped'}, ['bad artifact JSON']);
  assert.equal(result.status, 'incomplete');
  assert.equal(result.complete, false);
  assert.equal(result.gateEvidencePassed, false);
  assert(result.missingTasks.length > 0);
  assert(result.evidenceErrors.includes('bad artifact JSON'));
});

test('stale, duplicate, out-of-order and forged outcomes are not trusted observations', () => {
  for (const mutate of [
    f => { f.evidence[0].attempt++; },
    f => { f.evidence.push(structuredClone(f.evidence[0])); },
    f => { f.evidence[0].results.reverse(); },
    f => { f.evidence[0].results[0].outcome = 'cancelled-but-passed'; },
  ]) {
    const f = fixture(); mutate(f);
    const result = assessShadow(f.plan, f.planHash, f.evidence, f.jobs);
    assert.equal(result.status, 'incomplete');
    assert.equal(result.complete, false);
    assert.equal(result.gateEvidencePassed, false);
  }
});

test('malformed proposed counts or extra task ledgers cannot produce clean comparison', () => {
  for (const mutate of [
    f => { f.plan.shadowComparison.proposedCount++; },
    f => { f.plan.shadowComparison.wouldIncludeExtraIds = [f.plan.lanes[0].tests[0]]; },
    f => { f.plan.shadowComparison.proposedStrategy = null; },
  ]) {
    const f = fixture(); mutate(f);
    const result = assessShadow(f.plan, f.planHash, f.evidence, f.jobs);
    assert.equal(result.status, 'incomplete');
    assert.equal(result.complete, false);
    assert(result.evidenceErrors.includes('Invalid shadow comparison task ledger'));
  }
});
