'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const katex = require('../../site/assets/vendor/katex/katex.min.js');

global.window = {};
require('./library-ch2-data.js');
const book = window.ChapterTwoBook;
const registry = JSON.parse(fs.readFileSync(path.resolve(__dirname, 'review_registry.json'), 'utf8'));
const ch2QuestionIds = new Set(Object.keys(registry.chapters['2'].reviewedContentVersion));
assert.equal(ch2QuestionIds.size, 148, 'Expected 148 baseline Chapter 2 problem records');

// 1. Validate coverage.csv completeness (all 30 summary entries S1..S11 + D/F/P/T/C rows)
const csvText = fs.readFileSync(
  path.resolve(__dirname, '../../docs/curriculum/grade-12/ch2-library/coverage.csv'),
  'utf8'
).trim();
const rows = csvText.split(/\r?\n/).slice(1);
const ids = new Set(rows.map(r => r.split(',')[0]));
assert.equal(ids.size, rows.length, 'Duplicate IDs in ch2 coverage.csv');

const expectedSummary = [
  'S1', 'S2', 'S3',
  ...Array.from({length: 10}, (_, i) => `S4(${i + 1})`),
  'S5',
  ...Array.from({length: 8}, (_, i) => `S6(${i + 1})`),
  'S7', 'S8',
  'S9(1)', 'S9(2)', 'S9(3)',
  'S10(a)', 'S10(b)',
  'S11'
];
assert.equal(expectedSummary.length, 30);
for (const key of expectedSummary) {
  assert(ids.has(key), 'Missing summary entry in coverage.csv: ' + key);
}
for (let i = 1; i <= 6; i++) {
  assert(ids.has('D2.' + i), 'Missing numbered definition in coverage.csv: D2.' + i);
}

// 2. Validate ChapterTwoBook structure, bilingual parity, inline slots, KaTeX, and links
assert.equal(book.definitions.length, 10);
assert.equal(book.formulas.length, 10);
assert.equal(book.theorems.length, 12);

const destinations = new Set();
const expressionsByRoute = new Map();

function checkTextNode(node, ctx) {
  assert(node.en && node.en.trim(), 'Missing EN text in ' + ctx);
  assert(node.ta && /[\u0b80-\u0bff]/.test(node.ta), 'Missing Tamil text in ' + ctx);
  assert(!/Teacher Reviewed/i.test(node.en), 'Forbidden Teacher Reviewed label in ' + ctx);
  const uses = text => (text.match(/@\d+/g) || []).sort();
  assert.deepEqual(uses(node.en), uses(node.ta), 'Unequal math occurrences in ' + ctx);
  for (const text of [node.en, node.ta]) {
    const slots = [...text.matchAll(/@(\d+)/g)].map(m => Number(m[1]));
    const expected = (node.slots || []).map((_, i) => i);
    assert.deepEqual([...new Set(slots)].sort((a, b) => a - b), expected, `Slot mismatch in ${ctx}: ${text}`);
  }
  for (const latex of (node.slots || [])) {
    katex.renderToString(latex, {throwOnError: true, trust: false});
  }
}

function walkBlocks(blocks, ctx, bucket) {
  for (const b of blocks) {
    if (b.tex) {
      katex.renderToString(b.tex, {throwOnError: true, trust: false});
      bucket.push(b.tex);
    } else if (b.figure) {
      assert(b.en && /[\u0b80-\u0bff]/.test(b.ta), 'Figure caption bilingual check failed: ' + ctx);
    } else if (b.why) {
      assert(b.en && /[\u0b80-\u0bff]/.test(b.ta), 'Why title bilingual check failed: ' + ctx);
      walkBlocks(b.blocks, ctx + ' > why', bucket);
    } else {
      checkTextNode(b, ctx);
      bucket.push(...(b.slots || []));
    }
  }
}

