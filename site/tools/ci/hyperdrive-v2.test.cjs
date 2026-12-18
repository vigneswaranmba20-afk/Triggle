'use strict';

// HYPERDRIVE V2.0 Automated Scheduler, Shadow Mode, Evidence Reuse,
// G12 Shared Stage Manifest, and 20-Scenario Failure-Injection Test Suite.

const assert = require('node:assert/strict');
const {test} = require('node:test');
const {createHash} = require('node:crypto');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const {tasks, digest, root} = require('./registry.cjs');
const {inventory, inventoryById} = require('./inventory.cjs');
const {classifyV2, indexCacheQueryOnly, serviceWorkerCacheRevisionOnly} = require('./dependency-graph.cjs');
const {computeToolchainFingerprint, evaluateReuseCandidate, ALWAYS_FRESH_ON_MAIN} = require('./evidence-reuse.cjs');
const {createPlan, expectedJobs, selectBase, verifyEvidence, verifyPlan, verifyTargetedDiff, verifyGateProvenance} = require('./hyperdrive.cjs');
const {schedule, scheduleG12Lanes, runner} = require('./schedule.cjs');

const BASE_SHA = '2'.repeat(40);
const CAND_SHA = '1'.repeat(40);
const PR_HEAD_SHA = '3'.repeat(40);
const PR_MERGE_SHA = '4'.repeat(40);
const TREE_SHA = '5'.repeat(40);
const FP = computeToolchainFingerprint();

const edit = (file, overrides = {}) => ({
  status: 'M', paths: [file], fromMode: '100644', toMode: '100644', binary: false, ...overrides,
});

const prCtx = {sha: CAND_SHA, runId: '100', attempt: 1, event: 'pull_request', repository: 'vigneswaranmba20-afk/Triggle'};
const pushCtx = {sha: CAND_SHA, runId: '101', attempt: 1, event: 'push', repository: 'vigneswaranmba20-afk/Triggle'};
const pushPayload = {ref: 'refs/heads/main', forced: false, before: BASE_SHA, after: CAND_SHA};
const trustedBase = {baseline: {sha: BASE_SHA, runId: '99', attempt: 1}, history: []};

