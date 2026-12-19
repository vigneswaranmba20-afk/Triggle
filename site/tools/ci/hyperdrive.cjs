'use strict';

// HYPERDRIVE LEAN — Consolidated Dependency-Aware CI/CD Orchestrator.
// Implements three clear execution strategies under one fail-closed quality gate:
//   - quick-edit     (1–3 min): low-risk docs, metadata, branding, cosmetic CSS, cache bumps
//   - targeted       (3–8 min): affected Grade 10/12 chapters, solutions, localized UI, exam archive
//   - full           (complete): core architecture, shared math/diagram engines, auth, security, CI/CD, unknown
// Plus cryptographic post-merge evidence reuse (`verified-reuse`) on push to main
// and instant fail-closed override (`HYPERDRIVE_FORCE_FULL=true`).

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {spawnSync} = require('node:child_process');
const {tasks, byId, digest, root} = require('./registry.cjs');
const {ancestor, diff, difficultyEdits, git, isDifficultyEdit, questionId, resolveCommit, validSha} = require('./change-plan.cjs');
const {classifyChanges, graphDigest} = require('./dependency-graph.cjs');
const {computeToolchainFingerprint, evaluateReuseCandidate, resolveTreeSha, ALWAYS_FRESH_ON_MAIN} = require('./evidence-reuse.cjs');
const {discover, discoverMergedPrRun, jobTimes} = require('./github-history.cjs');
const {schedule, scheduleG12Lanes, runner, maxLanes, validDuration} = require('./schedule.cjs');
const {textbookPaths, textbookEdits, validTextbookProof} = require('./textbook-scope.cjs');
const {dataPath, validKeys, isSocratesEdit, socratesEdits, exercisesFor, MAX_CHANGED} = require('./socrates-scope.cjs');

const precisionMode = () => process.env.HYPERDRIVE_PRECISION_MODE ?? 'enforce';
const VERIFIED_REUSE = 'verified-reuse';
const ALL_STRATEGIES = new Set(['quick-edit', 'targeted', 'full', VERIFIED_REUSE]);
const SCOPED_STRATEGIES = new Set(['quick-edit', 'targeted', VERIFIED_REUSE]);
const oldBrowserCommands = new Set(require('../run_browser_shard.cjs').commands);

const readSocratesBlob = sha => git(['show', sha + ':' + dataPath]).toString('utf8');
const readTextbookBlob = (sha, file) => new TextDecoder('utf-8', {fatal: true}).decode(git(['show', sha + ':' + file]));
const readGitFile = (sha, file) => new TextDecoder('utf-8', {fatal: true}).decode(git(['show', sha + ':' + file]));
const hash = input => createHash('sha256').update(input).digest('hex');
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
const isPreviewLane = id => id === 'g12-preview' || id.startsWith('g12-preview-');

function context(env = process.env) {
  return {
    sha: resolveCommit(env.GITHUB_SHA || git(['rev-parse', 'HEAD']).toString().trim()),
    event: env.GITHUB_EVENT_NAME || 'local',
    runId: env.GITHUB_RUN_ID || '0',
    attempt: Number(env.GITHUB_RUN_ATTEMPT || 1),
    repository: env.GITHUB_REPOSITORY || 'local',
  };
}

function selectBase(ctx, discoverHistory, payload) {
  if (ctx.event === 'workflow_dispatch' || ctx.event === 'local') {
    return {baseline: null, history: [], reason: 'Manual full audit'};
  }
  if (ctx.event === 'pull_request') {
    const pr = payload.pull_request;
    const unavailable = {baseline: null, history: [], reason: 'Missing or inconsistent GitHub candidate merge'};
    if (pr?.base?.ref !== 'main' || !validSha(pr.base.sha) || !validSha(pr.head?.sha)) return unavailable;
    try {
      const parents = git(['show', '-s', '--format=%P', ctx.sha]).toString().trim().split(' ');
      if (parents.length !== 2 || parents[1] !== pr.head.sha || !ancestor(parents[0], pr.base.sha)) return unavailable;
      const base = git(['merge-base', parents[0], parents[1]]).toString().trim();
      return discoverHistory(ctx.sha, sha => sha === base, true);
    } catch {
      return unavailable;
    }
  }
  if (ctx.event === 'push' && payload.ref === 'refs/heads/main' && payload.after === ctx.sha &&
      payload.forced === false && ancestor(payload.before, ctx.sha)) {
    const published = discoverHistory(ctx.sha, sha => ancestor(sha, ctx.sha), true);
    if (published.baseline && !ancestor(published.baseline.sha, payload.before)) {
      return {...published, baseline: null, reason: 'Published base diverges from push history'};
    }
    return published;
  }
  return {baseline: null, history: [], reason: 'Unsupported, diverged or forced update'};
}

function canScope(ctx, mode, base, fallback, forceFull) {
  return !forceFull && mode === 'web' && ['pull_request', 'push'].includes(ctx.event) &&
    Boolean(base) && !fallback;
}

function fullTaskList() {
  return tasks.filter(task => task.id !== 'socrates-preflight');
}

function selectedTasksFor(classification, strategy, reuseAnalysis) {
  if (strategy === VERIFIED_REUSE) {
    assert(reuseAnalysis?.eligible && Array.isArray(reuseAnalysis.freshTaskIds), 'Invalid verified-reuse selection');
    const freshSet = new Set(reuseAnalysis.freshTaskIds);
    for (const mandatory of ALWAYS_FRESH_ON_MAIN) {
      assert(freshSet.has(mandatory), 'Mandatory fresh release task missing from verified-reuse plan: ' + mandatory);
    }
    return tasks.filter(task => freshSet.has(task.id));
  }
  if (strategy === 'full') return fullTaskList();
  const idSet = new Set(classification.ids);
  return tasks.filter(task => idSet.has(task.id));
}