for (const [group, entries] of Object.entries(book)) {
  for (const item of entries) {
    const route = '#library-2/' + group + '/' + item.id;
    assert(!destinations.has(route), 'Duplicate route: ' + route);
    destinations.add(route);
    assert(item.en && /[\u0b80-\u0bff]/.test(item.ta), 'Entry title bilingual check failed: ' + route);
    assert(item.ref && item.ref.en && /[\u0b80-\u0bff]/.test(item.ref.ta), 'Missing ref in ' + route);
    const check = item.check;
    assert(check && check.en && /[\u0b80-\u0bff]/.test(check.ta), 'Missing prediction: ' + route);
    checkTextNode(check.explanation, route + ' prediction');
    const [relatedGroup, relatedId] = check.related.split('/');
    assert(book[relatedGroup].some(other => other.id === relatedId && other !== item),
      'Invalid related reading: ' + route);
    const exprs = [];
    if (group === 'theorems') {
      assert(item.kind && item.kind.en && /[\u0b80-\u0bff]/.test(item.kind.ta), 'Missing classification in ' + route);
      assert(!/\bTheorem\s+2\.\d/i.test(item.kind.en + ' ' + item.en), 'Invented theorem number in ' + route);
      assert(item.statement.length > 0 && item.examProof.length > 0 && item.guruProof.length >= 4, 'Incomplete theorem sections in ' + route);
      walkBlocks(item.statement, route + ' statement', exprs);
      if (item.insight) {
        assert(item.insight.en && /[\u0b80-\u0bff]/.test(item.insight.ta), 'Missing bilingual insight heading: ' + route);
        walkBlocks(item.insight.blocks, route + ' insight', exprs);
      }
      walkBlocks(item.examProof, route + ' examProof', exprs);
      for (const part of item.guruProof) {
        assert(part.en && /[\u0b80-\u0bff]/.test(part.ta), 'GURU part title bilingual failed: ' + route);
        walkBlocks(part.blocks, route + ' guru:' + part.en, exprs);
      }
      assert(item.helps, 'Missing Where it helps in ' + route);
      checkTextNode(item.helps, route + ' helps');
    } else {
      for (const sec of item.sections) {
        assert(sec.en && /[\u0b80-\u0bff]/.test(sec.ta), 'Section heading bilingual failed: ' + route);
        walkBlocks(sec.blocks, route + ' ' + sec.en, exprs);
      }
    }
    for (const ref of (item.links || [])) {
      assert(ch2QuestionIds.has(ref.id), `Broken non-invasive link ${ref.id} in ${route}`);
      assert(ref.en && /[\u0b80-\u0bff]/.test(ref.ta), 'Link label bilingual failed: ' + route);
    }
    expressionsByRoute.set(route, exprs.join('\n'));
  }
}

assert.equal(destinations.size, 32);
for (const row of rows) {
  // A comma in an unquoted title shifts every page reference and the route.
  const fields = row.match(/"(?:[^"]|"")*"|[^,"]+/g);
  assert.equal(fields.length, 12, row);
  assert.equal(fields[3], 'TN XII Maths I 2025');
  for (const col of [4,6]) {
    assert.match(fields[col], /^\d+(?:[- &]+\d+)*$/);
    assert.equal(fields[col+1], fields[col].replace(/\d+/g, n => Number(n)+8), row);
  }
  assert(destinations.has(fields[8]), 'Ledger route not found in ChapterTwoBook: ' + row);
}

// 3. Spot-check key mathematical conditions & formulas
const checks = {
  '#library-2/definitions/rectangular-form': ['z=x+iy', 'x,y\\in\\mathbb{R}'],
  '#library-2/definitions/polar-form': ['r(\\cos\\theta+i\\sin\\theta)', 'z\\ne0'],
  '#library-2/definitions/argument': ['-\\pi<\\operatorname{Arg}(z)\\le\\pi', '2n\\pi'],
  '#library-2/formulas/square-root': ['\\dfrac{|z|+a}{2}', '\\dfrac{b}{|b|}', 'b\\ne 0'],
  '#library-2/formulas/principal-argument': ['\\pi-\\alpha', '\\alpha-\\pi', '-\\alpha'],
  '#library-2/formulas/de-moivre-powers': ['\\cos n\\theta+i\\sin n\\theta', 'i(\\cos\\theta-i\\sin\\theta)'],
  '#library-2/formulas/roots-and-unity': ['\\dfrac{\\theta+2k\\pi}{n}', '(-1)^{n-1}'],
  '#library-2/theorems/triangle-inequality': ['|z_1+z_2|\\le |z_1|+|z_2|', '|z_1-z_2|\\ge'],
  '#library-2/theorems/de-moivre': ['\\cos n\\theta+i\\sin n\\theta', 'n=-m']
};
for (const [route, tokens] of Object.entries(checks)) {
  const joined = expressionsByRoute.get(route).replace(/&/g, '');
  for (const tok of tokens) {
    assert(joined.includes(tok), `${route} missing required token: ${tok}`);
  }
}

