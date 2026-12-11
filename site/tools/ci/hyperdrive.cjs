'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {spawnSync} = require('node:child_process');
const {tasks, byId, digest, root, socratesShards} = require('./registry.cjs');
const {ancestor, classify, diff, difficultyEdits, git, isDifficultyEdit, questionId, resolveCommit, validSha} = require('./change-plan.cjs');
const {discover, jobTimes} = require('./github-history.cjs');
const {schedule, runner, maxLanes, validDuration} = require('./schedule.cjs');

const fixed = ['core', 'security', 'g12-preview'];
const studentLane = 'g12-preview-student';
const studentLane2 = 'g12-preview-student-2';
const socratesLanes = new Map(socratesShards.map((id, index) => ['g12-preview-socrates-' + (index + 1), id]));
const extraPreviewLanes = [studentLane, studentLane2, ...socratesLanes.keys()];
const previewLanes = ['g12-preview', ...extraPreviewLanes];
const studentCommands = require('./g12-inventory.cjs').student.map(command =>
  command.replaceAll('/tmp/samacheer-release', '"$G12_STAGE"').replaceAll('/tmp/g12-screenshots', '"$G12_SCREENSHOTS"'));
const studentIds = new Set(studentCommands);
// Measured task seconds from verified production run 48456497353.
// Timing determines placement only, never test coverage or pass evidence.
const studentSeconds = {
  'test_browser.py':23.7,'test_ch3_browser.py':32.3,'test_ch4_browser.py':37.6,
  'test_ch5_browser.py':42.5,'test_ch6_browser.py':136.8,'test_ch7_browser.py':169.2,
  'test_ch8_browser.py':43.3,'test_ch9_browser.py':40.3,'test_ch10_browser.py':47.8,
  'test_ch11_browser.py':39.7,'test_ch12_browser.py':31.2,'test_euclid_examples.py':0.6,
  'test_examples_browser.py':12.3,'test_examples_batch02_browser.py':41.4,
  'test_examples_batch03_browser.py':13.4,'test_cache.py':2.7,'test_workshop.py':9.5,
  'test_home_entry.py':2.9,'test_cloudflare_release_browser.cjs':37.3
};
const studentWeight = id => studentSeconds[id.split(' ')[1].split('/').at(-1)] ?? 45;
const studentPartitions = [new Set(), new Set()];
const studentLoads = [0,0];
for (const id of [...studentCommands].sort((a,b) => studentWeight(b)-studentWeight(a) || (a<b?-1:a>b?1:0))) {
  const index = studentLoads[0] <= studentLoads[1] ? 0 : 1;
  studentPartitions[index].add(id);
  studentLoads[index] += studentWeight(id);
}
function fixedLanes(strategy) {
  return strategy === socrates ? fixed : [...fixed, ...extraPreviewLanes];
}
function fixedTasks(selected, strategy, id) {
  if (socratesLanes.has(id)) return selected.filter(task => task.id === socratesLanes.get(id));
  if (strategy !== socrates && previewLanes.includes(id)) {
    return selected.filter(task => {
      if (task.group !== 'g12-preview' || socratesShards.includes(task.id)) return false;
      if (id === studentLane) return studentPartitions[0].has(task.id);
      if (id === studentLane2) return studentPartitions[1].has(task.id);
      return !studentIds.has(task.id);
    });
  }
  return selected.filter(task => task.group === id);
}
const setupClassFor = id => previewLanes.includes(id) ? 'chromium-python' : 'tooling';
const render = 'bash site/tools/ci/tasks.sh trace-render';
const traceInput = /^(\.github\/workflows\/trace-video-|site\/tools\/trace_video_|site\/video-factory\/)/;
const targeted = 'grade-12-difficulty';
const socrates = 'grade-12-socrates';
const textbook = 'grade-12-textbook';
const {textbookPaths, textbookEdits, validTextbookProof} = require('./textbook-scope.cjs');
const {dataPath, validKeys, isSocratesEdit, socratesEdits, exercisesFor, MAX_CHANGED} = require('./socrates-scope.cjs');
const readSocratesBlob = sha => git(['show', sha + ':' + dataPath]).toString('utf8');
const readTextbookBlob = (sha, file) => new TextDecoder('utf-8', {fatal: true}).decode(git(['show', sha + ':' + file]));
const isTargeted = strategy => strategy === targeted || strategy === socrates || strategy === textbook;
const hash = input => createHash('sha256').update(input).digest('hex');
const json = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const write = (file, value) => fs.writeFileSync(file, JSON.stringify(value, null, 2) + '\n');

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
    changes.some(change => change.paths.some(file => traceInput.test(file)));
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