function exclusionsFor(selected, classification, strategy, reuseAnalysis) {
  const included = new Set(selected.map(task => task.id));
  if (strategy === VERIFIED_REUSE) {
    const reused = new Set(reuseAnalysis?.reusedTaskIds || []);
    return tasks.filter(task => !included.has(task.id)).map(task => ({
      id: task.id,
      reason: task.id === 'socrates-preflight'
        ? 'Covered by verified pre-merge preflight'
        : reused.has(task.id)
          ? 'Cryptographically verified passing in trusted pre-merge PR run ' + reuseAnalysis.matchedRun.runId + ' on identical Git tree ' + reuseAnalysis.treeSha
          : 'Outside required scope and verified unchanged from published baseline',
    }));
  }
  const byReason = new Map((classification.exclusions || []).map(item => [item.id, item.reason]));
  return tasks.filter(task => !included.has(task.id)).map(task => ({
    id: task.id,
    reason: byReason.get(task.id) || (task.id === 'socrates-preflight'
      ? 'Covered across all 12 chapters by parallel socrates-preflight-1..12 shards.'
      : 'Outside active dependency domains'),
  }));
}

function browserLimitFor(strategy, browserCount) {
  if (strategy === VERIFIED_REUSE || strategy === 'quick-edit') return Math.min(2, browserCount);
  if (strategy === 'targeted') return Math.min(4, browserCount);
  return maxLanes;
}

function buildLanes(selected, strategy, history) {
  const lanes = [];
  const coreTasks = selected.filter(task => task.group === 'core');
  if (coreTasks.length) {
    lanes.push({id: 'core', setupClass: 'tooling', seconds: null, tests: coreTasks.map(t => t.id)});
  }
  const securityTasks = selected.filter(task => task.group === 'security');
  if (securityTasks.length) {
    lanes.push({id: 'security', setupClass: 'tooling', seconds: null, tests: securityTasks.map(t => t.id)});
  }
  const g12Tasks = selected.filter(task => task.group === 'g12-preview');
  const g12Scheduled = scheduleG12Lanes(g12Tasks, strategy, history);
  lanes.push(...g12Scheduled.lanes);

  const browserTasks = selected.filter(task => task.group === 'browser');
  if (browserTasks.length) {
    const limit = browserLimitFor(strategy, browserTasks.length);
    const assigned = schedule(browserTasks, history, limit);
    lanes.push(...assigned.lanes);
  }
  return {lanes, g12SharedStage: g12Scheduled.sharedStage};
}

function createPlan(ctx, provenance, mode = 'web', options = {}) {
  const {
    precision = precisionMode(),
    diffChanges = diff,
    readDifficulty,
    readSocrates = readSocratesBlob,
    readTextbook = readTextbookBlob,
    readFile = readGitFile,
    resolveTree = resolveTreeSha,
    toolchainFingerprint: fpOverride,
    reuseCandidate = null,
    payload = {},
    nowMs = Date.now(),
    forceFull = false,
  } = options;
  assert(['web', 'android'].includes(mode), 'Unknown audit type');
  assert(mode !== 'android' || ctx.event === 'workflow_dispatch', 'Android audit requires a manual dispatch');

  let base = provenance.baseline;
  let fallback = provenance.reason;
  let changes = [];
  if (base) {
    try {
      changes = diffChanges(base.sha, ctx.sha);
    } catch {
      base = null;
      fallback = 'Git could not produce a supported diff';
    }
  }
  if (!base) fallback ||= 'Missing trusted base';

  const treeSha = resolveTree(ctx.sha);
  const prHeadSha = ctx.event === 'pull_request' && validSha(payload.pull_request?.head?.sha)
    ? payload.pull_request.head.sha : null;
  const toolchainFingerprint = fpOverride || computeToolchainFingerprint();

  const scoped = canScope(ctx, mode, base, fallback, forceFull);
  const textbookProof = scoped && Boolean(textbookPaths(changes))
    ? textbookEdits(base.sha, ctx.sha, changes, readTextbook, readSocrates) : null;
  const changedDifficultyIds = scoped && isDifficultyEdit(changes)
    ? difficultyEdits(base.sha, ctx.sha, changes, readDifficulty) : [];
  const changedSocratesIds = scoped && isSocratesEdit(changes)
    ? socratesEdits(base.sha, ctx.sha, changes, readSocrates) : [];

  const classificationOptions = {
    base: base?.sha || null,
    candidate: ctx.sha,
    readFile,
    textbookProof,
    mode,
    fallback: forceFull ? 'HYPERDRIVE_FORCE_FULL is active' : fallback,
    event: ctx.event,
  };
  let fullClassification = classifyChanges(changes, classificationOptions);
  let shadowComparison = null;
  const precisionScope = fullClassification.proof.some(p => p.ruleId.startsWith('precision-'));
  if (scoped && precisionScope && precision !== 'enforce') {
    const proposal = fullClassification;
    shadowComparison = {
      strategy: proposal.strategy, ids: proposal.ids, chapters: proposal.socratesChapters,
      lanes: buildLanes(proposal.selectedTasks, proposal.strategy, provenance.history || []).lanes,
      proof: proposal.proof,
    };
    fullClassification = classifyChanges(changes, {...classificationOptions, fallback: 'Precision shadow audit'});
  }

  // If socrates-ch6-data.js changed cleanly without specific IDs (or exceeded MAX_CHANGED),
  // fail closed to full validation so all 12 SOCRATES shards run.
  const socratesDataOnly = changes.length === 1 && isSocratesEdit(changes);
  if (socratesDataOnly && scoped && !changedSocratesIds.length) {
    fullClassification.strategy = 'full';
    fullClassification.tier = 'full';
    fullClassification.unresolved.push('SOCRATES data edit exceeded scoped threshold or failed canonical proof; escalated to Full.');
    fullClassification.reasons.push('SOCRATES data edit exceeded scoped threshold or failed canonical proof; escalated to Full.');
    fullClassification.ids = fullTaskList().map(t => t.id);
    fullClassification.socratesChapters = [];
  }

  const classification = {
    version: fullClassification.version,
    strategy: forceFull ? 'full' : fullClassification.strategy,
    tier: forceFull ? 'full' : fullClassification.strategy,
    docsOnly: forceFull ? false : fullClassification.docsOnly,
    domains: fullClassification.domains,
    socratesChapters: forceFull ? [] : fullClassification.socratesChapters,
    reasons: fullClassification.reasons,
    unresolved: fullClassification.unresolved,
    proof: fullClassification.proof,
    explicitTaskIds: fullClassification.explicitTaskIds,
    ids: forceFull ? fullTaskList().map(t => t.id) : fullClassification.ids,
    exclusions: fullClassification.exclusions,
    hasG12: forceFull ? true : fullClassification.hasG12,
    hasBrowser: forceFull ? true : fullClassification.hasBrowser,
    hasSecurity: forceFull ? true : fullClassification.hasSecurity,
  };

  const baseStrategy = scoped ? classification.strategy : 'full';
  const requiredForMain = selectedTasksFor(classification, baseStrategy, null).map(t => t.id);

  // Evaluate pre-merge -> post-merge cryptographic evidence reuse on push to main.
  // Allow reusing a passing FULL PR run even if an earlier baseline mirror was unavailable;
  // reusing a quick-edit/targeted PR still requires a verified publication baseline.
  const canConsiderReuse = !shadowComparison && !forceFull && mode === 'web' && ctx.event === 'push' && reuseCandidate &&
    (Boolean(base && !fallback) || reuseCandidate.prPlan?.strategy === 'full');

  const reuseAnalysis = evaluateReuseCandidate({
    ctx,
    payload,
    candidateTree: treeSha,
    toolchainFingerprint,
    requiredTaskIds: requiredForMain,
    expectedDifficultyIds: changedDifficultyIds,
    expectedSocratesScope: {chapters: classification.socratesChapters, ids: changedSocratesIds},
    candidateRecord: canConsiderReuse ? reuseCandidate : null,
    nowMs,
    forceFull,
  });

  const strategy = reuseAnalysis.eligible ? VERIFIED_REUSE : baseStrategy;
  const selected = selectedTasksFor(classification, strategy, reuseAnalysis);
  const {lanes, g12SharedStage} = buildLanes(selected, strategy, provenance.history || []);

  return {
    version: 3,
    ...ctx,
    mode,
    digest,
    graphDigest,
    treeSha,
    prHeadSha,
    toolchainFingerprint,
    strategy,
    base,
    fallback,
    changes,
    classification,
    shadowComparison,
    reuseAnalysis,
    socratesChapters: strategy === 'targeted' ? classification.socratesChapters : [],
    changedDifficultyIds: strategy === 'targeted' ? changedDifficultyIds : [],
    changedSocratesIds: strategy === 'targeted' ? changedSocratesIds : [],
    textbookProof: strategy === 'targeted' ? textbookProof : null,
    g12SharedStage,
    lanes,
    exclusions: exclusionsFor(selected, classification, strategy, reuseAnalysis),
  };
}

