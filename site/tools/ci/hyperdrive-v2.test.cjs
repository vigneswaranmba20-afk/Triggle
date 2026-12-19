'use strict';

// HYPERDRIVE LEAN Automated Scheduler, 3-Strategy Engine, Evidence Reuse,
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
const {classifyChanges, indexCacheQueryOnly, serviceWorkerCacheRevisionOnly} = require('./dependency-graph.cjs');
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
  changedPath = 'site/data/g10-ch2-concepts.js',
  forcePrFull = false,
  overrideStrategy = null,
  dropTaskId = null,
  corruptLaneHash = false,
  failedJob = false,
} = {}) {
  const testedCtx = {sha: PR_MERGE_SHA, runId: '500', attempt: 1, event: 'pull_request', repository: repo};
  const prPlan = createPlan(testedCtx, trustedBase, 'web', {
    diffChanges: () => [edit(changedPath)],
    resolveTree: () => treeSha,
    toolchainFingerprint,
    forceFull: forcePrFull,
    payload: {pull_request: {head: {sha: headSha}}},
  });
  prPlan.digest = registryDigest;
  if (overrideStrategy) prPlan.strategy = overrideStrategy;
  const prPlanRaw = JSON.stringify(prPlan, null, 2) + '\n';
  const prPlanHash = createHash('sha256').update(prPlanRaw).digest('hex');

  const stageMeta = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64), fileCount: 1400};
  const lanes = prPlan.lanes.map(lane => ({
    version: 3,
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
      version: 3,
      graphDigest: prPlan.graphDigest,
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

test('Inventory: 100% of registered tasks are audited with required metadata fields', () => {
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
  assert.equal(inventoryById.get('node site/tools/test_video_coming_soon.cjs').reuseEligible, false);
});

test('Scheduler: history ingestion accepts 27-lane full runs and balances 3 G12 student + 4 SOCRATES lanes', () => {
  const browser = tasks.filter(t => t.group === 'browser');
  const g12 = tasks.filter(t => t.group === 'g12-preview' && t.id !== 'socrates-preflight');
  const initialBrowser = schedule(browser, []);
  const initialG12 = scheduleG12Lanes(g12, 'full', []);
  assert.equal(initialG12.sharedStage, true);
  assert.equal(initialG12.lanes.filter(l => l.id.startsWith('g12-preview-student')).length, 3);
  assert.equal(initialG12.lanes.filter(l => l.id.startsWith('g12-preview-socrates-')).length, 4);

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
  const hist = [{sha: CAND_SHA, runId: '888', attempt: 1, metrics: {version: 3, sha: CAND_SHA, digest, runId: '888', attempt: 1, lanes: fullLanes}}];
  const rescheduled = schedule(browser, hist);
  assert.notDeepEqual(rescheduled, initialBrowser, '27-lane history must actively inform scheduling');
});

test('3-Strategy Model & Force-Full Override: Quick Edit, Targeted, Full, and instant kill-switch', () => {
  const quickPlan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/assets/paper-indigo.css')],
    resolveTree: () => TREE_SHA,
  });
  assert.equal(quickPlan.strategy, 'quick-edit');
  assert.equal(expectedJobs(quickPlan).security, 'skipped');
  assert.equal(expectedJobs(quickPlan)['g12-preview'], 'skipped');
  assert.deepEqual(verifyPlan(quickPlan, prCtx), quickPlan);

  const targetedPlan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
    resolveTree: () => TREE_SHA,
  });
  assert.equal(targetedPlan.strategy, 'targeted');
  assert.equal(expectedJobs(targetedPlan)['g12-preview'], 'skipped');
  assert.equal(expectedJobs(targetedPlan)['g12-stage'], 'skipped');
  assert.equal(expectedJobs(targetedPlan).security, 'skipped');
  assert.deepEqual(verifyPlan(targetedPlan, prCtx), targetedPlan);

  const forcedPlan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
    resolveTree: () => TREE_SHA,
    forceFull: true,
  });
  assert.equal(forcedPlan.strategy, 'full');
  assert.equal(expectedJobs(forcedPlan).security, 'success');
  assert(forcedPlan.lanes.flatMap(l => l.tests).length > 290);
  assert.throws(() => verifyPlan(targetedPlan, prCtx, {forceFull: true}));
});

