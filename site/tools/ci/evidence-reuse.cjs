'use strict';

// HYPERDRIVE LEAN Cryptographic Pre-Merge -> Post-Merge Evidence Verification.
// Permits reusing verified pull_request test evidence on a push to main ONLY
// when the exact Git tree SHA, toolchain/lockfile/workflow/test fingerprints,
// trusted same-repo workflow provenance, PR merge provenance, freshness window,
// scoped SOCRATES parameters, and complete per-test passing records are all
// independently validated. Always fails closed on any mismatch, staleness,
// corruption, or fork PR. Mandatory release integrity checks and Pages staging
// ALWAYS execute fresh on main.

const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {root, digest, byId} = require('./registry.cjs');
const {graphDigest} = require('./dependency-graph.cjs');
const {inventoryById} = require('./inventory.cjs');
const {git, validSha} = require('./change-plan.cjs');
const {runner, validDuration} = require('./schedule.cjs');

const MAX_REUSE_AGE_MS = 24 * 60 * 60 * 1000; // 24 hours strict freshness window
const PINNED_TOOLCHAIN = Object.freeze({
  runner,
  nodeMajor: 22,
  pythonVersion: '3.12',
  sympyVersion: '1.14.0',
  pythonPlaywrightVersion: '1.56.0',
});

// Tasks that MUST ALWAYS run fresh on push to main even when pre-merge evidence is reused.
const ALWAYS_FRESH_ON_MAIN = new Set([
  'node site/tools/validate_curriculum.cjs',
  'node site/tools/check_site.cjs',
  'node site/tools/test_project_status.cjs',
  'node site/tools/test_video_coming_soon.cjs',
  'pages-staged',
]);

const REUSABLE_PR_STRATEGIES = new Set(['quick-edit', 'targeted', 'full']);
const isPreviewLane = id => id === 'g12-preview' || id.startsWith('g12-preview-');

function laneJobName(id) {
  if (id === 'core') return 'Required tests for selected risk';
  if (id === 'security') return 'Firestore security on major changes';
  if (id === 'g12-stage') return 'Build verified Grade 12 stage artifact';
  if (/^browser-\d+$/.test(id)) return 'Full Chromium/WebKit regression - ' + id;
  if (isPreviewLane(id)) return 'Grade 12 published preview integrity - ' + id;
  return null;
}

function jobEvidenceProblem(jobs, run) {
  if (!Array.isArray(jobs) || !jobs.length) return 'Missing workflow job conclusions';
  const ids = new Set();
  const names = new Set();
  for (const job of jobs) {
    if (!job || !Number.isSafeInteger(job.id) || job.id <= 0 ||
        typeof job.name !== 'string' || !job.name ||
        job.run_id !== run.id || job.run_attempt !== run.run_attempt ||
        job.head_sha !== run.head_sha || job.status !== 'completed') {
      return 'Pre-merge workflow job has incomplete or mismatched run/attempt/SHA provenance';
    }
    if (ids.has(job.id) || names.has(job.name)) return 'Duplicate pre-merge workflow job';
    ids.add(job.id);
    names.add(job.name);
    if (!['success', 'skipped'].includes(job.conclusion)) {
      return 'Pre-merge run contains failed, cancelled, or incomplete jobs';
    }
  }
  for (const name of ['Select required test tier', 'Triggle quality gate']) {
    if (!jobs.some(job => job.name === name && job.conclusion === 'success')) {
      return 'Pre-merge run lacks passing planner or Triggle quality gate';
    }
  }
  return null;
}