function expectedJobs(plan) {
  const hasCore = plan.lanes.some(l => l.id === 'core');
  const hasSecurity = plan.lanes.some(l => l.id === 'security');
  const hasG12Stage = Boolean(plan.g12SharedStage);
  const hasG12Preview = plan.lanes.some(l => isPreviewLane(l.id));
  const hasBrowser = plan.lanes.some(l => l.id.startsWith('browser-'));
  return {
    plan: 'success',
    core: hasCore ? 'success' : 'skipped',
    security: hasSecurity ? 'success' : 'skipped',
    'g12-stage': hasG12Stage ? 'success' : 'skipped',
    'g12-preview': hasG12Preview ? 'success' : 'skipped',
    'full-browser': hasBrowser ? 'success' : 'skipped',
    'android-audit': plan.mode === 'android' ? 'success' : 'skipped',
  };
}

function verifyPlan(plan, ctx, {forceFull = false, readFile = readGitFile, precision = precisionMode()} = {}) {
  assert.equal(plan.version, 3, 'Unsupported plan version');
  assert.equal(plan.digest, digest, 'Test registry digest mismatch');
  assert.equal(plan.graphDigest, graphDigest, 'Dependency graph digest mismatch');
  assert(ALL_STRATEGIES.has(plan.strategy), 'Unknown execution strategy: ' + plan.strategy);
  assert(['web', 'android'].includes(plan.mode), 'Invalid audit mode');
  assert(plan.mode !== 'android' || ctx.event === 'workflow_dispatch', 'Android audit requires manual dispatch');
  for (const [key, value] of Object.entries(ctx)) assert.equal(plan[key], value, 'Plan ' + key + ' mismatch');
  assert(Array.isArray(plan.changes) && Array.isArray(plan.lanes));
  assert(plan.base ? validSha(plan.base.sha) && !plan.fallback : typeof plan.fallback === 'string',
    'Missing trusted base or fallback');

  if (plan.shadowComparison) assert.equal(plan.strategy, 'full', 'Shadow audit cannot suppress a task');
  if (forceFull) {
    assert.equal(plan.strategy, 'full', 'HYPERDRIVE_FORCE_FULL requires full execution');
  }
  if (plan.strategy === 'quick-edit' || plan.strategy === 'targeted') {
    assert(canScope(ctx, plan.mode, plan.base, plan.fallback, forceFull), 'Scoped execution is ineligible');
  }
  if (plan.strategy === VERIFIED_REUSE) {
    assert.equal(ctx.event, 'push', 'verified-reuse requires push event');
    assert(!forceFull, 'HYPERDRIVE_FORCE_FULL prohibits evidence reuse');
    assert(plan.reuseAnalysis?.eligible === true, 'verified-reuse requires eligible cryptographic analysis');
    assert.equal(plan.reuseAnalysis.treeSha, plan.treeSha, 'verified-reuse treeSha mismatch');
    assert.equal(plan.reuseAnalysis.toolchainFingerprint, plan.toolchainFingerprint, 'verified-reuse fingerprint mismatch');
    assert(plan.reuseAnalysis.matchedRun?.runId && plan.reuseAnalysis.matchedRun?.planHash, 'Missing matched PR provenance');
    const {freshTaskIds, reusedTaskIds} = plan.reuseAnalysis;
    assert(Array.isArray(freshTaskIds) && Array.isArray(reusedTaskIds), 'Invalid reuse coverage ledger');
    const all = [...freshTaskIds, ...reusedTaskIds];
    assert(all.every(id => byId.has(id)) && new Set(all).size === all.length, 'Duplicate or unknown task in reuse ledger');
    assert([...ALWAYS_FRESH_ON_MAIN].every(id => freshTaskIds.includes(id)), 'Mandatory fresh checks missing');
  }

  if (plan.textbookProof !== null) {
    assert.equal(plan.strategy, 'targeted', 'Textbook proof only valid in targeted strategy');
    assert(validTextbookProof(plan.textbookProof, plan.changes), 'Invalid textbook proof');
  }
  if (plan.changedDifficultyIds.length) {
    assert(plan.changedDifficultyIds.every(id => typeof id === 'string' && questionId.test(id)) &&
      new Set(plan.changedDifficultyIds).size === plan.changedDifficultyIds.length, 'Invalid difficulty proof');
  }
  if (plan.changedSocratesIds.length) {
    assert(plan.changedSocratesIds.length <= MAX_CHANGED &&
      plan.changedSocratesIds.every(id => validKeys.has(id)) &&
      new Set(plan.changedSocratesIds).size === plan.changedSocratesIds.length, 'Invalid SOCRATES ID proof');
  }
  if (plan.socratesChapters.length) {
    assert(plan.socratesChapters.every(c => Number.isInteger(c) && c >= 1 && c <= 12) &&
      new Set(plan.socratesChapters).size === plan.socratesChapters.length, 'Invalid SOCRATES chapter scope');
  }

  if (plan.strategy === 'quick-edit' || plan.strategy === 'targeted') {
    const recomputed = classifyChanges(plan.changes, {
      base: plan.base?.sha || null,
      candidate: plan.sha,
      readFile,
      textbookProof: plan.textbookProof,
      mode: plan.mode,
      fallback: plan.fallback,
      event: plan.event,
    });
    if (recomputed.proof.some(p => p.ruleId.startsWith('precision-'))) {
      assert.equal(precision, 'enforce', 'Precision selection disabled');
    }
    assert.deepEqual(plan.socratesChapters, recomputed.socratesChapters, 'Chapter scope differs from graph');
    assert.deepEqual(plan.classification.proof, recomputed.proof, 'Dependency proof differs from graph');
    assert.equal(plan.classification.strategy, recomputed.strategy, 'Inconsistent strategy classification');
    assert.deepEqual(plan.classification.domains, recomputed.domains, 'Inconsistent active domains');
    assert.deepEqual(plan.classification.ids, recomputed.ids, 'Inconsistent task selection');
    assert.equal(plan.strategy, recomputed.strategy, 'Plan strategy does not match classification');
  }

  const selected = selectedTasksFor(plan.classification, plan.strategy, plan.reuseAnalysis);
  assert.deepEqual(plan.exclusions, exclusionsFor(selected, plan.classification, plan.strategy, plan.reuseAnalysis));

  const expected = selected.map(task => task.id);
  const actual = [];
  const seenLaneIds = new Set();
  const browserLanes = plan.lanes.filter(l => l.id.startsWith('browser-'));
  const g12StageLane = plan.lanes.find(l => l.id === 'g12-stage');
  const g12PreviewLanes = plan.lanes.filter(l => isPreviewLane(l.id));

  assert(browserLanes.length <= maxLanes, 'Browser lane count exceeds capacity');
  assert.equal(Boolean(g12StageLane), Boolean(plan.g12SharedStage), 'g12-stage lane presence mismatch');
  if (plan.g12SharedStage) {
    assert.deepEqual(g12StageLane.tests, ['g12-staged'], 'g12-stage lane must execute only g12-staged');
    assert(g12PreviewLanes.length >= 2, 'Shared g12-stage requires at least two consuming preview lanes');
  }

  for (const lane of plan.lanes) {
    assert(!seenLaneIds.has(lane.id), 'Duplicate lane ID: ' + lane.id);
    seenLaneIds.add(lane.id);
    assert(Array.isArray(lane.tests) && lane.tests.length > 0, 'Empty lane: ' + lane.id);
    assert(lane.tests.every(id => byId.has(id)), 'Unknown test ID in lane ' + lane.id);
    if (lane.id.startsWith('browser-')) {
      assert(Number.isFinite(lane.seconds) && lane.seconds > 0);
      assert.equal(lane.setupClass, lane.tests.some(id => byId.get(id).engines.includes('webkit')) ? 'webkit' : 'chromium');
      assert(lane.tests.every(id => byId.get(id).group === 'browser'));
    } else if (lane.id === 'core') {
      assert.equal(lane.setupClass, 'tooling');
      assert(lane.tests.every(id => byId.get(id).group === 'core'));
    } else if (lane.id === 'security') {
      assert.equal(lane.setupClass, 'tooling');
      assert(lane.tests.every(id => byId.get(id).group === 'security'));
    } else if (lane.id === 'g12-stage') {
      assert.equal(lane.setupClass, 'tooling');
      assert.deepEqual(lane.tests, ['g12-staged']);
    } else if (isPreviewLane(lane.id)) {
      assert.equal(lane.setupClass, 'chromium-python');
      assert(lane.tests.every(id => byId.get(id).group === 'g12-preview'));
    } else {
      throw Error('Unknown lane ID: ' + lane.id);
    }
    actual.push(...lane.tests);
  }
  assert.deepEqual(actual.sort(), expected.sort(), 'Missing, extra or duplicate test assignment');

  // Mandatory release invariants
  if (plan.event === 'push') {
    assert(actual.includes('pages-staged'), 'Push to main must always build and verify pages-staged');
  }
  assert(actual.includes('node site/tools/validate_curriculum.cjs'), 'Curriculum validation must never be omitted');
  assert(actual.includes('node site/tools/check_site.cjs'), 'Site integrity check must never be omitted');
  assert(actual.includes('node site/tools/test_video_coming_soon.cjs'), 'Video hold guard must never be omitted');
  if (plan.strategy === 'full') {
    assert(actual.includes('npm run test:security'), 'Full validation must always run Firestore security checks');
  }
  return plan;
}