function makePrReuseFixture({
  treeSha = TREE_SHA,
  toolchainFingerprint = FP,
  registryDigest = digest,
  repo = 'vigneswaranmba20-afk/Triggle',
  prHeadRepo = 'vigneswaranmba20-afk/Triggle',
  workflowPath = '.github/workflows/smart-ci.yml',
  event = 'pull_request',
  conclusion = 'success',
  completedAt = new Date(Date.now() - 5 * 60 * 1000).toISOString(),
  headSha = PR_HEAD_SHA,
  mergeCommitSha = CAND_SHA,
  prStrategy = 'shadow',
  dropTaskId = null,
  corruptLaneHash = false,
  failedJob = false,
} = {}) {
  const testedCtx = {sha: PR_MERGE_SHA, runId: '500', attempt: 1, event: 'pull_request', repository: repo};
  const prPlan = createPlan(testedCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
    resolveTree: () => treeSha,
    toolchainFingerprint,
    v2Mode: prStrategy === 'shadow' ? 'shadow' : 'enforce',
    payload: {pull_request: {head: {sha: headSha}}},
  });
  prPlan.digest = registryDigest;
  if (prStrategy === 'verified-reuse') prPlan.strategy = 'verified-reuse';
  const prPlanRaw = JSON.stringify(prPlan, null, 2) + '\n';
  const prPlanHash = createHash('sha256').update(prPlanRaw).digest('hex');

  const stageMeta = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64), fileCount: 1400};
  const lanes = prPlan.lanes.map(lane => ({
    version: 2,
    id: lane.id,
    sha: prPlan.sha,
    treeSha,
    toolchainFingerprint,
    digest: registryDigest,
    runId: '500',
    attempt: 1,
    planHash: corruptLaneHash ? '0'.repeat(64) : prPlanHash,
    runner,
    setupClass: lane.setupClass,
    setupMs: 1000,
    testMs: 1000 + lane.tests.length * 100,
    ...(lane.id === 'g12-stage' ? {stageArtifact: stageMeta} : {}),
    ...(prPlan.g12SharedStage && lane.id.startsWith('g12-preview')
      ? {preparation: {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', ...stageMeta, ms: 100}}
      : {}),
    results: lane.tests.filter(id => id !== dropTaskId).map(id => ({id, outcome: 'passed', ms: 100})),
  }));

  const laneNames = prPlan.lanes.map(lane => {
    if (lane.id === 'core') return 'Required tests for selected risk';
    if (lane.id === 'security') return 'Firestore security on major changes';
    if (lane.id === 'g12-stage') return 'Build verified Grade 12 stage artifact';
    if (lane.id.startsWith('g12-preview')) return 'Grade 12 published preview integrity - ' + lane.id;
    return 'Full Chromium/WebKit regression - ' + lane.id;
  });
  const jobs = ['Select required test tier', ...laneNames, 'Triggle quality gate'].map((name, index) => ({
    id: 50000 + index, run_id: 500, run_attempt: 1, head_sha: headSha,
    name, status: 'completed', conclusion: name === 'Triggle quality gate' && failedJob ? 'failure' : 'success',
  }));

  return {
    pr: {
      number: 700,
      merged_at: completedAt,
      merge_commit_sha: mergeCommitSha,
      base: {ref: 'main', repo: {full_name: repo}},
      head: {sha: PR_HEAD_SHA, repo: {full_name: prHeadRepo}},
    },
    run: {
      id: 500,
      run_attempt: 1,
      event,
      status: 'completed',
      conclusion,
      head_sha: headSha,
      path: workflowPath,
      updated_at: completedAt,
      repository: {full_name: repo},
      head_repository: {full_name: prHeadRepo},
    },
    jobs,
    prPlanRaw,
    prPlan,
    prHistory: {
      version: 2,
      graphDigest: prPlan.graphDigest,
      v2Mode: prPlan.v2Mode,
      strategy: prPlan.strategy,
      sha: prPlan.sha,
      treeSha,
      toolchainFingerprint,
      digest: registryDigest,
      runId: '500',
      attempt: 1,
      lanes,
    },
  };
}

test('Inventory: 100% of registered tasks are audited with all 10 required metadata fields', () => {
  assert.equal(inventory.length, tasks.length);
  assert.equal(inventory.filter(e => !e.audited).length, 0);
  for (const entry of inventory) {
    assert(typeof entry.id === 'string' && entry.id.length > 0);
    assert(typeof entry.purpose === 'string' && entry.purpose.length > 10);
    assert(Number.isFinite(entry.measuredSeconds) && entry.measuredSeconds > 0);
    assert(typeof entry.environment === 'string' && entry.environment.length > 0);
    assert(Array.isArray(entry.directDeps) && entry.directDeps.length > 0);
    assert(Array.isArray(entry.transitiveDeps));
    assert(Array.isArray(entry.gradeCoverage));
    assert(Array.isArray(entry.chapterCoverage));
    assert(Array.isArray(entry.sharedCoverage));
    assert(typeof entry.securityRelevant === 'boolean');
    assert(typeof entry.mathRelevant === 'boolean');
    assert(typeof entry.reuseEligible === 'boolean');
  }
  assert.equal(inventoryById.get('pages-staged').reuseEligible, false);
});

test('Scheduler V2 fix: history ingestion accepts 27-lane full runs and balances 3 G12 student + 4 SOCRATES lanes', () => {
  const browser = tasks.filter(t => t.group === 'browser');
  const g12 = tasks.filter(t => t.group === 'g12-preview' && t.id !== 'socrates-preflight');
  const initialBrowser = schedule(browser, []);
  const initialG12 = scheduleG12Lanes(g12, 'shadow', []);
  assert.equal(initialG12.sharedStage, true);
  assert.equal(initialG12.lanes.filter(l => l.id.startsWith('g12-preview-student')).length, 3);
  assert.equal(initialG12.lanes.filter(l => l.id.startsWith('g12-preview-socrates-')).length, 4);

  // Build a synthetic 27-lane history record (previously discarded by V1's maxLanes + 6 = 16 cap).
  const fullLanes = [
    {id: 'core', runner, setupClass: 'tooling', setupMs: 30000, results: [{id: 'node site/tools/check_site.cjs', outcome: 'passed', ms: 500}]},
    {id: 'security', runner, setupClass: 'tooling', setupMs: 30000, results: [{id: 'npm run test:security', outcome: 'passed', ms: 10000}]},
    ...Array.from({length: 15}, (_, i) => ({
      id: i === 0 ? 'g12-preview' : 'g12-preview-extra-' + i,
      runner, setupClass: 'chromium-python', setupMs: 60000, results: [{id: 'g12-staged', outcome: 'passed', ms: 8000}],
    })),
    ...initialBrowser.lanes.map(lane => ({
      id: lane.id, runner, setupClass: lane.setupClass, setupMs: 12000,
      results: lane.tests.map(id => ({id, outcome: 'passed', ms: 18000})),
    })),
  ];
  assert(fullLanes.length === 27);
  const hist = [{sha: CAND_SHA, runId: '888', attempt: 1, metrics: {version: 1, sha: CAND_SHA, digest, runId: '888', attempt: 1, lanes: fullLanes}}];
  const rescheduled = schedule(browser, hist);
  assert.notDeepEqual(rescheduled, initialBrowser, '27-lane history must actively inform scheduling');
});

test('Shadow Mode & Force-Full Override: shadow mode never bypasses authoritative V1 inventory and forceFull overrides enforce', () => {
  const changes = [edit('site/data/g10-ch2-concepts.js')];
  const shadowPlan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => changes,
    resolveTree: () => TREE_SHA,
    v2Mode: 'shadow',
  });
  assert.equal(shadowPlan.v2Mode, 'shadow');
  assert.equal(shadowPlan.strategy, 'shadow');
  assert.equal(shadowPlan.v2.tier, 'Precision');
  assert.equal(shadowPlan.shadowComparison.proposedStrategy, 'v2-precision');
  assert(shadowPlan.shadowComparison.authoritativeCount > 300);
  assert(shadowPlan.shadowComparison.proposedCount < 120);
  assert(shadowPlan.shadowComparison.wouldExcludeCount > 200);
  assert.deepEqual(verifyPlan(shadowPlan, prCtx, {v2Mode: 'shadow'}), shadowPlan);

  const enforcePlan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => changes,
    resolveTree: () => TREE_SHA,
    v2Mode: 'enforce',
  });
  assert.equal(enforcePlan.strategy, 'v2-precision');
  assert.equal(enforcePlan.g12SharedStage, false);
  assert.equal(expectedJobs(enforcePlan)['g12-preview'], 'skipped');
  assert.equal(expectedJobs(enforcePlan)['g12-stage'], 'skipped');
  assert.deepEqual(verifyPlan(enforcePlan, prCtx, {v2Mode: 'enforce'}), enforcePlan);
  assert.throws(() => verifyPlan(enforcePlan, prCtx, {v2Mode: 'shadow'}), /trusted workflow policy/);
  assert.throws(() => verifyPlan(shadowPlan, prCtx, {v2Mode: 'enforce'}), /trusted workflow policy/);

  // Instant kill-switch HYPERDRIVE_FORCE_FULL=true must override enforce mode back to full shadow/Fortress.
  const forcedPlan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => changes,
    resolveTree: () => TREE_SHA,
    v2Mode: 'enforce',
    forceFull: true,
  });
  assert.equal(forcedPlan.strategy, 'shadow');
  assert(forcedPlan.lanes.flatMap(l => l.tests).length > 300);
  assert.throws(() => verifyPlan(enforcePlan, prCtx, {v2Mode: 'enforce', forceFull: true}));
});

