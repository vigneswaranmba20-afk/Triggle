'use strict';

// HYPERDRIVE LEAN Reproducible Before-and-After Benchmark Runner.
// Compares measured Pre-LEAN baseline runs (last 100 completed CI runs on main,
// plus representative full Fortress runs) against HYPERDRIVE LEAN strategies:
// Quick Edit, Targeted Validation, Full Validation, and Post-Merge Verified Reuse.
// Clearly separates measured empirical timings from projected savings.

const {createHash} = require('node:crypto');
const {tasks, digest} = require('./registry.cjs');
const {inventory, inventoryById} = require('./inventory.cjs');
const {git} = require('./change-plan.cjs');
const {createPlan} = require('./hyperdrive.cjs');
const {computeToolchainFingerprint} = require('./evidence-reuse.cjs');
const {runner} = require('./schedule.cjs');

const BASE_SHA = '4ade73a21239ad54ba8d2e887e4186aa1e83f3d2';
const HEAD_SHA = '10070e7ec1ed5e1bb649167b7fc7f75054ec1bbc';
const TREE_SHA = '836eedbc021491d60d8f26e907c56bbd3245d2b4';
const FP = computeToolchainFingerprint();

const edit = (file, overrides = {}) => ({
  status: 'M', paths: [file], fromMode: '100644', toMode: '100644', binary: false, ...overrides,
});

// Measured empirical baseline from GitHub Actions forensic audit (last 100 completed runs, Dec 2026):
// Representative Pre-LEAN smart-ci.yml Fortress run (e.g. PR #702 / main runs).
const MEASURED_PRE_LEAN = {
  sampleWindow: 'last 100 completed CI runs (Dec 2026)',
  registeredTasks: 328,
  activeWorkflows: 35,
  totalRunnerMinLast100: 2572.9,
  smartCiRunnerMinLast100: 2455.1,
  smartCiMedianWallSec: 819, // 13m 39s across 13 successful smart-ci runs in last 100 runs
  smartCiMaxWallSec: 983,    // 16m 23s
  fullRunAvgRunnerMin: 156.6, // ~21-lane full smart-ci run
  fullRunJobs: 23, // plan + core + security + 10 browser + g12-stage + 8 g12-preview + quality
  g12FullSocratesSec: 1734, // 12 shards across 4 lanes
};

// Measured uncached vs warm-cache runner setup durations (seconds) from GitHub Actions ubuntu-24.04.
const SETUP_UNCACHED = {tooling: 38, chromium: 72, webkit: 127, 'chromium-python': 78};
const SETUP_WARM_CACHE = {tooling: 28, chromium: 26, webkit: 42, 'chromium-python': 32};

function taskSeconds(id, plan) {
  if (id === 'socrates-preflight' && Array.isArray(plan.socratesChapters) && plan.socratesChapters.length > 0) {
    // Measured/calibrated per-chapter SOCRATES cost: ~135s per chapter (83-197 routes) vs 1,734s for all 12 chapters.
    return plan.socratesChapters.length * 135;
  }
  return inventoryById.get(id)?.measuredSeconds || 1;
}

