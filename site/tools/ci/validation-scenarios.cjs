'use strict';

// Reproducible policy checks, not simulated test outcomes or rollout approval.
// Synthetic changes are never applied. The historic change is replayed through
// today's policy; optional history only corroborates task coverage on HEAD.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {tasks, byId, root, digest} = require('./registry.cjs');
const {classifyV2, graphDigest, TIERS} = require('./dependency-graph.cjs');
const {createPlan, verifyPlan, selectBase} = require('./hyperdrive.cjs');
const {computeToolchainFingerprint} = require('./evidence-reuse.cjs');
const {diff, git, validSha} = require('./change-plan.cjs');
const {runner} = require('./schedule.cjs');

const ORIGINAL = 'fbfd5ef162ddb82ae6a53ba9d4c821675ea19ba5';
const BASE = '2'.repeat(40);
const CANDIDATE = '1'.repeat(40);
const TREE = '3'.repeat(40);
const RENDER = 'bash site/tools/ci/tasks.sh trace-render';
const FRESH = ['node site/tools/check_site.cjs', 'node site/tools/validate_curriculum.cjs',
  'node site/tools/test_project_status.cjs', 'npm run test:security', 'pages-staged'];
const G12 = ['g12-staged', 'node development/g12/test_auth_security.mjs "$G12_STAGE"',
  'python development/g12/test_cache.py "$G12_STAGE"/site/g12-preview',
  'python development/g12/infinity/test_content.py', 'bash site/tools/ci/tasks.sh infinity-webkit'];
const G12_BROWSER = 'python development/g12/test_browser.py "$G12_STAGE"/site/g12-preview "$G12_SCREENSHOTS"';
const DIAGRAMS = ['node site/tools/test_diagramguard_browser.cjs',
  'node site/tools/test_diagramguard_browser.cjs --webkit'];
const sha256 = value => createHash('sha256').update(value).digest('hex');
const edit = (file, extra = {}) => ({status: 'M', paths: [file],
  fromMode: '100644', toMode: '100644', binary: false, ...extra});
const unique = values => [...new Set(values)].sort();
const taskIds = plan => unique(plan.lanes.flatMap(lane => lane.tests));
const readGitFile = (sha, file) => git(['show', sha + ':' + file]).toString('utf8');

