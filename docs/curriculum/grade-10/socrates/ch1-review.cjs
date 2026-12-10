'use strict';

// Independent finite-set, arithmetic and notation checks for the Chapter 1 batch.
const assert = require('node:assert/strict');
const { resolve } = require('node:path');

const root = resolve(__dirname, '../../../..');
const { loadRuntime } = require(resolve(root, 'site/tools/curriculum_bulk.cjs'));
const katex = require(resolve(root, 'site/assets/vendor/katex/katex.min.js'));
const canonical = new Map(loadRuntime().classes[10].items.map(item => [item.id, item]));
global.window = {};
require(resolve(root, 'site/data/textbook-exercises/g10-socrates-ch1.js'));
require(resolve(root, 'site/data/math-layout/g10-ch1-chatgpt-20261113.js'));
require(resolve(root, 'site/assets/g10-worked-example-visuals.js'));
require(resolve(root, 'site/exam-papers/echo-index.js'));
const graphs = new Map();
window.TriggleCoordinateFigures = {
  register(prefix, records) {
    Object.entries(records).forEach(([id, graph]) => graphs.set(prefix + id, graph));
  }
};
require(resolve(root, 'site/assets/g10-worked-example-plots.js'));

const allRecords = window.TriggleG10SocratesChapter1;
const expectedRecordIds = [
  ...['q1-i', 'q1-ii', 'q1-iii', 'q2', 'q3', 'q4', 'q5', 'q6-i', 'q6-ii', 'q6-iii', 'q7-i', 'q7-ii'].map(x => 'c10-1-ex1-1-' + x),
  ...Array.from({ length: 15 }, (_, i) => 'c10-1-1-6-q' + (i+1)),
  ...[1,2,3,10,11].map(n => 'c10-1-example-1-' + n)
];
for (const id of expectedRecordIds) assert(allRecords[id], id);
const records = Object.fromEntries(expectedRecordIds.map(id => [id, allRecords[id]]));

function authoredMath(item, record, index, lang) {
  const source = item.steps[index];
  const edit = record.working?.[index];
  if (lang === 'ta' && edit?.mathTa) return edit.mathTa;
  if (edit?.math) return edit.math;
  if (lang === 'ta' && source.mathTa) return source.mathTa;
  return source.math || window.TriggleChapter1Math.getStep(item, index);
}

function latexParts(math) {
  return [math].flat().filter(token => token?.latex).map(token => token.latex);
}

function displayed(id, index, lang = 'en') {
  return latexParts(authoredMath(canonical.get(id), records[id], index, lang)).join(';');
}

function tight(tex) {
  return tex.replace(/\\(?:begin|end)\{aligned\}|\\\\|\\quad|[\s&]/g, '');
}

function checkFormula(value) {
  katex.renderToString(value, { throwOnError: true, strict: 'error', trust: false, displayMode: true });
}

let formulaCount = 0;
let historicRoutes = 0;
for (const [id, record] of Object.entries(records)) {
  const item = canonical.get(id);
  assert(item, id);
  for (const section of ['understand', 'plan', 'verify']) {
    assert.match(record[section].en, /[a-z]{3}/i, id);
    assert.match(record[section].ta, /[\u0B80-\u0BFF]/, id);
  }
  const indexes = record.stages.flatMap(stage => stage.indexes);
  assert.deepEqual(indexes, [...new Set(indexes)].sort((a, b) => a - b), id);
  assert(record.stages.every(stage => stage.indexes.length && Number.isInteger(stage.marks) && stage.marks > 0), id);
  const total = record.stages.reduce((sum, stage) => sum + stage.marks, 0);
  if (item.exercise === '1.6') assert.equal(total, 1, id);
  if (record.historicalMarks) {
    historicRoutes++;
    const exact = (window.TriggleEchoIndex.byItem[id] ?? [])
      .filter(match => match[2] === 'EXACT' && !match[4] && !match.slice(6).some(Boolean));
    assert(exact.some(match => match[5] === total), id);
    assert.equal(total, record.historicalMarks, id);
  }
  for (const index of indexes) {
    assert(item.steps[index]?.en && item.steps[index]?.ta, id + ':' + index);
    for (const lang of ['en', 'ta']) {
      const math = displayed(id, index, lang);
      assert(math.trim(), id + ':' + index + ':' + lang);
      latexParts(authoredMath(item, record, index, lang)).forEach(tex => {
        checkFormula(tex);
        formulaCount++;
      });
    }
  }
  for (const tex of latexParts(Object.values(record.answerMath ?? {}))) {
    checkFormula(tex);
    formulaCount++;
  }
}

