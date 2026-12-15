'use strict';

// HYPERDRIVE V2.0 Intelligent Dependency-Aware CI/CD Orchestrator.
// Supports Shadow Mode (default prior to independent approval), Enforced V2
// Execution Tiers (Express, Precision, Integration, Fortress, Release),
// Cryptographic Pre-Merge -> Post-Merge Evidence Reuse, Immutable Candidate-Specific
// Grade 12 Staging Artifacts, Balanced LPT Browser + Grade 12 Scheduling, and
// Instant Fail-Closed Override (HYPERDRIVE_FORCE_FULL=true).

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {spawnSync} = require('node:child_process');
const {tasks, byId, digest, root, socratesShards} = require('./registry.cjs');
const {ancestor, classify, diff, difficultyEdits, git, isDifficultyEdit, questionId, resolveCommit, validSha} = require('./change-plan.cjs');
const {classifyV2, graphDigest} = require('./dependency-graph.cjs');
const {computeToolchainFingerprint, evaluateReuseCandidate, resolveTreeSha, ALWAYS_FRESH_ON_MAIN} = require('./evidence-reuse.cjs');
const {discover, discoverMergedPrRun, jobTimes} = require('./github-history.cjs');
const {schedule, scheduleG12Lanes, runner, maxLanes, validDuration} = require('./schedule.cjs');

const render = 'bash site/tools/ci/tasks.sh trace-render';
const traceInput = /^(\.github\/workflows\/trace-video-|site\/tools\/trace_video_|site\/video-factory\/)/;
const ciValidationInput = /^(?:site\/tools\/ci\/|\.github\/workflows\/smart-ci\.yml$)/;
const targeted = 'grade-12-difficulty';
const socrates = 'grade-12-socrates';
const textbook = 'grade-12-textbook';
const verifiedReuse = 'verified-reuse';
const V2_STRATEGIES = new Set(['v2-express', 'v2-precision', 'v2-integration', 'v2-fortress', verifiedReuse]);
const ALL_STRATEGIES = new Set(['shadow', targeted, socrates, textbook, ...V2_STRATEGIES]);

const {textbookPaths, textbookEdits, validTextbookProof} = require('./textbook-scope.cjs');
const {dataPath, validKeys, isSocratesEdit, socratesEdits, exercisesFor, MAX_CHANGED} = require('./socrates-scope.cjs');
const readSocratesBlob = sha => git(['show', sha + ':' + dataPath]).toString('utf8');
const readTextbookBlob = (sha, file) => new TextDecoder('utf-8', {fatal: true}).decode(git(['show', sha + ':' + file]));
const readGitFile = (sha, file) => new TextDecoder('utf-8', {fatal: true}).decode(git(['show', sha + ':' + file]));
const isV1Targeted = strategy => strategy === targeted || strategy === socrates || strategy === textbook;
const isScopedStrategy = strategy => isV1Targeted(strategy) || V2_STRATEGIES.has(strategy);
const hash = input => createHash('sha256').update(input).digest('hex');
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');
const normalizeV2Mode = raw => raw === 'enforce' ? 'enforce' : 'shadow';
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
    // before is only a force-push/divergence sanity check. It grants no trust.
    const published = discoverHistory(ctx.sha, sha => ancestor(sha, ctx.sha), true);
    if (published.baseline && !ancestor(published.baseline.sha, payload.before)) {
      return {...published, baseline: null, reason: 'Published base diverges from push history'};
    }
    return published;
  }
  return {baseline: null, history: [], reason: 'Unsupported, diverged or forced update'};
}

function needsRender(changes, fallback, event) {
  return Boolean(fallback) || event === 'workflow_dispatch' || event === 'local' ||
    changes.some(change => change.paths.some(file => traceInput.test(file) || ciValidationInput.test(file)));
}

function canTarget(ctx, mode, base, fallback, changes, forceFull) {
  return !forceFull && mode === 'web' && ['pull_request', 'push'].includes(ctx.event) &&
    Boolean(base) && !fallback && isDifficultyEdit(changes);
}

function canSocrates(ctx, mode, base, fallback, changes, forceFull) {
  return !forceFull && mode === 'web' && ['pull_request', 'push'].includes(ctx.event) && Boolean(base) && !fallback && isSocratesEdit(changes);
}

function canTextbook(ctx, mode, base, fallback, changes, forceFull) {
  return !forceFull && mode === 'web' && ['pull_request', 'push'].includes(ctx.event) &&
    Boolean(base) && !fallback && Boolean(textbookPaths(changes));
}

function canV2Scope(ctx, mode, base, fallback, forceFull, v2Mode) {
  return !forceFull && v2Mode === 'enforce' && mode === 'web' &&
    ['pull_request', 'push'].includes(ctx.event) && Boolean(base) && !fallback;
}

