'use strict';

const fs = require('node:fs');
const path = require('node:path');
const {createHash} = require('node:crypto');
const legacy = require('../run_browser_shard.cjs');
const g12 = require('./g12-inventory.cjs');
const baseline = require('./timing-baseline.json');
const {scripts} = require('../../../package.json');

const root = path.resolve(__dirname, '../../..');
const version = 1;
const tasks = [];
const taskScript = 'site/tools/ci/tasks.sh';

function add(group, command, seconds, domains, inputs, engines = [], id = command) {
  // Commands are versioned repository source. Plans and history only carry IDs.
  if (tasks.some(task => task.id === id)) throw Error('Duplicate test ID: ' + id);
  tasks.push({id, group, command, seconds, domains, inputs, engines});
}

function scriptCommands(name, parents = []) {
  if (!Object.hasOwn(scripts, name) || parents.includes(name)) throw Error('Invalid npm script: ' + name);
  return scripts[name].split(' && ').flatMap(command => {
    const nested = /^npm run ([\w:-]+)$/.exec(command);
    return nested ? scriptCommands(nested[1], [...parents, name]) : command;
  });
}

function domain(command) {
  // Shared consumers are included with every projection. Grade ownership is an
  // inventory label only; it is never used to infer the scope of a changed path.
  if (/test_(?:g9_|why_step_g9|textbook_ex1_1|real_numbers_ch2)/.test(command) ||
      command.includes('docs/curriculum/grade-9/')) return 'g9';
  if (/test_(?:g10_|grade10_|chatgpt_math_g10|why_step_g10)/.test(command)) return 'g10';
  if (/test_g12_matrix/.test(command)) return 'g12-reader';
  return 'shared';
}

const gradeInputs = {
  g9: ['site/data/', 'site/assets/', 'site/figures/', 'docs/curriculum/grade-9/'],
  g10: ['site/data/', 'site/assets/', 'site/figures/', 'docs/curriculum/grade-10/'],
  'g12-reader': ['development/g12/', 'site/data/', 'site/assets/', 'site/exam-papers/'],
  shared: ['site/', 'development/', 'docs/'],
};

add('core', 'node site/tools/test_speedguard.cjs', 4, ['smoke'], ['site/']);
add('core', 'python3 -m py_compile site/tools/trace_video_factory.py site/tools/trace_video_release.py',
  1, ['media'], ['site/tools/trace_video_factory.py', 'site/tools/trace_video_release.py']);
add('core', 'python3 site/tools/trace_video_factory.py self-test --lesson g10-ch2-ap-sum',
  1, ['media'], ['site/tools/trace_video_factory.py', 'site/video-factory/']);
add('core', 'bash ' + taskScript + ' trace-render', 60, ['media-render'], ['site/tools/trace_video_', 'site/video-factory/']);
add('core', 'node tools/test_launchpad_android.cjs', 2, ['android'], ['android/', 'capacitor.config.json', 'tools/', 'site/assets/android-']);

for (const command of scriptCommands('test')) {
  const area = domain(command);
  const smoke = ['node site/tools/validate_curriculum.cjs', 'node site/tools/check_site.cjs'].includes(command);
  const media = command.includes('video') || command.includes('fola') || command.includes('voice');
  add('core', command, 1, [smoke ? 'smoke' : media ? 'media' : area], gradeInputs[area]);
}

