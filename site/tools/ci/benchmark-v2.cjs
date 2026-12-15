'use strict';

// HYPERDRIVE V2.0 Reproducible Before-and-After Benchmark Runner.
// Compares HYPERDRIVE V1 (baseline measured on production runs 49444551890 & 49448613881)
// against HYPERDRIVE V2.0 (shadow mode and enforced mode, plus verified post-merge reuse)
// across all 12 benchmark scenarios required by PROJECT HYPERDRIVE V2.0 Section 14.
// Clearly separates measured empirical timings from projected savings.

const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {tasks, root, digest} = require('./registry.cjs');
const {inventory, inventoryById} = require('./inventory.cjs');
const {diff, git} = require('./change-plan.cjs');
const {createPlan, expectedJobs} = require('./hyperdrive.cjs');
const {computeToolchainFingerprint} = require('./evidence-reuse.cjs');
const {runner} = require('./schedule.cjs');
const calibrated = require('./turbo-baseline.json');

const BASE_SHA = '4ade73a21239ad54ba8d2e887e4186aa1e83f3d2';
const HEAD_SHA = '10070e7ec1ed5e1bb649167b7fc7f75054ec1bbc';
const TREE_SHA = '836eedbc021491d60d8f26e907c56bbd3245d2b4';
const FP = computeToolchainFingerprint();

const edit = (file, overrides = {}) => ({
  status: 'M', paths: [file], fromMode: '100644', toMode: '100644', binary: false, ...overrides,
});

// Measured empirical baseline from verified AURORA production runs:
// PR #682 run 49444551890 and Main push run 49448613881.
const MEASURED_V1_AURORA = {
  prRunId: 49444551890,
  mainRunId: 49448613881,
  cloudflareRunId: 49452306446,
  registeredTasks: 419,
  executedTasks: 417,
  totalJobs: 29, // plan + core + security + 10 browser + 15 g12-preview + quality (excluding skipped android & publish on PR; 30 active on main)
  activeLaneJobs: 27, // core + security + 10 browser + 15 g12-preview
  browserLanes: 10,
  g12Lanes: 15,
  g12StageBuilds: 15,
  prSetupMin: 34.44,
  prTestMin: 167.47,
  prJobMin: 204.75,
  prQueueMin: 33.73,
  prMaxQueueSec: 308,
  prWallClockSec: 1296, // 21m 36s from plan completion (02:12:00Z) to quality gate completion (02:33:36Z); 22m 51s total run
  mainSetupMin: 35.90,
  mainTestMin: 168.08,
  mainJobMin: 207.18,
  mainQueueMin: 26.52,
  mainMaxQueueSec: 236,
  mainWallClockSec: 1599, // 26m 39s total run (02:39:51Z -> 03:06:30Z)
  g12Student2JobSec: 1244, // 20m 44s on main
};

// Measured uncached setup durations (seconds) from run 49448613881,
// plus conservative projected warm-cache setup durations with Playwright + pip cache.
const SETUP_UNCACHED = {tooling: 38, chromium: 72, webkit: 127, 'chromium-python': 78};
const SETUP_WARM_CACHE = {tooling: 32, chromium: 28, webkit: 42, 'chromium-python': 34};