function selectedTasksFor(projection, v2, strategy, shouldRender, reuseAnalysis) {
  if (strategy === verifiedReuse) {
    assert(reuseAnalysis?.eligible && Array.isArray(reuseAnalysis.freshTaskIds), 'Invalid verified-reuse selection');
    const freshSet = new Set(reuseAnalysis.freshTaskIds);
    for (const mandatory of ALWAYS_FRESH_ON_MAIN) {
      assert(freshSet.has(mandatory), 'Mandatory fresh release task missing from verified-reuse plan: ' + mandatory);
    }
    return tasks.filter(task => freshSet.has(task.id));
  }
  if (strategy === socrates) {
    // Keep security and exact Pages release artifacts. The canonical data file is
    // absent from GitHub Pages and only consumed by the Grade 12 reader.
    const ids = new Set(['node site/tools/validate_curriculum.cjs', 'node site/tools/check_site.cjs',
      'g12-staged', 'socrates-preflight', 'node development/g12/test_auth_security.mjs "$G12_STAGE"', 'pages-staged']);
    const selected = tasks.filter(task => ids.has(task.id) || task.group === 'security');
    assert([...ids].every(id => selected.some(task => task.id === id)), 'Incomplete SOCRATES task inventory');
    return selected;
  }
  if (V2_STRATEGIES.has(strategy)) {
    const v2Ids = new Set(v2.ids);
    return tasks.filter(task =>
      task.id !== 'socrates-preflight' &&
      (v2Ids.has(task.id) || task.group === 'security') &&
      (task.id !== render || shouldRender));
  }
  const projected = new Set(projection.ids);
  return tasks.filter(task =>
    task.id !== 'socrates-preflight' &&
    (!isV1Targeted(strategy) || projected.has(task.id) || task.group === 'security') &&
    (task.id !== render || shouldRender));
}

function exclusionsFor(selected, projection, v2, strategy, shouldRender, reuseAnalysis) {
  const included = new Set(selected.map(task => task.id));
  if (strategy === verifiedReuse) {
    const reused = new Set(reuseAnalysis?.reusedTaskIds || []);
    return tasks.filter(task => !included.has(task.id)).map(task => ({
      id: task.id,
      reason: task.id === 'socrates-preflight'
        ? 'All SOCRATES routes are covered by the verified pre-merge preflight shards'
        : reused.has(task.id)
          ? 'Cryptographically verified passing in trusted pre-merge PR run ' + reuseAnalysis.matchedRun.runId + ' on identical Git tree ' + reuseAnalysis.treeSha
          : task.id === render && !shouldRender
            ? 'No TRACE factory input changed'
            : 'Outside required scope and verified unchanged from published baseline',
    }));
  }
  if (V2_STRATEGIES.has(strategy)) {
    const v2Reasons = new Map((v2.exclusions || []).map(item => [item.id, item.reason]));
    return tasks.filter(task => !included.has(task.id)).map(task => ({
      id: task.id,
      reason: task.id === 'socrates-preflight'
        ? 'All SOCRATES routes are executed by the full preflight shards'
        : task.id === render && !shouldRender
          ? 'No TRACE factory input changed'
          : v2Reasons.get(task.id) || 'Outside audited V2 dependency domains',
    }));
  }
  const projected = new Set(projection.ids);
  return tasks.filter(task => {
    if (isV1Targeted(strategy)) return !included.has(task.id);
    return !projected.has(task.id) || !included.has(task.id);
  }).map(task => ({
    id: task.id,
    reason: task.id === 'socrates-preflight' && strategy !== socrates ? 'All SOCRATES routes are executed by the full preflight shards' :
      task.id === render && !shouldRender ? 'No TRACE factory input changed' :
      strategy === targeted ? 'Outside the audited Grade 12 difficulty scope' :
      strategy === textbook ? 'Outside the proved Grade 12 textbook formatting and shared dependency scope' :
      strategy === socrates ? 'Outside the audited SOCRATES data scope; unchanged from verified publication' : 'Outside projected domains only',
  }));
}

