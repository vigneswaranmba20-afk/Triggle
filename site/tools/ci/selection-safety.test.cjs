'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const {spawnSync} = require('node:child_process');
const {test} = require('node:test');
const {tasks, byId, root} = require('./registry.cjs');
const {inventory, buildEntry, sourceEvidence} = require('./inventory.cjs');
const {classifyV2} = require('./dependency-graph.cjs');
const {createPlan, verifyPlan} = require('./hyperdrive.cjs');

const edit = file => ({paths: [file], status: 'M', fromMode: '100644', toMode: '100644', binary: false});

test('Unreviewed IDs and changed command definitions cannot inherit an audit from a filename template', () => {
  const existing = byId.get('node site/tools/test_g9_compact_concepts.cjs');
  for (const id of ['node site/tools/test_g9_new_cross_grade_security.cjs', 'node site/tools/test_g10_ch2_new_contract.cjs']) {
    const result = buildEntry({...existing, id});
    assert.equal(result.audited, false);
    assert.deepEqual(result.domains, ['shared-all']);
    assert.equal(result.reuseEligible, false);
  }
  assert.equal(buildEntry({...existing, command: existing.command + ' --new-coverage'}).audited, false);
  assert.equal(inventory.filter(entry => !entry.audited).length, 0);
  assert.deepEqual(sourceEvidence.unavailable, []);
});

function inventoryWithReadOverride(file, suffix) {
  const program = `
    const fs = require('node:fs'), path = require('node:path');
    const original = fs.readFileSync;
    fs.readFileSync = function (file, ...args) {
      const value = original.call(this, file, ...args);
      if (typeof file === 'string' && path.resolve(file) === path.resolve(${JSON.stringify(file)})) {
        return typeof value === 'string' ? value + ${JSON.stringify(suffix)} : Buffer.concat([value, Buffer.from(${JSON.stringify(suffix)})]);
      }
      return value;
    };
    const {inventory} = require('./site/tools/ci/inventory.cjs');
    const {classifyV2} = require('./site/tools/ci/dependency-graph.cjs');
    const selection = classifyV2([${JSON.stringify(edit('docs/PROJECT_HYPERDRIVE.md'))}]);
    console.log(JSON.stringify({unreviewed: inventory.filter(e => !e.audited).map(e => e.id), tier: selection.tier, ids: selection.ids}));
  `;
  const child = spawnSync(process.execPath, ['-e', program], {cwd: root, encoding: 'utf8'});
  assert.equal(child.status, 0, child.stderr);
  return JSON.parse(child.stdout.trim());
}

test('An existing test body changing coverage requires review even when its task ID is unchanged', () => {
  const id = 'node site/tools/test_g9_compact_concepts.cjs';
  const result = inventoryWithReadOverride('site/tools/test_g9_compact_concepts.cjs', '\n// Newly added cross-grade coverage.\n');
  assert(result.unreviewed.includes(id));
  assert.equal(result.tier, 'Fortress');
  assert(result.ids.includes(id));
});

test('Changing application content does not invalidate unchanged test-body audits', () => {
  const result = inventoryWithReadOverride('site/assets/real-numbers-journey.js', '\n// Lesson content edit.\n');
  assert.deepEqual(result.unreviewed, []);
});

test('Operational and source-evidence Markdown retains consumers that actually fail when its contents regress', () => {
  const cases = [
    ['docs/audit/WEEKEND_AF09_FIX_LOG.md', 'site/tools/test_af09_ch6_fixes.cjs'],
    ['docs/curriculum/grade-9/exercise-2-1-source-audit-20261117.md', 'docs/curriculum/grade-9/tests/ex2-1-source-audit-math.cjs'],
    ['AGENTS.md', 'site/tools/test_chatgpt_math_g10.cjs'],
    ['docs/G9_CH1_2025_SOURCE_GAP_REGISTER.md', 'site/tools/test_g9_textbook_activities.cjs'],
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
    const selection = classifyV2([edit(document)]);
    assert.equal(selection.tier, 'Fortress');
    assert(selection.ids.includes('node ' + script), 'Lost consumer of ' + document);
  }
});

test('Only explicitly audited prose with no detected consumer can use Express', () => {
  assert.equal(classifyV2([edit('docs/PROJECT_HYPERDRIVE.md')]).tier, 'Express');
  for (const document of ['docs/hyperdrive/new-unreviewed.md', 'docs/engineering/new-guide.md', 'docs/curriculum/guru/README.md']) {
    assert.equal(classifyV2([edit(document)]).tier, 'Fortress');
  }
});