// ============================================================================
// 20 FAILURE-INJECTION & ADVERSARIAL SCENARIOS (FI-01 .. FI-20)
// ============================================================================

test('FI-01: Grade 10 concept mathematics triggers Targeted G10 Ch2 math, KaTeX, and browser checks without unrelated chapters', () => {
  const plan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js'), edit('site/assets/g10-ch2-discovery-labs.js')],
    resolveTree: () => TREE_SHA,
  });
  assert.equal(plan.strategy, 'targeted');
  const executed = new Set(plan.lanes.flatMap(l => l.tests));
  for (const must of [
    'node site/tools/test_g10_ch2_discovery.cjs',
    'node site/tools/test_g10_ch2_concept_quality.cjs',
    'node site/tools/test_g10_ch2_typography_browser.cjs',
    'node site/tools/test_katex_notation.cjs',
    'node site/tools/test_grade9_retirement_browser.cjs',
    'node site/tools/test_video_coming_soon.cjs',
  ]) assert(executed.has(must), 'Missing required G10 Ch2 check: ' + must);
  assert(!executed.has('node site/tools/test_g10_ch7_ex75_browser.cjs'));
  assert(!plan.lanes.some(l => l.id.startsWith('g12-preview')));
});

test('FI-02: Grade 10 mathematical solutions trigger chapter math, browser, and KaTeX checks without unaffected chapters', () => {
  const plan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/textbook-exercises/g10-ch7-ex7-5.js')],
    resolveTree: () => TREE_SHA,
  });
  assert.equal(plan.strategy, 'targeted');
  const executed = new Set(plan.lanes.flatMap(l => l.tests));
  for (const must of [
    'node site/tools/test_g10_ch7_ex75.cjs',
    'node site/tools/test_g10_ch7_ex75_browser.cjs',
    'node site/tools/test_g10_ch7_concepts_browser.cjs',
    'node site/tools/test_katex_notation.cjs',
    'node site/tools/test_standard_solutions.cjs',
  ]) assert(executed.has(must), 'Missing required G10 Ch7 check: ' + must);
  assert(!executed.has('node site/tools/test_g10_ch2_discovery.cjs'));
});

test('FI-03: Grade 12 chapter content triggers chapter SymPy math, browser, chapter-scoped SOCRATES preflight, and auth without unaffected chapters', () => {
  const plan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('development/g12/edition2025/ch6_ex6_1.py')],
    readFile: rev => 'b("' + rev + '")',
    resolveTree: () => TREE_SHA,
  });
  assert.equal(plan.strategy, 'targeted');
  assert.deepEqual(plan.socratesChapters, [6]);
  const executed = new Set(plan.lanes.flatMap(l => l.tests));
  for (const must of [
    'python development/g12/test_ch6_ex6_1.py',
    'python development/g12/test_ch6_browser.py "$G12_STAGE"/site/g12-preview',
    'python development/g12/audit_sources.py',
    'node development/g12/test_auth_security.mjs "$G12_STAGE"',
    'socrates-preflight',
    'g12-staged',
  ]) assert(executed.has(must), 'Missing required G12 Ch6 check: ' + must);
  assert(!executed.has('socrates-preflight-1'));
  assert(!executed.has('python development/g12/test_ch10_browser.py "$G12_STAGE"/site/g12-preview'));
  assert(!executed.has('node site/tools/test_g10_ch2_discovery.cjs'));
});

test('FI-04: Tamil rendering changes trigger bilingual Tamil checks and shared font edits escalate to Full', () => {
  const ch2Ta = classifyChanges([edit('site/data/textbook-exercises/g10-ch2-ex2-2-ta.js')]);
  assert.equal(ch2Ta.strategy, 'targeted');
  assert(ch2Ta.ids.includes('node site/tools/test_g10_ch2_ex2_2_release.cjs'));
  assert(ch2Ta.ids.includes('node site/tools/test_g10_ch2_typography_browser.cjs'));

  const sharedFont = classifyChanges([edit('site/assets/vendor/noto-sans-tamil/tamil.woff2')]);
  assert.equal(sharedFont.strategy, 'full');
  assert(sharedFont.hasG12);
  assert(sharedFont.ids.includes('node site/tools/test_g10_ch2_typography_browser.cjs'));
  assert(sharedFont.ids.includes('bash site/tools/ci/tasks.sh infinity-webkit'));
});

