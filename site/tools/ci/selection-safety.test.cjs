'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {spawnSync} = require('node:child_process');
const {test} = require('node:test');
const {tasks, byId, root} = require('./registry.cjs');
const {inventory, buildEntry, sourceEvidence} = require('./inventory.cjs');
const {classifyChanges} = require('./dependency-graph.cjs');

const edit = file => ({paths: [file], status: 'M', fromMode: '100644', toMode: '100644', binary: false});

test('All registered active tests are explicitly audited and unknown IDs fail closed to shared-all', () => {
  const existing = byId.get('node site/tools/test_g10_ch2_discovery.cjs');
  for (const id of ['node site/tools/test_unmapped_new_security.cjs', 'node site/tools/test_brand_new_contract.cjs']) {
    const result = buildEntry({...existing, id, command: id});
    assert.equal(result.audited, false);
    assert.deepEqual(result.domains, ['shared-all']);
    assert.equal(result.reuseEligible, false);
  }
  assert.equal(inventory.filter(entry => !entry.audited).length, 0);
  assert.deepEqual(sourceEvidence.unavailable, []);
});

test('Grade 9 curriculum tests and disabled video-generation tasks are absent from active CI registry', () => {
  for (const task of tasks) {
    assert(!/test_g9_|grade-9|test_worked_example_display|test_phase2_pilot|trace_video_|trace_thales_|trace_gp_video|trace_voice_|trace_fola_|trace-render|test_trace_reconcile/.test(task.id),
      'Obsolete Grade 9 or disabled video/TRACE task should not be in active CI registry: ' + task.id);
  }
  assert(byId.has('node site/tools/test_grade9_retirement_browser.cjs'), 'Minimal Grade 9 retirement guard must remain active');
  assert(byId.has('node site/tools/test_video_coming_soon.cjs'), 'Video hold guard must remain active');
  assert(byId.has('node site/tools/test_g12_exam_browser.cjs'), 'Withdrawn Grade 12 exam-paper 404 safeguard must remain active');
});

test('Operational and source-evidence Markdown retains consumers and escalates to Full', () => {
  const cases = [
    ['docs/audit/WEEKEND_AF09_FIX_LOG.md', 'site/tools/test_af09_ch6_fixes.cjs'],
    ['AGENTS.md', 'site/tools/test_chatgpt_math_g10.cjs'],
  ];
  for (const [document, script] of cases) {
    const baseline = spawnSync(process.execPath, [script], {cwd: root, encoding: 'utf8'});
    assert.equal(baseline.status, 0, baseline.stderr);
    const mutation = `
      const fs = require('node:fs'), path = require('node:path');
      const original = fs.readFileSync;
      fs.readFileSync = function (file, ...args) {
        if (typeof file === 'string' && path.resolve(file) === path.resolve(${JSON.stringify(document)})) return args[0] ? '' : Buffer.alloc(0);
        return original.call(this, file, ...args);
      };
      require(path.resolve(${JSON.stringify(script)}));
    `;
    const broken = spawnSync(process.execPath, ['-e', mutation], {cwd: root, encoding: 'utf8'});
    assert.notEqual(broken.status, 0, document + ' must exercise a real failing assertion');
    assert.match(broken.stderr, /AssertionError/);
    const selection = classifyChanges([edit(document)]);
    assert.equal(selection.strategy, 'full');
    assert(selection.ids.includes('node ' + script), 'Lost consumer of ' + document);
  }
});

test('Only non-operational docs with zero consumers can use quick-edit; operational docs fail closed to full', () => {
  assert.equal(classifyChanges([edit('docs/PROJECT_HYPERDRIVE.md')]).strategy, 'quick-edit');
  for (const document of ['docs/curriculum/guru/README.md', 'docs/exam-intelligence/README.md', 'AGENTS.md']) {
    assert.equal(classifyChanges([edit(document)]).strategy, 'full', document);
  }
});

test('Math, auth, security, shared runtime, and workflow files are NEVER classified as quick-edit', () => {
  const neverQuick = [
    'site/assets/math-notation.js',
    'site/assets/math-typesetting.css',
    'site/assets/app.js',
    'site/data/curriculum.js',
    'site/data/textbook-exercises/g10-ch2-ex2-2-en.js',
    'development/g12/edition2025/ch6_ex6_1.py',
    'development/g12/cloudflare_worker.js',
    'development/g12/production.env',
    'teacher-review/firestore.rules',
    '.github/workflows/smart-ci.yml',
    'site/tools/ci/hyperdrive.cjs',
    'package-lock.json',
  ];
  for (const file of neverQuick) {
    const res = classifyChanges([edit(file)]);
    assert.notEqual(res.strategy, 'quick-edit', file + ' must never be quick-edit');
  }
});