const product = (first, second) => first.flatMap(x => second.map(y => [x, y]));
const pairKey = ([x, y]) => x + ',' + y;
const pairSet = pairs => new Set(pairs.map(pairKey));
const equalsPairs = (actual, expected, label) => assert.deepEqual(pairSet(actual), pairSet(expected), label);
const union = (a, b) => [...new Set([...a, ...b])];
const intersection = (a, b) => a.filter(x => b.includes(x));
const pairIntersection = (a, b) => a.filter(pair => pairSet(b).has(pairKey(pair)));
const pairDifference = (a, b) => a.filter(pair => !pairSet(b).has(pairKey(pair)));
const primesBelow = n => Array.from({ length: n - 2 }, (_, i) => i + 2)
  .filter(x => !Array.from({ length: x - 2 }, (_, i) => i + 2).some(d => x % d === 0));

function tupleGroups(tex) {
  return Array.from(tight(tex).matchAll(/\\\{(\([a-z0-9,-]+\)(?:,?\([a-z0-9,-]+\))*)\\\}/g), match =>
    Array.from(match[1].matchAll(/\((-?\d+|[a-z]),(-?\d+|[a-z])\)/g), pair =>
      pair.slice(1).map(value => /^-?\d+$/.test(value) ? Number(value) : value)
    )
  );
}

function checkTuples(suffix, index, ...expected) {
  const id = 'c10-1-' + suffix;
  const groups = tupleGroups(displayed(id, index));
  assert.equal(groups.length, expected.length, id + ':' + index);
  groups.forEach((group, i) => {
    assert.equal(group.length, expected[i].length, id + ':' + index + ':' + i);
    equalsPairs(group, expected[i], id + ':' + index + ':' + i);
  });
}

const exercise = suffix => 'ex1-1-' + suffix;
const tuple = (suffix, index, ...expected) => checkTuples(exercise(suffix), index, ...expected);

const a1 = [2, -2, 3], b1 = [1, -4];
tuple('q1-i', 0, product(a1,b1));
tuple('q1-i', 1, product(a1,a1));
tuple('q1-i', 2, product(b1,a1));
tuple('q1-ii', 1, product(['p','q'],['p','q']));
tuple('q1-ii', 2, product(['p','q'],['p','q']));
tuple('q1-iii', 2, product(['m','n'],['m','n']));
for (const [index, latex] of [[1, String.raw`A\timesB=\varnothing`], [3, String.raw`B\timesA=\varnothing`]]) {
  assert.equal(tight(displayed('c10-1-ex1-1-q1-iii', index)), latex);
}
assert.deepEqual(product(['m','n'], []), product([], ['m','n']));

const a2 = [1,2,3], b2 = primesBelow(10);
tuple('q2', 1, product(a2,b2));
tuple('q2', 2, product(b2,a2));
const givenProduct = [[-2,3],[-2,4],[0,3],[0,4],[3,3],[3,4]];
const project = coordinate => [...new Set(givenProduct.map(pair => pair[coordinate]))];
assert.equal(tight(displayed('c10-1-ex1-1-q3', 0)), String.raw`B=\{`+project(0).join(',')+String.raw`\}`);
assert.equal(tight(displayed('c10-1-ex1-1-q3', 1)), String.raw`A=\{`+project(1).join(',')+String.raw`\}`);
tuple('q3', 3, product(project(0),project(1)));

const a4 = [5,6], b4 = [4,5,6], c4 = [5,6,7];
tuple('q4', 0, product(a4,a4));
tuple('q4', 2, pairIntersection(product(b4,b4),product(c4,c4)));
const a5 = [1,2,3], b5 = [2,3,5], c5 = [3,4], d5 = [1,3,5];
tuple('q5', 1, product(intersection(a5,c5),intersection(b5,d5)));
tuple('q5', 2, pairIntersection(product(a5,b5),product(c5,d5)));

