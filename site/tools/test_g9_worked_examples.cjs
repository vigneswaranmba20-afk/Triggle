#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const katex = require('../assets/vendor/katex/katex.min.js');

const ROOT = path.resolve(__dirname, '..', '..');
const inventory = require(path.join(ROOT, 'docs/curriculum/grade-9/euclid-ix-v1-inventory.json'));

const DATA_FILES = [
  'site/data/textbook-examples/g9-ch1-examples.js',
  'site/data/textbook-examples/g9-ch2-examples.js',
  'site/data/textbook-examples/g9-ch3-examples-a.js',
  'site/data/textbook-examples/g9-ch3-examples-b.js',
  'site/data/textbook-examples/g9-ch4-examples.js',
  'site/data/textbook-examples/g9-ch5-examples.js',
  'site/data/textbook-examples/g9-ch6-examples.js',
  'site/data/textbook-examples/g9-ch7-examples.js',
  'site/data/textbook-examples/g9-ch8-examples.js',
  'site/data/textbook-examples/g9-ch9-examples.js',
];

function createBrowserContext() {
  const registeredPlots = new Map();
  const window = {
    TriggleCoordinateFigures: {
      register(prefix, spec) {
        if (spec && typeof spec === 'object' && typeof prefix === 'string') {
          for (const [k, v] of Object.entries(spec)) registeredPlots.set(prefix + k, v);
        } else {
          registeredPlots.set(prefix, spec);
        }
      },
      has(id) {
        return registeredPlots.has(id);
      },
    },
  };
  const ctx = {
    window,
    document: {
      createElement() {
        return { innerHTML: '', setAttribute() {}, appendChild() {}, querySelectorAll() { return []; } };
      },
    },
    console,
    Math,
    Number,
    String,
    Array,
    Object,
    Set,
    Map,
    RegExp,
    JSON,
  };
  vm.createContext(ctx);
  for (const rel of [
    'site/data/curriculum.js',
    'site/data/class-9.js',
    ...DATA_FILES,
    'site/data/problem-difficulty.js',
    'site/assets/g9-worked-example-plots.js',
    'site/assets/g9-worked-example-figures.js',
  ]) {
    vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), ctx, { filename: rel });
  }
  return { window, registeredPlots };
}

function renderLatexStrict(spec, contextLabel) {
  if (Array.isArray(spec)) {
    return spec.reduce((count, part) => count + (typeof part === 'string' ? 0 : renderLatexStrict(part, contextLabel)), 0);
  }
  assert.ok(spec && typeof spec === 'object', `Missing math object in ${contextLabel}`);
  const latex = spec.latex || spec.display;
  assert.ok(typeof latex === 'string' && latex.trim().length > 0, `Empty LaTeX in ${contextLabel}`);
  try {
    katex.renderToString(latex, {
      throwOnError: true,
      strict: 'error',
      displayMode: spec.display !== false,
    });
  } catch (err) {
    assert.fail(`KaTeX error in ${contextLabel}: ${err.message}\nLaTeX: ${latex}`);
  }
  return 1;
}

const { window, registeredPlots } = createBrowserContext();
const g9Items = window.TRIGGLE_CLASSES[9].items;
const examples = g9Items.filter((item) => item.kind === 'textbook-example');
const byId = new Map();

for (const item of examples) {
  assert.ok(!byId.has(item.id), `Duplicate worked example ID: ${item.id}`);
  byId.set(item.id, item);
}

const expectedIds = [];
const difficultyCounts = { easy: 0, medium: 0, difficult: 0 };
let katexCount = 0;

