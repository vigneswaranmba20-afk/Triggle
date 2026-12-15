'use strict';

const assert = require('node:assert/strict');
const {test} = require('node:test');
const {createHash} = require('node:crypto');
const {createPlan} = require('./hyperdrive.cjs');
const {digest} = require('./registry.cjs');
const {runner} = require('./schedule.cjs');
const {ALWAYS_FRESH_ON_MAIN, computeToolchainFingerprint, evaluateReuseCandidate} = require('./evidence-reuse.cjs');

const repository = 'vigneswaranmba20-afk/Triggle';
const baseSha = '1'.repeat(40);
const mainSha = '2'.repeat(40);
const headSha = '3'.repeat(40);
const mergeSha = '4'.repeat(40);
const treeSha = '5'.repeat(40);
const fingerprint = computeToolchainFingerprint();
const ctx = {sha: mainSha, runId: '901', attempt: 1, event: 'push', repository};
const payload = {ref: 'refs/heads/main', forced: false, before: baseSha, after: mainSha};

// The API uses the PR head SHA, while checkout/plan/evidence use GitHub's tested
// merge SHA. Keep them different so a valid hosted PR is not rejected by accident.
function completeCandidate(v2Mode = 'shadow') {
  const tested = {sha: mergeSha, runId: '900', attempt: 2, event: 'pull_request', repository};
  const prPlan = createPlan(tested, {baseline: {sha: baseSha, runId: '899', attempt: 1}, history: []}, 'web', {
    diffChanges: () => [{status: 'M', paths: ['site/assets/real-numbers-journey.js'], fromMode: '100644', toMode: '100644', binary: false}],
    resolveTree: () => treeSha,
    toolchainFingerprint: fingerprint,
    payload: {pull_request: {head: {sha: headSha}}},
    v2Mode,
  });
  const prPlanRaw = JSON.stringify(prPlan, null, 2) + '\n';
  const planHash = createHash('sha256').update(prPlanRaw).digest('hex');
  const stage = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64), fileCount: 1326};
  const lanes = prPlan.lanes.map(lane => ({
    version: 2, id: lane.id, sha: mergeSha, treeSha, toolchainFingerprint: fingerprint,
    digest, runId: '900', attempt: 2, planHash, runner, setupClass: lane.setupClass,
    setupMs: 1000, testMs: 1000 + lane.tests.length * 100,
    ...(lane.id === 'g12-stage' ? {stageArtifact: {...stage}} : {}),
    ...(prPlan.g12SharedStage && lane.id.startsWith('g12-preview') ? {
      preparation: {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed',
        manifestSha256: stage.manifestSha256, sourceFingerprint: stage.sourceFingerprint, ms: 100},
    } : {}),
    results: lane.tests.map(id => ({id, outcome: 'passed', ms: 100})),
  }));
  // Job names are the real workflow names, not derived from the verifier under test.
  const laneNames = prPlan.lanes.map(lane => {
    if (lane.id === 'core') return 'Required tests for selected risk';
    if (lane.id === 'security') return 'Firestore security on major changes';
    if (lane.id === 'g12-stage') return 'Build verified Grade 12 stage artifact';
    if (lane.id.startsWith('g12-preview')) return 'Grade 12 published preview integrity - ' + lane.id;
    return 'Full Chromium/WebKit regression - ' + lane.id;
  });
  const jobs = ['Select required test tier', ...laneNames, 'Triggle quality gate',
    'Android release validation', 'Publish only after successful quality gate'].map((name, index) => ({
    id: 90000 + index, run_id: 900, run_attempt: 2, head_sha: headSha, name, status: 'completed',
    conclusion: name === 'Android release validation' || name === 'Publish only after successful quality gate' ? 'skipped' : 'success',
  }));
  return {
    pr: {number: 685, merged_at: new Date(Date.now() - 4 * 60000).toISOString(), merge_commit_sha: mainSha,
      base: {ref: 'main', repo: {full_name: repository}}, head: {sha: headSha, repo: {full_name: repository}}},
    run: {id: 900, run_attempt: 2, event: 'pull_request', status: 'completed', conclusion: 'success',
      head_sha: headSha, path: '.github/workflows/smart-ci.yml', updated_at: new Date(Date.now() - 5 * 60000).toISOString(),
      repository: {full_name: repository}, head_repository: {full_name: repository}},
    jobs, prPlan, prPlanRaw,
    prHistory: {version: 2, graphDigest: prPlan.graphDigest, v2Mode: prPlan.v2Mode, strategy: prPlan.strategy,
      sha: mergeSha, treeSha, toolchainFingerprint: fingerprint, digest, runId: '900', attempt: 2, lanes},
  };
}