function verifyTargetedDiff(plan, readDiff = diff, readDifficulty, isAncestor = ancestor, readSocrates = readSocratesBlob, readTextbook = readTextbookBlob, readFile = readGitFile) {
  if (!SCOPED_STRATEGIES.has(plan.strategy)) return;
  if (plan.strategy === VERIFIED_REUSE) {
    assert.equal(resolveTreeSha(plan.sha), plan.treeSha, 'Candidate Git tree changed since planning');
    assert.equal(plan.reuseAnalysis?.treeSha, plan.treeSha, 'Reused PR tree mismatch');
    return;
  }
  assert(isAncestor(plan.base.sha, plan.sha), 'Scoped base is not an ancestor of the candidate');
  const actual = readDiff(plan.base.sha, plan.sha);
  assert.deepEqual(actual, plan.changes, 'Scoped plan differs from the candidate tree');
  if (isDifficultyEdit(actual) || plan.changedDifficultyIds.length) {
    assert.deepEqual(difficultyEdits(plan.base.sha, plan.sha, actual, readDifficulty), plan.changedDifficultyIds,
      'Difficulty proof differs from the candidate tree');
  }
  if (isSocratesEdit(actual) || plan.changedSocratesIds.length) {
    assert.deepEqual(socratesEdits(plan.base.sha, plan.sha, actual, readSocrates), plan.changedSocratesIds,
      'SOCRATES proof differs from the candidate tree');
  }
  if (plan.textbookProof) {
    const proof = textbookEdits(plan.base.sha, plan.sha, actual, readTextbook, readSocrates);
    assert(proof, 'Textbook proof is no longer valid');
    assert.deepEqual(proof, plan.textbookProof, 'Textbook proof differs from the candidate tree');
  }
  const recomputed = classifyChanges(actual, {
    base: plan.base.sha,
    candidate: plan.sha,
    readFile,
    textbookProof: plan.textbookProof,
    mode: plan.mode,
    fallback: plan.fallback,
    event: plan.event,
  });
  assert.deepEqual(plan.socratesChapters, recomputed.socratesChapters, 'Recomputed chapter scope differs from candidate tree');
  assert.equal(recomputed.strategy, plan.strategy, 'Recomputed strategy differs from candidate tree');
  assert.deepEqual(recomputed.ids, plan.classification.ids, 'Recomputed task selection differs from candidate tree');
}