function estimatePlanMetrics(plan, {warmCache = true} = {}) {
  const setupMap = warmCache ? SETUP_WARM_CACHE : SETUP_UNCACHED;
  const laneEstimates = plan.lanes.map(lane => {
    const testSec = lane.tests.reduce((sum, id) => sum + taskSeconds(id, plan), 0);
    const prepSec = plan.g12SharedStage && (lane.id === 'g12-preview' || lane.id.startsWith('g12-preview-')) ? 3.5 : 0;
    const setupSec = lane.id === 'g12-stage' ? 24 : (setupMap[lane.setupClass] || 35);
    return {
      id: lane.id,
      setupClass: lane.setupClass,
      tasks: lane.tests.length,
      setupSec,
      testSec: Number((testSec + prepSec).toFixed(1)),
      totalSec: Number((setupSec + testSec + prepSec).toFixed(1)),
    };
  });

  const stageLane = laneEstimates.find(l => l.id === 'g12-stage');
  const stageDelaySec = stageLane ? stageLane.totalSec : 0;
  const peakConcurrency = Math.max(
    laneEstimates.filter(l => !l.id.startsWith('g12-preview')).length,
    laneEstimates.filter(l => l.id !== 'g12-stage' && l.id !== 'security').length,
  );
  const queuePenaltySec = peakConcurrency > 20 ? (peakConcurrency - 20) * 35 : 0;

  const laneFinishSec = laneEstimates.map(l => {
    const startOffset = (l.id === 'g12-preview' || l.id.startsWith('g12-preview-')) ? stageDelaySec : 0;
    return startOffset + l.totalSec;
  });
  const planJobSec = 25;
  const qualityJobSec = 20;
  const criticalPathSec = Math.round(planJobSec + Math.max(0, ...laneFinishSec) + queuePenaltySec + qualityJobSec);
  const setupMin = Number(((laneEstimates.reduce((s, l) => s + l.setupSec, 0)) / 60).toFixed(2));
  const testMin = Number(((laneEstimates.reduce((s, l) => s + l.testSec, 0)) / 60).toFixed(2));
  const runnerMin = Number(((planJobSec + qualityJobSec + laneEstimates.reduce((s, l) => s + l.totalSec, 0)) / 60).toFixed(2));
  const executedTasks = plan.lanes.reduce((s, l) => s + l.tests.length, 0);

  return {
    strategy: plan.strategy,
    selectedTasks: executedTasks,
    excludedTasks: plan.exclusions.length,
    totalJobs: plan.lanes.length + 2, // + plan + quality
    laneJobs: plan.lanes.length,
    browserLanes: plan.lanes.filter(l => l.id.startsWith('browser-')).length,
    g12Lanes: plan.lanes.filter(l => l.id === 'g12-stage' || l.id.startsWith('g12-preview')).length,
    securityIncluded: plan.lanes.some(l => l.id === 'security'),
    socratesChapters: plan.socratesChapters || [],
    peakConcurrency,
    projectedQueueSec: queuePenaltySec,
    setupMin,
    testMin,
    runnerMin,
    criticalPathSec,
    reuseEligible: Boolean(plan.reuseAnalysis?.eligible),
    fallbackActivated: Boolean(plan.classification?.unresolved?.length) || Boolean(plan.fallback),
    laneEstimates,
  };
}