// ============================================================================
// SECTION 12 — ALL 20 MANDATORY FAILURE-INJECTION & ADVERSARIAL SCENARIOS
// ============================================================================

test('FI-01: Grade 10 concept mathematics triggers complete G10 chapter, math, DiagramGuard Chromium+WebKit, and SOCRATES WebKit coverage', () => {
  const plan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js'), edit('site/assets/g10-ch2-discovery-labs.js')],
    resolveTree: () => TREE_SHA,
    v2Mode: 'enforce',
  });
  assert.equal(plan.v2.tier, 'Precision');
  const executed = new Set(plan.lanes.flatMap(l => l.tests));
  for (const must of [
    'node site/tools/test_g10_ch2_discovery.cjs',
    'node site/tools/test_g10_ch2_concept_quality.cjs',
    'node site/tools/test_g10_ch2_typography_browser.cjs',
    'node site/tools/test_chroma_browser.cjs',
    'pages-staged',
    'npm run test:security',
  ]) assert(executed.has(must), 'Missing required G10 Ch2 check: ' + must);
  assert(!executed.has('node site/tools/test_g10_ch7_ex75_browser.cjs'));
  assert(!plan.lanes.some(l => l.id.startsWith('g12-preview')));
});

test('FI-02: Grade 10 mathematical solutions trigger chapter math, browser, KaTeX, SOCRATES WebKit, and Pages checks', () => {
  const plan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/textbook-exercises/g10-ch7-ex7-5.js')],
    resolveTree: () => TREE_SHA,
    v2Mode: 'enforce',
  });
  assert.equal(plan.v2.tier, 'Precision');
  const executed = new Set(plan.lanes.flatMap(l => l.tests));
  for (const must of [
    'node site/tools/test_g10_ch7_ex75.cjs',
    'node site/tools/test_g10_ch7_ex75_browser.cjs',
    'node site/tools/test_g10_ch7_concepts_browser.cjs',
    'node site/tools/test_chatgpt_math_g10_browser.cjs',
    'node site/tools/test_g10_socrates_visuals_browser.cjs --webkit',
    'node site/tools/test_g10_independent_practice_browser.cjs --webkit',
    'pages-staged',
    'npm run test:security',
  ]) assert(executed.has(must), 'Missing required G10 Ch7 check: ' + must);
  assert(!executed.has('node site/tools/test_g10_ch2_discovery.cjs'));
});

test('FI-03: Grade 12 question content triggers chapter SymPy math, browser, INFINITY WebKit, SOCRATES shards, auth, offline, and shared stage', () => {
  const plan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('development/g12/edition2025/ch6_ex6_1.py')],
    resolveTree: () => TREE_SHA,
    v2Mode: 'enforce',
  });
  assert.equal(plan.v2.tier, 'Precision');
  assert.equal(plan.g12SharedStage, true);
  const executed = new Set(plan.lanes.flatMap(l => l.tests));
  for (const must of [
    'python development/g12/test_ch6_ex6_1.py',
    'python development/g12/test_ch6_browser.py "$G12_STAGE"/site/g12-preview',
    'python development/g12/audit_sources.py',
    'python development/g12/test_cache.py "$G12_STAGE"/site/g12-preview',
    'node development/g12/test_auth_security.mjs "$G12_STAGE"',
    'python development/g12/infinity/test_content.py',
    'bash site/tools/ci/tasks.sh infinity-webkit',
    'socrates-preflight-1',
    'g12-staged',
    'pages-staged',
    'npm run test:security',
  ]) assert(executed.has(must), 'Missing required G12 Ch6 check: ' + must);
  assert(!executed.has('python development/g12/test_ch10_browser.py "$G12_STAGE"/site/g12-preview'));
  assert(!executed.has('node site/tools/test_g10_ch2_discovery.cjs'));
});