// 4. Check the authored expressions, including proof panels. A changed sign or
// coefficient must fail even when the resulting TeX is perfectly valid.
const raw = String.raw;
function expressions(group, id) {
  return expressionsByRoute.get('#library-2/' + group + '/' + id).split('\n');
}
const formula = id => expressions('formulas', id);
const theorem = id => expressions('theorems', id);
// EUREKA 06–08: original teaching examples, equal lengths and equality conditions.
assert(expressions('definitions','conjugate').includes(raw`\begin{aligned}\overline{3+4i}&=3-4i\\-(3+4i)&=-3-4i\end{aligned}`));
assert(expressions('definitions','modulus').includes(raw`\begin{aligned}|3+4i|=|-3+4i|&=5\\|3-4i|=|-3-4i|&=5\end{aligned}`));
assert(expressions('definitions','modulus').includes('|z|=5'));
assert(expressions('definitions','modulus').includes('|z|^2=25'));
assert(theorem('triangle-inequality').includes(raw`\begin{aligned}|3+4i|&=5<3+4\\|(3+4i)-3|&=4>5-3\end{aligned}`));
assert(theorem('triangle-inequality').includes('z_1=tz_2'));
assert(theorem('triangle-inequality').includes('z_1=-tz_2'));
assert(theorem('triangle-inequality').filter(s=>s==='t>0').length >= 2);
for (const x of [-3,3]) for (const y of [-4,4]) assert.equal(Math.hypot(x,y),5);
for (const t of [.25,1,2,5]) for (const [x,y] of [[0,3],[3,0],[3,4],[-3,4]]) {
  const r=Math.hypot(x,y), s=t*r;
  assert(Math.abs(Math.hypot((1+t)*x,(1+t)*y)-(r+s))<1e-10);
  assert(Math.abs(Math.hypot((1-t)*x,(1-t)*y)-Math.abs(r-s))<1e-10);
}
assert.equal(Math.hypot(3,4),5); assert(5<3+4); assert(4>5-3);
for (const [route, text] of expressionsByRoute) {
  assert.doesNotMatch(text, /\\text\{[^}]*[a-zA-Z]/, 'Prose in shared math ' + route);
  assert.doesNotMatch(text, /\\sqrt\{[^{}]+\}\s*=\s*\\pm/, 'Ambiguous principal root ' + route);
}
for (const entry of [...book.definitions, ...book.formulas]) {
  assert(entry.sections[0].blocks[0].tex, entry.id + ' should start with mathematics');
}
for (const entry of book.formulas) {
  assert(entry.sections.some(s => s.en === 'Quick application' && s.blocks[0].slots.length));
  assert(entry.sections.some(s => s.blocks.some(b => b.why)));
}

