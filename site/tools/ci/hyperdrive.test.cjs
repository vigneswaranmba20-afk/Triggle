'use strict';

// HYPERDRIVE LEAN Core Registry, Diff Parser, SOCRATES Schema, Textbook Proof,
// Scheduler, Shared G12 Stage, and Fail-Closed Quality Gate Tests.

const assert = require('node:assert/strict');
const {test} = require('node:test');
const {tasks, digest, scriptCommands, socratesShards} = require('./registry.cjs');
const {classify, diff, git, parseDiff} = require('./change-plan.cjs');
const {createPlan, expectedJobs, selectBase, verifyEvidence, verifyPlan, verifyTargetedDiff} = require('./hyperdrive.cjs');
const {schedule, runner, maxLanes} = require('./schedule.cjs');

const original = 'fbfd5ef162ddb82ae6a53ba9d4c821675ea19ba5';
const sha = '1'.repeat(40);
const ctx = {sha, runId: '42', attempt: 1, event: 'pull_request', repository: 'owner/repo'};
const plan = createPlan(ctx, {baseline: null, reason: 'Missing trusted base', history: []});

function edit(file, overrides = {}) {
  return {status: 'M', paths: [file], fromMode: '100644', toMode: '100644', binary: false, ...overrides};
}

test('all source inventory occurs once, including standalone and dual-engine checks', () => {
  assert.equal(new Set(tasks.map(task => task.id)).size, tasks.length);
  const browser = tasks.filter(task => task.group === 'browser');
  for (const command of [...scriptCommands('test:browser'), ...scriptCommands('test:webkit')]) {
    assert.equal(browser.filter(task => task.command === command).length, 1, command);
  }
  for (const command of scriptCommands('test')) {
    assert.equal(tasks.filter(task => task.group === 'core' && task.command === command).length, 1, command);
  }
  for (const command of scriptCommands('test:webkit')) {
    assert.deepEqual(browser.find(task => task.command === command).engines, ['webkit']);
  }
  assert(browser.some(task => task.id === 'pages-staged'));
  assert(tasks.some(task => task.command.includes('test_auth_security.mjs')));
  assert(tasks.some(task => task.command.includes('infinity/test_content.py')));
  assert.deepEqual(verifyPlan(plan, ctx), plan);
});

test('Git delimits binary data, unusual path names, mode changes, renames and deletions', () => {
  const name = 'video name\nwith tabs\t.mp4';
  const raw = ':100644 100644 a b R90\0old\0' + name + '\0' +
    ':100644 000000 a 0 D\0deleted\0:100644 100755 a a M\0script\0';
  const numstat = '-\t-\t\0old\0' + name + '\u00000\t1\tdeleted\u00000\t0\tscript\0';
  const changes = parseDiff(Buffer.from(raw), Buffer.from(numstat));
  assert.deepEqual(changes, [
    edit('old', {status: 'R', paths: ['old', name], binary: true}),
    edit('deleted', {status: 'D', toMode: '000000'}),
    edit('script', {toMode: '100755'}),
  ]);
  assert.throws(() => parseDiff(Buffer.from(raw.slice(0, -1)), Buffer.from(numstat)));
  assert.equal(classify(changes).tier, 'Fortress');
});

test('replay Spectrum diff fails closed to Full validation', () => {
  let parent;
  try {
    parent = git(['rev-parse', '--verify', original + '^1']).toString().trim();
  } catch {
    return;
  }
  const changes = diff(parent, original);
  const result = classify(changes, parent, original);
  assert.equal(result.tier, 'Fortress');
  assert.equal(result.ids.length, tasks.length);
  const replayPlan = createPlan(ctx, {baseline: {sha: parent, runId: '41', attempt: 1}, history: []}, 'web', {
    diffChanges: () => changes,
    readFile: (s, f) => git(['show', s + ':' + f]).toString('utf8'),
  });
  assert.equal(replayPlan.strategy, 'full');
});