test('FI-04: Tamil rendering changes trigger bilingual Tamil sweeps and cross-grade font validation', () => {
  const ch2Ta = classifyV2([edit('site/data/textbook-exercises/g10-ch2-ex2-2-ta.js')]);
  assert.equal(ch2Ta.tier, 'Precision');
  assert(ch2Ta.ids.includes('node site/tools/test_g10_ch2_ex2_2_release.cjs'));
  assert(ch2Ta.ids.includes('node site/tools/test_g10_ch2_typography_browser.cjs'));

  const sharedFont = classifyV2([edit('site/assets/vendor/noto-sans-tamil/tamil.woff2')]);
  assert.equal(sharedFont.tier, 'Integration');
  assert(sharedFont.hasG12, 'Noto Sans Tamil font is copied into Grade 12 builds and must trigger G12 checks');
  assert(sharedFont.ids.includes('node site/tools/test_g10_ch2_typography_browser.cjs'));
  assert(sharedFont.ids.includes('bash site/tools/ci/tasks.sh infinity-webkit'));
});

test('FI-05: Shared CSS accessibility changes trigger CHROMA contrast, Zen parity, DiagramGuard Chromium+WebKit, and typography checks', () => {
  const res = classifyV2([edit('site/assets/zen-reader.css')]);
  assert.equal(res.tier, 'Integration');
  for (const must of [
    'node site/tools/test_chroma_browser.cjs',
    'node site/tools/test_zen_study_parity_browser.cjs',
    'node site/tools/test_diagramguard_browser.cjs',
    'node site/tools/test_diagramguard_browser.cjs --webkit',
    'node site/tools/test_g10_ch2_typography_browser.cjs',
    'pages-staged',
  ]) assert(res.ids.includes(must), 'Missing CSS accessibility check: ' + must);
});

test('FI-06: Broken navigation changes (app.js / chapter-hub.js) trigger full navigation, history, dialog, and home-entry checks', () => {
  const res = classifyV2([edit('site/assets/app.js')]);
  assert.equal(res.tier, 'Integration');
  for (const must of [
    'node site/tools/test_question_navigation.cjs',
    'node site/tools/test_back_to_chapters.cjs',
    'node site/tools/test_curriculum_ui.cjs',
    'node site/tools/test_exercise_direct_browser.cjs',
    'node site/tools/test_selection_dialogs_browser.cjs',
    'python development/g12/test_home_entry.py "$G12_STAGE"',
    'node site/tools/test_cloudflare_release_browser.cjs --local "$G12_STAGE"',
    'pages-staged',
  ]) assert(res.ids.includes(must), 'Missing navigation check: ' + must);
});

test('FI-07: Offline-cache regressions escalate semantic SW edits to Fortress while allowing proven CACHE revision bumps', () => {
  const revOnly = classifyV2([edit('site/service-worker.js')], {
    base: BASE_SHA, candidate: CAND_SHA,
    readFile: sha => sha === BASE_SHA ? "const CACHE='v1';\nconst CORE=['./index.html'];\n" : "const CACHE='v2';\nconst CORE=['./index.html'];\n",
  });
  assert.equal(revOnly.tier, 'Precision');
  assert(revOnly.ids.includes('pages-staged'));
  assert(revOnly.ids.includes('node site/tools/test_launchguard_migration_browser.cjs'));

  const semantic = classifyV2([edit('site/service-worker.js')], {
    base: BASE_SHA, candidate: CAND_SHA,
    readFile: sha => sha === BASE_SHA ? "const CACHE='v1';\nself.addEventListener('fetch',a);\n" : "const CACHE='v2';\nself.addEventListener('fetch',b);\n",
  });
  assert.equal(semantic.tier, 'Fortress');
  assert.equal(classifyV2([edit('site/tools/student_service_worker.js')]).tier, 'Fortress');
  assert.equal(classifyV2([edit('development/g12/service-worker.template')]).tier, 'Fortress');
  assert(serviceWorkerCacheRevisionOnly("const CACHE='a';\nx=1;", "const CACHE='b';\nx=1;"));
  assert(!serviceWorkerCacheRevisionOnly("const CACHE='a';\nx=1;", "const CACHE='b';\nx=2;"));
});

test('FI-08: Incorrect curriculum fingerprints trigger test_project_status.cjs or full Fortress on curriculum.js', () => {
  const statusOnly = classifyV2([edit('site/data/project-status.json')]);
  assert.equal(statusOnly.tier, 'Express');
  assert(statusOnly.ids.includes('node site/tools/test_project_status.cjs'));

  const indexQueryOnly = classifyV2([edit('site/index.html')], {
    base: BASE_SHA, candidate: CAND_SHA,
    readFile: sha => sha === BASE_SHA ? '<script src="./assets/a.js?v=1"></script>' : '<script src="./assets/a.js?v=2"></script>',
  });
  assert.equal(indexQueryOnly.tier, 'Precision');
  assert(indexQueryOnly.ids.includes('node site/tools/test_project_status.cjs'));
  assert(indexCacheQueryOnly('<link rel="stylesheet" href="./assets/a.css?v=1">', '<link rel="stylesheet" href="./assets/a.css?v=2">'));
  assert(!indexCacheQueryOnly('<script src="./assets/a.js?v=1"></script>', '<script src="./assets/b.js?v=2"></script>'));

  assert.equal(classifyV2([edit('site/data/curriculum.js')]).tier, 'Fortress');
  assert.equal(classifyV2([edit('site/data/problem-difficulty.js')]).tier, 'Fortress');
});