const near = (x,y) => assert(Math.abs(x-y) < 1e-9, x + ' differs from ' + y);
const square = formula('square-root');
const principal = square.find(s => s.startsWith(raw`\sqrt{z}=`));
const solutions = raw`w^2=z\iff w=\pm\sqrt{z}`;
assert(square.includes(solutions));
const derivation = book.theorems.find(t => t.id === 'square-root-derivation');
for (const panel of [derivation.statement, derivation.examProof, derivation.guruProof.at(-1).blocks]) {
  assert.deepEqual(panel.filter(b => b.tex).slice(-2).map(b => b.tex), [principal, solutions]);
}
// Read both radicands and the relative sign from the displayed equation.
const parts = principal.match(/^\\sqrt\{z\}=\\sqrt\{\\dfrac\{\|z\|([+-])a\}\{(\d+)\}\}([+-])i\\,\\dfrac\{b\}\{\|b\|\}\\sqrt\{\\dfrac\{\|z\|([+-])a\}\{(\d+)\}\}$/);
assert(parts, principal);
const sign = op => op === '+' ? 1 : -1;
for (const a of [-5,0,3]) for (const b of [-4,-1,1,4]) {
  const r = Math.hypot(a,b);
  const x = Math.sqrt((r + sign(parts[1])*a)/Number(parts[2]));
  const y = sign(parts[3])*Math.sign(b)*Math.sqrt((r + sign(parts[4])*a)/Number(parts[5]));
  assert(x>0);
  for (const s of [-1,1]) {
    near((s*x)**2-(s*y)**2,a);
    near(2*(s*x)*(s*y),b);
  }
}
const realAxis = square.find(s => s.includes('a>0'));
for (const line of [raw`a>0 &: \sqrt{z}=\sqrt a,\quad w=\pm\sqrt a`,
  raw`a<0 &: \sqrt{z}=i\sqrt{-a},\quad w=\pm i\sqrt{-a}`,raw`a=0 &: \sqrt{z}=0,\quad w=0`]) {
  assert(realAxis.includes(line));
}
const angles = formula('principal-argument');
const laws = angles.find(s => s.includes(raw`\pmod{2\pi}`));
for (const law of [raw`(z_1z_2)&\equiv\operatorname{Arg} z_1+\operatorname{Arg} z_2`,
  raw`\dfrac{z_1}{z_2}\right)&\equiv\operatorname{Arg} z_1-\operatorname{Arg} z_2`,
  raw`(z^n)&\equiv n\operatorname{Arg} z`]) assert(laws.includes(law));