test('invalid, missing and forced baselines cannot establish trust', () => {
  const mustNotDiscover = () => assert.fail('An invalid push must not query history');
  const push = {...ctx, event: 'push'};
  assert.equal(selectBase(push, mustNotDiscover, {forced: true}).baseline, null);
  assert.equal(selectBase(push, mustNotDiscover, {ref: 'refs/heads/main', after: sha, before: '0'.repeat(40), forced: false}).baseline, null);
  assert.equal(selectBase(ctx, mustNotDiscover, {}).baseline, null);
  const missing = createPlan(ctx, {baseline: {sha}, history: []}, 'web',
    {diffChanges: () => {throw Error('Missing history');}});
  assert.equal(missing.base, null);
  assert.equal(missing.strategy, 'full');
  assert.equal(createPlan({...ctx, event: 'workflow_dispatch'}, {history: []}, 'android').strategy, 'full');
  assert.equal(createPlan({...ctx, event: 'workflow_dispatch'}, {history: []}, 'android').mode, 'android');
});

test('Grade 12 difficulty edits use Targeted validation with verified diff and fail closed on tamper', () => {
  const diffPath = 'development/g12/edition2025/difficulty.json';
  const base = '2'.repeat(40);
  const trusted = {baseline: {sha: base}, history: []};
  const sample = {levels: {'g12-ch1-ex1.4-q1-i': 'easy'}, review: {}};
  const changed = {levels: {'g12-ch1-ex1.4-q1-i': 'hard'}, review: {}};
  const encode = value => JSON.stringify(value, null, 2) + '\n';
  const readDifficulty = revision => encode(revision === base ? sample : changed);
  const actual = [edit(diffPath)];
  const options = {diffChanges: () => actual, readDifficulty};
  const targetedPlan = createPlan(ctx, trusted, 'web', options);
  assert.equal(targetedPlan.strategy, 'targeted');
  assert.deepEqual(targetedPlan.changedDifficultyIds, ['g12-ch1-ex1.4-q1-i']);
  assert.equal(verifyPlan(targetedPlan, ctx), targetedPlan);
  verifyTargetedDiff(targetedPlan, options.diffChanges, readDifficulty, () => true);
  assert.throws(() => verifyTargetedDiff(targetedPlan, () => [...actual, edit('unknown')], readDifficulty, () => true));
  assert.throws(() => verifyTargetedDiff(targetedPlan, options.diffChanges, readDifficulty, () => false));
  assert.throws(() => verifyTargetedDiff({...targetedPlan, changedDifficultyIds: ['g12-ch2-fake']},
    options.diffChanges, readDifficulty, () => true));
  assert.throws(() => verifyPlan(targetedPlan, ctx, {forceFull: true}));
  const executed = targetedPlan.lanes.flatMap(lane => lane.tests);
  assert(executed.includes('g12-staged'));
  assert(executed.includes('node development/g12/test_auth_security.mjs "$G12_STAGE"'));
  assert(executed.includes('python development/g12/infinity/test_content.py'));
  assert(executed.length < plan.lanes.flatMap(lane => lane.tests).length);

  for (const changes of [
    [edit(diffPath, {binary: true})],
    [edit(diffPath, {toMode: '100755'})],
    [...actual, edit('site/assets/app.js')],
  ]) {
    assert.equal(createPlan(ctx, trusted, 'web', {...options, diffChanges: () => changes}).strategy, 'full');
  }
  assert.equal(createPlan(ctx, {baseline: null, history: []}, 'web', options).strategy, 'full');
  assert.equal(createPlan(ctx, trusted, 'web', {...options, forceFull: true}).strategy, 'full');
  assert.equal(createPlan({...ctx, event: 'workflow_dispatch'}, trusted, 'web', options).strategy, 'full');
  assert.equal(createPlan({...ctx, event: 'push'}, trusted, 'web', options).strategy, 'targeted');
});

test('uncorroborated artifacts cannot alter inventory or omit setup', () => {
  const browser = tasks.filter(task => task.group === 'browser');
  const initial = schedule(browser);
  const forged = {sha, runId: '42', attempt: 1, metrics: {version: 3, sha, digest, runId: '42', attempt: 1,
    lanes: [{id: 'browser-0', setupClass: 'chromium', runner, setupMs: 1, results: [
      {id: browser[0].id, outcome: 'passed', ms: 200},
    ]}]}};
  assert.deepEqual(initial, schedule(browser, [forged]));
  assert.deepEqual(initial, schedule(browser));
  assert(initial.lanes.length <= maxLanes);
  assert.equal(initial.lanes.flatMap(lane => lane.tests).length, browser.length);
  const valid = structuredClone(forged);
  valid.metrics.lanes = initial.lanes.map(lane => ({id: lane.id, setupClass: lane.setupClass, runner,
    setupMs: 10000, results: lane.tests.map(id => ({id, outcome: 'passed', ms: 15000}))}));
  assert.notDeepEqual(initial, schedule(browser, [valid]));
});