function makeReuseCandidate(changes, readFile) {
  const testedCtx = {sha: HEAD_SHA, runId: '50000000001', attempt: 1, event: 'pull_request', repository: 'vigneswaranmba20-afk/Triggle'};
  const prPlan = createPlan(testedCtx, {baseline: {sha: BASE_SHA, runId: '49999999999', attempt: 1}, history: []}, 'web', {
    diffChanges: () => changes,
    readFile,
    resolveTree: () => TREE_SHA,
    toolchainFingerprint: FP,
    payload: {pull_request: {head: {sha: HEAD_SHA}}},
  });
  const prPlanRaw = JSON.stringify(prPlan, null, 2) + '\n';
  const prPlanHash = createHash('sha256').update(prPlanRaw).digest('hex');
  const stageMeta = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64), fileCount: 1326};
  const lanes = prPlan.lanes.map(lane => ({
    version: 3, id: lane.id, sha: prPlan.sha, treeSha: TREE_SHA, toolchainFingerprint: FP,
    digest, runId: '50000000001', attempt: 1, planHash: prPlanHash, runner,
    setupClass: lane.setupClass, setupMs: 1000, testMs: 1000 + lane.tests.length * 100,
    ...(lane.id === 'g12-stage' ? {stageArtifact: stageMeta} : {}),
    ...(prPlan.g12SharedStage && lane.id.startsWith('g12-preview')
      ? {preparation: {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', ...stageMeta, ms: 100}} : {}),
    ...(!prPlan.g12SharedStage && lane.id.startsWith('g12-preview-')
      ? {preparation: {id: 'g12-staged', mode: 'local-build', outcome: 'passed', ms: 100}} : {}),
    results: lane.tests.map(id => ({id, outcome: 'passed', ms: 100})),
  }));
  const laneNames = prPlan.lanes.map(lane => {
    if (lane.id === 'core') return 'Required tests for selected risk';
    if (lane.id === 'security') return 'Firestore security on major changes';
    if (lane.id === 'g12-stage') return 'Build verified Grade 12 stage artifact';
    if (lane.id === 'g12-preview' || lane.id.startsWith('g12-preview-')) return 'Grade 12 published preview integrity - ' + lane.id;
    return 'Full Chromium/WebKit regression - ' + lane.id;
  });
  const jobs = ['Select required test tier', ...laneNames, 'Triggle quality gate'].map((name, index) => ({
    id: 5000000000100 + index, run_id: 50000000001, run_attempt: 1, head_sha: HEAD_SHA,
    name, status: 'completed', conclusion: 'success',
  }));
  const nowIso = new Date().toISOString();
  return {
    pr: {number: 703, merged_at: nowIso, merge_commit_sha: HEAD_SHA, base: {ref: 'main', repo: {full_name: 'vigneswaranmba20-afk/Triggle'}}, head: {sha: HEAD_SHA, repo: {full_name: 'vigneswaranmba20-afk/Triggle'}}},
    run: {id: 50000000001, run_attempt: 1, event: 'pull_request', status: 'completed', conclusion: 'success', head_sha: HEAD_SHA, path: '.github/workflows/smart-ci.yml', updated_at: nowIso, repository: {full_name: 'vigneswaranmba20-afk/Triggle'}, head_repository: {full_name: 'vigneswaranmba20-afk/Triggle'}},
    jobs,
    prPlanRaw,
    prPlan,
    prHistory: {
      version: 3, graphDigest: prPlan.graphDigest, strategy: prPlan.strategy,
      sha: prPlan.sha, treeSha: TREE_SHA, toolchainFingerprint: FP, digest,
      runId: '50000000001', attempt: 1,
      socratesChapters: prPlan.socratesChapters || [],
      changedSocratesIds: prPlan.changedSocratesIds || [],
      lanes,
    },
  };
}

function runBenchmarks() {
  const prCtx = {sha: HEAD_SHA, runId: '1000', attempt: 1, event: 'pull_request', repository: 'vigneswaranmba20-afk/Triggle'};
  const pushCtx = {sha: HEAD_SHA, runId: '1001', attempt: 1, event: 'push', repository: 'vigneswaranmba20-afk/Triggle'};
  const trusted = {baseline: {sha: BASE_SHA, runId: '49999999999', attempt: 1}, history: []};
  const readGit = (sha, file) => git(['show', sha + ':' + file]).toString('utf8');

  const scenarios = [
    {id: 'Q01', group: 'Quick Edit', name: 'Non-runtime documentation update (docs/PROJECT_HYPERDRIVE.md)', changes: [edit('docs/PROJECT_HYPERDRIVE.md')]},
    {id: 'Q02', group: 'Quick Edit', name: 'Minor standalone page / branding edit (site/privacy.html)', changes: [edit('site/privacy.html')]},
    {id: 'Q03', group: 'Quick Edit', name: 'Isolated cosmetic CSS edit (site/assets/home-studio.css)', changes: [edit('site/assets/home-studio.css')]},
    {id: 'Q04', group: 'Quick Edit', name: 'Service-worker CACHE revision bump only', changes: [edit('site/service-worker.js')], readFile: readGit},
    {id: 'T01', group: 'Targeted', name: 'Grade 10 Ch 2 concept/solution edit', changes: [edit('site/data/g10-ch2-concepts.js'), edit('site/assets/g10-ch2-discovery-labs.js')]},
    {id: 'T02', group: 'Targeted', name: 'Grade 10 Ch 7 mensuration edit', changes: [edit('site/data/g10-ch7-concepts.js')]},
    {id: 'T03', group: 'Targeted', name: 'Grade 12 Ch 6 mathematical solution edit (chapter-scoped SOCRATES)', changes: [edit('development/g12/edition2025/ch6_ex6_1.py')]},
    {id: 'T04', group: 'Targeted', name: 'Grade 12 reader UI edit (PR #702 exact 3-file diff)', changes: [edit('development/g12/web/reader.js'), edit('development/g12/web/reader.css'), edit('development/g12/test_neon_browser.py')]},
    {id: 'T05', group: 'Targeted', name: 'Teacher review portal UI edit (site/assets/teacher-workflow.js)', changes: [edit('site/assets/teacher-workflow.js')]},
    {id: 'F01', group: 'Full', name: 'Shared math rendering engine (site/assets/math-notation.js)', changes: [edit('site/assets/math-notation.js')]},
    {id: 'F02', group: 'Full', name: 'Shared navigation shell (site/assets/app.js)', changes: [edit('site/assets/app.js')]},
    {id: 'F03', group: 'Full', name: 'Firestore security rules (teacher-review/firestore.rules)', changes: [edit('teacher-review/firestore.rules')]},
    {id: 'F04', group: 'Full', name: 'Service-worker semantic modification', changes: [edit('site/service-worker.js')], readFile: sha => sha === BASE_SHA ? "const CACHE='1';a();" : "const CACHE='2';b();"},
    {id: 'F05', group: 'Full', name: 'CI infrastructure update (site/tools/ci/hyperdrive.cjs)', changes: [edit('site/tools/ci/hyperdrive.cjs')]},
  ];

  const rows = scenarios.map(sc => {
    const prPlan = createPlan(prCtx, trusted, 'web', {
      diffChanges: () => sc.changes,
      readFile: sc.readFile,
      resolveTree: () => TREE_SHA,
      toolchainFingerprint: FP,
    });
    const reuseCand = makeReuseCandidate(sc.changes, sc.readFile);
    const postMergePlan = createPlan(pushCtx, trusted, 'web', {
      diffChanges: () => sc.changes,
      readFile: sc.readFile,
      resolveTree: () => TREE_SHA,
      toolchainFingerprint: FP,
      reuseCandidate: reuseCand,
      payload: {ref: 'refs/heads/main', forced: false, before: BASE_SHA, after: HEAD_SHA},
    });

    const prCold = estimatePlanMetrics(prPlan, {warmCache: false});
    const prWarm = estimatePlanMetrics(prPlan, {warmCache: true});
    const postMergeWarm = estimatePlanMetrics(postMergePlan, {warmCache: true});

    const taskReductionPct = Number(((1 - prWarm.selectedTasks / MEASURED_PRE_LEAN.registeredTasks) * 100).toFixed(1));
    const runnerReductionWarmPct = Number(((1 - prWarm.runnerMin / MEASURED_PRE_LEAN.fullRunAvgRunnerMin) * 100).toFixed(1));
    const postMergeRunnerReductionPct = Number(((1 - postMergeWarm.runnerMin / MEASURED_PRE_LEAN.fullRunAvgRunnerMin) * 100).toFixed(1));

    return {
      id: sc.id,
      group: sc.group,
      name: sc.name,
      prCold,
      prWarm,
      postMergeWarm,
      savingsVsFullBaseline: {
        taskReductionPct,
        runnerReductionWarmPct,
        postMergeRunnerReductionPct,
      },
    };
  });

  return {
    generatedFromSha: HEAD_SHA,
    measuredPreLeanBaseline: MEASURED_PRE_LEAN,
    registeredTaskCount: tasks.length,
    auditedInventoryCount: inventory.filter(x => x.audited).length,
    scenarios: rows,
  };
}

if (require.main === module) {
  const report = runBenchmarks();
  if (process.argv.includes('--json')) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(`=== HYPERDRIVE LEAN BENCHMARK SUMMARY (Pre-LEAN Baseline: ${MEASURED_PRE_LEAN.registeredTasks} tasks, ${MEASURED_PRE_LEAN.fullRunJobs} jobs, ~${MEASURED_PRE_LEAN.fullRunAvgRunnerMin}m/run, median wall ${(MEASURED_PRE_LEAN.smartCiMedianWallSec / 60).toFixed(1)}m) ===`);
    for (const s of report.scenarios) {
      console.log(
        `${s.id.padEnd(4)} | ${s.prWarm.strategy.padEnd(10)} | tasks ${String(s.prWarm.selectedTasks).padStart(3)} (-${String(s.savingsVsFullBaseline.taskReductionPct).padStart(5)}%) | jobs ${String(s.prWarm.totalJobs).padStart(2)} | sec:${s.prWarm.securityIncluded ? 'Y' : 'N'} | PR warm ${s.prWarm.runnerMin.toFixed(1).padStart(5)}m (wall ${(s.prWarm.criticalPathSec / 60).toFixed(1).padStart(4)}m) | post-merge reuse ${s.postMergeWarm.runnerMin.toFixed(1).padStart(4)}m (${s.postMergeWarm.totalJobs} jobs, wall ${(s.postMergeWarm.criticalPathSec / 60).toFixed(1).padStart(4)}m) | ${s.name}`,
      );
    }
  }
}

module.exports = {runBenchmarks, MEASURED_PRE_LEAN};