test('FI-05: Cosmetic CSS triggers visual smoke (CHROMA/theme/glyph); reader layout CSS triggers Targeted parity checks', () => {
  const cosmetic = classifyChanges([edit('site/assets/paper-indigo.css')]);
  assert.equal(cosmetic.strategy, 'quick-edit');
  for (const must of [
    'node site/tools/test_chroma_browser.cjs',
    'node site/tools/test_paper_indigo_theme_browser.cjs',
    'node site/tools/test_ver_glyph_browser.cjs',
    'node site/tools/test_grade9_retirement_browser.cjs',
  ]) assert(cosmetic.ids.includes(must), 'Missing visual smoke: ' + must);

  const readerCss = classifyChanges([edit('site/assets/zen-reader.css')]);
  assert.equal(readerCss.strategy, 'targeted');
  assert(readerCss.ids.includes('node site/tools/test_chroma_browser.cjs'));
  assert(readerCss.ids.includes('node site/tools/test_zen_study_parity_browser.cjs'));
});

test('FI-06: Core navigation changes (app.js / chapter-hub.js) escalate to Full validation', () => {
  const res = classifyChanges([edit('site/assets/app.js')]);
  assert.equal(res.strategy, 'full');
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

test('FI-07: Offline-cache regressions escalate semantic SW edits to Full while allowing proven CACHE revision bumps', () => {
  const revOnly = classifyChanges([edit('site/service-worker.js')], {
    base: BASE_SHA, candidate: CAND_SHA,
    readFile: sha => sha === BASE_SHA ? "const CACHE='v1';\nconst CORE=['./index.html'];\n" : "const CACHE='v2';\nconst CORE=['./index.html'];\n",
  });
  assert.equal(revOnly.strategy, 'quick-edit');
  assert(revOnly.ids.includes('pages-staged'));
  assert(revOnly.ids.includes('node site/tools/test_launchguard_migration_browser.cjs'));

  const semantic = classifyChanges([edit('site/service-worker.js')], {
    base: BASE_SHA, candidate: CAND_SHA,
    readFile: sha => sha === BASE_SHA ? "const CACHE='v1';\nself.addEventListener('fetch',a);\n" : "const CACHE='v2';\nself.addEventListener('fetch',b);\n",
  });
  assert.equal(semantic.strategy, 'full');
  assert.equal(classifyChanges([edit('site/tools/student_service_worker.js')]).strategy, 'full');
  assert.equal(classifyChanges([edit('development/g12/service-worker.template')]).strategy, 'full');
  assert(serviceWorkerCacheRevisionOnly("const CACHE='a';\nx=1;", "const CACHE='b';\nx=1;"));
  assert(!serviceWorkerCacheRevisionOnly("const CACHE='a';\nx=1;", "const CACHE='b';\nx=2;"));
});

test('FI-08: Incorrect curriculum fingerprints trigger test_project_status.cjs or Full on curriculum.js', () => {
  const statusOnly = classifyChanges([edit('site/data/project-status.json')]);
  assert.equal(statusOnly.strategy, 'quick-edit');
  assert(statusOnly.ids.includes('node site/tools/test_project_status.cjs'));

  const indexQueryOnly = classifyChanges([edit('site/index.html')], {
    base: BASE_SHA, candidate: CAND_SHA,
    readFile: sha => sha === BASE_SHA ? '<script src="./assets/a.js?v=1"></script>' : '<script src="./assets/a.js?v=2"></script>',
  });
  assert.equal(indexQueryOnly.strategy, 'quick-edit');
  assert(indexQueryOnly.ids.includes('node site/tools/test_project_status.cjs'));
  assert(indexCacheQueryOnly('<link rel="stylesheet" href="./assets/a.css?v=1">', '<link rel="stylesheet" href="./assets/a.css?v=2">'));
  assert(!indexCacheQueryOnly('<script src="./assets/a.js?v=1"></script>', '<script src="./assets/b.js?v=2"></script>'));

  assert.equal(classifyChanges([edit('site/data/curriculum.js')]).strategy, 'full');
  assert.equal(classifyChanges([edit('site/data/problem-difficulty.js')]).strategy, 'full');
});

test('FI-09: DiagramGuard/KaTeX engine edits escalate to Full and gate rejects failed browser tasks', () => {
  const dg = classifyChanges([edit('site/assets/diagramguard.js')]);
  assert.equal(dg.strategy, 'full');
  assert(dg.ids.includes('node site/tools/test_diagramguard_browser.cjs'));
  assert(dg.ids.includes('node site/tools/test_diagramguard_browser.cjs --webkit'));

  const plan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/assets/diagramguard.js')],
    resolveTree: () => TREE_SHA,
  });
  const stageMeta = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64), fileCount: 1400};
  const evidence = plan.lanes.map(lane => ({
    version: 3, id: lane.id, sha: CAND_SHA, digest, treeSha: TREE_SHA, toolchainFingerprint: plan.toolchainFingerprint,
    runId: '100', attempt: 1, planHash: 'h',
    runner, setupClass: lane.setupClass, setupMs: 1, testMs: 2,
    ...(lane.id === 'g12-stage' ? {stageArtifact: stageMeta} : {}),
    ...(plan.g12SharedStage && lane.id.startsWith('g12-preview')
      ? {preparation: {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', ...stageMeta, ms: 1}}
      : {}),
    results: lane.tests.map(id => ({id, outcome: id.includes('diagramguard') ? 'failed' : 'passed', ms: 1})),
  }));
  assert.throws(() => verifyEvidence(plan, 'h', evidence, expectedJobs(plan)));
});