test('gate rejects skipped, failed, cancelled, incomplete, duplicate and stale evidence', () => {
  const results = expectedJobs(plan);
  const stageMeta = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64), fileCount: 1780};
  const records = plan.lanes.map(lane => ({
    version: 3, id: lane.id, sha, digest, treeSha: plan.treeSha, toolchainFingerprint: plan.toolchainFingerprint, runId: '42', attempt: 1,
    planHash: 'hash', runner, setupClass: lane.setupClass, setupMs: 1, testMs: 2,
    ...(lane.id === 'g12-stage' ? {stageArtifact: stageMeta} : {}),
    ...(plan.g12SharedStage && (lane.id === 'g12-preview' || lane.id.startsWith('g12-preview-'))
      ? {preparation: {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', ...stageMeta, ms: 1}}
      : {}),
    results: lane.tests.map(id => ({id, outcome: 'passed', ms: 1})),
  }));
  verifyEvidence(plan, 'hash', records, results);
  for (const invalid of ['skipped', 'failure', 'cancelled', 'timed_out']) {
    assert.throws(() => verifyEvidence(plan, 'hash', records, {...results, 'full-browser': invalid}));
  }
  assert.throws(() => verifyEvidence(plan, 'hash', records, {...results, 'android-audit': 'success'}));
  assert.throws(() => verifyEvidence(plan, 'hash', records.slice(1), results));
  assert.throws(() => verifyEvidence(plan, 'hash', [records[1], ...records.slice(1)], results));
  for (const stale of [{attempt: 2}, {sha: '2'.repeat(40)}, {planHash: 'forged'}, {results: []}]) {
    assert.throws(() => verifyEvidence(plan, 'hash', [{...records[0], ...stale}, ...records.slice(1)], results));
  }
  const incomplete = structuredClone(plan);
  incomplete.lanes.at(-1).tests.pop();
  assert.throws(() => verifyPlan(incomplete, ctx));
});

test('SOCRATES universal route registry and fail-closed data-only eligibility', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const {root} = require('./registry.cjs');
  const {dataPath, dataDocument, groups, exercisesFor, records, validKeys, MAX_CHANGED} = require('./socrates-scope.cjs');
  const originalText = fs.readFileSync(path.join(root, dataPath), 'utf8');
  const originalData = dataDocument(originalText);
  const encode = value => 'window.SocratesGrade12 = ' + JSON.stringify(value, null, 2) + ';\n';
  assert.equal(Object.keys(records).length, 1563);
  assert.equal(Object.values(records).filter(r => r.example).length, 467);
  assert.deepEqual([...new Set(Object.values(records).map(r => r.chapter))].sort((a, b) => a - b), Array.from({length: 12}, (_, i) => i + 1));
  assert.deepEqual([...groups['6.4']].sort(), ['1', '2', '3', '4', '5-i', '5-ii', '5-iii', '6', '7', '8', '9'].map(k => 'g12-ch6-ex6.4-q' + k).sort());

  const id = 'g12-ch6-ex6.1-q1', base = '2'.repeat(40);
  const trusted = {baseline: {sha: base}, history: []};
  const edited = structuredClone(originalData);
  edited[id].planEn += ' Test revision.';
  const actual = [edit(dataPath)];
  const read = revision => revision === base ? originalText : encode(edited);
  const opts = {diffChanges: () => actual, readSocrates: read};
  const targetedPlan = createPlan(ctx, trusted, 'web', opts);
  assert.equal(targetedPlan.strategy, 'targeted');
  assert.deepEqual(targetedPlan.changedSocratesIds, [id]);
  assert.deepEqual(exercisesFor(targetedPlan.changedSocratesIds), ['6.1']);
  assert.deepEqual(verifyPlan(targetedPlan, ctx), targetedPlan);
  verifyTargetedDiff(targetedPlan, opts.diffChanges, undefined, () => true, read);
  assert.throws(() => verifyTargetedDiff(targetedPlan, opts.diffChanges, undefined, () => false, read));
  assert.throws(() => verifyTargetedDiff({...targetedPlan, changedSocratesIds: ['g12-ch6-ex6.2-q1']}, opts.diffChanges, undefined, () => true, read));
  assert.throws(() => verifyTargetedDiff(targetedPlan, () => [...actual, edit('development/g12/web/reader.js')], undefined, () => true, read));
  assert.throws(() => verifyPlan(targetedPlan, ctx, {forceFull: true}));
  const executed = targetedPlan.lanes.flatMap(lane => lane.tests);
  for (const required of ['socrates-preflight', 'g12-staged', 'node development/g12/test_auth_security.mjs "$G12_STAGE"']) {
    assert(executed.includes(required), required);
  }
  assert(executed.length < plan.lanes.flatMap(lane => lane.tests).length);

  // Invalid/corrupted SOCRATES data edits must fail closed to full validation.
  const rejected = [
    originalText,
    encode(edited) + 'alert(1);',
    encode({...edited, 'g12-ch6-ex6.4-q99': edited[id]}),
    encode(Object.fromEntries(Object.entries(edited).filter(([k]) => k !== id))),
    encode({...edited, [id]: {...edited[id], planTa: ''}}),
    encode({...edited, [id]: {...edited[id], diagram: 'unreviewed-diagram'}}),
    encode(edited).replace('"' + id + '": {', '"' + id + '": {},\n  "' + id + '": {'),
  ];
  for (const value of rejected) {
    assert.equal(createPlan(ctx, trusted, 'web', {...opts, readSocrates: rev => rev === base ? originalText : value}).strategy, 'full');
  }
  assert.equal(createPlan(ctx, {baseline: null, history: []}, 'web', opts).strategy, 'full');
  assert.equal(createPlan(ctx, trusted, 'web', {...opts, forceFull: true}).strategy, 'full');
  assert.equal(createPlan({...ctx, event: 'workflow_dispatch'}, trusted, 'web', opts).strategy, 'full');
  assert.equal(createPlan({...ctx, event: 'push'}, trusted, 'web', opts).strategy, 'targeted');
});

