'use strict';
// Grade 10 worked-example source, notation, figure and calculation checks.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const katex = require('../assets/vendor/katex/katex.min.js');
const prepareStudentRecords = require('../assets/student-records.js');
const inventory = require('../../docs/curriculum/grade-10/euclid-shield-v1-inventory.json');
const fidelity = require('../data/textbook-fidelity/g10-worked-example-prompts.json');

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

const isExample = item => item?.kind === 'textbook-example' || /^\s*Example\b/i.test(item?.label?.en || '');

// Verify Grades 9, 11, 12 remain strictly unaffected
for (const g of [9, 11, 12]) {
  const leaked = (classes[g]?.items || []).filter(isExample);
  assert.equal(leaked.length, 0, `Grade ${g} must not expose worked examples, found ${leaked.length}`);
}

const g10Examples = classes[10].items.filter(item => item.kind === 'textbook-example');
const total = inventory.chapters.reduce((sum, chapter) => sum + chapter.records.length, 0);
assert.equal(g10Examples.length, total, 'Grade 10 example count differs from the source inventory');
const examples = new Map(g10Examples.map(item => [item.id,item]));
assert.equal(examples.size, total, 'Duplicate Grade 10 example ID');

const figureScripts = ['g10-worked-example-plots','g10-worked-example-visuals','g10-worked-example-figures'];
const plots = new Map();
win.TriggleCoordinateFigures = {register(prefix, entries){
  for (const [suffix,graph] of Object.entries(entries)) {
    assert(examples.has(prefix+suffix), 'Graph needs a valid worked-example ID');
    plots.set(prefix+suffix,graph);
  }
}};
for (const name of figureScripts) {
  const asset = `assets/${name}.js`;
  assert(scripts.includes(asset) && sw.includes(`./${asset}`), `${asset} must load online and offline`);
  new vm.Script(fs.readFileSync(path.join(siteDir, asset), 'utf8'), {filename:asset}).runInContext(ctx);
}
const figures = win.TriggleG10WorkedExampleFigures;
for (const item of g10Examples) {
  if (item.diagram && item.id !== 'c10-4-example-4-8') {
    assert(figures.supports(item), `${item.id} must replace its legacy placeholder with source geometry`);
  }
  if (!figures.supports(item)) continue;
  for (const lang of ['en','ta']) {
    const result = figures.render({item,lang});
    assert(result.caption && (result.html || plots.has(item.id)), `${item.id} ${lang} needs an accessible visual`);
    assert(!/NaN|Infinity|undefined/.test(result.html), `${item.id} ${lang} contains invalid SVG coordinates`);
  }
}
assert(!figures.supports(examples.get('c10-4-example-4-8')), 'Example 4.8 has no textbook figure');
for (const {id,sourceText,pdfPage,printedPage} of fidelity.imageCheckedPrompts) {
  const item = examples.get(id);
  assert(item && figures.supports(item), `${id} needs its source figure`);
  for (const lang of ['en','ta']) {
    assert.equal(fidelity.source[lang],inventory.sources[lang].driveId);
    assert.equal(item.q[lang],sourceText[lang],`${id} ${lang} source wording`);
    assert.match(item.reference,new RegExp(`${lang==='en'?'English':'Tamil'} printed p\\. ${printedPage[lang]} / PDF p\\. ${pdfPage[lang]}\\b`));
  }
}

let katexCount = 0;
const diffCounts = { easy: 0, medium: 0, difficult: 0 };

function checkMath(formula, label) {
  assert(formula?.latex && formula.fallback, label + ' missing authored notation');
  const rendered = katex.renderToString(formula.latex, {
    throwOnError:true, strict:'error', trust:false, displayMode:formula.display === true,
    maxExpand:200, maxSize:20
  });
  assert(rendered.includes('<math') && !rendered.includes('mathcolor="#cc0000"'), label + ' must produce MathML');
  katexCount++;
}

for (const {number,records} of inventory.chapters) {
  const chStr = String(number);
  const expectedTotal = records.length;
  const chItems = g10Examples.filter(item => String(item.chapter) === chStr);
  assert.equal(chItems.length, expectedTotal, `Chapter ${chStr}: expected ${expectedTotal}, got ${chItems.length}`);
  const chapter = curriculum.grades.find(g => g.grade === 10).chapters.find(c => String(c.number) === chStr);
  const idSet = new Set(chapter.textbookQuestionIds || []);
  for (const [index,[n,englishPage,tamilPage]] of records.entries()) {
    assert.equal(n, index+1, 'Source inventory must be contiguous within chapter ' + chStr);
    const id = `c10-${chStr}-example-${chStr}-${n}`;
    const item = examples.get(id);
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
    const location = /English printed p\. (\d+) \/ PDF p\. (\d+), Tamil printed p\. (\d+) \/ PDF p\. (\d+)/i.exec(item.reference);
    assert(location, `${id} EN/TA page reference`);
    assert.deepEqual(location.slice(1).map(Number), [
      englishPage-inventory.printedPageOffset, englishPage, tamilPage-inventory.printedPageOffset, tamilPage
    ], `${id} source pages`);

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
      checkMath(s.math, `${id}.steps[${idx}]`);
      if (s.mathTa?.latex) {
        checkMath(s.mathTa, `${id}.steps[${idx}].mathTa`);
      }
    }
    assert.equal(item.answerMath?.fallback, item.answer, `${id} answerMath fallback parity`);
    checkMath(item.answerMath, id + '.answerMath');
    if (item.answerMath.ta) {
      assert.equal(item.answerMath.ta.fallback, item.answerTa, id + ' Tamil answerMath fallback parity');
      checkMath(item.answerMath.ta, id + '.answerMath.ta');
    }
    for (const lang of ['en','ta']) {
      const prompt = item.questionMath?.[lang];
      for (const part of [prompt].flat().filter(part => part && typeof part === 'object')) {
        checkMath(part, id + '.questionMath.' + lang);
      }
    }
  }
}