test('FI-10: Security regressions escalate to Full and G12 stage manifest rejects leaked secrets and teacher data', () => {
  for (const file of [
    'teacher-review/firestore.rules',
    'development/g12/cloudflare_worker.js',
    'development/g12/production.env',
    'development/g12/test_auth_security.mjs',
    'site/teacher-review.html',
    'site/assets/media-language-policy.js',
  ]) {
    const res = classifyChanges([edit(file)]);
    assert.equal(res.strategy, 'full', 'Security-sensitive file must trigger Full: ' + file);
    assert(res.ids.includes('npm run test:security'));
    assert(res.ids.includes('node development/g12/test_auth_security.mjs "$G12_STAGE"'));
    assert(res.ids.includes('node site/tools/test_video_coming_soon.cjs'));
  }

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hd-lean-sec-'));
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
    execFileSync('python3', [path.join(root, 'site/tools/ci/g12-stage-manifest.py'), 'pack', stage, manifest, archive, headSha, '1', '1', ph], {stdio: 'pipe'});

    fs.writeFileSync(path.join(stage, 'site/g12-preview/secret.js'), 'const t="CLOUDFLARE_API_TOKEN=abc";\n');
    assert.throws(() => execFileSync('python3', [path.join(root, 'site/tools/ci/g12-stage-manifest.py'), 'pack', stage, manifest, archive, headSha, '1', '1', ph], {stdio: 'pipe'}));
    fs.rmSync(path.join(stage, 'site/g12-preview/secret.js'));

    fs.writeFileSync(path.join(stage, 'site/g12-preview/dump.json'), '{"teacherReviewEvents":[]}\n');
    assert.throws(() => execFileSync('python3', [path.join(root, 'site/tools/ci/g12-stage-manifest.py'), 'pack', stage, manifest, archive, headSha, '1', '1', ph], {stdio: 'pipe'}));
  } finally {
    fs.rmSync(tmp, {recursive: true, force: true});
  }
});

test('FI-11: Missing dependency mappings, deletions, renames, mode changes, and oversized diffs escalate to Full', () => {
  for (const changes of [
    [edit('site/assets/brand-new-unmapped.js')],
    [edit('unknown-directory/file.js')],
    [edit('site/data/g10-ch2-concepts.js', {status: 'D', toMode: '000000'})],
    [edit('site/data/g10-ch2-concepts.js', {status: 'R', paths: ['site/data/g10-ch2-concepts.js', 'site/data/renamed.js']})],
    [edit('site/data/g10-ch2-concepts.js', {toMode: '100755'})],
    [edit('site/data/g10-ch2-concepts.js', {binary: true})],
    Array.from({length: 51}, (_, i) => edit('docs/file-' + i + '.md')),
  ]) {
    const res = classifyChanges(changes);
    assert.equal(res.strategy, 'full');
    assert(res.unresolved.length > 0);
  }
});