function scenarios({includeHistorical = true} = {}) {
  const make = (id, label, files, must = [], extra = {}) => ({
    id, label, evidenceKind: 'synthetic-path-policy-check',
    changes: files.map(file => typeof file === 'string' ? edit(file) : file),
    must, ...extra,
  });
  const difficultyPath = 'development/g12/edition2025/difficulty.json';
  const beforeDifficulty = fs.readFileSync(path.join(root, difficultyPath), 'utf8');
  const afterDifficulty = JSON.parse(beforeDifficulty);
  const question = Object.keys(afterDifficulty.levels).find(id => id.startsWith('g12-ch6-'));
  assert(question, 'Representative Grade 12 difficulty record unavailable');
  afterDifficulty.levels[question] = afterDifficulty.levels[question] === 'hard' ? 'medium' : 'hard';
  const encodedDifficulty = JSON.stringify(afterDifficulty, null, 2) + '\n';
  const sw = "const CACHE = 'revision-one';\nself.addEventListener('fetch', handler);\n";
  const rows = [
    make('docs', 'Non-runtime documentation', ['docs/PROJECT_HYPERDRIVE.md'], [], {expectedTier: 'Express'}),
    make('static-page', 'Standalone privacy page', ['site/privacy.html'], ['node tools/test_launchpad_android.cjs']),
    make('g9-sets', 'Grade 9 Sets concepts', ['site/assets/set-language-journey.js', 'site/data/set-language-path.js'],
      ['node site/tools/test_set_language_journey.cjs', 'node site/tools/test_g9_ch1_set_language_browser.cjs',
        'node site/tools/test_g9_socrates_browser.cjs --webkit']),
    make('g9-real-numbers', 'Grade 9 Real Numbers concepts', ['site/assets/real-numbers-journey.js',
      'site/data/real-numbers/g9-ch2-concepts.js'], ['node site/tools/test_g9_real_numbers.cjs',
      'node site/tools/test_real_numbers_ch2.cjs', 'node site/tools/test_g9_clear_math_browser.cjs',
      'node site/tools/test_g9_typography_browser.cjs', ...DIAGRAMS]),
    make('g9-diagram', 'Grade 9 chapter SVG', ['site/assets/grade9-ch5/ex5-2-q6-checked.svg'],
      ['node site/tools/test_g9_ch5_coordinate_figures_browser.cjs --webkit', ...DIAGRAMS]),
    make('g10-ch2', 'Grade 10 Chapter 2 concepts', ['site/data/g10-ch2-concepts.js',
      'site/assets/g10-ch2-discovery-labs.js'], ['node site/tools/test_g10_ch2_discovery.cjs',
      'node site/tools/test_g10_ch2_concept_quality.cjs', 'node site/tools/test_g10_ch2_typography_browser.cjs']),
    make('g10-exercise', 'Grade 10 Chapter 2 exercise', ['site/data/textbook-exercises/g10-ch2-ex2-2-en.js'],
      ['node site/tools/test_g10_ch2_ex2_2_release.cjs', 'node site/tools/test_g10_ch2_typography_browser.cjs',
        'node site/tools/test_g10_socrates_visuals_browser.cjs --webkit']),
    make('g10-examples', 'Preserved Grade 10 example source', ['site/data/textbook-examples/g10-ch2-examples-a.js'],
      ['node site/tools/test_g10_worked_examples.cjs', 'node site/tools/test_g10_worked_examples_browser.cjs']),
    make('g10-ch7-exercise', 'Grade 10 Chapter 7 exercise', ['site/data/textbook-exercises/g10-ch7-ex7-5.js'],
      ['node site/tools/test_g10_ch7_ex75.cjs', 'node site/tools/test_g10_ch7_ex75_browser.cjs']),
    make('g12-ch6', 'Grade 12 Chapter 6 mathematics', ['development/g12/edition2025/ch6_ex6_1.py'],
      [...G12, 'python development/g12/test_ch6_ex6_1.py',
        'python development/g12/test_ch6_browser.py "$G12_STAGE"/site/g12-preview', 'socrates-preflight-1']),
    make('g12-examples', 'Preserved Grade 12 Chapter 6 example source',
      ['development/g12/edition2025/ch6_examples.py'], [...G12,
        'python development/g12/test_examples_math.py', 'python development/g12/test_examples_batch02_math.py',
        'python development/g12/test_examples_batch03_math.py',
        'python development/g12/test_examples_batch02_browser.py "$G12_STAGE"/site/g12-preview']),
    make('g12-unmapped-examples', 'Unmapped Grade 12 example source',
      ['development/g12/edition2025/worked-examples.json'], G12, {full: true}),
    make('g12-difficulty', 'Canonical Grade 12 difficulty label change', [difficultyPath],
      [...G12, G12_BROWSER, 'node site/tools/test_g12_exam_browser.cjs'], {
        readDifficulty: sha => sha === BASE ? beforeDifficulty : encodedDifficulty,
      }),
    make('math-icons', 'Shared Grade 12 mathematical question icons',
      ['site/assets/g12-question-header.js'], [...G12, G12_BROWSER, 'node site/tools/test_g12_exam_browser.cjs']),
    make('unmapped-icon', 'Unmapped mathematical icon', ['site/assets/g12-chapter-icon.svg'], G12, {full: true}),
    make('binary-app-icon', 'Binary app icon copied into Grade 12',
      [edit('site/icons/icon-192-v2.png', {binary: true})], G12, {full: true}),
    make('shared-css', 'Shared student layout CSS', ['site/assets/zen-reader.css'],
      ['node site/tools/test_chroma_browser.cjs', 'node site/tools/test_zen_study_parity_browser.cjs',
        'node site/tools/test_g9_concepts_typography_browser.cjs', ...DIAGRAMS]),
    make('shared-navigation', 'Shared navigation and shell', ['site/assets/app.js'],
      ['node site/tools/test_question_navigation.cjs', 'node site/tools/test_curriculum_ui.cjs',
        'python development/g12/test_home_entry.py "$G12_STAGE"']),
    make('shared-diagram-engine', 'Shared DiagramGuard engine', ['site/assets/diagramguard-coordinate-plot.js'], DIAGRAMS),
    make('unmapped-graph-engine', 'Unmapped shared graph engine', ['site/assets/graph-engine.js'], DIAGRAMS, {full: true}),
    make('math-typesetting', 'Shared mathematical typesetting', ['site/assets/math-notation.js'],
      ['node site/tools/test_math_notation.cjs', 'node site/tools/test_katex_notation.cjs',
        'node site/tools/test_chatgpt_math_g10_browser.cjs']),
    make('katex-vendor', 'KaTeX assets copied across grades', ['site/assets/vendor/katex/katex.min.css'],
      [...G12, G12_BROWSER, 'node site/tools/test_katex_notation.cjs', 'node site/tools/test_g9_typography_browser.cjs']),
    make('tamil-font-binary', 'Binary Tamil font', [edit('site/assets/vendor/noto-sans-tamil/tamil.woff2',
      {binary: true})], [...G12, 'node site/tools/test_g9_typography_browser.cjs'], {full: true}),
    make('g12-reader', 'Grade 12 reader UI', ['development/g12/web/reader.js',
      'development/g12/web/reader.css'], [...G12, G12_BROWSER]),
    make('g12-infinity', 'Grade 12 INFINITY', ['development/g12/infinity/infinity.js'],
      [...G12, 'node development/g12/infinity/test_models.cjs', 'bash site/tools/ci/tasks.sh infinity-chromium']),
    make('exam-papers', 'Exam archive integration', ['site/exam-papers/index.html'],
      ['node site/tools/test_exam_papers.cjs', 'node site/tools/test_exam_papers_browser.cjs',
        'node site/tools/test_g12_exam_browser.cjs', 'g12-staged']),
    make('media-manifest', 'Video content plus manifest', [edit('site/videos/approved-lesson.mp4',
      {binary: true}), 'site/data/video-lessons.json'],
      ['node site/tools/test_video_coming_soon.cjs', 'python3 site/tools/verify_video_assets.py'], {full: true}),
    make('video-hold', 'Product-wide visual lesson flag', ['site/assets/media-language-policy.js'],
      ['node site/tools/test_video_coming_soon.cjs'], {full: true}),
    make('trace-input', 'TRACE factory input', ['site/tools/trace_video_factory.py'],
      [RENDER, 'python3 site/tools/trace_video_factory.py self-test --lesson g10-ch2-ap-sum'], {full: true}),
    make('sw-revision', 'Service worker revision-only proof', ['site/service-worker.js'],
      ['node site/tools/test_launchguard_migration_browser.cjs'], {
        readFile: sha => sha === BASE ? sw : sw.replace('revision-one', 'revision-two'),
      }),
    make('sw-semantic', 'Service worker semantic modification', ['site/service-worker.js'], [],
      {full: true, readFile: sha => sha === BASE ? sw : sw.replace('handler', 'anotherHandler')}),
    make('index-revision', 'Index cache-query-only proof', ['site/index.html'], [], {
      readFile: sha => '<script src="./assets/app.js?v=' + (sha === BASE ? 'one' : 'two') + '"></script>\n',
    }),
    make('firestore', 'Firestore security rules', ['teacher-review/firestore.rules'], G12, {full: true}),
    make('g12-auth', 'Grade 12 access boundary', ['development/g12/cloudflare_worker.js'], G12, {full: true}),
    make('ci-workflow', 'CI workflow change', ['.github/workflows/smart-ci.yml'], [], {full: true}),
    make('dependencies', 'Dependency lockfile change', ['package-lock.json'], [], {full: true}),
    make('changed-test', 'Changed registered mathematics test', ['site/tools/test_g10_ch7_ex75.cjs'],
      ['node site/tools/test_g10_ch7_ex75.cjs', 'node site/tools/test_g10_ch7_ex75_browser.cjs']),
    make('rename', 'File rename', [edit('site/assets/set-language-journey.js',
      {status: 'R', paths: ['site/assets/set-language-journey.js', 'site/assets/sets-renamed.js']})], [], {full: true}),
    make('delete', 'File deletion', [edit('site/assets/set-language-journey.js',
      {status: 'D', toMode: '000000'})], [], {full: true}),
    make('mode-change', 'Executable mode change', [edit('site/assets/set-language-journey.js',
      {toMode: '100755'})], [], {full: true}),
    make('unexpected-binary', 'Unexpected binary runtime asset', [edit('site/assets/set-language-journey.js',
      {binary: true})], [], {full: true}),
    make('mixed-grades', 'Mixed Grade 9 and Grade 10 chapters',
      ['site/assets/set-language-journey.js', 'site/data/g10-ch2-concepts.js'],
      ['node site/tools/test_set_language_journey.cjs', 'node site/tools/test_g10_ch2_discovery.cjs'],
      {minimumTier: 'Integration'}),
    make('mixed-unknown', 'Known chapter mixed with unknown code',
      ['site/assets/set-language-journey.js', 'unmapped-new-module'], [], {full: true}),
    make('unknown', 'Unknown source path', ['unmapped-new-module'], [], {full: true}),
    make('large-diff', 'More than fifty changed paths',
      Array.from({length: 51}, (_, i) => 'docs/acceptance-note-' + i + '.md'), [], {full: true}),
    make('missing-base', 'No verified published baseline', ['site/assets/real-numbers-journey.js'], [],
      {noBase: true, full: true}),
    make('untrusted-base', 'Forced push cannot acquire a trusted baseline', ['site/assets/real-numbers-journey.js'], [],
      {untrustedBase: true, full: true, events: ['push']}),
    make('unsupported-diff', 'Git diff unavailable', ['site/assets/real-numbers-journey.js'], [],
      {badDiff: true, full: true}),
    make('force-full', 'Explicit force-full override', ['site/assets/real-numbers-journey.js'], [],
      {forceFull: true, full: true}),
    make('android-only', 'Android-only packaging', ['android/app/build.gradle', 'capacitor.config.json'],
      ['node tools/test_launchpad_android.cjs']),
    make('release', 'Manual complete Android release policy', [], ['node tools/test_launchpad_android.cjs'],
      {noBase: true, mode: 'android', full: true, events: ['workflow_dispatch']}),
  ];
  if (includeHistorical) {
    const base = git(['rev-parse', ORIGINAL + '^1']).toString().trim();
    const changes = diff(base, ORIGINAL);
    assert(changes.some(c => c.paths.includes('development/g12/build.py')), 'Original replay lost build change');
    rows.push(make('original-fbfd5ef', 'Original mixed Spectrum failure scenario', [],
      [...G12, G12_BROWSER, 'node site/tools/test_g12_exam_browser.cjs'], {
        evidenceKind: 'historical-path-diff-replayed-through-current-policy',
        replay: {base, candidate: ORIGINAL}, changes, full: true,
        readFile: readGitFile,
      }));
  }
  return rows;
}