test('FI-09: Browser rendering failures (DiagramGuard/KaTeX) preserve Chromium+WebKit and gate rejects failed browser tasks', () => {
  const dg = classifyV2([edit('site/assets/diagramguard.js')]);
  assert.equal(dg.tier, 'Integration');
  assert(dg.ids.includes('node site/tools/test_diagramguard_browser.cjs'));
  assert(dg.ids.includes('node site/tools/test_diagramguard_browser.cjs --webkit'));

  const plan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/assets/diagramguard.js')],
    resolveTree: () => TREE_SHA,
    v2Mode: 'enforce',
  });
  const evidence = plan.lanes.map(lane => ({
    version: 2, id: lane.id, sha: CAND_SHA, digest, runId: '100', attempt: 1, planHash: 'h',
    runner, setupClass: lane.setupClass, setupMs: 1, testMs: 2,
    results: lane.tests.map(id => ({id, outcome: id.includes('diagramguard') ? 'failed' : 'passed', ms: 1})),
  }));
  assert.throws(() => verifyEvidence(plan, 'h', evidence, expectedJobs(plan)));
});

test('FI-10: Security regressions always escalate to Fortress and G12 stage manifest rejects leaked secrets and teacher data', () => {
  for (const file of [
    'teacher-review/firestore.rules',
    'development/g12/cloudflare_worker.js',
    'development/g12/production.env',
    'development/g12/test_auth_security.mjs',
    'site/teacher-review.html',
    'site/data/video-lessons.json',
  ]) {
    const res = classifyV2([edit(file)]);
    assert.equal(res.tier, 'Fortress', 'Security-sensitive file must trigger Fortress: ' + file);
    assert(res.ids.includes('npm run test:security'));
    assert(res.ids.includes('node development/g12/test_auth_security.mjs "$G12_STAGE"'));
    assert(res.ids.includes('node site/tools/test_video_coming_soon.cjs'));
  }

  // Test secret & private teacher-data rejection directly in g12-stage-manifest.py
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hdv2-sec-'));
  try {
    const stage = path.join(tmp, 'stage');
    for (const rel of ['index.html', 'robots.txt', '_worker.js', '_routes.json',
      'site/index.html', 'site/service-worker.js', 'site/g12-preview/index.html',
      'site/g12-preview/questions.json', 'site/g12-preview/reader.js', 'site/g12-preview/sw.js']) {
      fs.mkdirSync(path.dirname(path.join(stage, rel)), {recursive: true});
      fs.writeFileSync(path.join(stage, rel), 'ok\n');
    }
    const headSha = execFileSync('git', ['rev-parse', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim();
    const manifest = path.join(tmp, 'manifest.json');
    const archive = path.join(tmp, 'stage.tar.gz');
    const ph = 'f'.repeat(64);
    // Valid minimal stage packs cleanly
    execFileSync('python3', [path.join(root, 'site/tools/ci/g12-stage-manifest.py'), 'pack', stage, manifest, archive, headSha, '1', '1', ph], {stdio: 'pipe'});

    // Injecting secret fails closed
    fs.writeFileSync(path.join(stage, 'site/g12-preview/secret.js'), 'const t="CLOUDFLARE_API_TOKEN=abc";\n');
    assert.throws(() => execFileSync('python3', [path.join(root, 'site/tools/ci/g12-stage-manifest.py'), 'pack', stage, manifest, archive, headSha, '1', '1', ph], {stdio: 'pipe'}));
    fs.rmSync(path.join(stage, 'site/g12-preview/secret.js'));

    // Injecting private teacher data fails closed
    fs.writeFileSync(path.join(stage, 'site/g12-preview/dump.json'), '{"teacherReviewEvents":[]}\n');
    assert.throws(() => execFileSync('python3', [path.join(root, 'site/tools/ci/g12-stage-manifest.py'), 'pack', stage, manifest, archive, headSha, '1', '1', ph], {stdio: 'pipe'}));
  } finally {
    fs.rmSync(tmp, {recursive: true, force: true});
  }
});

test('FI-11: Missing dependency mappings, deletions, renames, mode changes, and oversized diffs escalate to Fortress', () => {
  for (const changes of [
    [edit('site/assets/brand-new-unmapped.js')],
    [edit('unknown-directory/file.js')],
    [edit('site/data/g10-ch2-concepts.js', {status: 'D', toMode: '000000'})],
    [edit('site/data/g10-ch2-concepts.js', {status: 'R', paths: ['site/data/g10-ch2-concepts.js', 'site/data/renamed.js']})],
    [edit('site/data/g10-ch2-concepts.js', {toMode: '100755'})],
    Array.from({length: 51}, (_, i) => edit('docs/file-' + i + '.md')),
  ]) {
    const res = classifyV2(changes);
    assert.equal(res.tier, 'Fortress');
    assert(res.unresolved.length > 0);
  }
});

test('FI-12: Corrupted test artifacts (corrupted lane hash, tampered G12 archive/manifest) fail closed', () => {
  const badReuse = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    candidateRecord: makePrReuseFixture({corruptLaneHash: true}),
    v2Mode: 'enforce',
  });
  assert.equal(badReuse.eligible, false);
  assert.match(badReuse.reason, /Corrupted or unverified lane record/);

  // Tampered manifest checksum during unpack fails closed
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hdv2-tamper-'));
  try {
    const stage = path.join(tmp, 'stage');
    for (const rel of ['index.html', 'robots.txt', '_worker.js', '_routes.json',
      'site/index.html', 'site/service-worker.js', 'site/g12-preview/index.html',
      'site/g12-preview/questions.json', 'site/g12-preview/reader.js', 'site/g12-preview/sw.js']) {
      fs.mkdirSync(path.dirname(path.join(stage, rel)), {recursive: true});
      fs.writeFileSync(path.join(stage, rel), 'original\n');
    }
    const headSha = execFileSync('git', ['rev-parse', 'HEAD'], {cwd: root, encoding: 'utf8'}).trim();
    const manifest = path.join(tmp, 'manifest.json');
    const archive = path.join(tmp, 'stage.tar.gz');
    const ph = 'c'.repeat(64);
    execFileSync('python3', [path.join(root, 'site/tools/ci/g12-stage-manifest.py'), 'pack', stage, manifest, archive, headSha, '1', '1', ph], {stdio: 'pipe'});
    const m = JSON.parse(fs.readFileSync(manifest, 'utf8'));
    m.files['site/g12-preview/questions.json'] = '0'.repeat(64);
    fs.writeFileSync(manifest, JSON.stringify(m));
    assert.throws(() => execFileSync('python3', [path.join(root, 'site/tools/ci/g12-stage-manifest.py'), 'unpack', archive, path.join(tmp, 'out'), manifest, headSha, '1', '1', ph], {stdio: 'pipe'}));
  } finally {
    fs.rmSync(tmp, {recursive: true, force: true});
  }
});