test('FI-12: Corrupted test artifacts (corrupted lane hash, tampered G12 archive/manifest) fail closed', () => {
  const badReuse = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    candidateRecord: makePrReuseFixture({corruptLaneHash: true}),
  });
  assert.equal(badReuse.eligible, false);
  assert.match(badReuse.reason, /Corrupted or unverified lane record/);

  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'hd-lean-tamper-'));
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
  });
  assert.equal(stale.eligible, false);
  assert.match(stale.reason, /stale/i);
});

test('FI-14: Changed test definitions execute the changed test, escalate harness/security tests, and invalidate reuse', () => {
  const scopedEdit = classifyChanges([edit('site/tools/test_g10_ch7_ex75_browser.cjs')]);
  assert.equal(scopedEdit.strategy, 'targeted');
  assert(scopedEdit.ids.includes('node site/tools/test_g10_ch7_ex75_browser.cjs'));

  assert.equal(classifyChanges([edit('site/tools/concept_mobile_qa.cjs')]).strategy, 'full');
  assert.equal(classifyChanges([edit('site/tools/test_teacher_security.cjs')]).strategy, 'full');

  const fpChanged = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: 'd'.repeat(64),
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    candidateRecord: makePrReuseFixture({toolchainFingerprint: FP}),
  });
  assert.equal(fpChanged.eligible, false);
  assert.match(fpChanged.reason, /fingerprint changed/i);
});

test('FI-15: Missing required test results in PR history or gate evidence fail closed', () => {
  const missingTask = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    candidateRecord: makePrReuseFixture({dropTaskId: 'node site/tools/test_g10_ch2_discovery.cjs'}),
  });
  assert.equal(missingTask.eligible, false);
  assert.match(missingTask.reason, /missing planned task result/i);

  const failedGate = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    candidateRecord: makePrReuseFixture({failedJob: true}),
  });
  assert.equal(failedGate.eligible, false);
});

test('FI-16: Untrusted workflow evidence (fork PR, wrong workflow path, transitive reuse chain) is rejected', () => {
  for (const [label, opts] of [
    ['fork PR', {prHeadRepo: 'attacker/Triggle'}],
    ['untrusted workflow', {workflowPath: '.github/workflows/untrusted.yml'}],
    ['wrong event', {event: 'workflow_dispatch'}],
    ['transitive reuse', {overrideStrategy: 'verified-reuse'}],
  ]) {
    const res = evaluateReuseCandidate({
      ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
      requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
      candidateRecord: makePrReuseFixture(opts),
    });
    assert.equal(res.eligible, false, label + ' must be rejected');
  }
});

test('FI-17: Concurrent main-branch changes invalidate pre-merge evidence reuse via Git tree mismatch', () => {
  const otherTree = '9'.repeat(40);
  const res = evaluateReuseCandidate({
    ctx: pushCtx, payload: pushPayload, candidateTree: otherTree, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
    candidateRecord: makePrReuseFixture({treeSha: TREE_SHA}),
  });
  assert.equal(res.eligible, false);
  assert.match(res.reason, /Git tree mismatch/i);
});