test('SOCRATES diagram schema shares placement defaults and rejects conflicting figure declarations', () => {
  const fs = require('node:fs');
  const {root} = require('./registry.cjs');
  const {dataPath, dataDocument, records} = require('./socrates-scope.cjs');
  const {socratesFigurePlacement} = require('../../../development/g12/web/socrates-ch6.js');
  const document = dataDocument(fs.readFileSync(require('node:path').join(root, dataPath), 'utf8'));
  const id = 'g12-ch6-example-6.1';
  const row = document[id];
  const question = records[id];
  assert.deepEqual(socratesFigurePlacement(question, row), {exam: 1, detailed: 'plan'});
  const prompt = {...question, figure: {...question.figure, placement: 'prompt'}};
  assert.deepEqual(socratesFigurePlacement(prompt, row), {prompt: true});
  assert.deepEqual(socratesFigurePlacement(question, {...row, diagramPlacement: {prompt: true}}), {prompt: true});
  assert.deepEqual(socratesFigurePlacement(question, {...row, diagramPlacement: {examStep: 2, detailedStep: 3}}),
    {exam: 2, detailed: 3});
  assert.throws(() => socratesFigurePlacement(prompt, {...row, diagramPlacement: {examStep: 1}}), /Invalid diagramPlacement/);
  assert.throws(() => socratesFigurePlacement({...question, figure: undefined}, row), /Missing required textbook figure/);
  assert.throws(() => socratesFigurePlacement({id}, {...row, figureRequired: true}), /Missing required textbook figure/);
  assert.throws(() => socratesFigurePlacement({id}, {...row, diagramPlacement: {prompt: true}}), /Placement requires a figure/);
});