function selectedTasks(projection, strategy, shouldRender) {
  if (strategy === socrates) {
    // Keep security and exact Pages release artifacts. The canonical data file is
    // absent from GitHub Pages and only consumed by the Grade 12 reader.
    const ids = new Set(['node site/tools/validate_curriculum.cjs', 'node site/tools/check_site.cjs',
      'g12-staged', 'socrates-preflight', 'node development/g12/test_auth_security.mjs "$G12_STAGE"', 'pages-staged']);
    const selected = tasks.filter(task => ids.has(task.id) || task.group === 'security');
    assert([...ids].every(id => selected.some(task => task.id === id)), 'Incomplete SOCRATES task inventory');
    return selected;
  }
  const projected = new Set(projection.ids);
  return tasks.filter(task =>
    task.id !== 'socrates-preflight' &&
    (!isTargeted(strategy) || projected.has(task.id) || task.group === 'security') &&
    (task.id !== render || shouldRender));
}

function exclusionsFor(selected, projection, strategy, shouldRender) {
  const included = new Set(selected.map(task => task.id));
  const projected = new Set(projection.ids);
  return tasks.filter(task => {
    if (isTargeted(strategy)) return !included.has(task.id);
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

function createPlan(ctx, provenance, mode = 'web', options = {}) {
  const {diffChanges = diff, readDifficulty, readSocrates = readSocratesBlob, readTextbook = readTextbookBlob, forceFull = false} = options;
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
  const textbookProof = canTextbook(ctx, mode, base, fallback, changes, forceFull) ?
    textbookEdits(base.sha, ctx.sha, changes, readTextbook, readSocrates) : null;
  const projection = classify(changes, base?.sha, ctx.sha, textbookProof);
  if (fallback) projection.reasons.unshift(fallback);
  if (mode === 'android') projection.tier = 'Release';

  const changedDifficultyIds = canTarget(ctx, mode, base, fallback, changes, forceFull) ?
    difficultyEdits(base.sha, ctx.sha, changes, readDifficulty) : [];
  const changedSocratesIds = canSocrates(ctx, mode, base, fallback, changes, forceFull) ?
    socratesEdits(base.sha, ctx.sha, changes, readSocrates) : [];
  const strategy = changedDifficultyIds.length ? targeted : changedSocratesIds.length ? socrates : textbookProof ? textbook : 'shadow';
  const shouldRender = needsRender(changes, fallback, ctx.event);
  const selected = selectedTasks(projection, strategy, shouldRender);
  const lanes = fixedLanes(strategy).map(id => ({
    id, setupClass: setupClassFor(id), seconds: null,
    tests: fixedTasks(selected, strategy, id).map(task => task.id),
  }));
  // Two browser lanes fit under the measured Grade 12 preview critical path
  // for this scope, so another copy of browser setup does not buy gate time.
  const assigned = schedule(selected.filter(task => task.group === 'browser'), provenance.history,
    isTargeted(strategy) ? 2 : maxLanes);
  lanes.push(...assigned.lanes);
  return {
    version: 1, ...ctx, mode, digest,
    strategy, base, fallback, changes, projection, changedDifficultyIds, changedSocratesIds, textbookProof,
    lanes, render: shouldRender,
    exclusions: exclusionsFor(selected, projection, strategy, shouldRender),
  };
}

function expectedJobs(plan) {
  return {plan: 'success', core: 'success', security: 'success', 'g12-preview': 'success', 'full-browser': 'success',
    'android-audit': plan.mode === 'android' ? 'success' : 'skipped'};
}

function verifyPlan(plan, ctx, {forceFull = false} = {}) {
  assert.equal(plan.version, 1);
  assert.equal(plan.digest, digest);
  assert(['shadow', targeted, socrates, textbook].includes(plan.strategy), 'Unknown execution strategy');
  assert(['web', 'android'].includes(plan.mode));
  assert(plan.mode !== 'android' || ctx.event === 'workflow_dispatch');
  for (const [key, value] of Object.entries(ctx)) assert.equal(plan[key], value, 'Plan ' + key + ' mismatch');
  assert(Array.isArray(plan.changes) && Array.isArray(plan.lanes));
  const requiredFixed = fixedLanes(plan.strategy);
  assert(plan.lanes.length > requiredFixed.length && plan.lanes.length <= requiredFixed.length + maxLanes);
  assert.equal(plan.render, needsRender(plan.changes, plan.fallback, plan.event));
  assert(plan.base ? validSha(plan.base.sha) && !plan.fallback : typeof plan.fallback === 'string',
    'Missing trusted base or fallback');
  if (plan.strategy === textbook) {
    assert(canTextbook(ctx, plan.mode, plan.base, plan.fallback, plan.changes, forceFull), 'Textbook execution is ineligible');
    assert(validTextbookProof(plan.textbookProof, plan.changes), 'Missing or invalid textbook proof');
    assert(plan.lanes.length <= requiredFixed.length + 2, 'Too many textbook browser lanes');
  } else assert.equal(plan.textbookProof, null);
  const projection = classify(plan.changes, plan.base?.sha, plan.sha, plan.textbookProof);
  if (plan.strategy === textbook) assert.equal(projection.tier, 'Precision');
  if (plan.mode === 'android') projection.tier = 'Release';
  if (plan.fallback) projection.reasons.unshift(plan.fallback);
  assert.deepEqual(plan.projection, projection, 'Inconsistent shadow projection');
  if (plan.strategy === targeted) {
    assert(canTarget(ctx, plan.mode, plan.base, plan.fallback, plan.changes, forceFull), 'Targeted execution is ineligible');
    assert.equal(projection.tier, 'Express');
    assert(plan.lanes.length <= requiredFixed.length + 2, 'Too many targeted browser lanes');
    assert(Array.isArray(plan.changedDifficultyIds) && plan.changedDifficultyIds.length > 0 &&
      plan.changedDifficultyIds.every(id => typeof id === 'string' && questionId.test(id)) &&
      new Set(plan.changedDifficultyIds).size === plan.changedDifficultyIds.length, 'Missing or invalid difficulty proof');
  } else {
    assert.deepEqual(plan.changedDifficultyIds, []);
  }
  if (plan.strategy === socrates) {
    assert(canSocrates(ctx, plan.mode, plan.base, plan.fallback, plan.changes, forceFull), 'SOCRATES execution is ineligible');
    assert.equal(projection.tier, 'Express');
    assert.equal(plan.lanes.length, fixed.length + 1, 'Unexpected SOCRATES lane count');
    assert(Array.isArray(plan.changedSocratesIds) && plan.changedSocratesIds.length > 0 && plan.changedSocratesIds.length <= MAX_CHANGED &&
      plan.changedSocratesIds.every(id => validKeys.has(id)) &&
      new Set(plan.changedSocratesIds).size === plan.changedSocratesIds.length, 'Invalid SOCRATES proof');
  } else assert.deepEqual(plan.changedSocratesIds, []);
  const selected = selectedTasks(projection, plan.strategy, plan.render);
  assert.deepEqual(plan.exclusions, exclusionsFor(selected, projection, plan.strategy, plan.render));
  const expected = selected.map(task => task.id);
  const actual = [];
  for (const [index, lane] of plan.lanes.entries()) {
    const isBrowser = index >= requiredFixed.length;
    assert.equal(lane.id, isBrowser ? 'browser-' + (index - requiredFixed.length) : requiredFixed[index]);
    assert(Array.isArray(lane.tests) && lane.tests.length > 0);
    assert(lane.tests.every(id => byId.has(id)), 'Unknown test ID');
    if (isBrowser) {
      assert(Number.isFinite(lane.seconds) && lane.seconds > 0);
      assert.equal(lane.setupClass, lane.tests.some(id => byId.get(id).engines.includes('webkit')) ? 'webkit' : 'chromium');
      assert(lane.tests.every(id => byId.get(id).group === 'browser'));
    } else {
      assert.equal(lane.setupClass, setupClassFor(lane.id));
      assert.deepEqual(lane.tests, fixedTasks(selected, plan.strategy, lane.id).map(task => task.id));
    }
    actual.push(...lane.tests);
  }
  assert.deepEqual(actual.sort(), expected.sort(), 'Missing, extra or duplicate test assignment');
  return plan;
}

function verifyTargetedDiff(plan, readDiff = diff, readDifficulty, isAncestor = ancestor, readSocrates = readSocratesBlob, readTextbook = readTextbookBlob) {
  if (!isTargeted(plan.strategy)) return;
  assert(isAncestor(plan.base.sha, plan.sha), 'Targeted base is not an ancestor of the candidate');
  const actual = readDiff(plan.base.sha, plan.sha);
  assert.deepEqual(actual, plan.changes, 'Targeted plan differs from the candidate tree');
  if (plan.strategy === targeted) assert.deepEqual(difficultyEdits(plan.base.sha, plan.sha, actual, readDifficulty), plan.changedDifficultyIds,
    'Difficulty proof differs from the candidate tree');
  else if (plan.strategy === socrates) assert.deepEqual(socratesEdits(plan.base.sha, plan.sha, actual, readSocrates), plan.changedSocratesIds,
    'SOCRATES proof differs from the candidate tree');
  else {
    const proof = textbookEdits(plan.base.sha, plan.sha, actual, readTextbook, readSocrates);
    assert(proof, 'Textbook proof is no longer valid');
    assert.deepEqual(proof, plan.textbookProof, 'Textbook proof differs from the candidate tree');
  }
}

function verifyEvidence(plan, planHash, evidence, results) {
  assert.deepEqual(results, expectedJobs(plan), 'Missing, skipped or failed required job');
  assert.equal(evidence.length, plan.lanes.length, 'Wrong number of lane records');
  const byLane = new Map(evidence.map(record => [record.id, record]));
  for (const lane of plan.lanes) {
    const record = byLane.get(lane.id);
    assert(record, 'Missing or duplicate lane evidence: ' + lane.id);
    for (const key of ['sha', 'runId', 'attempt', 'digest']) assert.equal(record[key], plan[key], 'Stale lane ' + lane.id);
    assert.equal(record.version, 1);
    assert.equal(record.planHash, planHash, 'Evidence belongs to another plan');
    assert.equal(record.runner, runner);
    assert.equal(record.setupClass, lane.setupClass);
    assert(validDuration(record.setupMs) && validDuration(record.testMs));
    if (extraPreviewLanes.includes(lane.id)) {
      assert.equal(record.preparation?.id, 'g12-staged', 'Missing independent Grade 12 stage evidence');
      assert.equal(record.preparation.outcome, 'passed');
      assert(validDuration(record.preparation.ms));
      assert(record.testMs >= record.preparation.ms);
    } else assert.equal(record.preparation, undefined, 'Unexpected extra stage preparation');
    assert(Array.isArray(record.results) && record.results.every(result =>
      result.outcome === 'passed' && validDuration(result.ms)), 'Invalid task result');
    assert.deepEqual(record.results.map(result => result.id), lane.tests, 'Incomplete or duplicated lane: ' + lane.id);
  }
}

function loadPlan(file, ctx, forceFull) {
  assert.equal(git(['rev-parse', 'HEAD']).toString().trim(), ctx.sha, 'Checkout is not the candidate');
  const raw = fs.readFileSync(file);
  const checksum = hash(raw);
  if (process.env.GITHUB_ACTIONS === 'true' || process.env.EXPECTED_PLAN_HASH) {
    assert.equal(checksum, process.env.EXPECTED_PLAN_HASH, 'Plan artifact integrity failure');
  }
  return {plan: verifyPlan(JSON.parse(raw), ctx, {forceFull}), checksum};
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
    version: 1, id: lane.id, sha: plan.sha, digest, runId: plan.runId, attempt: plan.attempt,
    planHash: checksum, runner, setupClass: lane.setupClass,
    setupMs: start - setupStart, testMs: 0, results: [],
  };
  if (extraPreviewLanes.includes(lane.id)) {
    // Every added runner builds an isolated tree from the exact candidate.
    // Stage construction is separately required preparation evidence.
    const stage = byId.get('g12-staged');
    const stageStarted = Date.now();
    console.log('=== TURBO independent Grade 12 stage preparation ===');
    const result = spawnSync('bash', ['-euo', 'pipefail', '-c', stage.command],
      {cwd: root, env, stdio: 'inherit'});
    record.preparation = {id: stage.id,
      outcome: result.status === 0 && !result.error && !result.signal ? 'passed' : 'failed',
      ms: Date.now() - stageStarted};
    record.testMs = Date.now() - start;
    write(target, record);
    if (record.preparation.outcome !== 'passed') throw Error('Independent Grade 12 staging failed');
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
  verifyEvidence(plan, checksum, evidence, results);
  let times;
  try {
    if (process.env.GH_TOKEN) times = jobTimes(plan.runId, plan.attempt);
  } catch {
    console.log('Actions job timing API unavailable; test and setup timings are recorded.');
  }
  const names = {core: 'Required tests for selected risk', security: 'Firestore security on major changes',
    ...Object.fromEntries(previewLanes.map(id => [id, 'Grade 12 published preview integrity - ' + id]))};
  const rows = evidence.map(record => {
    const name = names[record.id] || 'Full Chromium/WebKit regression - ' + record.id;
    const started = times?.started[name];
    const finished = times?.finished[name];
    const queueMs = Number.isFinite(started) && Number.isFinite(times.readyAt) ? Math.max(0, started - times.readyAt) : null;
    const jobMs = Number.isFinite(started) && Number.isFinite(finished) ? finished - started : null;
    return {...record, queueMs, jobMs};
  });
  write(output, {version: 1, sha: plan.sha, attempt: plan.attempt, runId: plan.runId, digest, lanes: rows});
  const seconds = ms => ms === null ? 'unavailable' : (ms / 1000).toFixed(1) + 's';
  summary([
    '### Hyperdrive quality gate',
    '', 'All required jobs and ' + rows.reduce((sum, row) => sum + row.results.length, 0) + ' test results verified for `' + plan.sha + '`.',
    '', '| Job | Tests | Planned setup + tests | Setup | Tests elapsed | After plan | Job duration |',
    '| --- | ---: | ---: | ---: | ---: | ---: | ---: |',
    ...rows.map(row => {
      const planned = plan.lanes.find(lane => lane.id === row.id).seconds;
      return '| ' + row.id + ' | ' + row.results.length + ' | ' + (planned ? planned.toFixed(1) + 's' : 'unavailable') +
        ' | ' + [row.setupMs, row.testMs, row.queueMs, row.jobMs].map(seconds).join(' | ') + ' |';
    }),
    '', plan.event === 'push' ? 'Next step is the existing Pages publish workflow, followed by Cloudflare verification.' :
      'Audit complete. This event does not publish.',
  ]);
  console.log('Passed Triggle quality gate for ' + plan.sha);
}

function main([action, file, argument, output]) {
  const ctx = context();
  const forceFull = process.env.HYPERDRIVE_FORCE_FULL === 'true';
  if (action === 'plan') {
    const event = process.env.GITHUB_EVENT_PATH ? json(process.env.GITHUB_EVENT_PATH) : {};
    const provenance = selectBase(ctx, discover, event);
    const plan = verifyPlan(createPlan(ctx, provenance, argument || 'web', {forceFull}), ctx, {forceFull});
    write(file, plan);
    const matrix = plan.lanes.filter(lane => lane.id.startsWith('browser-')).map(lane =>
      ({id: lane.id, engine: lane.setupClass, pages: lane.tests.includes('pages-staged'), pagesOnly: plan.strategy === socrates}));
    const g12matrix = plan.lanes.filter(lane => previewLanes.includes(lane.id))
      .map(lane => ({id: lane.id}));
    const execution = plan.lanes.reduce((count, lane) => count + lane.tests.length, 0);
    console.log(plan.strategy + ' ' + plan.projection.tier + ': ' + plan.projection.ids.length + '/' + tasks.length +
      ' projected, ' + execution + ' executed. ' + plan.projection.reasons.join(' '));
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT,
      'matrix=' + JSON.stringify({include: matrix}) + '\ng12matrix=' + JSON.stringify({include: g12matrix}) +
      '\nplan_hash=' + hash(fs.readFileSync(file)) +
      '\nrelease=' + (plan.mode === 'android') + '\ntargeted=' + isTargeted(plan.strategy) + '\nsocrates=' + (plan.strategy === socrates) + '\n');
    const safe = value => String(value).replace(/[^\w .,/=-]/g, '?');
    summary(['### Hyperdrive execution plan', '', '- Candidate: `' + ctx.sha + '`',
      '- Baseline: ' + (plan.base ? '`' + plan.base.sha + '` (run ' + plan.base.runId + ')' : 'Full audit'),
      '- Projected tier: ' + plan.projection.tier,
      '- Domains: ' + plan.projection.domains.join(', '),
      '- Projected inventory: ' + plan.projection.ids.length + '/' + tasks.length + '; enforced inventory: ' + execution + '/' + tasks.length,
      '- Reasons and exclusions are recorded in plan.json.',
      ...plan.projection.reasons.slice(0, 15).map(reason => '  - ' + safe(reason)),
      ...(plan.strategy === targeted ? [
        '- Targeted execution covers ' + plan.changedDifficultyIds.length + ' changed Grade 12 labels.',
        '- All Grade 12, shared browser, security and Pages release checks are required.',
      ] : plan.strategy === textbook ? [
        '- Static textbook proof: ' + plan.textbookProof.sourceIds.length + ' formatting-only routes; ' + plan.textbookProof.dataIds.length + ' verified SOCRATES overlay changes.',
        '- All Grade 12 mathematics, bilingual reader, exam, offline, security, shared dependencies and Pages staging remain mandatory.',
      ] : plan.strategy === socrates ? [
        '- Verified data-only SOCRATES scope: ' + exercisesFor(plan.changedSocratesIds).join(', ') + ' (' + plan.changedSocratesIds.length + ' routes)',
        '- Scope includes all affected exercise routes, both languages, three widths, offline reload, security and exact Pages staging.',
      ] : ['- The full applicable inventory runs.']) ]);
    return;
  }
  const {plan, checksum} = loadPlan(file, ctx, forceFull);
  if (action === 'run') runLane(plan, checksum, argument, output);
  else if (action === 'verify') {
    verifyTargetedDiff(plan);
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

module.exports = {context, createPlan, expectedJobs, selectBase, verifyEvidence, verifyPlan, verifyTargetedDiff};