assert(angles.includes(raw`z_1,z_2,z\ne0,\quad n\in\mathbb Z`));
assert(angles.includes(raw`(-\pi,\pi]`));
for (const [i,op] of [[2,'+'],[3,'-']]) {
  const rule = raw`\equiv\theta_1` + op + raw`\theta_2\pmod{2\pi}`;
  assert(theorem('polar-property-'+i).filter(s => s.includes(rule)).length >= 3);
}
const example = angles.find(s => /^i\^\{/.test(s));
const exponent = Number(example.match(/\d+/)[0]);
const turn = Number(angles[angles.indexOf(example)+3].match(/\d+/)[0]);
assert.equal(angles[angles.indexOf(example)+1],raw`\dfrac{` + exponent + raw`\pi}{2}`);
assert.equal(turn%2,0);
assert.equal(exponent/2-turn,-0.5);
assert.equal(angles[angles.indexOf(example)+2],raw`-\dfrac{\pi}{2}`);
for (const id of ['conjugation','modulus']) {
  assert(formula(id).some(s => s.includes(raw`n\in\mathbb{Z},\ z\ne0\ \lor\ n>0`)));
}
assert(formula('complex-arithmetic').includes(raw`m,n\in\mathbb Z,\quad z,z_1,z_2\ne0`));
for (const id of ['complex-arithmetic','de-moivre-powers']) {
  for (const x of ['0^0',id === 'complex-arithmetic' ? 'n<0' : 'n>0']) assert(formula(id).includes(x));
}
const roots = formula('roots-and-unity');
const unity = expressions('definitions','roots-of-unity');
for (const list of [roots,unity]) {
  assert(list.includes(raw`n=1:\ \omega=1\qquad n=2:\ \omega=-1`));
  assert(list.some(s => s.includes(raw`\omega=e^{\frac{2\pi i}{n}}`)));
}
assert(unity.includes(raw`n\ge3`));
const unityProof = theorem('nth-roots-and-unity');
assert(unityProof.some(s => s.includes(raw`\begin{cases}1& n=1\\0& n\ge2\end{cases}`)));
assert(unityProof.some(s => s.includes(raw`w_j=w_k\iff n\mid(j-k)`)));
assert(unityProof.includes(raw`w^n=0\iff w=0`));
assert(theorem('de-moivre').filter(s => s.includes(raw`\gcd(|p|,q)=1`)).length >= 2);
const nth = roots.find(s => s.startsWith('w_k='));
const index = raw`k=0,1,\ldots,n-1`;
for (const list of [roots,unityProof]) {
  assert(list.includes(nth) && list.includes(index));
  assert(list.includes('z=0') && list.includes('w=0'));
  assert(list.some(s => s.includes(raw`\prod_{k=0}^{n-1}\omega^k`) && s.includes('(-1)^{n-1}')));
}
assert(roots.includes(raw`\sum_{k=0}^{n-1}\omega^k=0\quad (n\ge 2)`));
const step = nth.match(/^w_k=\\sqrt\[n\]\{r\}\\left\(\\cos\\dfrac\{\\theta\+(\d+)k\\pi\}\{n\}\+i\\sin\\dfrac\{\\theta\+\1k\\pi\}\{n\}\\right\)$/);
assert(step, nth);
const multiply = ([a,b],[c,d]) => [a*c-b*d,a*d+b*c];
for (const n of [1,2,3,4,5,8,11]) {
  for (const [r,theta] of [[1,0],[2,-1.4],[9,Math.PI]]) {
    const points = Array.from({length:n}, (_,k) => {
      const phi = (theta + Number(step[1])*k*Math.PI)/n;
      const w = [Math.cos(phi)*r**(1/n),Math.sin(phi)*r**(1/n)];
      const [x,y] = Array(n).fill(w).reduce(multiply);
      near(x,r*Math.cos(theta));
      near(y,r*Math.sin(theta));
      return w;
    });
    assert.equal(new Set(points.map(p => p.map(x => Math.round(x*1e8)).join())).size,n);
    if (r === 1) {
      const [x,y] = points.reduce(multiply);
      near(x,(-1)**(n-1)); near(y,0);
      near(points.reduce((s,p) => s+p[0],0),n===1 ? 1 : 0);
      near(points.reduce((s,p) => s+p[1],0),0);
    }
  }
}

// Exercise the displayed cycle, including the negative row. Compute each
// power by independent quarter-turns instead of using the remainder rule.
const unit = expressions('definitions','imaginary-unit');
const powers = formula('powers-of-i');
assert(unit.includes(raw`i^2=-1,\qquad i=\sqrt{-1}`));
assert(unit.includes(raw`x^2=-1\iff x=\pm i`));
assert(unit.includes(raw`i^n=(i^4)^q i^k=i^k`));
assert(powers.includes(raw`n=4q+k,\quad q,k\in\mathbb Z,\quad 0\le k<4`));
assert(powers.includes(raw`i^n=i^{4q+k}=i^k`));
assert(powers.some(s => s.includes(raw`i^{-m}=\dfrac{1}{i^m}`)));
const quarterTurns = n => {
  let x = 1, y = 0;
  for (let j = 0; j < Math.abs(n); j++) [x,y] = n < 0 ? [y,-x] : [-y,x];
  return x ? String(x) : y === 1 ? 'i' : '-i';
};
const table = powers.find(s => s.startsWith(raw`\begin{aligned}i^0`));
assert(table, 'Missing signed power table');
const cells = [...table.matchAll(/i\^\{?(-?\d+)\}?&=(-?[1i])/g)];
assert.deepEqual(cells.map(m => +m[1]), [0,1,2,3,-4,-3,-2,-1]);
for (const [,n,value] of cells) assert.equal(value, quarterTurns(+n));
for (let n = -100; n <= 100; n++) {
  const q = Math.floor(n/4), k = n-4*q;
  assert.equal(cells[k][2], quarterTurns(n));
}
const examples = unit.find(s => s.startsWith(raw`\begin{aligned}7`));
assert(examples, 'Missing quotient and remainder examples');
const reductions = [...examples.matchAll(/(-?\d+)&=4\((-?\d+)\)\+(\d+) & i\^\{?(-?\d+)\}?&=i\^(\d+)=(-?[1i])/g)];
assert.equal(reductions.length, 2);
for (const [,n,q,k,exponent,remainder,value] of reductions) {
  assert.equal(+n, 4*q + Number(k));
  assert(+k >= 0 && +k < 4);
  assert.equal(exponent,n);
  assert.equal(remainder,k);
  assert.equal(value,quarterTurns(+n));
}
assert(unit.includes('90^\\circ') && unit.includes('(-y,x)'));
assert(unit.includes('i(x+iy)=ix+i^2y=-y+ix'));
const cycle = unit.find(s => s.includes(raw`\begin{array}`));
assert(cycle, 'Missing rotation cycle');
assert.deepEqual(cycle.split(/\\\\(?:\[[^\]]+\])?/).map(row =>
  row.replace(/\\begin\{array\}\{ccccc\}|\\end\{array\}/g,'').split('&').filter(Boolean)),
  [['i'],[raw`\swarrow`,raw`\nwarrow`],['-1','0','1'],[raw`\searrow`,raw`\nearrow`],['-i']]);
