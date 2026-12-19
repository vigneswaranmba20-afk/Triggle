'use strict';

const assert = require('node:assert/strict');
const {test} = require('node:test');
const {git, diff} = require('./change-plan.cjs');
const {createPlan, verifyPlan, verifyTargetedDiff} = require('./hyperdrive.cjs');
const {classifyChanges} = require('./dependency-graph.cjs');
const {inventory, sourceEvidence} = require('./inventory.cjs');
const {tasks} = require('./registry.cjs');
const {impact} = require('./precision.cjs');

const nav = '3537b0d0afec61797729f020d01b48aed79127ab';
const parent = sha => git(['rev-parse', sha + '^1']).toString().trim();
const base = parent(nav);
const read = (sha, file) => git(['show', sha + ':' + file]).toString();
const edit = name => ({status: 'M', fromMode: '100644', toMode: '100644', binary: false,
  paths: ['development/g12/' + name]});
const full = tasks.map(t => t.id).filter(id => id !== 'socrates-preflight').sort();
const selected = plan => plan.lanes.flatMap(lane => lane.tests).sort();
const auth = 'node development/g12/test_auth_security.mjs "$G12_STAGE"';
const browser = 'python site/tools/ci/library-browser.py development/g12/test_library_ch2.py';
const content = 'node development/g12/test_library_ch2_content.cjs';
const reader = 'python development/g12/test_browser.py "$G12_STAGE"/site/g12-preview "$G12_SCREENSHOTS"';
const release = ['g12-staged', auth, 'node site/tools/test_cloudflare_release_browser.cjs --local "$G12_STAGE"',
  'python development/g12/test_cache.py "$G12_STAGE"/site/g12-preview', browser, content];
// Independently enumerated from the public release, review, practice and
// Cloudflare entry points. Never use graph domains to define the oracle.
const mandatory = [...release, reader, 'npm run test:security', 'node site/tools/test_teacher_portal_loader.cjs',
  'python development/g12/test_home_entry.py "$G12_STAGE"', 'node site/tools/validate_curriculum.cjs',
  'node site/tools/test_video_coming_soon.cjs', 'node site/tools/test_project_status.cjs',
  'node site/tools/check_site.cjs', 'node site/tools/test_speedguard.cjs',
  'bash site/tools/ci/tasks.sh fusion-chromium', 'bash site/tools/ci/tasks.sh infinity-chromium',
  'bash site/tools/ci/tasks.sh infinity-webkit', 'python development/g12/infinity/test_content.py',
  'node development/g12/infinity/test_models.cjs'];
const math = [...release, reader, 'python development/g12/test_ch2_math.py', 'python development/g12/audit_sources.py',
  'python development/g12/test_examples_math.py', 'bash site/tools/ci/tasks.sh fusion-chromium', 'socrates-preflight'];

function requireTasks(ids, expected) {
  assert.deepEqual(expected.filter(id => !ids.includes(id)), [], 'Missing mandatory consumer');
}
function replay(sha, event, precision, extra = {}) {
  const ctx = {sha, runId: '123', attempt: 1, event, repository: 'local'};
  const provenance = {baseline: {sha: parent(sha), runId: '122', attempt: 1}, history: []};
  const plan = createPlan(ctx, provenance, 'web', {precision, ...extra});
  verifyPlan(plan, ctx, {precision});
  verifyTargetedDiff(plan);
  return plan;
}
function change(name, transform) {
  const input = edit(name);
  const before = read(nav, input.paths[0]);
  const after = transform(before);
  assert.notEqual(after, before, 'Mutation did not apply');
  return classifyChanges([input], {base, candidate: nav, readFile: rev => rev === base ? before : after});
}

test('PR 719 exact four-blob replay in shadow and enforcement preserves the independent route oracle', () => {
  assert.equal(diff(base, nav).length, 4);
  for (const event of ['pull_request', 'push']) {
    const shadow = replay(nav, event, 'shadow');
    const active = replay(nav, event, 'enforce');
    assert.deepEqual(selected(shadow), full);
    assert.deepEqual(shadow.shadowComparison.ids.slice().sort(), selected(active));
    assert.deepEqual(shadow.shadowComparison.lanes, active.lanes);
    assert.equal(active.strategy, 'targeted');
    assert(selected(active).length < 30 && active.lanes.length < 10);
    requireTasks(selected(active), [...mandatory, ...(event === 'push' ? ['pages-staged'] : [])]);
    assert(selected(active).every(id => full.includes(id)));
    assert.deepEqual(selected(replay(nav, event, 'invalid')), full);
    assert.deepEqual(selected(replay(nav, event, 'enforce', {forceFull: true})), full);
  }
  assert(sourceEvidence.consumersFor('development/g12/test_review.mjs').includes(auth));
  assert(sourceEvidence.consumersFor('development/g12/test_library_ch2.py').includes(browser));
});

test('Historical spacing, media gate and Exam Mode changes keep the strongest requirement', () => {
  for (const sha of ['3a5162ea184eac0a62b1fa18cb6fef01f67987da',
    'd108b17f65ab8a8c7a85e26a44e7a5ce4c3ebe91', base]) {
    const audit = replay(sha, 'pull_request', 'shadow');
    const active = replay(sha, 'pull_request', 'enforce');
    assert.deepEqual(selected(audit), full);
    if (sha.startsWith('3a51')) {
      assert.equal(active.strategy, 'targeted');
      requireTasks(selected(active), [...release, reader, 'bash site/tools/ci/tasks.sh fusion-chromium']);
    } else assert.deepEqual(selected(active), full);
  }
});