test('Targeted chapter edits do NOT execute unaffected chapters within the same grade', () => {
  const g10Ch2 = classifyChanges([edit('site/data/textbook-exercises/g10-ch2-ex2-2-en.js')]);
  assert.equal(g10Ch2.strategy, 'targeted');
  assert(g10Ch2.ids.includes('node site/tools/test_g10_ch2_ex2_2_release.cjs'));
  assert(!g10Ch2.ids.includes('node site/tools/test_g10_ch7_ex75_browser.cjs'));
  assert(!g10Ch2.ids.includes('node site/tools/test_g10_ch8_unit_browser.cjs'));
  assert(!g10Ch2.ids.includes('g12-staged'));

  const g12Ch6 = classifyChanges([edit('development/g12/edition2025/ch6_ex6_1.py')], {
    base: 'before', candidate: 'after', readFile: rev => 'b("' + rev + '")',
  });
  assert.equal(g12Ch6.strategy, 'targeted');
  assert.deepEqual(g12Ch6.socratesChapters, [6]);
  assert(g12Ch6.ids.includes('python development/g12/test_ch6_ex6_1.py'));
  assert(g12Ch6.ids.includes('python development/g12/test_ch6_browser.py "$G12_STAGE"/site/g12-preview'));
  assert(g12Ch6.ids.includes('socrates-preflight'));
  assert(!g12Ch6.ids.includes('socrates-preflight-1'));
  assert(!g12Ch6.ids.includes('python development/g12/test_ch3_browser.py "$G12_STAGE"/site/g12-preview'));
  assert(!g12Ch6.ids.includes('node site/tools/test_g10_ch2_trace_browser.cjs'));
});

test('Shared math rendering, KaTeX, and shell changes escalate to Full and retain all chapters', () => {
  const chapters = inventory.filter(entry => entry.domains.some(domain => /^g10-ch\d+$/.test(domain)));
  for (const file of ['site/assets/vendor/katex/katex.min.js', 'site/assets/math-notation.js', 'site/assets/app.js', 'site/index.html']) {
    const res = classifyChanges([edit(file)]);
    assert.equal(res.strategy, 'full', file);
    const selected = new Set(res.ids);
    for (const entry of chapters) assert(selected.has(entry.id), file + ' omitted ' + entry.id);
  }
});

test('Actual Grade 12 job condition in smart-ci.yml releases canceled runs and preserves stage prerequisites', () => {
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/smart-ci.yml'), 'utf8');
  const job = /^  g12-preview:\n([\s\S]*?)(?=^  [\w-]+:|$(?![\s\S]))/m.exec(workflow);
  assert(job, 'Grade 12 job must remain present');
  const folded = /^    if: >-\n((?: {6,}[^\n]*\n)+)/m.exec(job[1]);
  assert(folded, 'Grade 12 cancellation policy must remain explicitly inspectable');
  const expression = folded[1].trim().replace(/^\$\{\{\s*/, '').replace(/\s*\}\}$/, '')
    .replace(/needs\.g12-stage\b/g, "needs['g12-stage']");
  const predicate = new vm.Script('Boolean(' + expression + ')');
  const cases = [
    {label: 'normal shared-stage success', expected: true},
    {label: 'canceled after shared stage succeeded', canceled: true, expected: false},
    {label: 'canceled with optional stage skipped', canceled: true, shared: 'false', stage: 'skipped', expected: false},
    {label: 'failed planning', plan: 'failure', expected: false},
    {label: 'canceled planning', plan: 'cancelled', expected: false},
    {label: 'Grade 12 not selected', run: 'false', expected: false},
    {label: 'required stage failed', stage: 'failure', expected: false},
    {label: 'required stage canceled', stage: 'cancelled', expected: false},
    {label: 'required stage unexpectedly skipped', stage: 'skipped', expected: false},
    {label: 'optional stage skipped', shared: 'false', stage: 'skipped', expected: true},
  ];
  for (const row of cases) {
    const result = predicate.runInNewContext({
      cancelled: () => Boolean(row.canceled),
      always: () => true,
      needs: {
        plan: {result: row.plan || 'success', outputs: {
          run_g12: row.run || 'true', g12_shared_stage: row.shared || 'true',
        }},
        'g12-stage': {result: row.stage || 'success'},
      },
    }, {timeout: 1000});
    assert.equal(result, row.expected, row.label);
  }
});