function evaluate(candidate) {
  return evaluateReuseCandidate({ctx, payload, candidateTree: treeSha, toolchainFingerprint: fingerprint,
    requiredTaskIds: candidate.prPlan.lanes.flatMap(lane => lane.tests), candidateRecord: candidate, v2Mode: 'enforce'});
}

function rebindPlan(candidate) {
  candidate.prPlanRaw = JSON.stringify(candidate.prPlan, null, 2) + '\n';
  const planHash = createHash('sha256').update(candidate.prPlanRaw).digest('hex');
  for (const lane of candidate.prHistory.lanes) lane.planHash = planHash;
}

test('Complete hosted job metadata and stage evidence permit reuse while mandatory main checks stay fresh', () => {
  for (const mode of ['shadow', 'enforce']) {
    const candidate = completeCandidate(mode);
    const result = evaluate(candidate);
    assert.equal(result.eligible, true, result.reason);
    assert(result.reusedTaskIds.length > 0);
    for (const id of ALWAYS_FRESH_ON_MAIN) {
      assert(result.freshTaskIds.includes(id), 'Mandatory fresh check missing: ' + id);
      assert(!result.reusedTaskIds.includes(id));
    }
  }
});

test('Eligible reuse remains a proposal in shadow mode and the force-full override wins over enforce', () => {
  const candidate = completeCandidate();
  const plan = (v2Mode, forceFull = false) => createPlan(ctx,
    {baseline: {sha: baseSha, runId: '899', attempt: 1}, history: []}, 'web', {
      diffChanges: () => [{status: 'M', paths: ['site/assets/real-numbers-journey.js'], fromMode: '100644', toMode: '100644', binary: false}],
      resolveTree: () => treeSha, toolchainFingerprint: fingerprint, payload,
      reuseCandidate: candidate, v2Mode, forceFull,
    });
  const shadow = plan('shadow');
  assert.equal(shadow.reuseAnalysis.eligible, true);
  assert.equal(shadow.reuseAnalysis.enforced, false);
  assert.equal(shadow.shadowComparison.proposedStrategy, 'verified-reuse');
  assert.equal(shadow.strategy, 'shadow');
  const enforced = plan('enforce');
  assert.equal(enforced.strategy, 'verified-reuse');
  assert(shadow.lanes.flatMap(lane => lane.tests).length > enforced.lanes.flatMap(lane => lane.tests).length);
  const forced = plan('enforce', true);
  assert.equal(forced.strategy, 'shadow');
  assert.equal(forced.reuseAnalysis.eligible, false);
  assert.deepEqual(forced.lanes.flatMap(lane => lane.tests).sort(), shadow.lanes.flatMap(lane => lane.tests).sort());
});