test('Bilingual labels and icons stay light. Routes retain mobile, teacher and practice checks', () => {
  for (const [from, to] of [['All definitions', 'Definitions list'], ['வரையறைகள்', 'வரையறை'], ["icon('sigma')", "icon('papers')"]]) {
    const result = change('library-ch2.js', s => s.replace(from, to));
    assert.equal(result.strategy, 'quick-edit');
    requireTasks(result.ids, release);
  }
  for (const result of [change('library-ch2.js', s => s.replace("hubTile('practice/2'", "hubTile('ex-2.9'")),
    change('test_library_ch2.py', s => s.replace("('MCQ Practice' if", "('Practice' if"))]) {
    assert.equal(result.strategy, 'targeted');
    requireTasks(result.ids, mandatory);
  }
});

test('Reference and exam literals keep math, diagram, marking, review and bilingual rendering checks', () => {
  for (const [name, from, to] of [
    ['library-ch2-data.js', 'Imaginary unit i', 'Imaginary unit'],
    ['library-ch2-data.js', 'i^2=-1', 'i^2=1'],
    ['edition2025/ch2_exam_revision.py', "s(1, 'One cycle'", "s(2, 'One cycle'"],
  ]) {
    const result = change(name, s => s.replace(from, to));
    assert.equal(result.strategy, 'targeted');
    assert.deepEqual(result.socratesChapters, [2]);
    requireTasks(result.ids, math);
    if (name.includes('exam')) requireTasks(result.ids, ['npm run test:security', 'node site/tools/test_g12_exam_browser.cjs']);
  }
});

test('Approved media inputs and bindings keep integrity, playback, hold and corresponding page tests', () => {
  const asset = {...edit('eureka/EUREKA-02-05-UPLOAD.zip'), binary: true, status: 'A', fromMode: '000000'};
  for (const result of [classifyChanges([asset]), change('library-ch2.js', s =>
    s.replace('  const eurekaRoutes = {', '  const eurekaRoutes = {\n    "definitions/modulus": [\n      1\n    ],'))]) {
    assert.equal(result.strategy, 'targeted');
    requireTasks(result.ids, [...release, 'node site/tools/test_video_coming_soon.cjs']);
  }
  assert.equal(classifyChanges([asset, edit('review_gate.py')]).strategy, 'full');
  assert.equal(classifyChanges([{...asset, paths: ['development/g12/eureka/other.zip']}]).strategy, 'full');
});

test('Hidden code, dynamic routes, missing blobs, assertion weakening, infrastructure and deceptive paths fail closed', () => {
  for (const [name, transform] of [
    ['test_review.mjs', s => s.replace('response.status,401', 'response.status,200')],
    ['test_library_ch2.py', s => s.replace('assert practice_count > 0', 'assert True')],
    ['infinity/infinity.js', s => s.replace('items.length', 'items.length + 1')],
    ['library-ch2.js', s => s.replace('All definitions', "x' + call() + 'y")],
    ['library-ch2.js', s => s.replace("hubTile('practice/2'", "hubTile('javascript:void(0)'")],
    ['library-ch2-data.js', s => s.replace('i^2=-1', '${call()}')],
    ['edition2025/ch2_exam_revision.py', s => s.replace('s(1,', 's(call(),')],
    ['edition2025/ch6_ex6_1.py', s => s + '\nimport os\n'],
  ]) assert.equal(change(name, transform).strategy, 'full', name);
  const changes = diff(base, nav);
  for (const name of ['edition2025/ch2_exploit.py', 'edition2025/ch2_ex7_1.py', 'web/new.js', 'web/reader.js',
    'test_auth_security.mjs', 'review_registry.json', 'build.py', 'infinity/new.py', 'cloudflare_worker.js']) {
    assert.equal(classifyChanges([...changes, edit(name)], {base, candidate: nav, readFile: read}).strategy, 'full', name);
  }
  for (const readFile of [null, () => { throw Error('missing'); }, (sha, file) =>
    read(sha, file).replace('response.status,401', sha === nav ? 'response.status,200' : 'response.status,401')]) {
    assert.equal(classifyChanges(changes, {base, candidate: nav, readFile}).strategy, 'full');
  }
  for (const id of [auth, browser, 'g12-staged', 'npm run test:security', 'bash site/tools/ci/tasks.sh infinity-webkit']) {
    assert.equal(impact('navigation', 2, inventory.filter(e => e.id !== id)), null, id);
  }
});

test('All twelve chapter scopes include owning proofs and browser checks and reject tampered scope', () => {
  for (let n = 1; n <= 12; n++) {
    const row = edit('edition2025/ch' + n + '_examples.py');
    const opts = {base, candidate: nav, readFile: sha => 'b("' + sha + '")'};
    const result = classifyChanges([row], opts);
    assert.equal(result.strategy, 'targeted');
    assert.deepEqual(result.socratesChapters, [n]);
    const batch = n <= 4 ? '' : n <= 8 ? '_batch02' : '_batch03';
    requireTasks(result.ids, ['python development/g12/test_examples' + batch + '_math.py',
      'python development/g12/test_examples' + batch + '_browser.py "$G12_STAGE"/site/g12-preview',
      'socrates-preflight', auth, 'g12-staged', reader]);
    const ctx = {sha: nav, event: 'pull_request', runId: '123', attempt: 1, repository: 'local'};
    const plan = createPlan(ctx, {baseline: {sha: base}, history: []}, 'web', {diffChanges: () => [row], readFile: opts.readFile});
    assert.throws(() => verifyPlan({...plan, socratesChapters: []}, ctx, opts), /Chapter scope/);
  }
});