test('FI-13: Stale evidence (>24h old or mismatched attempt/SHA) is rejected', () => {
  const old = new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString();
  const stale = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    candidateRecord: makePrReuseFixture({completedAt: old}),
    v2Mode: 'enforce',
  });
  assert.equal(stale.eligible, false);
  assert.match(stale.reason, /stale/i);
});

test('FI-14: Changed test definitions always execute the changed test, escalate harness/security test edits, and invalidate reuse', () => {
  const scopedEdit = classifyV2([edit('site/tools/test_g10_ch7_ex75_browser.cjs')]);
  assert.equal(scopedEdit.tier, 'Precision');
  assert(scopedEdit.ids.includes('node site/tools/test_g10_ch7_ex75_browser.cjs'));

  const harnessEdit = classifyV2([edit('site/tools/concept_mobile_qa.cjs')]);
  assert.equal(harnessEdit.tier, 'Fortress');

  const secTestEdit = classifyV2([edit('site/tools/test_teacher_security.cjs')]);
  assert.equal(secTestEdit.tier, 'Fortress');

  const fpChanged = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: 'd'.repeat(64),
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    candidateRecord: makePrReuseFixture({toolchainFingerprint: FP}),
    v2Mode: 'enforce',
  });
  assert.equal(fpChanged.eligible, false);
  assert.match(fpChanged.reason, /fingerprint changed/i);
});

test('FI-15: Missing required test results in PR history or gate evidence fail closed', () => {
  const missingTask = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    candidateRecord: makePrReuseFixture({dropTaskId: 'node site/tools/test_g10_ch2_discovery.cjs'}),
    v2Mode: 'enforce',
  });
  assert.equal(missingTask.eligible, false);
  assert.match(missingTask.reason, /missing planned task result/i);

  const failedGate = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    candidateRecord: makePrReuseFixture({failedJob: true}),
    v2Mode: 'enforce',
  });
  assert.equal(failedGate.eligible, false);
});

test('FI-16: Untrusted workflow evidence (fork PR, wrong workflow path, transitive reuse chain) is rejected', () => {
  for (const [label, opts] of [
    ['fork PR', {prHeadRepo: 'attacker/Triggle'}],
    ['untrusted workflow', {workflowPath: '.github/workflows/untrusted.yml'}],
    ['wrong event', {event: 'workflow_dispatch'}],
    ['transitive reuse', {prStrategy: 'verified-reuse'}],
  ]) {
    const res = evaluateReuseCandidate({
      ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
      requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g9_real_numbers.cjs'],
      candidateRecord: makePrReuseFixture(opts),
      v2Mode: 'enforce',
    });
    assert.equal(res.eligible, false, label + ' must be rejected');
  }
});

test('FI-17: Concurrent main-branch changes invalidate pre-merge evidence reuse via Git tree mismatch', () => {
  const otherTree = '9'.repeat(40);
  const res = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: otherTree, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g9_real_numbers.cjs'],
    candidateRecord: makePrReuseFixture({treeSha: TREE_SHA}),
    v2Mode: 'enforce',
  });
  assert.equal(res.eligible, false);
  assert.match(res.reason, /Git tree mismatch/i);
});