const a6 = [0,1], b6 = [2,3,4], c6 = [3,5];
tuple('q6-i', 1, product(a6,union(b6,c6)));
tuple('q6-i', 2, product(a6,b6),product(a6,c6));
tuple('q6-i', 3, [...new Map([...product(a6,b6),...product(a6,c6)].map(p => [pairKey(p),p])).values()]);
tuple('q6-ii', 2, product(a6,intersection(b6,c6)));
tuple('q6-ii', 3, pairIntersection(product(a6,b6),product(a6,c6)));
tuple('q6-iii', 1, product(union(a6,b6),c6));
tuple('q6-iii', 2, product(a6,c6),product(b6,c6));
tuple('q6-iii', 3, [...product(a6,c6),...product(b6,c6)]);

const a7 = [1,2,3,4,5,6,7], b7 = primesBelow(8), c7 = b7.filter(x => x % 2 === 0);
tuple('q7-i', 2, product(intersection(a7,b7),c7));
tuple('q7-i', 3, pairIntersection(product(a7,c7),product(b7,c7)));
tuple('q7-ii', 1, product(a7,b7.filter(x => !c7.includes(x))));
tuple('q7-ii', 2, product(a7,c7));
tuple('q7-ii', 3, pairDifference(product(a7,b7),product(a7,c7)));

const aExample = [1,3,5], bExample = [2,3];
checkTuples('example-1-1', 1, product(aExample,bExample),product(bExample,aExample));
assert(pairSet(product(aExample,bExample)).has('1,2'));
assert(!pairSet(product(bExample,aExample)).has('1,2'));
assert(tight(displayed('c10-1-example-1-1', 2)).includes(String.raw`(1,2)\notinB\timesA`));

const exampleTwo = [[3,2],[3,4],[5,2],[5,4]];
const recovered = index => [...new Set(exampleTwo.map(pair => pair[index]))];
equalsPairs(product(recovered(0),recovered(1)), exampleTwo);
assert(tight(displayed('c10-1-example-1-2', 1)).endsWith(String.raw`\{3,5\}`));
assert(tight(displayed('c10-1-example-1-2', 2)).endsWith(String.raw`\{2,4\}`));

const exThreeA = [2,3], exThreeB = [0,1], exThreeC = [1,2];
const combined = product(exThreeA,union(exThreeB,exThreeC));
const overlap = product(exThreeA,intersection(exThreeB,exThreeC));
checkTuples('example-1-3', 1, product(exThreeA,exThreeB), product(exThreeA,exThreeC));
checkTuples('example-1-3', 2, combined, combined);
checkTuples('example-1-3', 3, overlap, overlap);

const representation = [1,2,3,4].map(x => [x,3*x-1]);
checkTuples('example-1-11', 3, representation);
assert.deepEqual(Object.values(graphs.get('c10-1-example-1-11').points), representation);
assert.equal(graphs.get('c10-1-example-1-11').analyticLines, undefined);
const arrows = window.TriggleG10WorkedExampleVisuals.render('c10-1-example-1-11', 'ta').html;
const rowValues = x => new Map([...arrows.matchAll(/<text x="(\d+)" y="([\d.]+)">(\d+)<\/text>/g)]
  .filter(([,column]) => column === x)
  .map(([,_,row,value]) => [row,Number(value)]));
