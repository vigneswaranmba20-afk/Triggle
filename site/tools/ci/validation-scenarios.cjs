'use strict';

// Reproducible HYPERDRIVE LEAN policy validation scenarios.
// Verifies Quick Edit, Targeted Validation, Full Validation, and fail-closed
// invariants against synthetic diffs plus one historical mixed diff replay.

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const {tasks, byId, root, digest} = require('./registry.cjs');
const {classifyChanges, graphDigest, STRATEGIES} = require('./dependency-graph.cjs');
const {createPlan, verifyPlan, selectBase} = require('./hyperdrive.cjs');
const {computeToolchainFingerprint, ALWAYS_FRESH_ON_MAIN} = require('./evidence-reuse.cjs');
const {diff, git, validSha} = require('./change-plan.cjs');
const {runner} = require('./schedule.cjs');

const ORIGINAL = 'fbfd5ef162ddb82ae6a53ba9d4c821675ea19ba5';
const BASE = '2'.repeat(40);
const CANDIDATE = '1'.repeat(40);
const TREE = '3'.repeat(40);
const SMOKE_CORE = [
  'node site/tools/validate_curriculum.cjs',
  'node site/tools/check_site.cjs',
  'node site/tools/test_project_status.cjs',
  'node site/tools/test_video_coming_soon.cjs',
  'node site/tools/test_speedguard.cjs',
];
const G12_CORE = [
  'g12-staged',
  'node development/g12/test_auth_security.mjs "$G12_STAGE"',
];
const G12_BROWSER = 'python development/g12/test_browser.py "$G12_STAGE"/site/g12-preview "$G12_SCREENSHOTS"';
const DIAGRAMS = [
  'node site/tools/test_diagramguard_browser.cjs',
  'node site/tools/test_diagramguard_browser.cjs --webkit',
];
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
    // --- A. QUICK EDIT (1-3 min) ---
    make('docs', 'Non-runtime documentation', ['docs/PROJECT_HYPERDRIVE.md'], [], {
      expectedStrategy: 'quick-edit',
      mustExclude: ['npm run test:security', 'g12-staged', 'node site/tools/test_g10_ch2_trace_browser.cjs'],
    }),
    make('cosmetic-css', 'Isolated cosmetic theme CSS', ['site/assets/paper-indigo.css'],
      ['node site/tools/test_chroma_browser.cjs', 'node site/tools/test_paper_indigo_theme_browser.cjs', 'node site/tools/test_grade9_retirement_browser.cjs'],
      {
        expectedStrategy: 'quick-edit',
        mustExclude: ['npm run test:security', 'g12-staged', 'node tools/test_launchpad_android.cjs'],
      }),
    make('branding-icon', 'Minor branding image asset', ['site/assets/social-share-card.jpg'],
      ['node site/tools/test_ver_glyph_browser.cjs', 'node site/tools/test_lighthouse_seo.cjs', 'node site/tools/test_grade9_retirement_browser.cjs'],
      {
        expectedStrategy: 'quick-edit',
        mustExclude: ['npm run test:security', 'g12-staged'],
      }),
    make('static-page', 'Standalone privacy page', ['site/privacy.html'],
      ['node tools/test_launchpad_android.cjs', 'node site/tools/test_grade9_retirement_browser.cjs'],
      {expectedStrategy: 'quick-edit'}),
    make('sw-revision', 'Service worker revision-only proof', ['site/service-worker.js'],
      ['node site/tools/test_launchguard_migration_browser.cjs', 'pages-staged'], {
        expectedStrategy: 'quick-edit',
        readFile: sha => sha === BASE ? sw : sw.replace('revision-one', 'revision-two'),
      }),
    make('index-revision', 'Index cache-query-only proof', ['site/index.html'], ['pages-staged'], {
      expectedStrategy: 'quick-edit',
      readFile: sha => '<script src="./assets/app.js?v=' + (sha === BASE ? 'one' : 'two') + '"></script>\n',
    }),

    // --- B. TARGETED VALIDATION (3-8 min) ---
    make('g10-ch2', 'Grade 10 Chapter 2 concepts', ['site/data/g10-ch2-concepts.js', 'site/assets/g10-ch2-discovery-labs.js'],
      ['node site/tools/test_g10_ch2_discovery.cjs', 'node site/tools/test_g10_ch2_concept_quality.cjs',
        'node site/tools/test_g10_ch2_typography_browser.cjs', 'node site/tools/test_katex_notation.cjs'],
      {
        expectedStrategy: 'targeted',
        mustExclude: ['node site/tools/test_g10_ch7_ex75_browser.cjs', 'g12-staged', 'npm run test:security'],
      }),
    make('g10-exercise', 'Grade 10 Chapter 2 exercise', ['site/data/textbook-exercises/g10-ch2-ex2-2-en.js'],
      ['node site/tools/test_g10_ch2_ex2_2_release.cjs', 'node site/tools/test_g10_ch2_typography_browser.cjs', 'node site/tools/test_standard_solutions.cjs'],
      {
        expectedStrategy: 'targeted',
        mustExclude: ['node site/tools/test_g10_ch8_unit_browser.cjs', 'g12-staged'],
      }),
    make('g10-examples', 'Preserved Grade 10 example source', ['site/data/textbook-examples/g10-ch2-examples-a.js'],
      ['node site/tools/test_g10_worked_examples.cjs', 'node site/tools/test_g10_worked_examples_browser.cjs'],
      {expectedStrategy: 'targeted'}),
    make('g10-ch7-exercise', 'Grade 10 Chapter 7 exercise', ['site/data/textbook-exercises/g10-ch7-ex7-5.js'],
      ['node site/tools/test_g10_ch7_ex75.cjs', 'node site/tools/test_g10_ch7_ex75_browser.cjs'],
      {
        expectedStrategy: 'targeted',
        mustExclude: ['node site/tools/test_g10_ch2_trace_browser.cjs', 'g12-staged'],
      }),
    make('g12-ch6', 'Grade 12 Chapter 6 mathematics', ['development/g12/edition2025/ch6_ex6_1.py'],
      [...G12_CORE, 'python development/g12/test_ch6_ex6_1.py',
        'python development/g12/test_ch6_browser.py "$G12_STAGE"/site/g12-preview', 'socrates-preflight'],
      {
        expectedStrategy: 'targeted',
        mustExclude: ['python development/g12/test_ch3_browser.py "$G12_STAGE"/site/g12-preview', 'socrates-preflight-1', 'node site/tools/test_g10_ch2_trace_browser.cjs'],
      }),
    make('g12-examples', 'Grade 12 Chapter 6 worked examples', ['development/g12/edition2025/ch6_examples.py'],
      [...G12_CORE, 'python development/g12/test_examples_batch02_math.py',
        'python development/g12/test_examples_batch02_browser.py "$G12_STAGE"/site/g12-preview', 'socrates-preflight'],
      {expectedStrategy: 'targeted'}),
    make('g12-difficulty', 'Canonical Grade 12 difficulty label change', [difficultyPath],
      [...G12_CORE, G12_BROWSER, 'node site/tools/test_g12_exam_browser.cjs', 'python development/g12/infinity/test_content.py'],
      {
        expectedStrategy: 'targeted',
        readDifficulty: sha => sha === BASE ? beforeDifficulty : encodedDifficulty,
      }),
    make('g12-reader', 'Grade 12 reader UI (including test_neon_browser.py)',
      ['development/g12/web/reader.js', 'development/g12/web/reader.css', 'development/g12/test_neon_browser.py'],
      [...G12_CORE, G12_BROWSER, 'python development/g12/test_cache.py "$G12_STAGE"/site/g12-preview'],
      {
        full: true,
      }),
    make('g12-infinity', 'Grade 12 INFINITY', ['development/g12/infinity/infinity.js'],
      [...G12_CORE, 'node development/g12/infinity/test_models.cjs', 'bash site/tools/ci/tasks.sh infinity-chromium', 'bash site/tools/ci/tasks.sh infinity-webkit'],
      {full: true}),
    make('exam-papers', 'Exam archive and withdrawn Grade 12 404 safeguards', ['site/exam-papers/index.html'],
      [...G12_CORE, 'node site/tools/test_exam_papers.cjs', 'node site/tools/test_exam_papers_browser.cjs',
        'node site/tools/test_g12_exam_browser.cjs', 'node site/tools/test_echo_browser.cjs'],
      {expectedStrategy: 'targeted'}),
    make('changed-test', 'Changed registered chapter test', ['site/tools/test_g10_ch7_ex75.cjs'],
      ['node site/tools/test_g10_ch7_ex75.cjs', 'node site/tools/test_g10_ch7_ex75_browser.cjs'],
      {expectedStrategy: 'targeted'}),
    make('android-only', 'Android-only packaging', ['android/app/build.gradle', 'capacitor.config.json'],
      ['node tools/test_launchpad_android.cjs'],
      {expectedStrategy: 'targeted', mustExclude: ['g12-staged', 'npm run test:security']}),
    make('mixed-grades', 'Mixed Grade 10 and Grade 12 chapters (2 chapters)',
      ['site/data/g10-ch2-concepts.js', 'development/g12/edition2025/ch6_ex6_1.py'],
      ['node site/tools/test_g10_ch2_discovery.cjs', 'python development/g12/test_ch6_ex6_1.py'],
      {expectedStrategy: 'targeted'}),

    // --- C. FULL VALIDATION (fail-closed) ---
    make('shared-navigation', 'Core navigation and shell', ['site/assets/app.js'],
      ['node site/tools/test_question_navigation.cjs', 'node site/tools/test_curriculum_ui.cjs',
        'python development/g12/test_home_entry.py "$G12_STAGE"'], {full: true}),
    make('math-typesetting', 'Shared mathematical typesetting engine', ['site/assets/math-notation.js'],
      ['node site/tools/test_math_notation.cjs', 'node site/tools/test_katex_notation.cjs',
        'node site/tools/test_chatgpt_math_g10_browser.cjs'], {full: true}),
    make('katex-vendor', 'KaTeX vendor assets copied across grades', ['site/assets/vendor/katex/katex.min.css'],
      [...G12_CORE, G12_BROWSER, 'node site/tools/test_katex_notation.cjs'], {full: true}),
    make('tamil-font-binary', 'Binary Tamil font', [edit('site/assets/vendor/noto-sans-tamil/tamil.woff2', {binary: true})],
      [...G12_CORE, 'node site/tools/test_g10_ch2_typography_browser.cjs'], {full: true}),
    make('shared-diagram-engine', 'Shared DiagramGuard engine', ['site/assets/diagramguard-coordinate-plot.js'], DIAGRAMS, {full: true}),
    make('math-icons', 'Cross-grade Grade 12 question header copied by build.py', ['site/assets/g12-question-header.js'],
      [...G12_CORE, G12_BROWSER], {full: true}),
    make('sw-semantic', 'Service worker semantic modification', ['site/service-worker.js'], [],
      {full: true, readFile: sha => sha === BASE ? sw : sw.replace('handler', 'anotherHandler')}),
    make('firestore', 'Firestore security rules', ['teacher-review/firestore.rules'], ['npm run test:security', ...G12_CORE], {full: true}),
    make('g12-auth', 'Grade 12 Cloudflare access worker', ['development/g12/cloudflare_worker.js'], [...G12_CORE], {full: true}),
    make('video-hold', 'Product-wide visual lesson hold flag', ['site/assets/media-language-policy.js'],
      ['node site/tools/test_video_coming_soon.cjs'], {full: true}),
    make('media-manifest', 'Video manifest change', ['site/data/video-lessons.json'],
      ['node site/tools/test_video_coming_soon.cjs'], {full: true}),
    make('ci-workflow', 'CI workflow change', ['.github/workflows/smart-ci.yml'], [], {full: true}),
    make('dependencies', 'Dependency lockfile change', ['package-lock.json'], [], {full: true}),
    make('rename', 'File rename', [edit('site/assets/g10-ch2-discovery-labs.js',
      {status: 'R', paths: ['site/assets/g10-ch2-discovery-labs.js', 'site/assets/g10-labs-renamed.js']})], [], {full: true}),
    make('delete', 'File deletion', [edit('site/assets/g10-ch2-discovery-labs.js', {status: 'D', toMode: '000000'})], [], {full: true}),
    make('mode-change', 'Executable mode change', [edit('site/assets/g10-ch2-discovery-labs.js', {toMode: '100755'})], [], {full: true}),
    make('unexpected-binary', 'Unexpected binary runtime asset', [edit('site/assets/g10-ch2-discovery-labs.js', {binary: true})], [], {full: true}),
    make('unknown', 'Unknown source path', ['unmapped-new-module'], [], {full: true}),
    make('large-diff', 'More than fifty changed paths',
      Array.from({length: 51}, (_, i) => 'docs/acceptance-note-' + i + '.md'), [], {full: true}),
    make('missing-base', 'No verified published baseline', ['site/data/g10-ch2-concepts.js'], [], {noBase: true, full: true}),
    make('untrusted-base', 'Forced push cannot acquire a trusted baseline', ['site/data/g10-ch2-concepts.js'], [],
      {untrustedBase: true, full: true, events: ['push']}),
    make('unsupported-diff', 'Git diff unavailable', ['site/data/g10-ch2-concepts.js'], [], {badDiff: true, full: true}),
    make('force-full', 'Explicit HYPERDRIVE_FORCE_FULL override', ['site/data/g10-ch2-concepts.js'], [], {forceFull: true, full: true}),
    make('release', 'Manual complete Android release audit', [], ['node tools/test_launchpad_android.cjs'],
      {noBase: true, mode: 'android', full: true, events: ['workflow_dispatch']}),
  ];

  if (includeHistorical) {
    for (const [id, candidate, label, expectedStrategy] of [
      ['pr719', '3537b0d0afec61797729f020d01b48aed79127ab', 'MCQ Practice route', 'targeted'],
      ['pr718', '15e7400d372bccf6416eb82ae1274b4e14deb1b1', 'Exam Mode plus build and review policy', 'full'],
      ['pr716', 'd108b17f65ab8a8c7a85e26a44e7a5ce4c3ebe91', 'Media plus release gate', 'full'],
      ['spacing', '3a5162ea184eac0a62b1fa18cb6fef01f67987da', 'Chapter 2 Detailed answer spacing', 'targeted'],
    ]) {
      const base = git(['rev-parse', candidate + '^1']).toString().trim();
      rows.push(make(id, label, [], [...G12_CORE, G12_BROWSER,
        'python site/tools/ci/library-browser.py development/g12/test_library_ch2.py',
        'node development/g12/test_library_ch2_content.cjs', 'bash site/tools/ci/tasks.sh infinity-webkit',
        ...(id === 'pr719' ? ['npm run test:security'] : [])], {
        evidenceKind: 'historical-git-blob-replay', replay: {base, candidate},
        changes: diff(base, candidate), readFile: readGitFile, expectedStrategy, full: expectedStrategy === 'full',
      }));
    }
    const base = git(['rev-parse', ORIGINAL + '^1']).toString().trim();
    const changes = diff(base, ORIGINAL);
    assert(changes.some(c => c.paths.includes('development/g12/build.py')), 'Original replay lost build change');
    rows.push(make('original-fbfd5ef', 'Original mixed Spectrum failure scenario', [],
      [...G12_CORE, G12_BROWSER, 'node site/tools/test_g12_exam_browser.cjs'], {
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
  if (history?.version !== 3 || history?.strategy !== 'full' ||
      !Array.isArray(history?.lanes) || !Number.isInteger(history?.attempt) || history.attempt < 1 ||
      !/^[1-9]\d*$/.test(String(history?.runId))) invalid.push('Not a complete authoritative full history');
  const observed = new Map();
  const laneIds = new Set();
  const planHashes = new Set();
  for (const lane of Array.isArray(history?.lanes) ? history.lanes : []) {
    if (!lane?.id || laneIds.has(lane.id)) invalid.push('Missing or duplicated history lane');
    laneIds.add(lane?.id);
    if (lane?.version !== 3 || lane?.runner !== runner || !/^[a-f0-9]{64}$/.test(lane?.planHash || '') ||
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
  const requiredFull = tasks.filter(t => t.id !== 'socrates-preflight').map(t => t.id);
  const missingFull = requiredFull.filter(id => observed.get(id) !== 'passed');
  if (missingFull.length) invalid.push('Supplied history omits required full-suite tasks');
  const rows = selections.map(({id, event, selected}) => ({
    id, event, selectedCount: selected.length,
    missingPassingTasks: selected.filter(task => task !== 'socrates-preflight' && observed.get(task) !== 'passed'),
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
  const oldLazyFetch = process.env.GIT_NO_LAZY_FETCH;
  process.env.GIT_NO_LAZY_FETCH = '1';
  try {
    const sha = candidateSha || git(['rev-parse', 'HEAD']).toString().trim();
    assert(validSha(sha), 'Invalid candidate SHA');
    assert.equal(sha, git(['rev-parse', 'HEAD']).toString().trim(), 'Validation candidate must be the current checkout');
    const fingerprint = computeToolchainFingerprint();
    const identity = {sha, treeSha: git(['rev-parse', sha + '^{tree}']).toString().trim(),
      toolchainFingerprint: fingerprint, digest, graphDigest};
    const report = {version: 3, purpose: 'policy-validation-not-publication-approval',
      candidate: identity, policyStatus: 'passed', scenarios: [], taskSelections: {}, historyCoverage: null};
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
          readFile: row.readFile || ((rev, file) => {
            if (/ch6_(ex6_1|examples)\.py$/.test(file)) return 'b("' + rev + '")';
            throw Error('No synthetic content proof');
          }),
          readTextbook: () => { throw Error('No synthetic textbook proof'); },
          readSocrates: () => { throw Error('No synthetic SOCRATES proof'); },
          readDifficulty: row.readDifficulty || (() => { throw Error('No synthetic difficulty proof'); }),
          resolveTree: () => TREE, toolchainFingerprint: fingerprint, forceFull: Boolean(row.forceFull),
        };
        const mode = row.mode || 'web';
        // Report both alternatives without changing the live plan or accepting
        // any synthetic history for publication.
        if (row.evidenceKind === 'historical-git-blob-replay') {
          const shadow = createPlan(ctx, provenance, mode, {...options, precision: 'shadow'});
          verifyPlan(shadow, ctx, {precision: 'shadow', readFile: options.readFile});
          assert.equal(shadow.strategy, 'full');
          output.fullTasks = taskIds(shadow).length;
          output.fullLanes = shadow.lanes.length;
          options.precision = 'enforce';
        }
        const plan = createPlan(ctx, provenance, mode, options);
        verifyPlan(plan, ctx, {forceFull: Boolean(row.forceFull), readFile: options.readFile, precision: options.precision});
        const selected = new Set(taskIds(plan));
        const must = unique([
          ...SMOKE_CORE,
          ...(event === 'push' ? [...ALWAYS_FRESH_ON_MAIN] : []),
          ...row.must,
        ]);
        for (const id of must) {
          assert(byId.has(id), 'Unknown asserted task: ' + id);
          assert(selected.has(id), 'Missing required task: ' + id);
        }
        if (event === 'pull_request') {
          for (const id of (row.mustExclude || [])) {
            assert(!selected.has(id), 'Unnecessary task included in ' + row.id + ': ' + id);
          }
        }
        if (plan.lanes.some(l => l.id.startsWith('g12-preview'))) {
          assert(selected.has('g12-staged'), 'G12 consumer has no stage');
          assert(selected.has('node development/g12/test_auth_security.mjs "$G12_STAGE"'), 'G12 consumer has no auth check');
        }
        if (row.full) {
          const full = unique(tasks.filter(t => t.id !== 'socrates-preflight').map(t => t.id));
          assert.deepEqual(taskIds(plan), full, 'Full scenario did not retain complete active task inventory');
          assert.equal(plan.strategy, 'full');
        }
        if (row.expectedStrategy) {
          assert(STRATEGIES.includes(row.expectedStrategy));
          assert.equal(plan.strategy, row.expectedStrategy, 'Strategy mismatch on ' + row.id);
        }
        const selectedList = taskIds(plan);
        const key = sha256(JSON.stringify(selectedList));
        report.taskSelections[key] = selectedList;
        output.strategy = plan.strategy;
        output.taskCount = selectedList.length;
        output.lanes = plan.lanes.length;
        output.taskSet = key;
        output.fullInventoryRequired = Boolean(row.full);
        output.unresolved = plan.classification.unresolved;
        selectedForCoverage.push({id: row.id, event, selected: selectedList});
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
    console.log('HYPERDRIVE LEAN policy scenarios: ' + report.scenarioCount + ', failed: ' +
      report.failedScenarioCount + '.');
  } else process.stdout.write(text);
  if (['failed', 'invalid-history'].includes(report.status) ||
      (strictCoverage && report.historyCoverage?.status !== 'covered')) process.exitCode = 1;
}

if (require.main === module) {
  try { main(process.argv.slice(2)); }
  catch (error) { console.error(String(error.message).split('\n', 1)[0]); process.exitCode = 1; }
}
module.exports = {scenarios, runValidation, coverageFromHistory};