function verifyGateProvenance(plan, ctx, {
  payload = {}, forceFull = false,
  getProvenance = (candidate, event) => selectBase(candidate, discover, event),
  getReuseCandidate = discoverMergedPrRun,
  plannerOptions = {},
} = {}) {
  const resolveTree = plannerOptions.resolveTree || resolveTreeSha;
  const fingerprint = plannerOptions.toolchainFingerprint || computeToolchainFingerprint();
  assert(validSha(plan.treeSha), 'Missing verified candidate tree');
  assert.equal(plan.treeSha, resolveTree(ctx.sha), 'Gate candidate tree mismatch');
  assert.equal(plan.toolchainFingerprint, fingerprint, 'Gate toolchain fingerprint mismatch');
  if (!SCOPED_STRATEGIES.has(plan.strategy)) return;
  const trusted = getProvenance(ctx, payload);
  if (plan.strategy !== VERIFIED_REUSE) {
    assert(trusted?.baseline && !trusted.reason, 'Gate could not independently establish a verified publication baseline');
    assert.deepEqual(plan.base, trusted.baseline, 'Gate publication baseline differs from planner');
    return;
  }
  assert(!forceFull, 'Gate policy prohibits evidence reuse under force-full');
  const candidateRecord = getReuseCandidate(ctx.sha);
  const recomputed = createPlan(ctx, trusted, plan.mode, {
    ...plannerOptions, payload, forceFull,
    reuseCandidate: candidateRecord, toolchainFingerprint: fingerprint, resolveTree,
  });
  assert.equal(recomputed.strategy, VERIFIED_REUSE, 'Gate independently rejected pre-merge evidence reuse');
  for (const key of ['changes', 'classification', 'reuseAnalysis', 'treeSha', 'toolchainFingerprint']) {
    assert.deepEqual(plan[key], recomputed[key], 'Gate independently recomputed ' + key + ' differs from plan');
  }
  const taskIds = p => p.lanes.flatMap(l => l.tests).sort();
  assert.deepEqual(taskIds(plan), taskIds(recomputed), 'Gate fresh task coverage mismatch');
}