const solved = examples.get('c10-3-example-3-35');
assert(solved.answer.includes('x = 1') && solved.answer.includes('all real'), 'The equation loses degree when pq is zero');
assert(solved.steps.some(step => step.math.latex.includes('|(p+q)(p-q)|')), 'The square root needs the nonnegative absolute value');
for (const [p,q] of [[-4,3],[4,-3],[-4,-3],[3,4],[4,4],[4,-4]]) {
  const equation = x => p*q*x*x-(p+q)**2*x+(p+q)**2;
  assert(Math.abs(equation((p+q)/p)) < 1e-10 && Math.abs(equation((p+q)/q)) < 1e-10);
}
const example = (chapter,n) => examples.get(`c10-${chapter}-example-${chapter}-${n}`);
const amounts = n => [...example(2,n).answer.matchAll(/₹([\d,.]+)/g)].map(([,value])=>Number(value.replaceAll(',','')));
const middle = 207/3, least = 4623/middle;
assert.deepEqual(amounts(30),[least,middle,2*middle-least]);
assert.deepEqual(amounts(45),[Number((40000 * 0.9**5).toFixed(2))]);
const sixYearFactor = Array.from({length:6},(_,i)=>1 / 2**i).reduce((sum,term)=>sum+term,0);
assert.deepEqual(amounts(53),[7875/sixYearFactor]);

const divisorsOf800 = Array.from({length:800},(_,i)=>i+1).filter(n=>800%n===0);
const factorPairs = divisorsOf800.flatMap(a=>divisorsOf800.filter(b=>BigInt(a)**BigInt(b)*BigInt(b)**BigInt(a)===800n)
  .map(b=>`${a},${b}`));
const publishedPairs = [...example(2,10).answer.matchAll(/\((\d+), (\d+)\)/g)].map(([,a,b])=>`${a},${b}`);
assert.deepEqual(publishedPairs.sort(),factorPairs.sort());
const moduli = Array.from({length:12},(_,i)=>i+1).filter(n=>(15-3)%n===0);
assert.deepEqual(example(2,12).answer.split('.')[0].match(/\d+/g).map(Number),moduli);

for (const [number,required] of [[13,'−3, 3'],[15,'x ≠ 1'],[16,'−3/8, −1/3'],[17,'−4, 7'],[18,'1, 2, 3, 5'],[19,'f ≠ 0']]) {
  assert(example(3,number).answer.includes(required), `Example 3.${number} must retain original domain exclusions`);
}

const area = k => Math.abs((k+1)*(4-2)-(-2-2)*(7+1))/2;
const publishedK = example(5,3).answer.match(/[−]?\d+/g).map(k=>Number(k.replace('−','-')));
assert.deepEqual(publishedK.map(area),[22,22]);
assert.equal(new Set(publishedK).size,2);
assert(example(5,16).steps.some(step=>step.en.includes('both segments are vertical')), 'Midpoint proof includes the vertical case');
assert(example(1,20).answer.includes('x ≤ 1 or x ≥ 3/2'), 'Composition includes its real domain');
const funnelArea = (2*6*12+(12+6)*Math.hypot(12-6,20-12))*22/7;
assert.equal(parseFloat(example(7,27).answer),Number(funnelArea.toFixed(2)));
const ageTable = example(8,2).dataTable;
const occupiedAges = ageTable.headers.slice(1).filter((_,i)=>ageTable.rows[0][i+1]>0);
const ageSpan = Number(occupiedAges.at(-1).split('–')[1])-Number(occupiedAges[0].split('–')[0]);
assert(example(8,2).answer.includes(`${ageSpan} years`));
const spending = [5,10,15,20,25,30,35,40];
const mean = spending.reduce((sum,value)=>sum+value,0)/spending.length;
const deviation = Math.sqrt(spending.reduce((sum,value)=>sum+(value-mean)**2,0)/spending.length);
assert.equal(parseFloat(example(8,7).answer),Number(deviation.toFixed(2)));

const exampleFiles = [
  'g10-ch1-examples.js', 'g10-ch2-examples-a.js', 'g10-ch2-examples-b.js',
  'g10-ch3-examples-a.js', 'g10-ch3-examples-b1.js', 'g10-ch3-examples-b2.js',
  'g10-ch4-examples.js', 'g10-ch5-examples.js', 'g10-ch6-examples.js',
  'g10-ch7-examples.js', 'g10-ch8-examples.js'
];
for (const f of exampleFiles) {
  assert(sw.includes(`./data/textbook-examples/${f}`), `Service worker missing ${f}`);
}
console.log(`PASS Grade 10 worked examples: ${total} IDs and bilingual page references, ${katexCount} strict KaTeX expressions, difficulty=${JSON.stringify(diffCounts)}, eight chapters and offline assets.`);