const leftRows = rowValues('105'), rightRows = rowValues('255');
const diagramPairs = [...arrows.matchAll(/<path d="M123 ([\d.]+) L237 ([\d.]+)/g)]
  .map(([,from,to]) => [leftRows.get(from),rightRows.get(to)]);
assert.deepEqual(diagramPairs, representation);
assert.match(arrows, /14 என்ற உறுப்புக்கு அம்பு வரவில்லை/);
for (const [input, image] of representation) {
  assert(tight(displayed('c10-1-example-1-11', 1)).includes(input + '\\mapsto' + image));
}

const figureHtml = window.TriggleG10WorkedExampleVisuals.render('c10-1-example-1-10', 'en').html;
const figurePanels = figureHtml.split('<svg').slice(1);
assert.equal(figurePanels.length, 4);
// Inspect the actual schematic paths. Their selected intersections are, in
// order: horizontal sides, one monotonic-x quadratic, two branches of a
// symmetric quadratic, and a line with increasing x.
const xY = panel => [...panel.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)"/g)]
  .map(([, x, y]) => [Number(x),Number(y)]);
const points = figurePanels.map(xY);
assert.deepEqual(points.map(panel => panel.length), [2,1,2,1]);
assert.deepEqual(points[0], [[213,98],[213,124]]);
assert.match(figurePanels[0], /M111 98 H228 .* H111 /);
const tolerance = 0.15;
const close = (actual, value) => assert(Math.abs(actual - value) < tolerance, [actual,value]);
const quadratic = (q0, q1, q2, t) => q0*(1-t)**2 + 2*q1*t*(1-t) + q2*t*t;
assert.match(figurePanels[1], /M112 49 Q180 238 248 49/);
close(points[1][0][1], quadratic(49,238,49,(225-112)/136));
assert.match(figurePanels[2], /M72 50 Q288 111 72 172/);
const displacement = Math.sqrt(1-(143-72)/108);
for (const [i,t] of [(1-displacement)/2, (1+displacement)/2].entries()) {
  close(points[2][i][0], quadratic(72,288,72,t));
  close(points[2][i][1], quadratic(50,111,172,t));
}
assert.match(figurePanels[3], /210 133 242 87/);
close(points[3][0][1], 133+(87-133)*(232-210)/(242-210));
assert(tight(records['c10-1-example-1-10'].answerMath.en.latex).includes('1.18(b),1.18(d)'));
assert(tight(records['c10-1-example-1-10'].answerMath.ta.latex).includes('1.18(ii),1.18(iv)'));

const choices = ['C','C','A','B','C','D','C','A','C','C','A','D','C','B','D'];
const computedMcq = [
  6 / [1,3].length,
  product(union(['a','b','p'],['p','q','r','s']),[2,3]).length,
  product([1,2],[5,6]).every(pair => pairSet(product([1,2,3,4],[5,6,7,8])).has(pairKey(pair))),
  Math.log2(1024) / 5,
  primesBelow(13).map(x => x*x).join(','),
  [5-2,4-2*(5-2)].join(','),
  // One of the 2ⁿ possibilities has all membership bits zero.
  Array.from({length: 2**(2*3)}, (_, index) => index).filter(Boolean).length,
  [[8,8],[6,6]].map((pair,i) => pair[i]).join(','),
  new Set([4,8,9,10]).size,
  2*(1/(3*2))**2,
  Array.from({length: 7}).length,
  [...new Set([2,0,4,2,0].map(x => ({0:1,2:0,4:2})[x]))].sort().join(','),
  (1+2**2)*(1+3**2)-(1+(2*3)**2),
  [(7-1)/(4-1),1-(7-1)/(4-1)].join(','),
  (2+1)**3-(2-1)**3
];
assert.deepEqual(computedMcq, [3,12,true,2,'4,9,25,49,121','3,-2',63,'8,6',4,2/36,7,'0,1,2',13,'2,-1',26]);
const conclusions = [
  '=3', '=12', '\\subsetB\\timesD', 'n(B)=2', '4,9,25,49,121', 'b=-2',
  '2^{mn}-1', 'b=6', '|A|=4', '\\dfrac{2}{9x^2}', 'n(A)=7', '0,1,2',
  '\\lef(x)f(y)', '\\beta=-1', '6x^2+2'
];
for (const [i, choice] of choices.entries()) {
  const id = 'c10-1-1-6-q' + (i+1);
  assert(canonical.get(id).answer.startsWith('(' + choice + ')'), id);
  const [stage] = records[id].stages;
  assert(tight(displayed(id, stage.indexes.at(-1))).includes(conclusions[i]), id);
}
console.log(`PASS ${Object.keys(records).length} Chapter 1 overlays, ${formulaCount} authored KaTeX displays and ${historicRoutes} exact historical routes. Independent Cartesian products, curve intersections and MCQ checks passed.`);