test('FI-18: Squash-merge with identical tree reuses verified evidence while keeping mandatory fresh release checks', () => {
  const validCandidate = makePrReuseFixture({treeSha: TREE_SHA, toolchainFingerprint: FP});
  const reusePlan = createPlan(pushCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
    resolveTree: () => TREE_SHA,
    toolchainFingerprint: FP,
    reuseCandidate: validCandidate,
    payload: pushPayload,
  });
  assert.equal(reusePlan.strategy, 'verified-reuse');
  assert.equal(reusePlan.reuseAnalysis.eligible, true);
  assert.equal(expectedJobs(reusePlan)['g12-preview'], 'skipped');
  assert.equal(expectedJobs(reusePlan)['g12-stage'], 'skipped');
  assert.equal(expectedJobs(reusePlan)['full-browser'], 'success');
  assert.equal(expectedJobs(reusePlan).security, 'skipped');
  const freshIds = new Set(reusePlan.lanes.flatMap(l => l.tests));
  for (const mandatory of ALWAYS_FRESH_ON_MAIN) {
    assert(freshIds.has(mandatory), 'Verified reuse must still run fresh mandatory check: ' + mandatory);
  }
  assert.deepEqual(verifyPlan(reusePlan, pushCtx), reusePlan);

  const gateOptions = {
    payload: pushPayload,
    getProvenance: () => trustedBase,
    getReuseCandidate: () => validCandidate,
    plannerOptions: {
      diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
      resolveTree: () => TREE_SHA, toolchainFingerprint: FP,
    },
  };
  verifyGateProvenance(reusePlan, pushCtx, gateOptions);
  assert.throws(() => verifyGateProvenance(reusePlan, pushCtx, {...gateOptions, getReuseCandidate: () => null}), /independently rejected/);
  const forged = structuredClone(reusePlan);
  forged.reuseAnalysis.reusedTaskIds.pop();
  assert.throws(() => verifyGateProvenance(forged, pushCtx, gateOptions), /reuseAnalysis differs/);

  const mismatchPlan = createPlan(pushCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
    resolveTree: () => '8'.repeat(40),
    toolchainFingerprint: FP,
    reuseCandidate: validCandidate,
    payload: pushPayload,
  });
  assert.equal(mismatchPlan.strategy, 'targeted');
  assert.equal(mismatchPlan.reuseAnalysis.eligible, false);
});

test('FI-19: Forced pushes and divergent history reject reuse and escalate to Full', () => {
  const push = {...pushCtx};
  const mustNotDiscover = () => assert.fail('Forced push must not query history');
  assert.equal(selectBase(push, mustNotDiscover, {ref: 'refs/heads/main', after: CAND_SHA, before: BASE_SHA, forced: true}).baseline, null);
  const forcedReuse = evaluateReuseCandidate({
    ctx: push, payload: {ref: 'refs/heads/main', forced: true},
    candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN],
    candidateRecord: makePrReuseFixture(),
  });
  assert.equal(forcedReuse.eligible, false);
  assert.match(forcedReuse.reason, /Forced push/i);

  const divergedPlan = createPlan(push, {baseline: null, history: [], reason: 'Unsupported, diverged or forced update'}, 'web', {
    resolveTree: () => TREE_SHA,
  });
  assert.equal(divergedPlan.strategy, 'full');
});

test('FI-20: Android-only changes select Targeted Launchpad Android checks; web-bridge changes escalate to Full', () => {
  const androidOnly = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('android/app/build.gradle'), edit('capacitor.config.json')],
    resolveTree: () => TREE_SHA,
  });
  assert.equal(androidOnly.strategy, 'targeted');
  const ids = new Set(androidOnly.lanes.flatMap(l => l.tests));
  assert(ids.has('node tools/test_launchpad_android.cjs'));
  assert(!androidOnly.lanes.some(l => l.id.startsWith('g12-preview')));
  assert(!ids.has('npm run test:security'));

  const bridgeEdit = classifyChanges([edit('site/assets/android-bridge.js')]);
  assert.equal(bridgeEdit.strategy, 'full');
  assert(bridgeEdit.ids.includes('node tools/test_launchpad_android.cjs'));
  assert(bridgeEdit.ids.includes('node site/tools/test_curriculum_ui.cjs'));
});

test('Verify targeted diff rejects tampered diff at quality gate', () => {
  const plan = createPlan(prCtx, trustedBase, 'web', {
    diffChanges: () => [edit('site/data/g10-ch2-concepts.js')],
    resolveTree: () => TREE_SHA,
  });
  verifyTargetedDiff(plan, () => [edit('site/data/g10-ch2-concepts.js')], undefined, () => true);
  assert.throws(() => verifyTargetedDiff(plan, () => [edit('site/data/g10-ch2-concepts.js'), edit('teacher-review/firestore.rules')], undefined, () => true));
  assert.throws(() => verifyTargetedDiff(plan, () => [edit('site/data/g10-ch2-concepts.js')], undefined, () => false));
});

test('Independent evidence review rejects missing event binding, plan identity and lane provenance', () => {
  const args = {
    ctx: pushCtx, payload: pushPayload, candidateTree: TREE_SHA, toolchainFingerprint: FP,
    requiredTaskIds: [...ALWAYS_FRESH_ON_MAIN, 'node site/tools/test_g10_ch2_discovery.cjs'],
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