function verifyEvidence(plan, planHash, evidence, results) {
  assert.deepEqual(results, expectedJobs(plan), 'Missing, skipped or failed required job');
  assert.equal(evidence.length, plan.lanes.length, 'Wrong number of lane records');
  const byLane = new Map(evidence.map(record => [record.id, record]));

  let expectedStageManifest = null;
  if (plan.g12SharedStage) {
    const stageRecord = byLane.get('g12-stage');
    assert(stageRecord && stageRecord.stageArtifact, 'Missing verified g12-stage artifact metadata');
    assert(/^[a-f0-9]{64}$/.test(stageRecord.stageArtifact.manifestSha256), 'Invalid g12-stage manifestSha256');
    assert(/^[a-f0-9]{64}$/.test(stageRecord.stageArtifact.sourceFingerprint), 'Invalid g12-stage sourceFingerprint');
    expectedStageManifest = stageRecord.stageArtifact;
  }

  for (const lane of plan.lanes) {
    const record = byLane.get(lane.id);
    assert(record, 'Missing or duplicate lane evidence: ' + lane.id);
    for (const key of ['sha', 'runId', 'attempt', 'digest', 'treeSha', 'toolchainFingerprint']) {
      assert.equal(record[key], plan[key], 'Stale lane ' + lane.id + ' field ' + key);
    }
    assert.equal(record.version, 3, 'Unsupported evidence version');
    assert.equal(record.planHash, planHash, 'Evidence belongs to another plan');
    assert.equal(record.runner, runner);
    assert.equal(record.setupClass, lane.setupClass);
    assert(validDuration(record.setupMs) && validDuration(record.testMs));

    if (plan.g12SharedStage && isPreviewLane(lane.id)) {
      assert(record.preparation && record.preparation.outcome === 'passed', 'Missing Grade 12 stage verification evidence: ' + lane.id);
      assert(validDuration(record.preparation.ms) && record.testMs >= record.preparation.ms);
      if (record.preparation.mode === 'verified-artifact') {
        assert.equal(record.preparation.id, 'g12-stage-verify');
        assert.equal(record.preparation.manifestSha256, expectedStageManifest.manifestSha256, 'G12 stage manifest hash mismatch on ' + lane.id);
        assert.equal(record.preparation.sourceFingerprint, expectedStageManifest.sourceFingerprint, 'G12 stage source fingerprint mismatch on ' + lane.id);
      } else {
        assert.equal(record.preparation.id, 'g12-staged', 'Invalid G12 stage preparation mode on ' + lane.id);
      }
    } else if (!plan.g12SharedStage && isPreviewLane(lane.id) && lane.id !== 'g12-preview') {
      assert.equal(record.preparation?.id, 'g12-staged', 'Missing independent Grade 12 stage evidence');
      assert.equal(record.preparation.outcome, 'passed');
      assert(validDuration(record.preparation.ms) && record.testMs >= record.preparation.ms);
    } else if (lane.id !== 'g12-stage') {
      assert.equal(record.preparation, undefined, 'Unexpected extra stage preparation on ' + lane.id);
    }

    assert(Array.isArray(record.results) && record.results.every(result =>
      result.outcome === 'passed' && validDuration(result.ms)), 'Invalid task result in ' + lane.id);
    assert.deepEqual(record.results.map(result => result.id), lane.tests, 'Incomplete or duplicated lane: ' + lane.id);
  }
}

function loadPlan(file, ctx, {forceFull = false} = {}) {
  assert.equal(git(['rev-parse', 'HEAD']).toString().trim(), ctx.sha, 'Checkout is not the candidate');
  const raw = fs.readFileSync(file);
  const checksum = hash(raw);
  if (process.env.GITHUB_ACTIONS === 'true' || process.env.EXPECTED_PLAN_HASH) {
    assert.equal(checksum, process.env.EXPECTED_PLAN_HASH, 'Plan artifact integrity failure');
  }
  const parsed = JSON.parse(raw);
  return {plan: verifyPlan(parsed, ctx, {forceFull}), checksum};
}