test('A passing aggregate gate cannot conceal absent, skipped or incomplete planned execution jobs', () => {
  const absent = completeCandidate();
  absent.jobs = absent.jobs.filter(job => ['Select required test tier', 'Triggle quality gate'].includes(job.name));
  assert.equal(evaluate(absent).eligible, false);
  const names = completeCandidate().jobs.filter(job => job.conclusion === 'success').map(job => job.name);
  for (const name of names) {
    for (const state of ['missing', 'skipped', 'failure', 'cancelled', 'in_progress']) {
      const candidate = completeCandidate();
      const job = candidate.jobs.find(item => item.name === name);
      if (state === 'missing') candidate.jobs = candidate.jobs.filter(item => item !== job);
      else if (state === 'in_progress') job.status = state;
      else job.conclusion = state;
      const result = evaluate(candidate);
      assert.equal(result.eligible, false, name + ' must reject ' + state);
    }
  }
});

test('Reusable execution jobs are bound to one authenticated run, attempt and PR head', () => {
  for (const mutate of [
    job => {job.run_id += 1;},
    job => {job.run_attempt -= 1;},
    job => {job.head_sha = mergeSha;},
    job => {delete job.run_id;},
    job => {delete job.run_attempt;},
    job => {delete job.status;},
    job => {delete job.id;},
    job => {job.id = -1;},
  ]) {
    const candidate = completeCandidate();
    mutate(candidate.jobs.find(job => job.name === 'Required tests for selected risk'));
    assert.equal(evaluate(candidate).eligible, false);
  }
  for (const duplicate of ['name', 'id']) {
    const candidate = completeCandidate();
    candidate.jobs[1][duplicate] = candidate.jobs[0][duplicate];
    assert.equal(evaluate(candidate).eligible, false, 'Duplicated job ' + duplicate);
  }
});

test('Shared Grade 12 reuse requires valid producer manifest metadata', () => {
  for (const mutate of [
    lane => {delete lane.stageArtifact;},
    lane => {lane.stageArtifact.manifestSha256 = 'invalid';},
    lane => {lane.stageArtifact.sourceFingerprint = '';},
    lane => {lane.stageArtifact.fileCount = 0;},
    lane => {lane.stageArtifact.fileCount = 25001;},
    lane => {lane.stageArtifact.fileCount = 1.5;},
    lane => {lane.preparation = {id: 'g12-staged', outcome: 'passed', ms: 1};},
  ]) {
    const candidate = completeCandidate();
    mutate(candidate.prHistory.lanes.find(lane => lane.id === 'g12-stage'));
    assert.equal(evaluate(candidate).eligible, false);
  }
});

test('Every shared Grade 12 consumer must prove successful preparation against the producer manifest', () => {
  for (const mutate of [
    lane => {delete lane.preparation;},
    lane => {lane.preparation.outcome = 'failed';},
    lane => {lane.preparation.id = 'g12-staged';},
    lane => {lane.preparation.mode = 'local-build';},
    lane => {lane.preparation.manifestSha256 = 'c'.repeat(64);},
    lane => {lane.preparation.sourceFingerprint = 'd'.repeat(64);},
    lane => {lane.preparation.ms = -1;},
    lane => {lane.preparation.ms = lane.testMs + 1;},
  ]) {
    const candidate = completeCandidate();
    // Alter the last consumer, rather than just the primary lane.
    mutate(candidate.prHistory.lanes.filter(lane => lane.preparation).at(-1));
    assert.equal(evaluate(candidate).eligible, false);
  }
});

test('Forged stage flags or metadata cannot disguise a different producer/consumer layout', () => {
  for (const mutate of [
    candidate => {candidate.prPlan.g12SharedStage = false; rebindPlan(candidate);},
    candidate => {delete candidate.prPlan.g12SharedStage; rebindPlan(candidate);},
    candidate => {candidate.prHistory.lanes.find(lane => lane.id === 'core').stageArtifact =
      {...candidate.prHistory.lanes.find(lane => lane.id === 'g12-stage').stageArtifact};},
    candidate => {candidate.prHistory.lanes.find(lane => lane.id === 'core').preparation =
      {...candidate.prHistory.lanes.find(lane => lane.preparation).preparation};},
  ]) {
    const candidate = completeCandidate();
    mutate(candidate);
    assert.equal(evaluate(candidate).eligible, false);
  }
});
