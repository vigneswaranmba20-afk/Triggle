'use strict';

// Narrow semantic proofs over immutable Git blobs. No candidate code is loaded.
const {createHash} = require('node:crypto');
const {execFileSync} = require('node:child_process');
const path = require('node:path');
const chapterTests = require('./g12-inventory.cjs').math;
const prefix = 'development/g12/';
const digest = text => createHash('sha256').update(text).digest('hex');
const libraryBrowser = n => 'python site/tools/ci/library-browser.py development/g12/test_library' + (n === 2 ? '_ch2' : '') + '.py';
const reader = 'python development/g12/test_browser.py "$G12_STAGE"/site/g12-preview "$G12_SCREENSHOTS"';

// Source -> runtime feature -> stages, engines and named mandatory consumers.
// Inventory domains expand only at the leaves. A missing edge or task is fatal.
const edges = {
  presentation: ['public-library'],
  navigation: ['public-library', 'practice', 'security'],
  'route-expectation': ['navigation'],
  video: ['public-library', 'media'],
  reference: ['public-library', 'chapter-math'],
  layout: ['public-library', 'practice', 'g12-reader'],
  exam: ['chapter-math', 'practice', 'g12-exam', 'security'],
  'chapter-math': ['g12-all', 'g12-infinity', 'g12-offline', 'release'],
  'public-library': ['release', 'g12-offline'],
  practice: ['g12-infinity'],
  release: ['g12-build', 'g12-auth'],
};
const consumers = {
  release: ['g12-staged', 'node development/g12/test_auth_security.mjs "$G12_STAGE"',
    'node site/tools/test_cloudflare_release_browser.cjs --local "$G12_STAGE"'],
  practice: ['bash site/tools/ci/tasks.sh infinity-webkit', 'bash site/tools/ci/tasks.sh infinity-chromium',
    'node development/g12/infinity/test_models.cjs', 'python development/g12/infinity/test_content.py', reader],
  'chapter-math': ['python development/g12/audit_sources.py', reader],
  video: ['node site/tools/test_video_coming_soon.cjs'],
};
function impact(kind, chapter, inventory) {
  const domains = new Set(['smoke']);
  const ids = new Set();
  const reached = new Set([kind]);
  for (const node of reached) {
    if (edges[node]) {
      for (const next of edges[node]) reached.add(next);
    } else domains.add(node);
    for (const id of consumers[node] || []) ids.add(id);
  }
  if (reached.has('public-library') || (reached.has('chapter-math') && chapter <= 2)) {
    domains.add('g12-ch' + chapter + '-library');
    ids.add(libraryBrowser(chapter));
    ids.add('node development/g12/test_library' + (chapter === 2 ? '_ch2' : '') + '_content.cjs');
    if (chapter === 1) ids.add(libraryBrowser(2)); // Chapter 1 isolation assertions
  }
  const math = reached.has('chapter-math');
  if (math) {
    const domain = 'g12-ch' + chapter;
    domains.add(domain);
    ids.add('socrates-preflight');
    if (chapter >= 3) {
      ids.add('python development/g12/test_ch' + chapter + '_browser.py "$G12_STAGE"/site/g12-preview');
      const proofs = chapterTests.filter(id => id.startsWith('python development/g12/test_ch' + chapter + '_ex'));
      if (!proofs.length) return null;
      for (const id of proofs) ids.add(id);
    }
    const batch = chapter <= 4 ? '' : chapter <= 8 ? '_batch02' : '_batch03';
    ids.add('python development/g12/test_examples' + batch + '_math.py');
    ids.add('python development/g12/test_examples' + batch + '_browser.py "$G12_STAGE"/site/g12-preview');
    if (chapter === 1) ids.add('python development/g12/test_math.py');
    if (chapter === 2) {
      ids.add('python development/g12/test_ch2_math.py');
      ids.add('bash site/tools/ci/tasks.sh fusion-chromium');
    }
    for (const entry of inventory) {
      if (entry.chapterCoverage.includes(domain) && entry.group === 'g12-preview' &&
          entry.mathRelevant && !entry.domains.includes('g12-socrates')) ids.add(entry.id);
    }
  }
  if (reached.has('practice')) ids.add('bash site/tools/ci/tasks.sh fusion-chromium');
  if (reached.has('security')) ids.add('npm run test:security');
  if (reached.has('g12-offline')) ids.add('python development/g12/test_cache.py "$G12_STAGE"/site/g12-preview');
  if (!reached.has('release') || [...domains].some(d => !inventory.some(e => e.domains.includes(d))) ||
      [...ids].some(id => !inventory.some(e => e.id === id && e.audited))) return null;
  return {ruleId: kind === 'chapter-math' ? 'targeted-g12-chapter-math' : 'precision-' + kind, strategy: kind === 'presentation' ? 'quick-edit' : 'targeted',
    domains: [...domains], explicitTaskIds: [...ids], g12Chapter: chapter, useScopedSocrates: math,
    reason: 'Audited Grade 12 Chapter ' + chapter + ' ' + kind,
    transitiveConsumers: [...reached, ...ids]};
}