function runLane(plan, checksum, laneId, target) {
  const lane = plan.lanes.find(item => item.id === laneId);
  assert(lane, 'No planned lane: ' + laneId);
  if (lane.tests.some(id => id.startsWith('python site/tools/ci/library-browser.py '))) {
    assert.equal(plan.toolchainFingerprint, computeToolchainFingerprint(), 'Library browser version or toolchain drift');
  }
  const start = Date.now();
  const setupStart = Number(process.env.LANE_STARTED_MS || start);
  const work = path.join(path.dirname(path.resolve(target)), lane.id);
  fs.mkdirSync(work, {recursive: true});
  const env = {
    ...process.env,
    GITHUB_SHA: plan.sha,
    HYPERDRIVE_WORK: work,
    TRIGGLE_REQUIRE_MIGRATION_HISTORY: '1',
    HYPERDRIVE_G12_DIFFICULTY_IDS: JSON.stringify(plan.changedDifficultyIds || []),
    HYPERDRIVE_SOCRATES_EXERCISES: JSON.stringify(exercisesFor(plan.changedSocratesIds || [])),
    HYPERDRIVE_SOCRATES_IDS: JSON.stringify(plan.changedSocratesIds || []),
    HYPERDRIVE_SOCRATES_CHAPTERS: JSON.stringify(plan.socratesChapters || []),
    PAGES_STAGE: path.join(work, 'pages'),
    G12_STAGE: path.join(work, 'g12-release'),
    G12_SCREENSHOTS: path.join(work, 'g12-screenshots'),
  };
  const record = {
    version: 3, id: lane.id, sha: plan.sha, treeSha: plan.treeSha,
    toolchainFingerprint: plan.toolchainFingerprint,
    digest, runId: plan.runId, attempt: plan.attempt,
    planHash: checksum, runner, setupClass: lane.setupClass,
    setupMs: start - setupStart, testMs: 0, results: [],
  };

  if (plan.g12SharedStage && isPreviewLane(lane.id)) {
    const prepStarted = Date.now();
    const archivePath = process.env.G12_STAGE_ARCHIVE;
    const manifestPath = process.env.G12_STAGE_MANIFEST;
    if (archivePath && manifestPath && fs.existsSync(archivePath) && fs.existsSync(manifestPath)) {
      console.log('=== HYPERDRIVE verified Grade 12 stage artifact unpack ===');
      fs.mkdirSync(env.G12_SCREENSHOTS, {recursive: true});
      const res = spawnSync('python3', [
        path.join(root, 'site/tools/ci/g12-stage-manifest.py'),
        'unpack', archivePath, env.G12_STAGE, manifestPath,
        plan.sha, String(plan.runId), String(plan.attempt), checksum,
      ], {cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit']});
      const ok = res.status === 0 && !res.error && !res.signal;
      let meta = {};
      if (ok) {
        try { meta = JSON.parse((res.stdout || '').trim().split('\n').at(-1)); } catch { /* handled below */ }
      }
      record.preparation = {
        id: 'g12-stage-verify',
        mode: 'verified-artifact',
        outcome: ok && meta.manifestSha256 && meta.sourceFingerprint ? 'passed' : 'failed',
        manifestSha256: meta.manifestSha256 || null,
        sourceFingerprint: meta.sourceFingerprint || null,
        ms: Date.now() - prepStarted,
      };
      record.testMs = Date.now() - start;
      write(target, record);
      if (record.preparation.outcome !== 'passed') {
        throw Error('Verified Grade 12 stage artifact verification failed');
      }
      console.log('PASS verified Grade 12 stage artifact (' + meta.fileCount + ' files) in ' + (record.preparation.ms / 1000).toFixed(1) + 's');
    } else {
      console.log('=== HYPERDRIVE local isolated Grade 12 stage build ===');
      const stage = byId.get('g12-staged');
      const res = spawnSync('bash', ['-euo', 'pipefail', '-c', stage.command], {cwd: root, env, stdio: 'inherit'});
      record.preparation = {
        id: stage.id,
        mode: 'local-build',
        outcome: res.status === 0 && !res.error && !res.signal ? 'passed' : 'failed',
        ms: Date.now() - prepStarted,
      };
      record.testMs = Date.now() - start;
      write(target, record);
      if (record.preparation.outcome !== 'passed') throw Error('Local Grade 12 staging failed');
    }
  }

  for (const id of lane.tests) {
    const task = byId.get(id);
    console.log('\n=== ' + id + ' ===');
    const taskStart = Date.now();
    const options = {cwd: root, env, stdio: 'inherit'};
    if (oldBrowserCommands.has(id)) options.timeout = 8 * 60 * 1000;
    const result = spawnSync('bash', ['-euo', 'pipefail', '-c', task.command], options);
    const outcome = result.error?.code === 'ETIMEDOUT' ? 'timed-out' :
      result.status === 0 && !result.signal && !result.error ? 'passed' : 'failed';
    const elapsed = Date.now() - taskStart;
    record.results.push({id, outcome, ms: elapsed});
    record.testMs = Date.now() - start;
    write(target, record);
    console.log(outcome.toUpperCase() + ' ' + id + ' in ' + (elapsed / 1000).toFixed(1) + 's');
    if (outcome !== 'passed') {
      throw Error('Required task ' + outcome + ': ' + id + ' (' + (result.error?.code || result.signal || result.status) + ')');
    }
  }

  if (lane.id === 'g12-stage') {
    const manifestFile = path.join(work, 'g12-stage-manifest.json');
    const archiveFile = path.join(work, 'g12-stage.tar.gz');
    const pack = spawnSync('python3', [
      path.join(root, 'site/tools/ci/g12-stage-manifest.py'),
      'pack', env.G12_STAGE, manifestFile, archiveFile,
      plan.sha, String(plan.runId), String(plan.attempt), checksum,
    ], {cwd: root, env, encoding: 'utf8', stdio: ['ignore', 'pipe', 'inherit']});
    if (pack.status !== 0 || pack.error || pack.signal) {
      throw Error('Failed to build verified Grade 12 stage manifest and archive');
    }
    const meta = JSON.parse((pack.stdout || '').trim().split('\n').at(-1));
    record.stageArtifact = meta;
    record.testMs = Date.now() - start;
    write(target, record);
    console.log('PASS packed immutable G12 stage artifact: ' + meta.fileCount + ' files, manifest=' + meta.manifestSha256.slice(0, 16));
  }
}

function summary(lines) {
  if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, lines.join('\n') + '\n');
}

function verifyAll(plan, checksum, evidenceDir, results, output) {
  const entries = fs.readdirSync(evidenceDir);
  const evidence = entries.map(entry => {
    const filenames = fs.readdirSync(path.join(evidenceDir, entry));
    assert.deepEqual(filenames, ['evidence.json'], 'Unexpected evidence files for ' + entry);
    const record = json(path.join(evidenceDir, entry, 'evidence.json'));
    assert.equal(entry, 'hyperdrive-evidence-' + plan.attempt + '-' + record.id);
    return record;
  });

  verifyEvidence(plan, checksum, evidence, results);
  let times;
  try {
    if (process.env.GH_TOKEN) times = jobTimes(plan.runId, plan.attempt);
  } catch {
    console.log('Actions job timing API unavailable; test and setup timings are recorded.');
  }
  const names = {
    core: 'Required tests for selected risk',
    security: 'Firestore security on major changes',
    'g12-stage': 'Build verified Grade 12 stage artifact',
  };
  const rows = evidence.map(record => {
    const name = names[record.id] ||
      (isPreviewLane(record.id) ? 'Grade 12 published preview integrity - ' + record.id : 'Full Chromium/WebKit regression - ' + record.id);
    const started = times?.started[name];
    const finished = times?.finished[name];
    const queueMs = Number.isFinite(started) && Number.isFinite(times.readyAt) ? Math.max(0, started - times.readyAt) : null;
    const jobMs = Number.isFinite(started) && Number.isFinite(finished) ? finished - started : null;
    return {...record, queueMs, jobMs};
  });
  write(output, {
    version: 3,
    sha: plan.sha,
    treeSha: plan.treeSha,
    toolchainFingerprint: plan.toolchainFingerprint,
    attempt: plan.attempt,
    runId: plan.runId,
    digest,
    graphDigest,
    strategy: plan.strategy,
    lanes: rows,
  });
  const seconds = ms => ms === null ? 'unavailable' : (ms / 1000).toFixed(1) + 's';
  summary([
    '### HYPERDRIVE LEAN quality gate',
    '',
    'All required jobs and ' + rows.reduce((sum, row) => sum + row.results.length, 0) + ' test results verified for `' + plan.sha + '` (strategy: `' + plan.strategy + '`).',
    ...(plan.strategy === VERIFIED_REUSE ? [
      '- Cryptographically reused ' + plan.reuseAnalysis.reusedTaskIds.length + ' pre-merge task results from PR #' + plan.reuseAnalysis.matchedRun.prNumber + ' (run `' + plan.reuseAnalysis.matchedRun.runId + '`, tree `' + plan.treeSha + '`).',
    ] : []),
    '', '| Job | Tests | Planned setup + tests | Setup | Tests elapsed | After plan | Job duration |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...rows.map(row => {
      const planned = plan.lanes.find(lane => lane.id === row.id)?.seconds;
      return '| ' + row.id + ' | ' + row.results.length + ' | ' + (planned ? planned.toFixed(1) + 's' : 'unavailable') +
        ' | ' + [row.setupMs, row.testMs, row.queueMs, row.jobMs].map(seconds).join(' | ') + ' |';
    }),
    '', plan.event === 'push' ? 'Next step is the verified Pages publish workflow, followed by Cloudflare verification.' :
      'Audit complete. This event does not publish.',
  ]);
  console.log('Passed Triggle quality gate for ' + plan.sha);
}