function coverageFromHistory(history, identity, selections) {
  const invalid = [];
  for (const key of ['sha', 'treeSha', 'toolchainFingerprint', 'digest', 'graphDigest']) {
    if (history?.[key] !== identity[key]) invalid.push('Full history does not match current candidate ' + key);
  }
  if (history?.version !== 2 || history?.v2Mode !== 'shadow' || history?.strategy !== 'shadow' ||
      !Array.isArray(history?.lanes) || !Number.isInteger(history?.attempt) || history.attempt < 1 ||
      !/^[1-9]\d*$/.test(String(history?.runId))) invalid.push('Not a complete authoritative shadow history');
  const observed = new Map();
  const laneIds = new Set();
  const planHashes = new Set();
  for (const lane of Array.isArray(history?.lanes) ? history.lanes : []) {
    if (!lane?.id || laneIds.has(lane.id)) invalid.push('Missing or duplicated history lane');
    laneIds.add(lane?.id);
    if (lane?.version !== 2 || lane?.runner !== runner || !/^[a-f0-9]{64}$/.test(lane?.planHash || '') ||
        ['sha', 'treeSha', 'toolchainFingerprint', 'digest', 'runId', 'attempt']
          .some(key => lane?.[key] !== history[key])) invalid.push('Unbound full-history lane');
    planHashes.add(lane?.planHash);
    if (!Array.isArray(lane?.results)) { invalid.push('Missing history task results'); continue; }
    for (const result of lane.results) {
      if (!byId.has(result?.id) || observed.has(result.id) || result.outcome !== 'passed' ||
          !Number.isFinite(result.ms) || result.ms < 0) invalid.push('Unknown, duplicated or unsuccessful history task');
      observed.set(result?.id, result?.outcome);
    }
  }
  if (planHashes.size !== 1) invalid.push('History contains different plan identities');
  const requiredFull = tasks.filter(t => ![RENDER, 'socrates-preflight'].includes(t.id)).map(t => t.id);
  const missingFull = requiredFull.filter(id => observed.get(id) !== 'passed');
  if (missingFull.length) invalid.push('Supplied history omits required full-suite tasks');
  const rows = selections.map(({id, event, selected}) => ({
    id, event, selectedCount: selected.length,
    missingPassingTasks: selected.filter(task => observed.get(task) !== 'passed'),
  }));
  return {
    status: invalid.length ? 'invalid' : rows.some(row => row.missingPassingTasks.length) ? 'incomplete' : 'covered',
    interpretation: 'Task coverage on this exact candidate only; scenario edits were not applied or executed. Hosted provenance must be verified separately.',
    sourceRun: history?.runId, sourceAttempt: history?.attempt, candidate: identity.sha,
    observedCount: observed.size, errors: unique(invalid), missingFullTasks: missingFull,
    scenarios: rows,
  };
}