for (const chapter of inventory.chapters) {
  const chNum = chapter.number;
  const chExamples = examples.filter((item) => Number(item.chapter) === chNum);
  assert.equal(
    chExamples.length,
    chapter.records.length,
    `Chapter ${chNum} worked example count mismatch`
  );

  for (const [num, enPdfPage, taPdfPage] of chapter.records) {
    const id = `c9-${chNum}-example-${chNum}-${num}`;
    expectedIds.push(id);
    const item = byId.get(id);
    assert.ok(item, `Missing worked example ${id} from inventory`);
    assert.equal(item.classNum, 9, `classNum for ${id}`);
    assert.equal(item.edition, '2025', `edition for ${id}`);
    assert.equal(item.translationReview, 'pending', `translationReview for ${id}`);

    // Bilingual prompts and titles
    assert.ok(item.title?.en && item.title?.ta, `Bilingual title for ${id}`);
    assert.ok(item.q?.en && item.q?.ta, `Bilingual question for ${id}`);
    assert.match(item.label?.en || '', new RegExp(`Example\\s+${chNum}\\.${num}\\b`), `EN label ${id}`);
    assert.match(item.label?.ta || '', new RegExp(`எடுத்துக்காட்டு\\s+${chNum}\\.${num}\\b`), `TA label ${id}`);

    // Printed + PDF page parity (offset = 6)
    const refStr = typeof item.reference === 'string' ? item.reference : `${item.reference?.en || ''} ${item.reference?.ta || ''}`;
    const enMatch = refStr.match(/English printed p\.\s*(\d+)\s*\/\s*PDF p\.\s*(\d+)/);
    const taMatch = refStr.match(/Tamil printed p\.\s*(\d+)\s*\/\s*PDF p\.\s*(\d+)/);
    assert.ok(enMatch, `Missing EN page reference for ${id}: ${refStr}`);
    assert.ok(taMatch, `Missing TA page reference for ${id}: ${refStr}`);
    assert.equal(Number(enMatch[2]), enPdfPage, `EN source page for ${id}`);
    assert.equal(Number(taMatch[2]), taPdfPage, `TA source page for ${id}`);
    assert.equal(Number(enMatch[2]) - Number(enMatch[1]), inventory.printedPageOffset, `EN page offset for ${id}`);
    assert.equal(Number(taMatch[2]) - Number(taMatch[1]), inventory.printedPageOffset, `TA page offset for ${id}`);

    // Steps, Quick Solution Plan, Understand Deeply, and KaTeX
    assert.ok(Array.isArray(item.steps) && item.steps.length >= 3, `Need >=3 steps for ${id}`);
    assert.ok(
      item.steps[0].en.startsWith('Quick Solution Plan:') && item.steps[0].ta.startsWith('விரைவுத் தீர்வு:'),
      `Quick Solution Plan missing for ${id}`
    );
    assert.ok(
      item.steps.some((s) => s.en.includes('Understand Deeply')) &&
        item.steps.some((s) => s.ta.includes('ஆழமாகப் புரிந்துகொள்ளுங்கள்')),
      `Understand Deeply missing for ${id}`
    );

    if (item.questionMath) {
      if (item.questionMath.en || item.questionMath.ta) {
        if (item.questionMath.en) { katexCount += renderLatexStrict(item.questionMath.en, `${id} questionMath.en`); }
        if (item.questionMath.ta) { katexCount += renderLatexStrict(item.questionMath.ta, `${id} questionMath.ta`); }
      } else {
        katexCount += renderLatexStrict(item.questionMath, `${id} questionMath`);
      }
    }

    item.steps.forEach((step, idx) => {
      assert.ok(step.en && step.ta, `Bilingual prose in ${id} step ${idx}`);
      assert.equal(step.math?.fallback, step.eq, `Fallback mismatch in ${id} step ${idx}`);
      katexCount += renderLatexStrict(step.math, `${id} step ${idx}`);
      if (step.mathTa) katexCount += renderLatexStrict(step.mathTa, `${id} Tamil step ${idx}`);
    });

    assert.ok(item.answer && item.answerTa, `Bilingual answer for ${id}`);
    assert.equal(item.answerMath?.fallback, item.answer, `answerMath fallback mismatch for ${id}`);
    katexCount += renderLatexStrict(item.answerMath, `${id} answerMath`);
    if (item.answerMath.ta) {
      assert.equal(item.answerMath.ta.fallback, item.answerTa, `Tamil answer fallback mismatch for ${id}`);
      katexCount += renderLatexStrict(item.answerMath.ta, `${id} answerMath.ta`);
    }

    if (item.dataTable) {
      const { headers, rows, ta } = item.dataTable;
      assert.equal(ta?.headers?.length, headers.length, `Tamil table columns for ${id}`);
      if (ta.rows) {
        assert.equal(ta.rows.length, rows.length, `Tamil table rows for ${id}`);
        const numbers = row => row.flatMap(cell => String(cell).match(/\d+(?:\.\d+)?/g) || []);
        rows.forEach((row, index) => {
          assert.deepEqual(numbers(ta.rows[index]), numbers(row), `Bilingual table values for ${id}, row ${index + 1}`);
        });
      }
    }

    // Difficulty metadata
    const diff = window.TriggleDifficulty.get(item);
    assert.ok(diff && ['easy', 'medium', 'difficult'].includes(diff.level), `Difficulty missing for ${id}`);
    assert.ok(diff.basis && diff.basis.length > 5, `Difficulty basis missing for ${id}`);
    difficultyCounts[diff.level]++;
  }
}

