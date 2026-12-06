'use strict';
// Project EUREKA V1.0 — Grade 10 Complete Worked Examples static, bilingual, KaTeX & provenance gate.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const katex = require('../assets/vendor/katex/katex.min.js');
const prepareStudentRecords = require('../assets/student-records.js');

const siteDir = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(siteDir, 'index.html'), 'utf8');
const sw = fs.readFileSync(path.join(siteDir, 'service-worker.js'), 'utf8');
const scripts = [...html.matchAll(/<script(?: defer)? src="\.\/([^"?]+)(?:\?[^"]*)?"><\/script>/g)].map(m => m[1]);

const win = {};
const ctx = vm.createContext({ window: win, console });
ctx.globalThis = win;
for (const rel of scripts.filter(f => f.startsWith('data/'))) {
  new vm.Script(fs.readFileSync(path.join(siteDir, rel), 'utf8'), { filename: rel }).runInContext(ctx, { timeout: 5000 });
}

const classes = prepareStudentRecords(win);
const curriculum = win.TRIGGLE_CURRICULUM;
const difficulty = win.TriggleDifficulty;
assert(curriculum?.grades, 'Missing curriculum');
assert(difficulty?.entries, 'Missing problem-difficulty registry');

const expectedByChapter = { 1: 24, 2: 58, 3: 73, 4: 34, 5: 37, 6: 33, 7: 31, 8: 31 };
const isExample = item => item?.kind === 'textbook-example' || /^\s*Example\b/i.test(item?.label?.en || '');

// Verify Grades 9, 11, 12 remain strictly unaffected
for (const g of [9, 11, 12]) {
  const leaked = (classes[g]?.items || []).filter(isExample);
  assert.equal(leaked.length, 0, `Grade ${g} must not expose worked examples, found ${leaked.length}`);
}

const g10Examples = classes[10].items.filter(item => item.kind === 'textbook-example');
assert.equal(g10Examples.length, 321, `Expected 321 Grade 10 worked examples, got ${g10Examples.length}`);

let katexCount = 0;
const diffCounts = { easy: 0, medium: 0, difficult: 0 };

for (const [chStr, expectedTotal] of Object.entries(expectedByChapter)) {
  const chItems = g10Examples.filter(item => String(item.chapter) === chStr);
  assert.equal(chItems.length, expectedTotal, `Chapter ${chStr}: expected ${expectedTotal}, got ${chItems.length}`);
  const chapter = curriculum.grades.find(g => g.grade === 10).chapters.find(c => String(c.number) === chStr);
  const idSet = new Set(chapter.textbookQuestionIds || []);
  for (let n = 1; n <= expectedTotal; n++) {
    const id = `c10-${chStr}-example-${chStr}-${n}`;
    const item = chItems.find(x => x.id === id);
    assert(item, `Missing ${id}`);
    assert(idSet.has(id), `${id} missing from chapter ${chStr} textbookQuestionIds`);
    assert.equal(item.exercise, `${chStr}.examples`, `${id} exercise group`);
    assert.equal(item.label?.en, `Example ${chStr}.${n}`, `${id} EN label`);
    assert.equal(item.label?.ta, `எடுத்துக்காட்டு ${chStr}.${n}`, `${id} TA label`);
    assert(item.title?.en?.trim() && item.title?.ta?.trim(), `${id} bilingual title`);
    assert(item.topic?.en?.trim() && item.topic?.ta?.trim(), `${id} bilingual topic`);
    assert(item.q?.en?.trim() && item.q?.ta?.trim(), `${id} bilingual question`);
    assert(item.answer?.trim() && item.answerTa?.trim(), `${id} bilingual answer`);
    assert.equal(item.edition, '2025', `${id} edition`);
    assert.equal(item.translationReview, 'pending', `${id} translationReview`);
    assert(/English printed p\./i.test(item.reference) && /Tamil printed p\./i.test(item.reference), `${id} EN/TA page reference`);

    const d = difficulty.get(item);
    assert(d && ['easy', 'medium', 'difficult'].includes(d.level), `${id} difficulty registry`);
    diffCounts[d.level]++;

    assert(Array.isArray(item.steps) && item.steps.length >= 3, `${id} steps >= 3`);
    assert(item.steps[0].en.startsWith('Quick Solution Plan:'), `${id} Quick Solution EN`);
    assert(item.steps[0].ta.startsWith('விரைவுத் தீர்வு:'), `${id} Quick Solution TA`);
    assert(item.steps.some(s => s.en.includes('Understand Deeply')), `${id} Understand Deeply EN`);
    assert(item.steps.some(s => s.ta.includes('ஆழமாகப் புரிந்துகொள்ளுங்கள்')), `${id} Understand Deeply TA`);

    for (const [idx, s] of item.steps.entries()) {
      assert(s.en?.trim() && s.ta?.trim(), `${id}.steps[${idx}] bilingual prose`);
      assert.equal(s.math?.fallback, s.eq, `${id}.steps[${idx}] fallback parity`);
      katex.renderToString(s.math.latex, { throwOnError: true, strict: 'ignore', trust: false, displayMode: true });
      katexCount++;
      if (s.mathTa?.latex) {
        katex.renderToString(s.mathTa.latex, { throwOnError: true, strict: 'ignore', trust: false, displayMode: true });
        katexCount++;
      }
    }
    assert.equal(item.answerMath?.fallback, item.answer, `${id} answerMath fallback parity`);
    katex.renderToString(item.answerMath.latex, { throwOnError: true, strict: 'ignore', trust: false, displayMode: true });
    katexCount++;
  }
}

const exampleFiles = [
  'g10-ch1-examples.js', 'g10-ch2-examples-a.js', 'g10-ch2-examples-b.js',
  'g10-ch3-examples-a.js', 'g10-ch3-examples-b1.js', 'g10-ch3-examples-b2.js',
  'g10-ch4-examples.js', 'g10-ch5-examples.js', 'g10-ch6-examples.js',
  'g10-ch7-examples.js', 'g10-ch8-examples.js'
];
for (const f of exampleFiles) {
  assert(sw.includes(`./data/textbook-examples/${f}`), `Service worker missing ${f}`);
}

console.log(`PASS Project EUREKA V1.0 static audit: 321/321 Grade 10 worked examples across 8 chapters, ${katexCount} KaTeX 0.16.22 expressions, difficulty=${JSON.stringify(diffCounts)}, Grades 9/11/12 unaffected, all 11 files cached offline.`);