// Only change values in closed, non-interpolated literals. Keep delimiters,
// call sites, surrounding source, line count and all executable tokens fixed.
function literalsOnly(before, after, pattern) {
  const mask = text => text.replace(pattern, (_, open, value, close) => open + '\0' + close);
  return before !== after && mask(before) === mask(after);
}
// The library data dialect uses single-quoted strings, non-interpolated
// String.raw math and line comments. Reject unsupported quoting or escapes.
function bookSkeleton(source) {
  if (!source.startsWith("'use strict';\n") || !source.includes('const m = String.raw;')) throw Error('Unexpected book');
  return source.replace(/\/\/[^\n]*|m`[^`$\n\r]*`|'[^'\\\n\r]*'|[`'"]|\/\*/g, token => {
    if (token.startsWith('//') || token === "'use strict'") return token;
    if (token.startsWith('m`') && !token.endsWith('\\`')) return 'm`\0`';
    if (token.length > 1 && token.startsWith("'")) return "'\0'";
    throw Error('Unexpected book token');
  });
}

function navigation(before, after) {
  const oldTile = "hubTile('ex-' + mcqs[0].exercise, CHECKLIST_ICON, T('MCQs', 'பலவுள் தெரிவு'), String(mcqs.length))";
  const newTile = "hubTile('practice/2', CHECKLIST_ICON, T('MCQ Practice', 'பலவுள் தெரிவுப் பயிற்சி'), String(practiceCount))";
  return before.includes(oldTile) && before
    .replace('function tiles(paths, exampleCount)', 'function tiles(paths, exampleCount, practiceCount)')
    .replace('    const mcqs = items.filter(q => q.options);\n', '')
    .replace(oldTile, newTile) === after;
}

function videoAddition(before, after) {
  // Only additive bindings to already approved media. Never scope a change to
  // review_gate.py, extraction, access flags, playback logic or the hold.
  const routes = /^  const eurekaRoutes = (\{\n[\s\S]*?^  \});$/m;
  const extract = text => {
    const raw = routes.exec(text)?.[1];
    const data = JSON.parse(raw);
    if (JSON.stringify(data, null, 2).replaceAll('\n', '\n  ') !== raw) throw Error('Noncanonical routes');
    return data;
  };
  if (!routes.test(before) || before.replace(routes, '') !== after.replace(routes, '')) return false;
  const a = extract(before), b = extract(after);
  const additions = Object.keys(b).filter(k => !Object.hasOwn(a, k));
  return additions.length > 0 && Object.keys(a).every(k => JSON.stringify(a[k]) === JSON.stringify(b[k])) &&
    additions.every(k => /^(definitions|formulas|theorems)\/[a-z0-9-]+$/.test(k) &&
      Array.isArray(b[k]) && b[k].length && b[k].every(n => Number.isInteger(n) && n >= 0 && n < 5));
}

function chapterLiterals(before, after, exam = false) {
  return JSON.parse(execFileSync('python3', ['-I', path.join(__dirname, 'chapter-scope.py')], {
    input: JSON.stringify([before, after, exam]), encoding: 'utf8', timeout: 5000, stdio: ['pipe', 'pipe', 'pipe'],
  }));
}