assert.equal(examples.length, 213, 'Total Grade 9 worked examples must be 213');
assert.equal(expectedIds.length, 213, 'Inventory must list 213 Grade 9 worked examples');

// Verify figures & plots
const figures = window.TriggleG9WorkedExampleFigures;
assert.ok(figures && typeof figures.supports === 'function' && typeof figures.render === 'function');
let figureCount = 0;
for (const item of examples) {
  if (figures.supports(item) && !window.TriggleG9WorkedExamplePlots?.has(item.id)) {
    const enFig = figures.render({ item, lang: 'en' });
    const taFig = figures.render({ item, lang: 'ta' });
    assert.ok(enFig?.html?.includes('<svg') && taFig?.html?.includes('<svg'), `SVG figure failed for ${item.id}`);
    figureCount++;
  }
}
assert.ok(figureCount >= 20, `Expected >=20 custom SVG figures, got ${figureCount}`);
assert.ok(registeredPlots.size >= 9, `Expected >=9 coordinate plots, got ${registeredPlots.size}`);

const coordinates = id => registeredPlots.get(`c9-5-example-5-${id}`).points;
const samePoint = (actual, expected) => assert.equal(JSON.stringify(actual), JSON.stringify(expected));
const sum = (a, b) => a.map((x, index) => x + b[index]);
const difference = (a, b) => a.map((x, index) => x - b[index]);
const parallelogram = coordinates(13);
samePoint(sum(parallelogram.A, parallelogram.C), sum(parallelogram.B, parallelogram.D));
const quartered = coordinates(14);
for (const [a, b] of [['P', 'A'], ['Q', 'P'], ['R', 'Q'], ['B', 'R']]) {
  samePoint(difference(quartered[a], quartered[b]), [5, 1]);
}
const { A, B, C, G } = coordinates(20);
samePoint(sum(sum(A, B), C), G.map(x => 3 * x));


// Verify offline assets in index.html and service-worker.js
const indexHtml = fs.readFileSync(path.join(ROOT, 'site/index.html'), 'utf8');
const swJs = fs.readFileSync(path.join(ROOT, 'site/service-worker.js'), 'utf8');
for (const rel of [
  'assets/g9-worked-example-plots.js',
  'assets/g9-worked-example-figures.js',
  ...DATA_FILES.map((f) => f.replace(/^site\//, '')),
]) {
  assert.ok(indexHtml.includes(rel), `index.html missing ${rel}`);
  assert.ok(swJs.includes(rel), `service-worker.js missing ${rel}`);
}

console.log(
  `PASS Grade 9 worked examples: ${examples.length} IDs and bilingual page references, ${katexCount} strict KaTeX expressions, ${figureCount} SVG figures, ${registeredPlots.size} coordinate plots, difficulty=${JSON.stringify(difficultyCounts)}, 9 chapters and offline assets.`
);