function runValidation({includeHistorical = true, history = null, candidateSha = null} = {}) {
  // Synthetic Git IDs must never initiate a partial-clone network fetch.
  const oldLazyFetch = process.env.GIT_NO_LAZY_FETCH;
  process.env.GIT_NO_LAZY_FETCH = '1';
  try {
    const sha = candidateSha || git(['rev-parse', 'HEAD']).toString().trim();
    assert(validSha(sha), 'Invalid candidate SHA');
    const head = git(['rev-parse', 'HEAD']).toString().trim();
    assert.equal(sha, head, 'Validation candidate must be the current checkout');
    const fingerprint = computeToolchainFingerprint();
    const identity = {sha, treeSha: git(['rev-parse', sha + '^{tree}']).toString().trim(),
      toolchainFingerprint: fingerprint, digest, graphDigest};
    const report = {version: 1, purpose: 'policy-validation-not-publication-approval',
      interpretation: 'Synthetic file-change plans and one historical path replay under the current policy. No scenario changes are applied; counts are not timing measurements.',
      candidate: identity, authorizesEnforcement: false, measuredSpeedup: null,
      policyStatus: 'passed', scenarios: [], taskSelections: {}, historyCoverage: null};
    const selectedForCoverage = [];
    for (const row of scenarios({includeHistorical})) for (const event of row.events || ['pull_request', 'push']) {
      const output = {id: row.id, label: row.label, event, evidenceKind: row.evidenceKind,
        replay: row.replay || null, changedPaths: row.changes.flatMap(c => c.paths), status: 'passed'};
      try {
        const base = row.replay?.base || BASE;
        const ctx = {sha: row.replay?.candidate || CANDIDATE, runId: '900', attempt: 1, event,
          repository: 'vigneswaranmba20-afk/Triggle'};
        let provenance = {baseline: {sha: base, runId: '899', attempt: 1}, history: []};
        if (row.noBase) provenance = {baseline: null, history: [], reason: 'Missing trusted base'};
        if (row.untrustedBase) {
          provenance = selectBase(ctx, () => { throw Error('Untrusted push reached history discovery'); },
            {ref: 'refs/heads/main', forced: true, before: base, after: ctx.sha});
          assert.equal(provenance.baseline, null);
        }
        const options = {
          diffChanges: () => { if (row.badDiff) throw Error('Unsupported diff fixture'); return row.changes; },
          readFile: row.readFile || (() => { throw Error('No synthetic content proof'); }),
          readTextbook: () => { throw Error('No synthetic textbook proof'); },
          readSocrates: () => { throw Error('No synthetic SOCRATES proof'); },
          readDifficulty: row.readDifficulty || (() => { throw Error('No synthetic difficulty proof'); }),
          resolveTree: () => TREE, toolchainFingerprint: fingerprint, forceFull: Boolean(row.forceFull),
        };
        const mode = row.mode || 'web';
        const shadow = createPlan(ctx, provenance, mode, {...options, v2Mode: 'shadow'});
        const enforced = createPlan(ctx, provenance, mode, {...options, v2Mode: 'enforce'});
        for (const plan of [shadow, enforced]) {
          verifyPlan(plan, ctx, {v2Mode: plan.v2Mode, forceFull: Boolean(row.forceFull), readFile: options.readFile});
          const selected = new Set(taskIds(plan));
          const must = unique([...FRESH.filter(id => id !== 'pages-staged' || event === 'push' || !plan.v2.docsOnly), ...row.must]);
          for (const id of must) {
            assert(byId.has(id), 'Unknown asserted task: ' + id);
            assert(selected.has(id), 'Missing required task: ' + id);
          }
          if (plan.lanes.some(l => l.id.startsWith('g12-preview'))) {
            assert(selected.has('g12-staged'), 'G12 consumer has no stage');
            assert(selected.has('node development/g12/test_auth_security.mjs "$G12_STAGE"'), 'G12 consumer has no auth check');
          }
          if (row.full) {
            const full = unique(tasks.filter(t => t.id !== 'socrates-preflight' &&
              (t.id !== RENDER || plan.render)).map(t => t.id));
            assert.deepEqual(taskIds(plan), full, 'Conservative case did not keep the full task inventory');
          }
        }
        const graph = classifyV2(enforced.changes, {base: enforced.base?.sha, candidate: ctx.sha,
          readFile: options.readFile, textbookProof: enforced.textbookProof, fallback: enforced.fallback, mode, event});
        assert.equal(graph.tier, enforced.v2.tier);
        assert.deepEqual(graph.ids, enforced.v2.ids);
        if (row.expectedTier) assert.equal(graph.tier, row.expectedTier);
        if (row.minimumTier) assert(TIERS.indexOf(graph.tier) >= TIERS.indexOf(row.minimumTier));
        if (row.full && !row.forceFull) assert(['Fortress', 'Release'].includes(graph.tier));
        const selected = taskIds(enforced);
        const key = sha256(JSON.stringify(selected));
        report.taskSelections[key] = selected;
        output.tier = enforced.v2.tier;
        output.shadow = {strategy: shadow.strategy, taskCount: taskIds(shadow).length, lanes: shadow.lanes.length};
        output.enforced = {strategy: enforced.strategy, taskCount: selected.length,
          lanes: enforced.lanes.length, taskSet: key};
        output.assertedTaskIds = unique([...FRESH.filter(id => id !== 'pages-staged' || event === 'push' || !enforced.v2.docsOnly), ...row.must]);
        output.fullInventoryRequired = Boolean(row.full);
        output.unresolved = enforced.v2.unresolved;
        selectedForCoverage.push({id: row.id, event, selected});
      } catch (error) {
        output.status = 'failed';
        output.error = String(error.message).split('\n', 1)[0];
        report.policyStatus = 'failed';
      }
      report.scenarios.push(output);
    }
    if (history) report.historyCoverage = coverageFromHistory(history, identity, selectedForCoverage);
    report.scenarioCount = report.scenarios.length;
    report.failedScenarioCount = report.scenarios.filter(row => row.status !== 'passed').length;
    report.status = report.policyStatus !== 'passed' ? 'failed' :
      report.historyCoverage?.status === 'invalid' ? 'invalid-history' :
        report.historyCoverage?.status === 'incomplete' ? 'evidence-incomplete' : 'passed';
    return report;
  } finally {
    if (oldLazyFetch === undefined) delete process.env.GIT_NO_LAZY_FETCH;
    else process.env.GIT_NO_LAZY_FETCH = oldLazyFetch;
  }
}