assert(powers.some(s => s.includes(raw`\sqrt{-1}\sqrt{-1}&=i^2=-1\\\sqrt{(-1)(-1)}&=\sqrt{1}=1`)));
assert.deepEqual(expressions('definitions','roots-of-unity').filter(s => s.startsWith('k=')), [index]);
for (const t of book.theorems) assert(t.helps.slots.length, 'Missing application for ' + t.id);
// Check both extremal points and both signed roots in the applications.
const application = id => book.theorems.find(t => t.id === id).helps.slots;
const [length,,centre,bounds,closest,farthest] = application('triangle-inequality');
const rhs = expr => Number(expr.split('=').at(-1));
const radius = rhs(length);
const lower = Math.abs(radius-centre), upper = radius+Number(centre);
assert.equal(bounds, lower+raw`\le |z-`+centre+raw`|\le`+upper);
for (const [point,d] of [[closest,lower],[farthest,upper]]) {
  near(Math.abs(rhs(point)),radius);
  near(Math.abs(rhs(point)-centre),d);
}
const [equation,product,first,second,target] = application('square-root-derivation');
assert.equal(equation, 'w^2='+target);
assert.notEqual(first,second);
for (const root of [first,second]) {
  const [,a,b] = root.match(/^(-?\d+)([+-])i$/);
  const [x,y] = multiply([Number(a),sign(b)],[Number(a),sign(b)]);
  assert.equal(target, x+(y>0?'+':'')+y+'i');
  assert.equal(rhs(product), y);
}
console.log('PASS principal i, integer powers from -100 to 100, signed division, rotation and radical counterexample');

console.log('PASS authored branch conventions, signed roots, argument laws, exponent domains and indexed root reconstruction');

console.log(`PASS ${rows.length} ledger rows, 30/30 book-back summary entries, 10 definitions (incl. D2.1–D2.6), 10 formula sets, 12 theorems/properties (Exam + GURU), KaTeX, bilingual slots, and verified links to 148 baseline Ch2 problems`);