function estimatePlanMetrics(plan, {warmCache = false} = {}) {
  const setupMap = warmCache ? SETUP_WARM_CACHE : SETUP_UNCACHED;
  const laneEstimates = plan.lanes.map(lane => {
    const testSec = lane.tests.reduce((sum, id) => sum + (inventoryById.get(id)?.measuredSeconds || 1), 0);
    // Downstream shared-stage G12 lanes add ~3.0s verified unpack (measured locally: 2.98s).
    const prepSec = plan.g12SharedStage && (lane.id === 'g12-preview' || lane.id.startsWith('g12-preview-')) ? 3.5 : 0;
    const setupSec = lane.id === 'g12-stage' ? 24 : (setupMap[lane.setupClass] || 40);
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
  const wave1Concurrency = laneEstimates.filter(l => !l.id.startsWith('g12-preview')).length;
  const g12PreviewCount = laneEstimates.filter(l => l.id === 'g12-preview' || l.id.startsWith('g12-preview-')).length;
  const peakConcurrency = Math.max(wave1Concurrency, laneEstimates.filter(l => l.id !== 'g12-stage' && l.id !== 'security').length);
  // Queue penalty model: GitHub hosted pool = 20 concurrent jobs. Exceeding 20 incurs queueing.
  const queuePenaltySec = peakConcurrency > 20 ? (peakConcurrency - 20) * 35 : 0;

  const laneFinishSec = laneEstimates.map(l => {
    const startOffset = (l.id === 'g12-preview' || l.id.startsWith('g12-preview-')) ? stageDelaySec : 0;
    return startOffset + l.totalSec;
  });
  const planJobSec = 35;
  const qualityJobSec = 25;
  const criticalPathSec = Math.round(planJobSec + Math.max(0, ...laneFinishSec) + queuePenaltySec + qualityJobSec);
  const setupMin = Number(((laneEstimates.reduce((s, l) => s + l.setupSec, 0)) / 60).toFixed(2));
  const testMin = Number(((laneEstimates.reduce((s, l) => s + l.testSec, 0)) / 60).toFixed(2));
  const runnerMin = Number(((planJobSec + qualityJobSec + laneEstimates.reduce((s, l) => s + l.totalSec, 0)) / 60).toFixed(2));
  const executedTasks = plan.lanes.reduce((s, l) => s + l.tests.length, 0);
  const g12StageBuilds = plan.g12SharedStage ? 1 : (plan.lanes.some(l => l.tests.includes('g12-staged')) ? 1 : 0);

  return {
    strategy: plan.strategy,
    tier: plan.v2.tier,
    selectedTasks: executedTasks,
    excludedTasks: plan.exclusions.length,
    totalJobs: plan.lanes.length + 2, // + plan + quality
    laneJobs: plan.lanes.length,
    browserLanes: plan.lanes.filter(l => l.id.startsWith('browser-')).length,
    g12Lanes: plan.lanes.filter(l => l.id === 'g12-stage' || l.id.startsWith('g12-preview')).length,
    g12StageBuilds,
    peakConcurrency,
    projectedQueueSec: queuePenaltySec,
    setupMin,
    testMin,
    runnerMin,
    criticalPathSec,
    reuseEligible: Boolean(plan.reuseAnalysis?.eligible),
    fallbackActivated: plan.v2.unresolved.length > 0 || Boolean(plan.fallback),
    laneEstimates,
  };
}

function makeReuseCandidate(changes, readFile) {
  const testedCtx = {sha: HEAD_SHA, runId: '49444551890', attempt: 1, event: 'pull_request', repository: 'vigneswaranmba20-afk/Triggle'};
  const prPlan = createPlan(testedCtx, {baseline: {sha: BASE_SHA, runId: '49421356010', attempt: 1}, history: []}, 'web', {
    diffChanges: () => changes,
    readFile,
    resolveTree: () => TREE_SHA,
    toolchainFingerprint: FP,
    v2Mode: 'enforce',
    payload: {pull_request: {head: {sha: HEAD_SHA}}},
  });
  const prPlanRaw = JSON.stringify(prPlan, null, 2) + '\n';
  const prPlanHash = createHash('sha256').update(prPlanRaw).digest('hex');
  const stageMeta = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64), fileCount: 1326};
  const lanes = prPlan.lanes.map(lane => ({
    version: 2, id: lane.id, sha: prPlan.sha, treeSha: TREE_SHA, toolchainFingerprint: FP,
    digest, runId: '49444551890', attempt: 1, planHash: prPlanHash, runner,
    setupClass: lane.setupClass, setupMs: 1000, testMs: 1000 + lane.tests.length * 100,
    ...(lane.id === 'g12-stage' ? {stageArtifact: stageMeta} : {}),
    ...(prPlan.g12SharedStage && lane.id.startsWith('g12-preview')
      ? {preparation: {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', ...stageMeta, ms: 100}} : {}),
    results: lane.tests.map(id => ({id, outcome: 'passed', ms: 100})),
  }));
  const laneNames = prPlan.lanes.map(lane => {
    if (lane.id === 'core') return 'Required tests for selected risk';
    if (lane.id === 'security') return 'Firestore security on major changes';
    if (lane.id === 'g12-stage') return 'Build verified Grade 12 stage artifact';
    if (lane.id.startsWith('g12-preview')) return 'Grade 12 published preview integrity - ' + lane.id;
    return 'Full Chromium/WebKit regression - ' + lane.id;
  });
  const jobs = ['Select required test tier', ...laneNames, 'Triggle quality gate'].map((name, index) => ({
    id: 4944455189000 + index, run_id: 49444551890, run_attempt: 1, head_sha: HEAD_SHA,
    name, status: 'completed', conclusion: 'success',
  }));
  const nowIso = new Date().toISOString();
  return {
    pr: {number: 682, merged_at: nowIso, merge_commit_sha: HEAD_SHA, base: {ref: 'main', repo: {full_name: 'vigneswaranmba20-afk/Triggle'}}, head: {sha: HEAD_SHA, repo: {full_name: 'vigneswaranmba20-afk/Triggle'}}},
    run: {id: 49444551890, run_attempt: 1, event: 'pull_request', status: 'completed', conclusion: 'success', head_sha: HEAD_SHA, path: '.github/workflows/smart-ci.yml', updated_at: nowIso, repository: {full_name: 'vigneswaranmba20-afk/Triggle'}, head_repository: {full_name: 'vigneswaranmba20-afk/Triggle'}},
    jobs,
    prPlanRaw,
    prPlan,
    prHistory: {version: 2, graphDigest: prPlan.graphDigest, v2Mode: prPlan.v2Mode, strategy: prPlan.strategy, sha: prPlan.sha, treeSha: TREE_SHA, toolchainFingerprint: FP, digest, runId: '49444551890', attempt: 1, lanes},
  };
}

function runBenchmarks() {
  const prCtx = {sha: HEAD_SHA, runId: '1000', attempt: 1, event: 'pull_request', repository: 'vigneswaranmba20-afk/Triggle'};
  const pushCtx = {sha: HEAD_SHA, runId: '1001', attempt: 1, event: 'push', repository: 'vigneswaranmba20-afk/Triggle'};
  const trusted = {baseline: {sha: BASE_SHA, runId: '49421356010', attempt: 1}, history: []};
  const readGit = (sha, file) => git(['show', sha + ':' + file]).toString('utf8');

  const auroraDiff = diff(BASE_SHA, HEAD_SHA);
  const scenarios = [
    {id: 'S01', name: 'Documentation-only update', changes: [edit('docs/PROJECT_HYPERDRIVE.md')]},
    {id: 'S02', name: 'Minor UI label / standalone page correction', changes: [edit('site/privacy.html')]},
    {id: 'S03a', name: 'Grade 9 Sets concept redesign (isolated chapter)', changes: [edit('site/assets/set-language-journey.js'), edit('site/data/set-language-path.js')]},
    {id: 'S03b', name: 'Grade 9 Sets PR #682 actual 18-file diff (incl. shared harness & G12-copied socrates-study.js)', changes: auroraDiff, readFile: readGit},
    {id: 'S04', name: 'Grade 9 Real Numbers concept redesign (isolated chapter)', changes: [edit('site/assets/real-numbers-journey.js'), edit('site/data/real-numbers/g9-ch2-concepts.js')]},
    {id: 'S05', name: 'Grade 10 chapter-specific content update (Ch 2)', changes: [edit('site/data/g10-ch2-concepts.js'), edit('site/assets/g10-ch2-discovery-labs.js')]},
    {id: 'S06', name: 'Grade 12 mathematical solution correction (Ch 6)', changes: [edit('development/g12/edition2025/ch6_ex6_1.py')]},
    {id: 'S07', name: 'Shared navigation modification (site/assets/app.js)', changes: [edit('site/assets/app.js')]},
    {id: 'S08', name: 'Global CSS modification (site/assets/app.css)', changes: [edit('site/assets/app.css')]},
    {id: 'S09a', name: 'Service-worker CACHE revision bump only', changes: [edit('site/service-worker.js')], readFile: readGit},
    {id: 'S09b', name: 'Service-worker semantic modification', changes: [edit('site/service-worker.js')], readFile: sha => sha === BASE_SHA ? "const CACHE='1';a();" : "const CACHE='2';b();"},
    {id: 'S10', name: 'Security infrastructure update (teacher-review/firestore.rules)', changes: [edit('teacher-review/firestore.rules')]},
    {id: 'S11', name: 'Android-only modification (Gradle + Capacitor)', changes: [edit('android/app/build.gradle'), edit('capacitor.config.json')]},
    {id: 'S12', name: 'Complete release / CI infrastructure update', changes: [edit('site/tools/ci/hyperdrive.cjs')]},
  ];

  const rows = scenarios.map(sc => {
    const v2ShadowPlan = createPlan(prCtx, trusted, 'web', {
      diffChanges: () => sc.changes,
      readFile: sc.readFile,
      resolveTree: () => TREE_SHA,
      toolchainFingerprint: FP,
      v2Mode: 'shadow',
    });
    const v2EnforcePlan = createPlan(prCtx, trusted, 'web', {
      diffChanges: () => sc.changes,
      readFile: sc.readFile,
      resolveTree: () => TREE_SHA,
      toolchainFingerprint: FP,
      v2Mode: 'enforce',
    });
    const reuseCand = makeReuseCandidate(sc.changes, sc.readFile);
    const v2PostMergeReuse = createPlan(pushCtx, trusted, 'web', {
      diffChanges: () => sc.changes,
      readFile: sc.readFile,
      resolveTree: () => TREE_SHA,
      toolchainFingerprint: FP,
      reuseCandidate: reuseCand,
      payload: {ref: 'refs/heads/main', forced: false, before: BASE_SHA, after: HEAD_SHA},
      v2Mode: 'enforce',
    });

    const shadowCold = estimatePlanMetrics(v2ShadowPlan, {warmCache: false});
    const shadowWarm = estimatePlanMetrics(v2ShadowPlan, {warmCache: true});
    const enforceCold = estimatePlanMetrics(v2EnforcePlan, {warmCache: false});
    const enforceWarm = estimatePlanMetrics(v2EnforcePlan, {warmCache: true});
    const postMergeWarm = estimatePlanMetrics(v2PostMergeReuse, {warmCache: true});

    const taskReductionPct = Number(((1 - enforceCold.selectedTasks / MEASURED_V1_AURORA.executedTasks) * 100).toFixed(1));
    const runnerReductionColdPct = Number(((1 - enforceCold.runnerMin / MEASURED_V1_AURORA.prJobMin) * 100).toFixed(1));
    const runnerReductionWarmPct = Number(((1 - enforceWarm.runnerMin / MEASURED_V1_AURORA.prJobMin) * 100).toFixed(1));

    return {
      id: sc.id,
      name: sc.name,
      v1: {
        tier: v2ShadowPlan.projection.tier,
        tasks: MEASURED_V1_AURORA.executedTasks,
        totalJobs: MEASURED_V1_AURORA.totalJobs,
        g12StageBuilds: MEASURED_V1_AURORA.g12StageBuilds,
        runnerMin: MEASURED_V1_AURORA.prJobMin,
        criticalPathSec: MEASURED_V1_AURORA.prWallClockSec,
      },
      v2ShadowCold: shadowCold,
      v2ShadowWarm: shadowWarm,
      v2EnforceCold: enforceCold,
      v2EnforceWarm: enforceWarm,
      v2PostMergeReuseWarm: postMergeWarm,
      savings: {
        taskReductionPct,
        runnerReductionColdPct,
        runnerReductionWarmPct,
        postMergeRunnerReductionPct: Number(((1 - postMergeWarm.runnerMin / MEASURED_V1_AURORA.mainJobMin) * 100).toFixed(1)),
      },
    };
  });

  return {
    generatedFromSha: HEAD_SHA,
    measuredBaseline: MEASURED_V1_AURORA,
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
    console.log('=== HYPERDRIVE V2.0 BENCHMARK SUMMARY (V1 Baseline: 417 tasks, 29 jobs, 204.8m PR / 207.2m Main, 21m36s PR / 26m39s Main) ===');
    for (const s of report.scenarios) {
      console.log(
        `${s.id.padEnd(4)} | ${s.v2EnforceCold.tier.padEnd(11)} | tasks ${String(s.v2EnforceCold.selectedTasks).padStart(3)} (-${String(s.savings.taskReductionPct).padStart(5)}%) | jobs ${String(s.v2EnforceCold.totalJobs).padStart(2)} (G12 builds: ${s.v2EnforceCold.g12StageBuilds}) | PR cold/warm ${s.v2EnforceCold.runnerMin.toFixed(1).padStart(5)}m/${s.v2EnforceWarm.runnerMin.toFixed(1).padStart(5)}m | wall ${(s.v2EnforceWarm.criticalPathSec/60).toFixed(1).padStart(4)}m | post-merge reuse ${s.v2PostMergeReuseWarm.runnerMin.toFixed(1).padStart(4)}m (${s.v2PostMergeReuseWarm.totalJobs} jobs) | ${s.name}`
      );
    }
  }
}

module.exports = {runBenchmarks, MEASURED_V1_AURORA};