function main(args) {
  let output = null, historyPath = null, strictCoverage = false;
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '--output') output = args[++i];
    else if (args[i] === '--history') historyPath = args[++i];
    else if (args[i] === '--require-history-coverage') strictCoverage = true;
    else throw Error('Unknown validation argument: ' + args[i]);
  }
  assert(!strictCoverage || historyPath, '--require-history-coverage needs --history');
  const report = runValidation({history: historyPath ? JSON.parse(fs.readFileSync(historyPath, 'utf8')) : null});
  const text = JSON.stringify(report, null, 2) + '\n';
  if (output) {
    fs.mkdirSync(path.dirname(path.resolve(output)), {recursive: true});
    fs.writeFileSync(output, text);
    console.log('HYPERDRIVE policy scenarios: ' + report.scenarioCount + ', failed: ' +
      report.failedScenarioCount + '; history: ' + (report.historyCoverage?.status || 'not supplied') + '.');
  } else process.stdout.write(text);
  if (['failed', 'invalid-history'].includes(report.status) ||
      (strictCoverage && report.historyCoverage?.status !== 'covered')) process.exitCode = 1;
}

if (require.main === module) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(String(error.message).split('\n', 1)[0]); process.exitCode = 1; }
}
module.exports = {scenarios, runValidation, coverageFromHistory};