// Independent checks use Cartesian multiplication, including for polar operations.
// Absolute 1e-10 near zero, relative 1e-10 at larger scales. Tiny sign-sensitive
// components are also checked relative to their own magnitude below.
async function discoveryChecks() {
  const {squareRoots, argument, rectangular, combine, power, roots, targetLength} = await import('./discovery-labs.js');
  // Independently enumerate perfect powers in the target slider domain.
  for (let n = 1; n <= 12; n++) {
    for (let r = 1; r <= 9; r++) {
      const label = targetLength(r,n);
      const exact = Array.from({length:9}, (_,i) => i+1).find(k => k ** n === r);
      katex.renderToString(label, {throwOnError:true, trust:false});
      if (exact) assert.equal(label, n === 1 ? raw`|w|=${r}` : raw`|w|=\sqrt[${n}]{${r}}=${exact}`);
      else {
        const [root, decimal] = label.split(raw`\approx `);
        assert.equal(root, raw`|w|=\sqrt[${n}]{${r}}`);
        assert.ok(Math.abs(Number(decimal)-Math.pow(r,1/n)) <= 0.00005);
      }
    }
  }
  let checks = 0;
  const near = (a,b) => {
    checks++;
    assert.ok(Math.abs(a-b) <= 1e-10*Math.max(1,Math.abs(b)), a+' vs '+b);
  };
  const same = ([x,y],[a,b]) => { near(x,a); near(y,b); };
  const times = ([a,b],[x,y]) => [a*x-b*y,a*y+b*x];
  const raised = (z,n) => Array.from({length:n}).reduce(w => times(w,z),[1,0]);
  const pi = Math.PI;
  for (const a of [-100,-9,-3,0,3,9,100]) for (const b of [-4,-1e-16,0,1e-16,4]) {
    const solutions = squareRoots(a,b);
    assert.equal(solutions.length,a || b ? 2 : 1);
    const [x,y] = solutions[0];
    assert.ok(x > 0 || (x === 0 && y >= 0));
    if (b) near(2*x*y/b,1);
    if (solutions.length === 2) same(solutions[1],[-x,-y]);
    for (const w of solutions) same(times(w,w),[a,b]);
  }
  assert.deepEqual(squareRoots(5,12),[[3,2],[-3,-2]]);
  assert.equal(argument(0,0),null);
  assert.ok(Object.is(argument(1,-0),0));
  assert.equal(argument(-1,-0),pi);
  assert.ok(argument(-1,-1e-9)<0 && argument(-1,1e-9)>0);
  for (const [x,y,k] of [[1,0,0],[1,1,1],[0,1,2],[-1,1,3],[-1,0,4],[-1,-1,-3],[0,-1,-2],[1,-1,-1]]) {
    near(argument(x,y),k*pi/4);
  }
  near(argument(-Math.sqrt(3),-1),-5*pi/6);
  same(rectangular(2,2*pi/3),[-1,Math.sqrt(3)]);
  for (let j=-12;j<=12;j++) for (const r of [0,.5,2,5]) {
    const t = j*pi/12, z = rectangular(r,t);
    near(Math.hypot(...z),r);
    if (r) same(rectangular(r,argument(...z)),z);
    for (const s of [0,1,2,5]) {
      const phi = pi/6, u = rectangular(s,phi);
      const product = combine(r,t,s,phi), quotient = combine(r,t,s,phi,true);
      if (!r || !s) assert.deepEqual(product,[0,null]);
      same(rectangular(...product),times(z,u));
      if (!s) assert.equal(quotient,null);
      else {
        if (!r) assert.deepEqual(quotient,[0,null]);
        same(times(rectangular(...quotient),u),z);
      }
    }
  }
  for (let n=-4;n<=8;n++) {
    const [a,b,d] = power(n);
    same([a/d,b/d],raised(n<0 ? [.5,-.5] : [1,1],Math.abs(n)));
    near(Math.hypot(a,b)/d,Math.SQRT2**n);
  }
  assert.deepEqual(power(-1),[1,-1,2]);
  assert.equal(power(4)[0],-4);
  assert.equal(power(8)[0],16);
  for (let n=1;n<=12;n++) {
    assert.deepEqual(roots(0,0,n),[[0,0]]);
    for (const [r,t] of [[1,0],[8,pi],[.2,-1.37],[47,2.19]]) {
      const points = roots(r,t,n), shifted = roots(r,t+2*pi,n);
      assert.equal(points.length,n);
      points.forEach((w,k) => {
        same(raised(w,n),rectangular(r,t));
        same(shifted[k],points[(k+1)%n]);
        for (const [a,b] of points.slice(0,k)) assert.ok(Math.hypot(a-w[0],b-w[1])>1e-8);
      });
      same(points.reduce(times,[1,0]),rectangular(r*(-1)**(n-1),t));
      same(points.reduce(([a,b],[x,y]) => [x+a,y+b],[0,0]),n===1 ? rectangular(r,t) : [0,0]);
    }
  }
  roots(8,pi,3).forEach((z,k) => same(z,[[1,Math.sqrt(3)],[-2,0],[1,-Math.sqrt(3)]][k]));
  console.log('PASS GOLD discovery arithmetic:', checks, 'numeric comparisons and five challenges');
}
discoveryChecks().catch(error => { console.error(error); process.exitCode = 1; });