function browserLimitFor(strategy, browserCount) {
  if (strategy === verifiedReuse || strategy === 'v2-express') return Math.min(2, browserCount);
  if (isV1Targeted(strategy)) return Math.min(2, browserCount);
  if (strategy === 'v2-precision') return Math.min(6, browserCount);
  if (strategy === 'v2-integration') return Math.min(8, browserCount);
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
    v2Mode: rawV2Mode = 'shadow',
  } = options;
  const v2Mode = normalizeV2Mode(rawV2Mode);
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

  const textbookProof = canTextbook(ctx, mode, base, fallback, changes, forceFull) ?
    textbookEdits(base.sha, ctx.sha, changes, readTextbook, readSocrates) : null;
  const projection = classify(changes, base?.sha, ctx.sha, textbookProof);
  if (fallback) projection.reasons.unshift(fallback);
  if (mode === 'android') projection.tier = 'Release';

  const v2Full = classifyV2(changes, {
    base: base?.sha || null,
    candidate: ctx.sha,
    readFile,
    textbookProof,
    mode,
    fallback,
    event: ctx.event,
  });
  const v2 = {
    version: v2Full.version,
    tier: v2Full.tier,
    docsOnly: v2Full.docsOnly,
    domains: v2Full.domains,
    reasons: v2Full.reasons,
    unresolved: v2Full.unresolved,
    proof: v2Full.proof,
    explicitTaskIds: v2Full.explicitTaskIds,
    ids: v2Full.ids,
    exclusions: v2Full.exclusions,
    hasG12: v2Full.hasG12,
    hasBrowser: v2Full.hasBrowser,
  };

  const changedDifficultyIds = canTarget(ctx, mode, base, fallback, changes, forceFull) ?
    difficultyEdits(base.sha, ctx.sha, changes, readDifficulty) : [];
  const changedSocratesIds = canSocrates(ctx, mode, base, fallback, changes, forceFull) ?
    socratesEdits(base.sha, ctx.sha, changes, readSocrates) : [];

  const v1Strategy = changedDifficultyIds.length ? targeted : changedSocratesIds.length ? socrates : textbookProof ? textbook : 'shadow';
  const shouldRender = needsRender(changes, fallback, ctx.event);

  // Evaluate pre-merge -> post-merge cryptographic evidence reuse on push to main.
  const requiredForReuse = canV2Scope(ctx, mode, base, fallback, forceFull, 'enforce')
    ? selectedTasksFor(projection, v2, v1Strategy !== 'shadow' ? v1Strategy : 'v2-' + v2.tier.toLowerCase(), shouldRender, null).map(t => t.id)
    : tasks.filter(t => t.id !== 'socrates-preflight' && (t.id !== render || shouldRender)).map(t => t.id);

  const reuseAnalysis = evaluateReuseCandidate({
    ctx,
    payload,
    candidateTree: treeSha,
    toolchainFingerprint,
    requiredTaskIds: requiredForReuse,
    candidateRecord: v1Strategy === 'shadow' && base && !fallback ? reuseCandidate : null,
    nowMs,
    forceFull,
    v2Mode,
  });

  // Determine proposed V2 strategy vs authoritative executed strategy.
  let proposedStrategy = v1Strategy;
  if (!forceFull && mode === 'web' && ['pull_request', 'push'].includes(ctx.event) && base && !fallback) {
    if (reuseAnalysis.eligible) {
      proposedStrategy = verifiedReuse;
    } else if (v1Strategy === 'shadow') {
      proposedStrategy = 'v2-' + v2.tier.toLowerCase();
    }
  }

  const strategy = v2Mode === 'enforce' && !forceFull ? proposedStrategy : v1Strategy;
  const selected = selectedTasksFor(projection, v2, strategy, shouldRender, reuseAnalysis);
  const {lanes, g12SharedStage} = buildLanes(selected, strategy, provenance.history || []);

  // Build shadow comparison (V1 authoritative vs V2 proposed).
  const proposedSelected = selectedTasksFor(projection, v2, proposedStrategy, shouldRender, reuseAnalysis);
  const authSet = new Set(selected.map(t => t.id));
  const propSet = new Set(proposedSelected.map(t => t.id));
  const wouldExcludeIds = [...authSet].filter(id => !propSet.has(id)).sort();
  const wouldIncludeExtraIds = [...propSet].filter(id => !authSet.has(id)).sort();
  const shadowComparison = {
    v2Mode,
    authoritativeStrategy: strategy,
    proposedStrategy,
    authoritativeCount: selected.length,
    proposedCount: proposedSelected.length,
    wouldExcludeCount: wouldExcludeIds.length,
    wouldExcludeIds,
    wouldIncludeExtraIds,
    estimatedReductionPercent: selected.length ? Number(((1 - proposedSelected.length / selected.length) * 100).toFixed(1)) : 0,
    reuseEligible: reuseAnalysis.eligible,
    reuseReason: reuseAnalysis.reason,
  };

  return {
    version: 2,
    ...ctx,
    mode,
    v2Mode,
    digest,
    graphDigest,
    treeSha,
    prHeadSha,
    toolchainFingerprint,
    strategy,
    base,
    fallback,
    changes,
    projection,
    v2,
    reuseAnalysis,
    shadowComparison,
    changedDifficultyIds,
    changedSocratesIds,
    textbookProof,
    g12SharedStage,
    lanes,
    render: shouldRender,
    exclusions: exclusionsFor(selected, projection, v2, strategy, shouldRender, reuseAnalysis),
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

function verifyPlan(plan, ctx, {forceFull = false, v2Mode = 'shadow', readFile = readGitFile} = {}) {
  // The workflow's trusted policy is authoritative, never a downloaded plan.
  const effectiveV2Mode = normalizeV2Mode(v2Mode);
  assert.equal(plan.v2Mode, effectiveV2Mode, 'Plan execution mode differs from trusted workflow policy');
  assert(plan.version === 2, 'Unsupported plan version');
  assert.equal(plan.digest, digest);
  assert.equal(plan.graphDigest, graphDigest, 'Dependency graph digest mismatch');
  assert(ALL_STRATEGIES.has(plan.strategy), 'Unknown execution strategy: ' + plan.strategy);
  assert(['web', 'android'].includes(plan.mode));
  assert(plan.mode !== 'android' || ctx.event === 'workflow_dispatch');
  for (const [key, value] of Object.entries(ctx)) assert.equal(plan[key], value, 'Plan ' + key + ' mismatch');
  assert(Array.isArray(plan.changes) && Array.isArray(plan.lanes));
  assert.equal(plan.render, needsRender(plan.changes, plan.fallback, plan.event));
  assert(plan.base ? validSha(plan.base.sha) && !plan.fallback : typeof plan.fallback === 'string',
    'Missing trusted base or fallback');

  if (forceFull) {
    assert.equal(plan.strategy, 'shadow', 'HYPERDRIVE_FORCE_FULL requires shadow/full execution');
  }
  if (V2_STRATEGIES.has(plan.strategy)) {
    assert.equal(effectiveV2Mode, 'enforce', 'V2 scoped strategy is prohibited in shadow mode');
    assert(canV2Scope(ctx, plan.mode, plan.base, plan.fallback, forceFull, effectiveV2Mode), 'V2 scoped strategy is ineligible');
  }

  if (plan.strategy === verifiedReuse) {
    assert.equal(ctx.event, 'push', 'verified-reuse requires push event');
    assert(plan.reuseAnalysis?.eligible === true, 'verified-reuse requires eligible cryptographic analysis');
    assert.equal(plan.reuseAnalysis.treeSha, plan.treeSha, 'verified-reuse treeSha mismatch');
    assert.equal(plan.reuseAnalysis.toolchainFingerprint, plan.toolchainFingerprint, 'verified-reuse fingerprint mismatch');
    assert(plan.reuseAnalysis.matchedRun?.runId && plan.reuseAnalysis.matchedRun?.planHash, 'Missing matched PR provenance');
    const {freshTaskIds, reusedTaskIds} = plan.reuseAnalysis;
    assert(Array.isArray(freshTaskIds) && Array.isArray(reusedTaskIds), 'Invalid reuse coverage ledger');
    const all = [...freshTaskIds, ...reusedTaskIds];
    assert(all.every(id => byId.has(id)) && new Set(all).size === all.length, 'Duplicate or unknown task in reuse coverage ledger');
    assert([...ALWAYS_FRESH_ON_MAIN].every(id => freshTaskIds.includes(id)), 'Mandatory fresh checks missing');
  }

  if (plan.strategy === textbook) {
    assert(canTextbook(ctx, plan.mode, plan.base, plan.fallback, plan.changes, forceFull), 'Textbook execution is ineligible');
    assert(validTextbookProof(plan.textbookProof, plan.changes), 'Missing or invalid textbook proof');
  } else {
    assert.equal(plan.textbookProof, null);
  }

  const projection = classify(plan.changes, plan.base?.sha, plan.sha, plan.textbookProof);
  if (plan.strategy === textbook) assert.equal(projection.tier, 'Precision');
  if (plan.mode === 'android') projection.tier = 'Release';
  if (plan.fallback) projection.reasons.unshift(plan.fallback);
  assert.deepEqual(plan.projection, projection, 'Inconsistent V1 shadow projection');

  if (plan.strategy === targeted) {
    assert(canTarget(ctx, plan.mode, plan.base, plan.fallback, plan.changes, forceFull), 'Targeted execution is ineligible');
    assert.equal(projection.tier, 'Express');
    assert(Array.isArray(plan.changedDifficultyIds) && plan.changedDifficultyIds.length > 0 &&
      plan.changedDifficultyIds.every(id => typeof id === 'string' && questionId.test(id)) &&
      new Set(plan.changedDifficultyIds).size === plan.changedDifficultyIds.length, 'Missing or invalid difficulty proof');
  } else {
    assert.deepEqual(plan.changedDifficultyIds, []);
  }

  if (plan.strategy === socrates) {
    assert(canSocrates(ctx, plan.mode, plan.base, plan.fallback, plan.changes, forceFull), 'SOCRATES execution is ineligible');
    assert.equal(projection.tier, 'Express');
    assert(Array.isArray(plan.changedSocratesIds) && plan.changedSocratesIds.length > 0 && plan.changedSocratesIds.length <= MAX_CHANGED &&
      plan.changedSocratesIds.every(id => validKeys.has(id)) &&
      new Set(plan.changedSocratesIds).size === plan.changedSocratesIds.length, 'Invalid SOCRATES proof');
  } else {
    assert.deepEqual(plan.changedSocratesIds, []);
  }

  // Re-verify V2 classification consistency whenever V2 strategy is enforced.
  if (V2_STRATEGIES.has(plan.strategy) && plan.strategy !== verifiedReuse) {
    const recomputedV2 = classifyV2(plan.changes, {
      base: plan.base?.sha || null,
      candidate: plan.sha,
      readFile,
      textbookProof: plan.textbookProof,
      mode: plan.mode,
      fallback: plan.fallback,
      event: plan.event,
    });
    assert.equal(plan.v2.tier, recomputedV2.tier, 'Inconsistent V2 tier');
    assert.deepEqual(plan.v2.domains, recomputedV2.domains, 'Inconsistent V2 domains');
    assert.deepEqual(plan.v2.ids, recomputedV2.ids, 'Inconsistent V2 task selection');
    assert.equal(plan.strategy, 'v2-' + recomputedV2.tier.toLowerCase(), 'V2 strategy does not match tier');
  }

  const selected = selectedTasksFor(projection, plan.v2, plan.strategy, plan.render, plan.reuseAnalysis);
  assert.deepEqual(plan.exclusions, exclusionsFor(selected, projection, plan.v2, plan.strategy, plan.render, plan.reuseAnalysis));

  const expected = selected.map(task => task.id);
  const actual = [];
  const seenLaneIds = new Set();
  const browserLanes = plan.lanes.filter(l => l.id.startsWith('browser-'));
  const g12StageLane = plan.lanes.find(l => l.id === 'g12-stage');
  const g12PreviewLanes = plan.lanes.filter(l => isPreviewLane(l.id));

  assert(browserLanes.length <= maxLanes, 'Browser lane count exceeds capacity');
  if (isV1Targeted(plan.strategy)) {
    assert(browserLanes.length <= 2, 'Too many targeted browser lanes');
  }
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
  // On push to main, pages-staged MUST ALWAYS be present.
  if (plan.event === 'push') {
    assert(actual.includes('pages-staged'), 'Push to main must always build and verify pages-staged');
  }
  // Security lane MUST ALWAYS be present.
  assert(actual.includes('npm run test:security'), 'Firestore security check must never be omitted');
  return plan;
}

function verifyTargetedDiff(plan, readDiff = diff, readDifficulty, isAncestor = ancestor, readSocrates = readSocratesBlob, readTextbook = readTextbookBlob, readFile = readGitFile) {
  if (!isScopedStrategy(plan.strategy)) return;
  assert(isAncestor(plan.base.sha, plan.sha), 'Scoped base is not an ancestor of the candidate');
  const actual = readDiff(plan.base.sha, plan.sha);
  assert.deepEqual(actual, plan.changes, 'Scoped plan differs from the candidate tree');
  if (plan.strategy === verifiedReuse) {
    assert.equal(resolveTreeSha(plan.sha), plan.treeSha, 'Candidate Git tree changed since planning');
    assert.equal(plan.reuseAnalysis?.treeSha, plan.treeSha, 'Reused PR tree mismatch');
    return;
  }
  if (plan.strategy === targeted) {
    assert.deepEqual(difficultyEdits(plan.base.sha, plan.sha, actual, readDifficulty), plan.changedDifficultyIds,
      'Difficulty proof differs from the candidate tree');
  } else if (plan.strategy === socrates) {
    assert.deepEqual(socratesEdits(plan.base.sha, plan.sha, actual, readSocrates), plan.changedSocratesIds,
      'SOCRATES proof differs from the candidate tree');
  } else if (plan.strategy === textbook) {
    const proof = textbookEdits(plan.base.sha, plan.sha, actual, readTextbook, readSocrates);
    assert(proof, 'Textbook proof is no longer valid');
    assert.deepEqual(proof, plan.textbookProof, 'Textbook proof differs from the candidate tree');
  } else if (V2_STRATEGIES.has(plan.strategy)) {
    const recomputed = classifyV2(actual, {
      base: plan.base.sha,
      candidate: plan.sha,
      readFile,
      textbookProof: plan.textbookProof,
      mode: plan.mode,
      fallback: plan.fallback,
      event: plan.event,
    });
    assert.equal(recomputed.tier, plan.v2.tier, 'Recomputed V2 tier differs from candidate tree');
    assert.deepEqual(recomputed.ids, plan.v2.ids, 'Recomputed V2 task selection differs from candidate tree');
  }
}

// Gate-side independent provenance check. Never accept the planner's reuse
// summary as proof by itself. Obtain the authenticated baseline and PR artifacts
// again, derive the current required task set, and compare the exact ledger.
function verifyGateProvenance(plan, ctx, {
  payload = {}, forceFull = false, v2Mode = 'shadow',
  getProvenance = (candidate, event) => selectBase(candidate, discover, event),
  getReuseCandidate = discoverMergedPrRun,
  plannerOptions = {},
} = {}) {
  assert.equal(plan.v2Mode, normalizeV2Mode(v2Mode), 'Gate policy mismatch');
  const resolveTree = plannerOptions.resolveTree || resolveTreeSha;
  const fingerprint = plannerOptions.toolchainFingerprint || computeToolchainFingerprint();
  assert(validSha(plan.treeSha), 'Missing verified candidate tree');
  assert.equal(plan.treeSha, resolveTree(ctx.sha), 'Gate candidate tree mismatch');
  assert.equal(plan.toolchainFingerprint, fingerprint, 'Gate toolchain fingerprint mismatch');
  if (!isScopedStrategy(plan.strategy)) return;
  const trusted = getProvenance(ctx, payload);
  assert(trusted?.baseline && !trusted.reason, 'Gate could not independently establish a verified publication baseline');
  assert.deepEqual(plan.base, trusted.baseline, 'Gate publication baseline differs from planner');
  if (plan.strategy !== verifiedReuse) return;
  assert(!forceFull && normalizeV2Mode(v2Mode) === 'enforce', 'Gate policy prohibits evidence reuse');
  const candidateRecord = getReuseCandidate(ctx.sha);
  const recomputed = createPlan(ctx, trusted, plan.mode, {
    ...plannerOptions, payload, forceFull, v2Mode,
    reuseCandidate: candidateRecord, toolchainFingerprint: fingerprint, resolveTree,
  });
  assert.equal(recomputed.strategy, verifiedReuse, 'Gate independently rejected pre-merge evidence reuse');
  for (const key of ['changes', 'projection', 'v2', 'reuseAnalysis', 'treeSha', 'toolchainFingerprint']) {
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
    for (const key of ['sha', 'runId', 'attempt', 'digest', 'treeSha', 'toolchainFingerprint']) assert.equal(record[key], plan[key], 'Stale lane ' + lane.id + ' field ' + key);
    assert.equal(record.version, 2, 'Unsupported evidence version');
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

function loadPlan(file, ctx, {forceFull = false, v2Mode = 'shadow'} = {}) {
  assert.equal(git(['rev-parse', 'HEAD']).toString().trim(), ctx.sha, 'Checkout is not the candidate');
  const raw = fs.readFileSync(file);
  const checksum = hash(raw);
  if (process.env.GITHUB_ACTIONS === 'true' || process.env.EXPECTED_PLAN_HASH) {
    assert.equal(checksum, process.env.EXPECTED_PLAN_HASH, 'Plan artifact integrity failure');
  }
  const parsed = JSON.parse(raw);
  return {plan: verifyPlan(parsed, ctx, {forceFull, v2Mode}), checksum};
}

function runLane(plan, checksum, laneId, target) {
  const lane = plan.lanes.find(item => item.id === laneId);
  assert(lane, 'No planned lane: ' + laneId);
  const start = Date.now();
  const setupStart = Number(process.env.LANE_STARTED_MS || start);
  const work = path.join(path.dirname(path.resolve(target)), lane.id);
  fs.mkdirSync(work, {recursive: true});
  const env = {
    ...process.env, GITHUB_SHA: plan.sha, HYPERDRIVE_WORK: work, TRIGGLE_REQUIRE_MIGRATION_HISTORY: '1',
    HYPERDRIVE_G12_DIFFICULTY_IDS: JSON.stringify(plan.changedDifficultyIds),
    HYPERDRIVE_SOCRATES_EXERCISES: JSON.stringify(exercisesFor(plan.changedSocratesIds)),
    HYPERDRIVE_SOCRATES_IDS: JSON.stringify(plan.changedSocratesIds),
    PAGES_STAGE: path.join(work, 'pages'),
    G12_STAGE: path.join(work, 'g12-release'),
    G12_SCREENSHOTS: path.join(work, 'g12-screenshots'),
  };
  const record = {
    version: 2, id: lane.id, sha: plan.sha, treeSha: plan.treeSha,
    toolchainFingerprint: plan.toolchainFingerprint,
    digest, runId: plan.runId, attempt: plan.attempt,
    planHash: checksum, runner, setupClass: lane.setupClass,
    setupMs: start - setupStart, testMs: 0, results: [],
  };

  // Downstream Grade 12 lanes: unpack and cryptographically verify shared candidate stage artifact
  // when provided by g12-stage job, or fall back to isolated local build during standalone local runs.
  if (plan.g12SharedStage && isPreviewLane(lane.id)) {
    const prepStarted = Date.now();
    const archivePath = process.env.G12_STAGE_ARCHIVE;
    const manifestPath = process.env.G12_STAGE_MANIFEST;
    if (archivePath && manifestPath && fs.existsSync(archivePath) && fs.existsSync(manifestPath)) {
      console.log('=== HYPERDRIVE V2 verified Grade 12 stage artifact unpack ===');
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
      console.log('=== HYPERDRIVE V2 local isolated Grade 12 stage build ===');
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

  // Producer lane g12-stage: pack immutable manifest-verified artifact for downstream G12 lanes.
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

const oldBrowserCommands = new Set(require('../run_browser_shard.cjs').commands);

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

  // Shadow-mode audit: check whether any failing task in authoritative evidence would have been
  // excluded by V2 proposed plan (reported before throwing on gate failure!).
  const wouldExclude = new Set(plan.shadowComparison?.wouldExcludeIds || []);
  const failedTasks = evidence.flatMap(r => (r.results || []).filter(t => t.outcome !== 'passed').map(t => t.id));
  const shadowMissedFailures = failedTasks.filter(id => wouldExclude.has(id));
  if (shadowMissedFailures.length) {
    summary([
      '### HYPERDRIVE V2 Shadow Alert',
      '',
      'Detected ' + shadowMissedFailures.length + ' authoritative failure(s) that would have been excluded by V2 proposed plan:',
      ...shadowMissedFailures.map(id => '- `' + id + '`'),
      '',
    ]);
  }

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
    version: 2,
    sha: plan.sha,
    treeSha: plan.treeSha,
    toolchainFingerprint: plan.toolchainFingerprint,
    attempt: plan.attempt,
    runId: plan.runId,
    digest,
    graphDigest,
    v2Mode: plan.v2Mode,
    strategy: plan.strategy,
    tier: plan.v2?.tier || plan.projection.tier,
    shadowComparison: plan.shadowComparison,
    shadowMissedFailures,
    lanes: rows,
  });
  const seconds = ms => ms === null ? 'unavailable' : (ms / 1000).toFixed(1) + 's';
  summary([
    '### Hyperdrive V2.0 quality gate',
    '',
    'All required jobs and ' + rows.reduce((sum, row) => sum + row.results.length, 0) + ' test results verified for `' + plan.sha + '` (mode: `' + plan.v2Mode + '`, strategy: `' + plan.strategy + '`).',
    ...(plan.strategy === verifiedReuse ? [
      '- Cryptographically reused ' + plan.reuseAnalysis.reusedTaskIds.length + ' pre-merge task results from PR #' + plan.reuseAnalysis.matchedRun.prNumber + ' (run `' + plan.reuseAnalysis.matchedRun.runId + '`, tree `' + plan.treeSha + '`).',
    ] : []),
    ...(plan.v2Mode === 'shadow' ? [
      '- Shadow comparison: authoritative executed `' + plan.shadowComparison.authoritativeCount + '` tasks vs V2 proposed `' + plan.shadowComparison.proposedCount + '` tasks (`' + plan.shadowComparison.proposedStrategy + '`, ' + plan.shadowComparison.estimatedReductionPercent + '% reduction; shadow missed failures: `' + shadowMissedFailures.length + '`).',
    ] : []),
    '', '| Job | Tests | Planned setup + tests | Setup | Tests elapsed | After plan | Job duration |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...rows.map(row => {
      const planned = plan.lanes.find(lane => lane.id === row.id)?.seconds;
      return '| ' + row.id + ' | ' + row.results.length + ' | ' + (planned ? planned.toFixed(1) + 's' : 'unavailable') +
        ' | ' + [row.setupMs, row.testMs, row.queueMs, row.jobMs].map(seconds).join(' | ') + ' |';
    }),
    '', plan.event === 'push' ? 'Next step is the existing Pages publish workflow, followed by Cloudflare verification.' :
      'Audit complete. This event does not publish.',
  ]);
  console.log('Passed Triggle quality gate for ' + plan.sha);
}

function verifyTrustedScopeBeforeEvidence(plan, ctx, payload, forceFull, v2Mode) {
  verifyTargetedDiff(plan);
  verifyGateProvenance(plan, ctx, {payload, forceFull, v2Mode});
}

function main([action, file, argument, output]) {
  const ctx = context();
  const forceFull = process.env.HYPERDRIVE_FORCE_FULL === 'true';
  const v2Mode = normalizeV2Mode(process.env.HYPERDRIVE_V2_MODE);
  if (action === 'plan') {
    const event = process.env.GITHUB_EVENT_PATH ? json(process.env.GITHUB_EVENT_PATH) : {};
    const provenance = selectBase(ctx, discover, event);
    const reuseCandidate = ctx.event === 'push' && !forceFull ? discoverMergedPrRun(ctx.sha) : null;
    const plan = verifyPlan(createPlan(ctx, provenance, argument || 'web', {
      forceFull,
      v2Mode,
      payload: event,
      reuseCandidate,
    }), ctx, {forceFull, v2Mode});
    write(file, plan);

    const browserMatrix = plan.lanes.filter(lane => lane.id.startsWith('browser-')).map(lane =>
      ({id: lane.id, engine: lane.setupClass, pages: lane.tests.includes('pages-staged'), pagesOnly: plan.strategy === socrates}));
    const g12Matrix = plan.lanes.filter(lane => isPreviewLane(lane.id))
      .map(lane => ({id: lane.id}));
    const execution = plan.lanes.reduce((count, lane) => count + lane.tests.length, 0);
    console.log(plan.strategy + ' [' + plan.v2Mode + '] V2=' + plan.v2.tier + ' V1=' + plan.projection.tier + ': ' +
      plan.v2.ids.length + '/' + tasks.length + ' V2-proposed, ' + execution + ' executed. ' + plan.v2.reasons.join(' '));
    if (process.env.GITHUB_OUTPUT) {
      fs.appendFileSync(process.env.GITHUB_OUTPUT,
        'matrix=' + JSON.stringify({include: browserMatrix}) +
        '\ng12matrix=' + JSON.stringify({include: g12Matrix}) +
        '\nplan_hash=' + hash(fs.readFileSync(file)) +
        '\nrelease=' + (plan.mode === 'android') +
        '\ntargeted=' + isScopedStrategy(plan.strategy) +
        '\nsocrates=' + (plan.strategy === socrates) +
        '\nrun_browser=' + (browserMatrix.length > 0) +
        '\nrun_g12=' + (g12Matrix.length > 0) +
        '\ng12_shared_stage=' + Boolean(plan.g12SharedStage) +
        '\nv2_mode=' + plan.v2Mode +
        '\nv2_tier=' + plan.v2.tier +
        '\nstrategy=' + plan.strategy + '\n');
      fs.appendFileSync(process.env.GITHUB_OUTPUT,
        'full_validation=' + (plan.strategy === 'shadow' && plan.render &&
          execution === tasks.filter(task => task.id !== 'socrates-preflight').length) + '\n');
    }
    const safe = value => String(value).replace(/[^\w .,/=-]/g, '?');
    summary([
      '### Hyperdrive V2.0 execution plan', '',
      '- Candidate: `' + ctx.sha + '` (tree `' + (plan.treeSha || 'unavailable') + '`)',
      '- Mode: `' + plan.v2Mode + '` (force-full: `' + forceFull + '`, strategy: `' + plan.strategy + '`)',
      '- Baseline: ' + (plan.base ? '`' + plan.base.sha + '` (run ' + plan.base.runId + ')' : 'Full audit'),
      '- V1 projected tier: `' + plan.projection.tier + '` | V2 dependency-aware tier: `' + plan.v2.tier + '`',
      '- V2 active domains: ' + plan.v2.domains.join(', '),
      '- Authoritative executed tasks: `' + execution + '/' + tasks.length + '` | V2 proposed tasks: `' + plan.shadowComparison.proposedCount + '/' + tasks.length + '` (potential reduction: `' + plan.shadowComparison.estimatedReductionPercent + '%`)',
      '- Grade 12 shared stage artifact: `' + plan.g12SharedStage + '` | G12 preview lanes: `' + g12Matrix.length + '` | Browser lanes: `' + browserMatrix.length + '`',
      '- Pre-merge evidence reuse: `' + plan.reuseAnalysis.eligible + '` (' + safe(plan.reuseAnalysis.reason) + ')',
      '- Reasons and machine-readable exclusions are recorded in `plan.json`.',
      ...plan.v2.reasons.slice(0, 15).map(reason => '  - ' + safe(reason)),
    ]);
    return;
  }
  const {plan, checksum} = loadPlan(file, ctx, {forceFull, v2Mode});
  if (action === 'run') runLane(plan, checksum, argument, output);
  else if (action === 'verify') {
    const event = process.env.GITHUB_EVENT_PATH ? json(process.env.GITHUB_EVENT_PATH) : {};
    verifyTrustedScopeBeforeEvidence(plan, ctx, event, forceFull, v2Mode);
    verifyAll(plan, checksum, argument, JSON.parse(process.env.CI_RESULTS), output);
  }
  else throw Error('Unknown Hyperdrive mode');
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
  context,
  createPlan,
  expectedJobs,
  selectBase,
  verifyEvidence,
  verifyPlan,
  verifyTargetedDiff,
  verifyGateProvenance,
};