test('Cross-chapter, Android, teacher-loader and media consumers are preserved for their actual source inputs', () => {
  const cases = [
    ['site/assets/real-numbers-journey.js', 'node site/tools/test_g9_compact_concepts.cjs'],
    ['site/assets/living-concepts.css', 'node site/tools/test_g9_compact_concepts.cjs'],
    ['site/data/g9-textbook-activities.js', 'node site/tools/test_g9_ch9_complete_content.cjs'],
    ['site/assets/discovery.js', 'node tools/test_launchpad_android.cjs'],
    ['site/data/class-9.js', 'node site/tools/test_teacher_portal_loader.cjs'],
    ['site/data/class-10.js', 'node site/tools/test_teacher_portal_loader.cjs'],
    ['site/data/textbook-exercises/g9-ch1-ex1-1-view.js', 'node site/tools/test_teacher_portal_loader.cjs'],
    ['site/data/textbook-exercises/g9-ch9-ex9-1-en.js', 'node site/tools/test_teacher_portal_loader.cjs'],
    ['site/data/g10-ch2-concepts.js', 'node site/tools/test_trace_gp_fola_v2_release.cjs'],
    ['docs/curriculum/grade-12/batches/g12-ch1-ex1-1.json', 'node site/tools/test_katex_notation.cjs'],
  ];
  for (const [file, id] of cases) {
    assert(byId.has(id), 'Regression test must remain registered: ' + id);
    assert(classifyV2([edit(file)]).ids.includes(id), file + ' must retain ' + id);
  }
});

test('Shared rendering, CSS and boot changes retain every affected chapter instead of just sampled chapters', () => {
  const chapters = inventory.filter(entry => entry.domains.some(domain => /^g(?:9|10)-ch\d+$/.test(domain)));
  for (const file of ['site/assets/vendor/katex/katex.min.js', 'site/assets/app.css', 'site/assets/zen-reader.css', 'site/index.html']) {
    const selected = new Set(classifyV2([edit(file)]).ids);
    for (const entry of chapters) assert(selected.has(entry.id), file + ' omitted ' + entry.id);
  }
});

test('Cache-query proof cannot discard tests that assert the exact entry-file revision', () => {
  const before = fs.readFileSync(path.join(root, 'site/index.html'), 'utf8');
  const after = before.replace('?v=gp-fola-fa50e19c-20261120', '?v=unreviewed');
  assert.notEqual(after, before);
  const result = classifyV2([edit('site/index.html')], {
    base: 'base', candidate: 'candidate', readFile: sha => sha === 'base' ? before : after,
  });
  assert(result.ids.includes('node site/tools/test_trace_gp_fola_v2_release.cjs'));
});

test('CI engine, primary and TRACE workflow changes exercise TRACE in both shadow and enforced full validation', () => {
  const ctx = {sha: '1'.repeat(40), runId: '90', attempt: 1, event: 'pull_request', repository: 'owner/repo'};
  const provenance = {baseline: {sha: '2'.repeat(40), runId: '89', attempt: 1}, history: []};
  const render = 'bash site/tools/ci/tasks.sh trace-render';
  for (const file of ['site/tools/ci/hyperdrive.cjs', '.github/workflows/smart-ci.yml',
    '.github/workflows/trace-video-factory.yml', '.github/workflows/trace-video-publish.yml']) {
    for (const v2Mode of ['shadow', 'enforce']) {
      const plan = createPlan(ctx, provenance, 'web', {
        diffChanges: () => [edit(file)], resolveTree: () => '3'.repeat(40),
        toolchainFingerprint: '4'.repeat(64), v2Mode,
      });
      verifyPlan(plan, ctx, {v2Mode});
      assert.equal(plan.render, true);
      assert.equal(plan.v2.tier, 'Fortress');
      assert(plan.lanes.flatMap(lane => lane.tests).includes(render));
      assert.equal(plan.lanes.flatMap(lane => lane.tests).length, tasks.length - 1);
    }
  }
  const ordinary = createPlan(ctx, provenance, 'web', {
    diffChanges: () => [edit('site/assets/real-numbers-journey.js')], resolveTree: () => '3'.repeat(40),
    toolchainFingerprint: '4'.repeat(64), v2Mode: 'shadow',
  });
  assert.equal(ordinary.render, false);
  assert(!ordinary.lanes.flatMap(lane => lane.tests).includes(render));
});

test('Actual Grade 12 job condition releases canceled runs and preserves planning and stage prerequisites', () => {
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/smart-ci.yml'), 'utf8');
  const job = /^  g12-preview:\n([\s\S]*?)(?=^  [\w-]+:|$(?![\s\S]))/m.exec(workflow);
  assert(job, 'Grade 12 job must remain present');
  const folded = /^    if: >-\n((?: {6,}[^\n]*\n)+)/m.exec(job[1]);
  assert(folded, 'Grade 12 cancellation policy must remain explicitly inspectable');
  const expression = folded[1].trim().replace(/^\$\{\{\s*/, '').replace(/\s*\}\}$/, '')
    .replace(/needs\.g12-stage\b/g, "needs['g12-stage']");
  // Evaluate the actual workflow expression for its supported Boolean/string
  // subset. GitHub's hyphenated property syntax is normalized above for JS.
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