function stageEvidenceProblem(plan, lanes) {
  const producerPlan = plan.lanes.find(lane => lane.id === 'g12-stage');
  if (typeof plan.g12SharedStage !== 'boolean' || Boolean(producerPlan) !== plan.g12SharedStage) {
    return 'Pre-merge shared Grade 12 stage does not match its planned producer';
  }
  const records = new Map(lanes.map(lane => [lane.id, lane]));
  let stage;
  if (plan.g12SharedStage) {
    if (producerPlan.tests.length !== 1 || producerPlan.tests[0] !== 'g12-staged' ||
        plan.lanes.filter(lane => isPreviewLane(lane.id)).length < 2) {
      return 'Invalid pre-merge shared Grade 12 stage assignment';
    }
    stage = records.get('g12-stage')?.stageArtifact;
    if (!stage || !/^[a-f0-9]{64}$/.test(stage.manifestSha256) ||
        !/^[a-f0-9]{64}$/.test(stage.sourceFingerprint) ||
        !Number.isSafeInteger(stage.fileCount) || stage.fileCount < 1 || stage.fileCount > 25000) {
      return 'Missing or invalid pre-merge Grade 12 producer artifact evidence';
    }
  }
  for (const planned of plan.lanes) {
    const record = records.get(planned.id);
    if (planned.id !== 'g12-stage' && record.stageArtifact !== undefined) {
      return 'Unexpected pre-merge Grade 12 producer metadata on ' + planned.id;
    }
    if (plan.g12SharedStage && isPreviewLane(planned.id)) {
      const prep = record.preparation;
      if (!prep || prep.id !== 'g12-stage-verify' || prep.mode !== 'verified-artifact' ||
          prep.outcome !== 'passed' || !validDuration(prep.ms) || prep.ms > record.testMs ||
          prep.manifestSha256 !== stage.manifestSha256 ||
          prep.sourceFingerprint !== stage.sourceFingerprint) {
        return 'Missing, failed or mismatched pre-merge Grade 12 stage preparation on ' + planned.id;
      }
    } else if (isPreviewLane(planned.id) && planned.id !== 'g12-preview') {
      const prep = record.preparation;
      if (!prep || prep.id !== 'g12-staged' || prep.mode !== 'local-build' ||
          prep.outcome !== 'passed' || !validDuration(prep.ms) || prep.ms > record.testMs) {
        return 'Missing or failed independent pre-merge Grade 12 preparation on ' + planned.id;
      }
    } else if (record.preparation !== undefined) {
      return 'Unexpected pre-merge stage preparation on ' + planned.id;
    }
  }
  return null;
}

function sha256File(relPath) {
  const full = path.join(root, relPath);
  if (!fs.existsSync(full)) return 'missing';
  return createHash('sha256').update(fs.readFileSync(full)).digest('hex');
}

function resolveTreeSha(commitSha, runGit = git) {
  if (!validSha(commitSha)) return null;
  try {
    const tree = runGit(['rev-parse', '--verify', commitSha + '^{tree}']).toString().trim();
    return validSha(tree) ? tree : null;
  } catch {
    return null;
  }
}

// Hosted Chrome is supplied by the runner image. Bind the actual version
// as well as the pinned Playwright engines before reusing any results.
const libraryChrome = process.env.CHROMIUM_PATH || '/usr/bin/google-chrome';
const libraryChromeVersion = fs.existsSync(libraryChrome)
  ? execFileSync(libraryChrome, ['--version'], {encoding: 'utf8', timeout: 10000}).trim()
  : 'unavailable';

function computeToolchainFingerprint(overrides = {}) {
  const payload = {
    version: 3,
    toolchain: PINNED_TOOLCHAIN,
    libraryChromeVersion,
    registryDigest: digest,
    graphDigest,
    packageJsonSha: sha256File('package.json'),
    lockfileSha: sha256File('package-lock.json'),
    workflowSha: sha256File('.github/workflows/smart-ci.yml'),
    deployWorkflowSha: sha256File('.github/workflows/deploy.yml'),
    cloudflareWorkflowSha: sha256File('.github/workflows/cloudflare-direct.yml'),
    ...overrides,
  };
  return createHash('sha256').update(JSON.stringify(payload)).digest('hex');
}

function reject(reason, extra = {}) {
  return {
    eligible: false,
    reason,
    matchedRun: null,
    reusedTaskIds: [],
    freshTaskIds: [],
    ...extra,
  };
}

/**
 * Pure, deterministic verifier for pre-merge evidence reuse.
 * Every security/provenance precondition is verified independently; any gap fails closed.
 */