test('FI-18: Squash-merge with identical tree reuses verified evidence while keeping mandatory fresh Pages + security checks; tree mismatch fails closed', () => {
  const validCandidate = makePrReuseFixture({treeSha: TREE_SHA, toolchainFingerprint: FP});
  const reusePlan = createPlan(pushCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
    resolveTree: () => TREE_SHA,
    toolchainFingerprint: FP,
    reuseCandidate: validCandidate,
    payload: pushPayload,
    v2Mode: 'enforce',
  });
  assert.equal(reusePlan.strategy, 'verified-reuse');
  assert.equal(reusePlan.reuseAnalysis.eligible, true);
  assert.equal(expectedJobs(reusePlan)['g12-preview'], 'skipped');
  assert.equal(expectedJobs(reusePlan)['g12-stage'], 'skipped');
  assert.equal(expectedJobs(reusePlan)['full-browser'], 'success');
  assert.equal(expectedJobs(reusePlan).security, 'success');
  const freshIds = new Set(reusePlan.lanes.flatMap(l => l.tests));
  for (const mandatory of ALWAYS_FRESH_ON_MAIN) {
    assert(freshIds.has(mandatory), 'Verified reuse must still run fresh mandatory check: ' + mandatory);
  }
  assert.deepEqual(verifyPlan(reusePlan, pushCtx, {v2Mode: 'enforce'}), reusePlan);
  const gateOptions = {
    payload: pushPayload, v2Mode: 'enforce',
    getProvenance: () => trustedBase,
    getReuseCandidate: () => validCandidate,
    plannerOptions: {
      diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
      resolveTree: () => TREE_SHA, toolchainFingerprint: FP,
    },
  };
  verifyGateProvenance(reusePlan, pushCtx, gateOptions);
  assert.throws(() => verifyGateProvenance(reusePlan, pushCtx, {...gateOptions, v2Mode: 'shadow'}), /policy mismatch/);
  assert.throws(() => verifyGateProvenance(reusePlan, pushCtx, {...gateOptions, getReuseCandidate: () => null}), /independently rejected/);
  assert.throws(() => verifyGateProvenance(reusePlan, pushCtx, {...gateOptions, getProvenance: () => ({baseline: null})}), /verified publication baseline/);
  const forged = structuredClone(reusePlan);
  forged.reuseAnalysis.reusedTaskIds.pop();
  assert.throws(() => verifyGateProvenance(forged, pushCtx, gateOptions), /reuseAnalysis differs/);
  const moved = structuredClone(validCandidate);
  moved.prHistory.lanes[0].results.reverse();
  assert.throws(() => verifyGateProvenance(reusePlan, pushCtx, {...gateOptions, getReuseCandidate: () => moved}), /independently rejected/);

  // Squash-merge tree mismatch must fall back to full execution of required V2 tests
  const mismatchPlan = createPlan(pushCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
    resolveTree: () => '8'.repeat(40),
    toolchainFingerprint: FP,
    reuseCandidate: validCandidate,
    payload: pushPayload,
    v2Mode: 'enforce',
  });
  assert.equal(mismatchPlan.strategy, 'v2-precision');
  assert.equal(mismatchPlan.reuseAnalysis.eligible, false);
});

test('FI-19: Forced pushes and divergent history reject reuse and escalate to Fortress', () => {
  const push = {...pushCtx};
  const mustNotDiscover = () => assert.fail('Forced push must not query history');
  assert.equal(selectBase(push, mustNotDiscover, {ref: 'refs/heads/main', after: CAND_SHA, before: BASE_SHA, forced: true}).baseline, null);
  const forcedReuse = evaluateReuseCandidate({
    ctx: push, payload: {ref: 'refs/heads/main', forced: true},
    candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN],
    candidateRecord: makePrReuseFixture(),
    v2Mode: 'enforce',
  });
  assert.equal(forcedReuse.eligible, false);
  assert.match(forcedReuse.reason, /Forced push/i);

  const divergedPlan = createPlan(push, {baseline: null, history: [], reason: 'Unsupported, diverged or forced update'}, 'web', {
    v2Mode: 'enforce',
    resolveTree: () => TREE_SHA,
  });
  assert.equal(divergedPlan.strategy, 'shadow');
  assert.equal(divergedPlan.v2.tier, 'Fortress');
});

test('FI-20: Android-specific changes select Launchpad Android checks and escalate web-bridge changes to Integration', () => {
  const androidOnly = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('android/app/build.gradle'), edit('capacitor.config.json')],
    resolveTree: () => TREE_SHA,
    v2Mode: 'enforce',
  });
  assert.equal(androidOnly.v2.tier, 'Express');
  assert.equal(androidOnly.strategy, 'v2-express');
  const ids = new Set(androidOnly.lanes.flatMap(l => l.tests));
  assert(ids.has('node tools/test_launchpad_android.cjs'));
  assert(ids.has('pages-staged'));
  assert(ids.has('npm run test:security'));
  assert(!androidOnly.lanes.some(l => l.id.startsWith('g12-preview')));

  const bridgeEdit = classifyV2([edit('site/assets/android-bridge.js')]);
  assert.equal(bridgeEdit.tier, 'Integration');
  assert(bridgeEdit.ids.includes('node tools/test_launchpad_android.cjs'));
  assert(bridgeEdit.ids.includes('node site/tools/test_curriculum_ui.cjs'));
  assert(bridgeEdit.ids.includes('node site/tools/test_cloudflare_release_browser.cjs --local "$G12_STAGE"'));
});