const dualEngine = new Set(['test_standard_solutions_browser.cjs', 'test_katex_browser.cjs']);
for (const command of legacy.commands) {
  const match = /^node (site\/tools\/[\w.-]+\.cjs)$/.exec(command);
  if (!match || !fs.existsSync(path.join(root, match[1]))) throw Error('Unmapped browser command: ' + command);
  const file = path.basename(match[1]);
  const area = domain(command);
  const engines = dualEngine.has(file) ? ['chromium', 'webkit'] : ['chromium'];
  const timed = baseline.seconds[match[1]];
  const estimate = Number.isFinite(timed) && timed > 0 ? timed : legacy.weights[file];
  add('browser', command, estimate ?? (dualEngine.has(file) ? 120 : 30),
    [area], gradeInputs[area], engines);
}
for (const command of scriptCommands('test:webkit')) {
  const area = domain(command);
  add('browser', command, command.includes('test_g10_ch5_line_figures') ? 74 : 85, [area], gradeInputs[area], ['webkit']);
}
add('browser', 'node site/tools/test_g9_adaptive_dock_browser.cjs', 25, ['g9'], gradeInputs.g9, ['chromium']);
add('browser', 'node site/tools/test_speedguard.cjs --browser', 18, ['smoke'], ['site/'], ['chromium']);
add('browser', 'node site/tools/test_g12_matrix_concepts_browser.cjs', 62, ['g12-reader'], gradeInputs['g12-reader'], ['chromium']);
add('browser', 'bash ' + taskScript + ' infinity-webkit', 40, ['g12-infinity'], ['development/g12/'], ['webkit']);
add('browser', 'bash ' + taskScript + ' pages', 118, ['smoke', 'pages'], ['site/', 'development/g12/'], ['chromium'], 'pages-staged');
add('security', 'npm run test:security', 45, ['security'], ['teacher-review/', 'site/tools/test_teacher_security.cjs']);
for (const command of g12.math) add('g12-preview', command, 1, ['g12-math'], ['development/g12/']);
for (const command of g12.exam) add('g12-preview', command, 1, ['g12-exam'], ['development/g12/', 'docs/exam-intelligence/']);
add('g12-preview', 'node site/tools/test_g12_exam_browser.cjs', 30, ['g12-exam'], ['site/exam-papers/', 'site/assets/', 'development/g12/'], ['chromium']);
add('g12-preview', 'bash ' + taskScript + ' g12-stage', 15, ['g12-build'], ['site/', 'development/g12/'], [], 'g12-staged');
const socratesPreflight = 'python development/g12/socrates_preflight.py --from-plan --build "$G12_STAGE/qa-reader"';
const socratesShards = Array.from({length: 12}, (_, index) => 'socrates-preflight-' + (index + 1));
add('g12-preview', socratesPreflight, 45, ['g12-socrates'], ['development/g12/'], ['chromium-python'], 'socrates-preflight');
for (const [index, id] of socratesShards.entries()) {
  add('g12-preview', socratesPreflight + ' --shard ' + (index + 1) + '/' + socratesShards.length,
    600, ['g12-socrates'], ['development/g12/'], ['chromium-python'], id);
}
add('g12-preview', 'bash ' + taskScript + ' fusion-chromium', 100, ['g12-reader', 'g12-math'],
  ['site/', 'development/g12/', 'docs/curriculum/grade-12/prism-fusion/'], ['chromium-python']);
add('g12-preview', 'node development/g12/test_auth_security.mjs "$G12_STAGE"', 2, ['g12-auth'], ['development/g12/', 'site/tools/adapt_cloudflare_release.py']);
for (const command of g12.student) {
  const area = command.includes('test_cache') ? 'g12-offline' : command.includes('cloudflare') ? 'g12-build' : 'g12-reader';
  const id = command.replaceAll('/tmp/samacheer-release', '"$G12_STAGE"').replaceAll('/tmp/g12-screenshots', '"$G12_SCREENSHOTS"');
  const run = id.replace('"$G12_STAGE"/site/g12-preview', '"$G12_STAGE"/qa-reader');
  add('g12-preview', run, 45, [area], ['site/', 'development/g12/'],
    [command.startsWith('python ') ? 'chromium-python' : 'chromium'], id);
}
add('g12-preview', 'python development/g12/infinity/test_content.py', 2, ['g12-infinity'], ['development/g12/']);
add('g12-preview', 'node development/g12/infinity/test_models.cjs', 2, ['g12-infinity'], ['development/g12/']);
add('g12-preview', 'bash ' + taskScript + ' infinity-chromium', 42, ['g12-infinity'], ['development/g12/'], ['chromium']);

const byId = new Map(tasks.map(task => [task.id, task]));
const digest = createHash('sha256').update(JSON.stringify({version, tasks})).digest('hex');
module.exports = {root, version, tasks, byId, digest, scriptCommands, socratesShards};