function semanticKind(name, before, after) {
  if (name === 'web/reader.css') {
    const rule = 'main[data-route^="g12-ch1-"] .vp-panel[data-mode="detailed"] .answer{margin-inline:-.5rem;padding-inline:.5rem}';
    const selector = 'main[data-route^="g12-ch2-"] .vp-panel[data-mode="detailed"] .answer,\n';
    if (before.includes(rule) && before.replace(rule, selector + rule) === after) return 'layout';
  }
  if (name === 'test_review.mjs') {
    const start = "      await page.goto(base+'?lang='+lang+'#chapter-2');\n";
    const end = '      await page.locator(\'main[data-route="practice/2"] .study-start\').waitFor();';
    const click = selector => '      await page.locator(\'' + selector + '\').click();\n';
    const old = start + click('.study-paths a[href="#ex-2.9"]') + click('a[href="#practice/2"]') + end;
    const next = start + click('.study-paths a[href="#practice/2"]') + end;
    const direct = start + click('a[href="#practice/2"]') + end;
    if ([old, direct].some(block => before.includes(block) && before.replace(block, next) === after)) {
      return 'route-expectation';
    }
  }
  if (name === 'test_library_ch2.py') {
    // The reviewed assertion expansion includes executable Playwright code.
    // Pin both versions, never a broad "changed lines contain locator" rule.
    if (digest(before) === '56248eadea159269c985a257fed823f5cf27ce71c536bf5b9dc068ea4b6a1551' &&
        digest(after) === 'c9c4cb58314369dc0d58626c95515409f2b1d279e51a6469d89c9e10c4a98be6') return 'route-expectation';
    if (literalsOnly(before, after, /^( +assert \(')([A-Za-z ]+)(' if lang == 'en' else '[\u0b80-\u0bff ]+'\) in practice_tile\.inner_text\(\))$/gm)) return 'route-expectation';
  }
  if (name === 'infinity/infinity.js' && before.replace('ChapterTwoLibrary.tiles(paths, exampleCount);',
    'ChapterTwoLibrary.tiles(paths, exampleCount, bank(chapter).items.length);') === after) return 'navigation';
  if (name === 'library-ch2.js') {
    if (navigation(before, after)) return 'navigation';
    if (literalsOnly(before, after, /^(      hubTile\(')(examples-2|practice\/2|ex-2\.9|library-2\/(?:definitions|formulas|theorems|exercises))(', )/gm)) return 'navigation';
    if (literalsOnly(before, after, /^(      ')([A-Za-z ]+', '[\u0b80-\u0bff ]+)(',?)$/gm) ||
        literalsOnly(before, after, /^(      (?:formulas|theorems): TriggleGlyph\.icon\(')(sigma|papers|explain|exercises)('\),?)$/gm)) return 'presentation';
    if (videoAddition(before, after)) return 'video';
  }
  if (['library-ch2-data.js', 'library-data.js'].includes(name) && bookSkeleton(before) === bookSkeleton(after)) return 'reference';
  if (name === 'edition2025/ch2_exam_revision.py' && chapterLiterals(before, after, true)) return 'exam';
  return null;
}

const audited = new Set(['web/reader.css', 'library-ch2.js', 'library-data.js', 'library-ch2-data.js', 'infinity/infinity.js',
  'test_library_ch2.py', 'test_review.mjs', 'edition2025/ch2_exam_revision.py']);
function classifyPrecision(change, file, {base, candidate, readFile}, inventory) {
  const name = file.slice(prefix.length);
  if (!file.startsWith(prefix)) return null;
  // These exact inputs are unpacked, allowlisted and hash-checked by review_gate.py.
  if (['eureka/imaginary-unit-eureka-v5.mp4', 'eureka/EUREKA-02-05-UPLOAD.zip'].includes(name) &&
      change.binary && change.paths.length === 1 && change.status === 'A' && change.fromMode === '000000') {
    return impact('video', 2, inventory);
  }
  if (!audited.has(name)) return null;
  const full = {ruleId: 'full-precision-unproven', strategy: 'full', unresolved: 'Unproven semantic change: ' + file};
  if (!base || !candidate || change.status !== 'M' || change.binary !== false || change.paths.length !== 1) return full;
  try {
    const pair = [base, candidate].map(sha => readFile(sha, file));
    if (pair[0] === pair[1] || pair.some(s => typeof s !== 'string' || !s || s.includes('\0') || s.length > 1024 * 1024)) return full;
    const kind = semanticKind(name, ...pair);
    return kind && impact(kind, name === 'library-data.js' ? 1 : 2, inventory) || full;
  } catch {
    return full;
  }
}

module.exports = {classifyPrecision, chapterLiterals, impact};