test('Textbook proof recognizes isolated math layout and rejects semantic or structural changes', () => {
  const {textbookEdits} = require('./textbook-scope.cjs');
  const base = '2'.repeat(40);
  const sourcePath = 'development/g12/edition2025/ch6_examples.py';
  const actual = [edit(sourcePath)];
  const source = 'from content import block as b, pair as p\n' +
    'INV={1:(225,245),2:(225,245)}\n' +
    'def records():\n    return [\n' +
    '        ex(1,[b("Question","வினா")],[b("Step","படி",r"x=\\frac{2}{3}")],[b("Check","சரி")],b("Answer","விடை",r"x=\\frac{2}{3}"),figure=fig("a.svg")),\n' +
    '        ex(2,[b("Question 2","வினா 2")],[b("Step","படி",r"\\vec{r}=2\\hat{i},\\qquad x=2")],[b("Check","சரி")],b("Answer","விடை",r"x=2")),\n    ]\n';
  const id1 = 'g12-ch6-example-6.1', id2 = 'g12-ch6-example-6.2';
  const formatted = source
    .replace('r"x=\\frac{2}{3}"', 'r"x = \\dfrac23"')
    .replace('r"\\vec{r}=2\\hat{i},\\qquad x=2"', 'r"\\vec r = 2\\hat i", r"x = 2"');
  const readTextbook = (revision, file) => {
    assert.equal(file, sourcePath);
    return revision === base ? source : formatted;
  };
  assert.deepEqual(textbookEdits(base, sha, actual, readTextbook), {sourceIds: [id1, id2], dataIds: []});
  for (const bad of [
    source,
    source.replace('r"x=\\frac{2}{3}"', 'r"x=\\frac{2}{4}"'),
    source.replace('Question', 'Changed prompt'),
    source.replace('விடை', 'Changed Tamil answer'),
    source + 'print("unexpected execution")\n',
  ]) {
    assert.equal(textbookEdits(base, sha, actual, rev => rev === base ? source : bad), null);
  }
});

test('TURBO browser capacity preserves exact test inventory and engine requirements', () => {
  const browser = tasks.filter(task => task.group === 'browser');
  assert.equal(maxLanes, 10);
  for (const capacity of [1, 2, 4, 6, 8, 10]) {
    const result = schedule(browser, [], capacity);
    assert(result.lanes.length <= capacity);
    assert.deepEqual(result.lanes.flatMap(lane => lane.tests).sort(), browser.map(task => task.id).sort());
    for (const lane of result.lanes) {
      assert.equal(lane.setupClass, lane.tests.some(id =>
        browser.find(task => task.id === id).engines.includes('webkit')) ? 'webkit' : 'chromium');
    }
  }
});

test('Full Grade 12 lanes require verified shared staging and exact student + SOCRATES inventory', () => {
  const stageLane = plan.lanes.find(lane => lane.id === 'g12-stage');
  const primary = plan.lanes.find(lane => lane.id === 'g12-preview');
  const studentLanes = plan.lanes.filter(lane => lane.id === 'g12-preview-student' || lane.id.startsWith('g12-preview-student-'));
  const socratesLanes = plan.lanes.filter(lane => lane.id.startsWith('g12-preview-socrates-'));
  assert(stageLane && primary && studentLanes.length === 3 && socratesLanes.length === 4);
  assert.equal(plan.g12SharedStage, true);
  assert.deepEqual(stageLane.tests, ['g12-staged']);
  assert.deepEqual(socratesLanes.flatMap(lane => lane.tests).sort(), [...socratesShards].sort());
  const ids = require('./g12-inventory.cjs').student.map(command =>
    command.replaceAll('/tmp/samacheer-release', '"$G12_STAGE"').replaceAll('/tmp/g12-screenshots', '"$G12_SCREENSHOTS"'));
  assert.deepEqual(studentLanes.flatMap(lane => lane.tests).sort(), [...ids].sort());

  const stageMeta = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64), fileCount: 1780};
  const evidence = plan.lanes.map(lane => ({
    version: 3, id: lane.id, sha, digest, treeSha: plan.treeSha, toolchainFingerprint: plan.toolchainFingerprint, runId: '42', attempt: 1, planHash: 'hash',
    runner, setupClass: lane.setupClass, setupMs: 1, testMs: 2,
    ...(lane.id === 'g12-stage' ? {stageArtifact: stageMeta} : {}),
    ...(lane.id === 'g12-preview' || lane.id.startsWith('g12-preview-')
      ? {preparation: {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', ...stageMeta, ms: 1}}
      : {}),
    results: lane.tests.map(id => ({id, outcome: 'passed', ms: 1})),
  }));
  verifyEvidence(plan, 'hash', evidence, expectedJobs(plan));
  for (const id of [primary.id, ...studentLanes.map(l => l.id), ...socratesLanes.map(l => l.id)]) {
    for (const invalid of [
      undefined,
      {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'failed', ...stageMeta, ms: 1},
      {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', manifestSha256: '0'.repeat(64), sourceFingerprint: stageMeta.sourceFingerprint, ms: 1},
    ]) {
      const broken = structuredClone(evidence);
      broken.find(record => record.id === id).preparation = invalid;
      assert.throws(() => verifyEvidence(plan, 'hash', broken, expectedJobs(plan)));
    }
  }
});