test('Verify targeted diff rejects tampered V2 diff at quality gate', () => {
  const plan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
    resolveTree: () => TREE_SHA,
    v2Mode: 'enforce',
  });
  verifyTargetedDiff(plan, () => [edit('site/data/g10-ch2-concepts.js')], undefined, () => true);
  assert.throws(() => verifyTargetedDiff(plan, () => [edit('site/data/g10-ch2-concepts.js'), edit('teacher-review/firestore.rules')], undefined, () => true));
  assert.throws(() => verifyTargetedDiff(plan, () => [edit('site/data/g10-ch2-concepts.js')], undefined, () => false));
});

test('Independent evidence review rejects missing event binding, plan identity and lane provenance', () => {
  const args = {
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    v2Mode: 'enforce',
  };
  const valid = makePrReuseFixture();
  assert.equal(evaluateReuseCandidate({...args, candidateRecord: valid}).eligible, true);
  assert.equal(evaluateReuseCandidate({...args, payload: {}, candidateRecord: valid}).eligible, false);
  for (const mutate of [
    x => {delete x.run.path;},
    x => {x.pr.base.repo.full_name = 'different/repository';},
    x => {x.prHistory.graphDigest = 'f'.repeat(64);},
    x => {x.prHistory.lanes[0].treeSha = '8'.repeat(40);},
    x => {x.prHistory.lanes[0].toolchainFingerprint = '9'.repeat(64);},
    x => {x.prHistory.lanes[0].id = 'unplanned-lane';},
    x => {x.prHistory.lanes[0].results.reverse();},
    x => {x.prPlan.prHeadSha = '7'.repeat(40);},
    x => {x.pr.merged_at = new Date(Date.parse(x.run.updated_at) - 1000).toISOString();},
  ]) {
    const bad = structuredClone(valid);
    mutate(bad);
    assert.equal(evaluateReuseCandidate({...args, candidateRecord: bad}).eligible, false);
  }
});

test('PROJECT FLASH: only narrow palette-token edits qualify; required checks and source-consumer edges remain', () => {
  const file = 'site/assets/bond-light.css';
  const before = ':root{\n  --bond-border: #D7D4CC;\n  --text-primary: #181B20;\n}\n';
  const after = before.replace('#D7D4CC', '#D9D6CE');
  const classify = (changes, next, extra = {}) => classifyV2(changes, {
    base: BASE_SHA, candidate: CAND_SHA, event: 'pull_request',
    readFile: sha => sha === BASE_SHA ? before : next, ...extra,
  });
  const result = classify([edit(file)], after);
  assert.equal(result.tier, 'Express');
  assert.equal(result.proof[0].ruleId, 'express-flash-palette');
  for (const id of ['node site/tools/test_chroma_browser.cjs', 'pages-staged', 'npm run test:security',
    'node site/tools/check_site.cjs', 'node site/tools/validate_curriculum.cjs']) {
    assert(result.ids.includes(id), 'FLASH omitted required task: ' + id);
  }
  const normal = classifyV2([edit(file)]);
  assert(result.ids.length < normal.ids.length, 'FLASH must reduce unrelated work');
  assert.equal(classify([edit(file)], after, {event: 'push'}).proof[0].ruleId, 'express-flash-palette');
  for (const rejected of [
    before.replace('#D7D4CC', '#000000'),
    before.replace('#181B20', '#191C21'),
    after.replace('  --text-primary', '  display:none;\n  --text-primary'),
    after.replace(':root', '.changed'),
    before.replace('#D7D4CC', 'url(https://example.invalid/a)'),
    after.replace('#D9D6CE;', '#D9D6CE !important;'),
  ]) assert.notEqual(classify([edit(file)], rejected).proof[0].ruleId, 'express-flash-palette');
  for (const changes of [[edit(file), edit('site/assets/app.js')],
    [edit(file, {status: 'A'})], [edit(file, {toMode: '100755'})], [edit(file, {binary: true})]]) {
    assert(classify(changes, after).proof.every(p => p.ruleId !== 'express-flash-palette'));
  }
  assert.equal(classify([edit(file)], after, {fallback: 'Missing trusted base'}).tier, 'Fortress');
  assert.notEqual(classify([edit(file)], after, {event: 'workflow_dispatch'}).proof[0].ruleId, 'express-flash-palette');

  const g12 = classify([edit('development/g12/web/reader.css')], after);
  assert.equal(g12.proof[0].ruleId, 'express-flash-palette');
  assert(g12.ids.includes('g12-staged'));
  assert(g12.ids.includes('node development/g12/test_auth_security.mjs "$G12_STAGE"'));
  assert(g12.ids.includes('pages-staged'));
});