function verifyTrustedScopeBeforeEvidence(plan, ctx, payload, forceFull) {
  verifyTargetedDiff(plan);
  verifyGateProvenance(plan, ctx, {payload, forceFull});
}

function main([action, file, argument, output]) {
  const ctx = context();
  const forceFull = process.env.HYPERDRIVE_FORCE_FULL === 'true';
  if (action === 'plan') {
    const event = process.env.GITHUB_EVENT_PATH ? json(process.env.GITHUB_EVENT_PATH) : {};
    const provenance = selectBase(ctx, discover, event);
    const reuseCandidate = ctx.event === 'push' && !forceFull ? discoverMergedPrRun(ctx.sha) : null;
    const plan = verifyPlan(createPlan(ctx, provenance, argument || 'web', {
      forceFull,
      payload: event,
      reuseCandidate,
    }), ctx, {forceFull});
    write(file, plan);

    const browserMatrix = plan.lanes.filter(lane => lane.id.startsWith('browser-')).map(lane =>
      ({id: lane.id, engine: lane.setupClass, pages: lane.tests.includes('pages-staged'), pagesOnly: false}));
    const g12Matrix = plan.lanes.filter(lane => isPreviewLane(lane.id))
      .map(lane => ({id: lane.id}));
    const hasCore = plan.lanes.some(lane => lane.id === 'core');
    const hasSecurity = plan.lanes.some(lane => lane.id === 'security');
    const execution = plan.lanes.reduce((count, lane) => count + lane.tests.length, 0);
    console.log('HYPERDRIVE LEAN [' + plan.strategy + ']: ' + execution + '/' + tasks.length +
      ' tasks across ' + plan.lanes.length + ' lane(s). ' + plan.classification.reasons.join(' '));
    if (process.env.GITHUB_OUTPUT) {
      fs.appendFileSync(process.env.GITHUB_OUTPUT,
        'matrix=' + JSON.stringify({include: browserMatrix}) +
        '\ng12matrix=' + JSON.stringify({include: g12Matrix}) +
        '\nplan_hash=' + hash(fs.readFileSync(file)) +
        '\nrelease=' + (plan.mode === 'android') +
        '\nrun_core=' + hasCore +
        '\nrun_security=' + hasSecurity +
        '\nrun_browser=' + (browserMatrix.length > 0) +
        '\nrun_g12=' + (g12Matrix.length > 0) +
        '\ng12_shared_stage=' + Boolean(plan.g12SharedStage) +
        '\nstrategy=' + plan.strategy + '\n');
    }
    const safe = value => String(value).replace(/[^\w .,/=-]/g, '?');
    summary([
      '### HYPERDRIVE LEAN execution plan', '',
      '- Candidate: `' + ctx.sha + '` (tree `' + (plan.treeSha || 'unavailable') + '`)',
      '- Strategy: `' + plan.strategy + '` (force-full: `' + forceFull + '`)',
      '- Baseline: ' + (plan.base ? '`' + plan.base.sha + '` (run ' + plan.base.runId + ')' : 'Full audit'),
      ...(plan.shadowComparison ? ['- Precision shadow proposal would run ' + plan.shadowComparison.ids.length +
        ' tasks across ' + plan.shadowComparison.lanes.length + ' lanes. Full remains authoritative.'] : []),
      '- Active domains: ' + plan.classification.domains.join(', '),
      '- Executed tasks: `' + execution + '/' + tasks.length + '` across `' + plan.lanes.length + '` lane(s)',
      '- Security job: `' + hasSecurity + '` | G12 shared stage: `' + plan.g12SharedStage + '` | G12 preview lanes: `' + g12Matrix.length + '` | Browser lanes: `' + browserMatrix.length + '`',
      '- Pre-merge evidence reuse: `' + plan.reuseAnalysis.eligible + '` (' + safe(plan.reuseAnalysis.reason) + ')',
      ...plan.classification.reasons.slice(0, 15).map(reason => '  - ' + safe(reason)),
    ]);
    return;
  }
  const {plan, checksum} = loadPlan(file, ctx, {forceFull});
  if (action === 'run') runLane(plan, checksum, argument, output);
  else if (action === 'verify') {
    const event = process.env.GITHUB_EVENT_PATH ? json(process.env.GITHUB_EVENT_PATH) : {};
    verifyTrustedScopeBeforeEvidence(plan, ctx, event, forceFull);
    verifyAll(plan, checksum, argument, JSON.parse(process.env.CI_RESULTS), output);
  } else throw Error('Unknown Hyperdrive action: ' + action);
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    if (process.env.GITHUB_ACTIONS === 'true') {
      console.error('::error::' + error.message.split('\n', 1)[0].replaceAll('%', '%25'));
    } else {
      console.error(error.message);
    }
    process.exitCode = 1;
  }
}

module.exports = {
  ALL_STRATEGIES,
  context,
  createPlan,
  expectedJobs,
  selectBase,
  verifyEvidence,
  verifyPlan,
  verifyTargetedDiff,
  verifyGateProvenance,
};