function evaluateReuseCandidate({
  ctx,
  payload = {},
  candidateTree,
  toolchainFingerprint,
  requiredTaskIds,
  expectedDifficultyIds = [],
  expectedSocratesScope = {chapters: [], ids: []},
  candidateRecord,
  nowMs = Date.now(),
  forceFull = false,
  verifyPlanFn = null,
}) {
  const freshIds = requiredTaskIds.filter(id => ALWAYS_FRESH_ON_MAIN.has(id));
  const reusableRequired = requiredTaskIds.filter(id => !ALWAYS_FRESH_ON_MAIN.has(id));

  if (forceFull) return reject('HYPERDRIVE_FORCE_FULL is active');
  if (ctx.event !== 'push') return reject('Evidence reuse applies only on push to main');
  if (payload.forced === true) return reject('Forced push cannot reuse pre-merge evidence');
  if (payload.ref !== 'refs/heads/main' || payload.forced !== false ||
      payload.after !== ctx.sha || !validSha(payload.before)) {
    return reject('Missing or inconsistent authenticated main push context');
  }
  if (!validSha(candidateTree)) return reject('Unavailable candidate Git tree SHA');
  if (!candidateRecord) return reject('No matching trusted pre-merge pull_request run found');

  const {pr, run, jobs, prPlan, prPlanRaw, prHistory} = candidateRecord;

  // 1. Trusted PR merge provenance (same repository, non-fork, merged into main as ctx.sha)
  if (!pr || pr.base?.ref !== 'main' || pr.base?.repo?.full_name !== ctx.repository ||
      !pr.merged_at || pr.merge_commit_sha !== ctx.sha) {
    return reject('PR merge provenance does not match main commit');
  }
  if (!pr.head?.repo?.full_name || pr.head.repo.full_name !== ctx.repository) {
    return reject('Untrusted fork PR cannot supply reusable evidence');
  }
  if (!validSha(pr.head?.sha)) return reject('Invalid PR head SHA');

  // 2. Trusted workflow run identity & conclusion
  if (!run || !Number.isSafeInteger(run.id) || !Number.isSafeInteger(run.run_attempt)) {
    return reject('Invalid workflow run metadata');
  }
  if (run.event !== 'pull_request' || run.status !== 'completed' || run.conclusion !== 'success') {
    return reject('Pre-merge workflow run is not a completed successful pull_request run');
  }
  if (run.repository?.full_name !== ctx.repository || run.head_repository?.full_name !== ctx.repository) {
    return reject('Pre-merge workflow run repository mismatch or untrusted fork');
  }
  if (run.path !== '.github/workflows/smart-ci.yml') {
    return reject('Untrusted workflow definition path: ' + run.path);
  }
  if (run.head_sha !== pr.head.sha) {
    return reject('Pre-merge run head SHA does not match merged PR head (possible force-push or stale run)');
  }

  // 3. Freshness window check (reject stale evidence)
  const completedAt = Date.parse(run.updated_at || run.created_at || '');
  if (!Number.isFinite(completedAt) || nowMs - completedAt > MAX_REUSE_AGE_MS || completedAt > nowMs + 5 * 60 * 1000) {
    return reject('Pre-merge evidence is stale or has invalid timestamp');
  }

  const mergedAt = Date.parse(pr.merged_at);
  if (!Number.isFinite(mergedAt) || completedAt > mergedAt) {
    return reject('Passing workflow evidence must predate the PR merge');
  }

  // 4. Jobs completeness & zero non-passing/cancelled conclusions
  const jobProblem = jobEvidenceProblem(jobs, run);
  if (jobProblem) return reject(jobProblem);

  // 5. Plan & history artifact integrity and exact tree + toolchain fingerprint match
  if (!prPlan || !prHistory || typeof prPlanRaw !== 'string') {
    return reject('Missing pre-merge plan or history artifact');
  }
  let parsed;
  try { parsed = JSON.parse(prPlanRaw); } catch { return reject('Invalid raw pre-merge plan JSON'); }
  if (JSON.stringify(parsed) !== JSON.stringify(prPlan)) return reject('Raw and parsed pre-merge plans differ');
  const prPlanHash = createHash('sha256').update(prPlanRaw).digest('hex');
  if (prPlan.strategy === 'verified-reuse') {
    return reject('Transitive evidence reuse is prohibited');
  }
  if (!REUSABLE_PR_STRATEGIES.has(prPlan.strategy)) {
    return reject('Unsupported pre-merge strategy for evidence reuse: ' + prPlan.strategy);
  }
  if (prPlan.version !== 3 || prHistory.version !== 3 ||
      !validSha(prPlan.sha) || prPlan.event !== 'pull_request' ||
      prPlan.repository !== ctx.repository || prPlan.mode !== 'web' ||
      prPlan.prHeadSha !== pr.head.sha ||
      String(prPlan.runId) !== String(run.id) || prPlan.attempt !== run.run_attempt ||
      prPlan.graphDigest !== graphDigest || prHistory.graphDigest !== graphDigest ||
      prHistory.strategy !== prPlan.strategy) {
    return reject('Pre-merge plan identity, policy, or dependency graph mismatch');
  }
  if (prPlan.treeSha !== candidateTree || prHistory.treeSha !== candidateTree) {
    return reject('Git tree mismatch between pre-merge tested tree and merged main commit');
  }
  if (prPlan.toolchainFingerprint !== toolchainFingerprint || prHistory.toolchainFingerprint !== toolchainFingerprint) {
    return reject('Toolchain, lockfile, workflow, or test-definition fingerprint changed');
  }
  if (prPlan.digest !== digest || prHistory.digest !== digest) {
    return reject('Test registry digest changed between pre-merge and main');
  }
  if (prHistory.sha !== prPlan.sha || String(prHistory.runId) !== String(run.id) || prHistory.attempt !== run.run_attempt) {
    return reject('Pre-merge history artifact does not match trusted workflow run');
  }

  // Scope changes can alter the work inside an otherwise identical test ID.
  if (!Array.isArray(prPlan.changedDifficultyIds) ||
      JSON.stringify(prPlan.changedDifficultyIds) !== JSON.stringify(expectedDifficultyIds)) {
    return reject('Grade 12 difficulty verification inputs differ');
  }
  if (!Array.isArray(prPlan.socratesChapters) || !Array.isArray(prPlan.changedSocratesIds) ||
      (!reusableRequired.includes('socrates-preflight') &&
        (prPlan.socratesChapters.length || prPlan.changedSocratesIds.length))) {
    return reject('Invalid or unexpected pre-merge SOCRATES scope');
  }

  // If scoped socrates-preflight is required, verify identical SOCRATES scope inputs.
  if (reusableRequired.includes('socrates-preflight')) {
    const prChapters = Array.isArray(prPlan.socratesChapters) ? prPlan.socratesChapters : [];
    const prIds = Array.isArray(prPlan.changedSocratesIds) ? prPlan.changedSocratesIds : [];
    if (JSON.stringify(prChapters) !== JSON.stringify(expectedSocratesScope.chapters || []) ||
        JSON.stringify(prIds) !== JSON.stringify(expectedSocratesScope.ids || [])) {
      return reject('Pre-merge scoped SOCRATES parameters differ from main push scope');
    }
  }

  if (verifyPlanFn) {
    try {
      verifyPlanFn(prPlan);
    } catch (err) {
      return reject('Pre-merge plan failed structural verification: ' + err.message);
    }
  }

  // 6. Verify every lane & task result in prHistory is valid, passing, bound to prPlanHash,
  //    and covers 100% of required non-fresh tasks.
  if (!Array.isArray(prHistory.lanes) || !prHistory.lanes.length) {
    return reject('Pre-merge history artifact has no lane evidence');
  }
  if (!Array.isArray(prPlan.lanes) || prPlan.lanes.length !== prHistory.lanes.length) {
    return reject('Pre-merge plan and history lane counts differ');
  }
  const plannedLanes = new Map();
  const plannedIds = new Set();
  for (const lane of prPlan.lanes) {
    if (!lane || typeof lane.id !== 'string' || plannedLanes.has(lane.id) ||
        !Array.isArray(lane.tests) || !lane.tests.length) {
      return reject('Invalid or duplicate planned lane');
    }
    plannedLanes.set(lane.id, lane);
    const jobName = laneJobName(lane.id);
    if (!jobName || !jobs.some(job => job.name === jobName && job.conclusion === 'success')) {
      return reject('Pre-merge planned lane lacks a completed successful workflow job: ' + lane.id);
    }
    for (const id of lane.tests) {
      if (!byId.has(id) || plannedIds.has(id)) return reject('Unknown or duplicate planned task: ' + id);
      plannedIds.add(id);
    }
  }
  const seenLanes = new Set();
  const passedTasks = new Map();
  for (const lane of prHistory.lanes) {
    const planned = lane && plannedLanes.get(lane.id);
    if (!planned || seenLanes.has(lane.id) || lane.version !== 3 ||
        lane.sha !== prPlan.sha || String(lane.runId) !== String(run.id) ||
        lane.attempt !== run.run_attempt || lane.digest !== digest ||
        lane.treeSha !== candidateTree || lane.toolchainFingerprint !== toolchainFingerprint ||
        lane.setupClass !== planned.setupClass ||
        lane.planHash !== prPlanHash || lane.runner !== runner ||
        !validDuration(lane.setupMs) || !validDuration(lane.testMs) ||
        !Array.isArray(lane.results)) {
      return reject('Corrupted or unverified lane record in pre-merge history: ' + (lane?.id || 'unknown'));
    }
    seenLanes.add(lane.id);
    for (const res of lane.results) {
      if (!res || res.outcome !== 'passed' || !validDuration(res.ms) || !byId.has(res.id)) {
        return reject('Invalid or non-passing task result in pre-merge history: ' + (res?.id || 'unknown'));
      }
      if (passedTasks.has(res.id)) {
        return reject('Duplicate task record in pre-merge history: ' + res.id);
      }
      passedTasks.set(res.id, res.ms);
    }
  }

  const stageProblem = stageEvidenceProblem(prPlan, prHistory.lanes);
  if (stageProblem) return reject(stageProblem);

  for (const pid of plannedIds) {
    if (!passedTasks.has(pid)) {
      return reject('Pre-merge history is missing planned task result: ' + pid);
    }
  }
  for (const lane of prHistory.lanes) {
    const expected = plannedLanes.get(lane.id).tests;
    if (expected.length !== lane.results.length || expected.some((id, i) => lane.results[i].id !== id)) {
      return reject('Pre-merge history task assignment differs from plan: ' + lane.id);
    }
  }

  const missingRequired = [];
  for (const id of reusableRequired) {
    const meta = inventoryById.get(id);
    if (!meta || !meta.reuseEligible) {
      freshIds.push(id);
      continue;
    }
    if (!passedTasks.has(id)) missingRequired.push(id);
  }
  if (missingRequired.length) {
    return reject('Pre-merge run did not cover all required tasks for main (' + missingRequired.length + ' missing, e.g. ' + missingRequired[0] + ')');
  }

  const reusedTaskIds = reusableRequired.filter(id => !freshIds.includes(id));
  return {
    eligible: true,
    reason: 'Exact Git tree SHA, toolchain/test fingerprints, same-repo PR merge provenance, and ' +
      reusedTaskIds.length + ' passing task records cryptographically verified from trusted PR run ' + run.id + '.',
    treeSha: candidateTree,
    toolchainFingerprint,
    matchedRun: {
      prNumber: pr.number,
      prHeadSha: pr.head.sha,
      testedMergeSha: prPlan.sha,
      runId: String(run.id),
      attempt: run.run_attempt,
      planHash: prPlanHash,
      completedAt: run.updated_at || run.created_at,
      strategy: prPlan.strategy,
    },
    reusedTaskIds: reusedTaskIds.sort(),
    freshTaskIds: [...new Set(freshIds)].sort(),
  };
}

module.exports = {
  ALWAYS_FRESH_ON_MAIN,
  MAX_REUSE_AGE_MS,
  PINNED_TOOLCHAIN,
  REUSABLE_PR_STRATEGIES,
  computeToolchainFingerprint,
  evaluateReuseCandidate,
  resolveTreeSha,
};
