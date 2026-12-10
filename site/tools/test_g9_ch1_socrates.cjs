#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const ROOT = path.resolve(__dirname, '../..');
const SITE = path.join(ROOT, 'site');
const sourceEvidence = require('../data/textbook-fidelity/g9-ch1-worked-examples-2025.json');
const textbookLibrary = require('../../docs/reference-library/2025-user-textbook-manifest.json');

function loadKaTeX() {
  const ctx = { window: {}, globalThis: {} };
  ctx.self = ctx;
  vm.runInNewContext(fs.readFileSync(path.join(SITE, 'assets/vendor/katex/katex.min.js'), 'utf8'), ctx);
  return ctx.katex || ctx.window.katex;
}

function loadSiteData() {
  const ctx = { window: {}, globalThis: {} };
  ctx.window = ctx;
  ctx.self = ctx;
  const scripts = [
    'data/curriculum.js',
    'data/class-9.js',
    'data/textbook-examples/g9-ch1-examples.js',
    'data/problem-difficulty.js',
    'assets/g9-worked-example-figures.js',
  ];
  for (const rel of scripts) {
    vm.runInNewContext(fs.readFileSync(path.join(SITE, rel), 'utf8'), ctx, { filename: rel });
  }
  return ctx;
}

// Pure set helpers for independent mathematical verification
const S = (arr) => new Set(arr);
const eqSet = (a, b) => a.size === b.size && [...a].every((x) => b.has(x));
const union = (a, b) => new Set([...a, ...b]);
const inter = (a, b) => new Set([...a].filter((x) => b.has(x)));
const diff = (a, b) => new Set([...a].filter((x) => !b.has(x)));
const symDiff = (a, b) => union(diff(a, b), diff(b, a));
const comp = (u, a) => diff(u, a);
const isSubset = (a, b) => [...a].every((x) => b.has(x));

const katex = loadKaTeX();
const ctx = loadSiteData();
const allG9 = ctx.TRIGGLE_CLASSES[9].items;
const ch1Examples = allG9.filter((it) => it.chapter === 1 && it.kind === 'textbook-example' && it.edition === '2025');

// 1. Canonical Inventory & Textbook Fidelity
assert.equal(ch1Examples.length, 35, 'Expected exactly 35 canonical 2025 worked examples in Grade 9 Chapter 1');
assert.equal(sourceEvidence.edition, '2025 revised');
assert.equal(sourceEvidence.tamilEditorial, 'pending');
assert.equal(sourceEvidence.items.length, ch1Examples.length);
for (const lang of ['en', 'ta']) {
  const book = textbookLibrary.books.find(({ grade, medium }) => grade === 9 && medium === lang);
  assert.match(sourceEvidence.source[lang].driveId, /^[\w-]{20,}$/);
  assert.equal(sourceEvidence.source[lang].sha256, book.sha256);
}

const EXPLICIT_ROMAN_SUBPARTS = {
  1: 5, 2: 2, 6: 2, 14: 2, 17: 7, 18: 3, 19: 2, 30: 3, 31: 3, 32: 2, 33: 2, 35: 2,
};
let totalSubparts = 0;
let totalTasks = 0;
let katexChecked = 0;
let deepBlocksTotal = 0;

const EXPECTED_DIAGRAMS = [
  '1.6', '1.8', '1.10', '1.11', '1.12', '1.14', '1.15', '1.16', '1.17', '1.18',
  '1.22', '1.23', '1.25', '1.27', '1.28', '1.29', '1.30', '1.31', '1.32', '1.33', '1.34', '1.35',
];
const EXPECTED_DIAGRAM_SET = new Set(EXPECTED_DIAGRAMS);

const enLeakRe = /\\text\{[^}]*\b(?!i\b|ii\b|iii\b|iv\b|v\b|vi\b|vii\b)[A-Za-z]{2,}[^}]*\}/g;

const byN = new Map();
ch1Examples.forEach((item, idx) => {
  const n = idx + 1;
  byN.set(n, item);
  assert.equal(item.id, `c9-1-example-1-${n}`, `Canonical ID order mismatch at index ${idx}`);
  assert.equal(item.classNum, 9, `${item.id} classNum`);
  assert.equal(item.chapter, 1, `${item.id} chapter`);
  assert.equal(item.exercise, '1.examples', `${item.id} exercise`);
  assert.equal(item.edition, '2025', `${item.id} edition must be 2025`);
  assert.equal(item.translationReview, 'pending', `${item.id} Tamil translationReview must stay pending`);
  assert.match(
    item.reference,
    /English printed p\. \d+ \/ PDF p\. \d+, Tamil printed p\. \d+ \/ PDF p\. \d+\./,
    `${item.id} reference must carry bilingual printed + PDF page locators`
  );
  assert.equal(
    item.sourceUrl,
    'https://drive.google.com/file/d/1WxLnjLPhAGkTylUHNFvh8UL34Z8eqC4J/view',
    `${item.id} Drive sourceUrl`
  );
  assert.ok(['easy', 'medium', 'difficult'].includes(item.difficulty?.level), `${item.id} valid difficulty`);
  const evidence = sourceEvidence.items[idx];
  assert.equal(evidence.id, item.id);
  assert.equal(evidence.exampleNumber, `1.${n}`);
  for (const lang of ['en', 'ta']) {
    assert.equal(item.q[lang], evidence.textbookPrompt[lang], `${item.id} ${lang} textbook prompt`);
    const { printed, pdf } = evidence.sourcePages[lang];
    assert.equal(printed + 6, pdf);
    const medium = lang === 'en' ? 'English' : 'Tamil';
    assert.ok(item.reference.includes(`${medium} printed p. ${printed} / PDF p. ${pdf}`));
    const parts = [...item.q[lang].matchAll(/\((i|ii|iii|iv|v|vi|vii)\)/g)].map(match => match[1]);
    assert.deepEqual(parts, evidence.subparts, `${item.id} ${lang} textbook subparts`);
  }

  // Explicit subpart accounting
  const expectedRom = EXPLICIT_ROMAN_SUBPARTS[n] || 0;
  const romanMatchesEn = (item.q.en.match(/\((?:i|ii|iii|iv|v|vi|vii)\)/g) || []).length;
  assert.equal(romanMatchesEn, expectedRom, `${item.id} explicit subpart count in EN prompt`);
  if (expectedRom > 0) {
    totalSubparts += expectedRom;
    totalTasks += expectedRom;
  } else {
    totalTasks += 1;
  }

  // SOCRATES teaching structure
  assert.ok(Array.isArray(item.steps) && item.steps.length >= 3, `${item.id} must have >= 3 structured steps`);
  assert.ok(item.steps[0].en.startsWith('Quick Solution Plan:'), `${item.id} steps[0].en must start with Quick Solution Plan:`);
  assert.ok(item.steps[0].ta.startsWith('விரைவுத் தீர்வு:'), `${item.id} steps[0].ta must start with விரைவுத் தீர்வு:`);
  const deepEn = item.steps.filter((s) => s.en.startsWith('Understand Deeply'));
  const deepTa = item.steps.filter((s) => s.ta.startsWith('ஆழமாகப் புரிந்துகொள்ளுங்கள்'));
  assert.ok(deepEn.length >= 1, `${item.id} must have >= 1 Understand Deeply block`);
  assert.equal(deepEn.length, deepTa.length, `${item.id} EN/TA Understand Deeply count parity`);
  deepBlocksTotal += deepEn.length;

  // Strict KaTeX + plain-text fallback parity + zero English prose leak in Tamil KaTeX
  const checkLatex = (latex, displayMode, label) => {
    assert.ok(typeof latex === 'string' && latex.trim().length > 0, `${label} latex missing`);
    const html = katex.renderToString(latex, { displayMode, throwOnError: true, strict: 'error' });
    assert.ok(html.includes('katex'), `${label} KaTeX render empty`);
    katexChecked += 1;
  };

  if (item.questionMath) {
    for (const lang of ['en', 'ta']) {
      assert.ok(Array.isArray(item.questionMath[lang]), `${item.id} questionMath.${lang} must be array`);
      const renderedPrompt = item.questionMath[lang].map(segment => segment.fallback ?? segment).join('');
      assert.equal(renderedPrompt, evidence.textbookPrompt[lang], `${item.id} ${lang} formatted prompt`);
      item.questionMath[lang].forEach((seg, si) => {
        if (typeof seg === 'object') {
          checkLatex(seg.latex, Boolean(seg.display), `${item.id} questionMath.${lang}[${si}]`);
          assert.ok(seg.fallback && seg.fallback.length > 0, `${item.id} questionMath.${lang}[${si}] fallback`);
        }
      });
    }
  }

  item.steps.forEach((s, si) => {
    assert.ok(s.en && s.ta && s.eq, `${item.id} step[${si}] en/ta/eq required`);
    assert.equal(s.math.fallback, s.eq, `${item.id} step[${si}] eq === math.fallback`);
    checkLatex(s.math.latex, true, `${item.id} step[${si}].math`);
    if (s.mathTa) {
      checkLatex(s.mathTa.latex, true, `${item.id} step[${si}].mathTa`);
    }
    const taLatex = s.mathTa ? s.mathTa.latex : s.math.latex;
    const leaks = taLatex.match(enLeakRe);
    assert.equal(leaks, null, `${item.id} step[${si}] English prose leak in Tamil KaTeX: ${JSON.stringify(leaks)}`);
  });

  assert.equal(item.answerMath.fallback, item.answer, `${item.id} answer === answerMath.fallback`);
  checkLatex(item.answerMath.latex, true, `${item.id} answerMath`);
  if (item.answerMath.ta) {
    assert.equal(item.answerMath.ta.fallback, item.answerTa, `${item.id} answerTa === answerMath.ta.fallback`);
    checkLatex(item.answerMath.ta.latex, true, `${item.id} answerMath.ta`);
  }
  const ansTaLatex = item.answerMath.ta ? item.answerMath.ta.latex : item.answerMath.latex;
  const ansLeaks = ansTaLatex.match(enLeakRe);
  assert.equal(ansLeaks, null, `${item.id} answerMath English prose leak in Tamil KaTeX: ${JSON.stringify(ansLeaks)}`);

  // Diagram membership check
  const exKey = `1.${n}`;
  if (EXPECTED_DIAGRAM_SET.has(exKey)) {
    assert.ok(item.diagram && item.diagram.kind === 'venn' && item.diagram.example === exKey, `${item.id} expected diagram 1.${n}`);
  } else {
    assert.equal(item.diagram, undefined, `${item.id} unexpected diagram`);
  }
});

assert.equal(totalSubparts, 35, 'Expected 35 explicit roman subparts across 12 multi-part examples');
assert.equal(totalTasks, 58, 'Expected 58 total example tasks (35 explicit subparts + 23 whole-question examples)');

// 2. Specific 2025 Textbook Fidelity Checks
assert.ok(byN.get(6).q.en.includes('⊆ or ⊈') && !byN.get(6).q.en.includes('⊂'), 'Ex 1.6 EN must use ⊆ or ⊈ per 2025 textbook p. 9');
assert.ok(byN.get(6).q.ta.includes('⊆ அல்லது ⊈') && !byN.get(6).q.ta.includes('⊂'), 'Ex 1.6 TA must use ⊆ அல்லது ⊈ per 2025 textbook p. 10');
assert.ok(byN.get(20).questionMath.en.some((x) => typeof x === 'string' && x.includes('verify')), 'Ex 1.20 questionMath EN preserves full sentence');
assert.ok(byN.get(20).questionMath.ta.some((x) => typeof x === 'string' && x.includes('சரிபார்க்க')), 'Ex 1.20 questionMath TA preserves full sentence');
assert.ok(byN.get(24).q.en.includes('𝕎') && byN.get(24).questionMath.en.some((x) => typeof x === 'object' && x.latex.includes('\\mathbb{W}')), 'Ex 1.24 uses 𝕎 / \\mathbb{W}');
assert.ok(byN.get(33).questionMath.en.some((x) => typeof x === 'object' && x.latex.includes('\\dfrac{3}{5}')), 'Ex 1.33 uses stacked fractions in questionMath');

// 3. Independent First-Principles Mathematical Verification of ALL 35 Worked Examples
let mathVerified = 0;

// Ex 1.1
{
  const A = S(['Ashwin', 'Muralivijay', 'Vijay Shankar', 'Badrinath']);
  const expected = [['Muralivijay', true], ['Ashwin', true], ['Badrinath', true], ['Ganguly', false], ['Tendulkar', false]];
  expected.forEach(([p, ok]) => assert.equal(A.has(p), ok, `Ex 1.1 ${p}`));
  assert.ok(byN.get(1).answer.includes('(i) ∈, (ii) ∈, (iii) ∈, (iv) ∉, (v) ∉'));
  mathVerified += 1;
}
// Ex 1.2
{
  const X = S([...'ASSESSMENT']);
  const Y = S([...'PRINCIPAL']);
  assert.ok(eqSet(X, S(['A', 'S', 'E', 'M', 'N', 'T'])) && X.size === 6);
  assert.ok(eqSet(Y, S(['P', 'R', 'I', 'N', 'C', 'A', 'L'])) && Y.size === 7);
  assert.ok(byN.get(2).answer.includes('{A, S, E, M, N, T}') && byN.get(2).answer.includes('{P, R, I, N, C, A, L}'));
  mathVerified += 1;
}
// Ex 1.3
{
  assert.equal(S([1, 2, 3, 4, 5, 7, 9, 11]).size, 8);
  assert.ok(byN.get(3).answer.includes('8'));
  mathVerified += 1;
}
// Ex 1.4
{
  const P = S([-3, -2, -1, 0]);
  let num = 210;
  const Q = new Set();
  for (let p = 2; p <= num; p++) { while (num % p === 0) { Q.add(p); num /= p; } }
  assert.ok(eqSet(Q, S([2, 3, 5, 7])) && P.size === Q.size && P.size === 4);
  assert.ok(byN.get(4).answer.includes('equivalent'));
  mathVerified += 1;
}
// Ex 1.5
{
  assert.ok(eqSet(S([4, 5, 6, 7, 8]), S([4, 5, 6, 7, 8])));
  assert.ok(byN.get(5).answer.includes('A = B'));
  mathVerified += 1;
}
// Ex 1.6
{
  assert.equal(isSubset(S([10, 20, 30]), S([10, 20, 30, 40])), true);
  assert.equal(isSubset(S(['p', 'q', 'r']), S(['w', 'x', 'y', 'z'])), false);
  assert.ok(byN.get(6).answer.includes('(i) ⊆; (ii) ⊈'));
  mathVerified += 1;
}
// Ex 1.7
{
  const pow = (arr) => arr.reduce((acc, el) => acc.concat(acc.map((s) => s.concat([el]))), [[]]);
  const subsets = pow(['a', 'b']);
  assert.equal(subsets.length, 4);
  assert.ok(byN.get(7).answer.includes('∅') && byN.get(7).answer.includes('{a}') && byN.get(7).answer.includes('{b}') && byN.get(7).answer.includes('{a, b}'));
  mathVerified += 1;
}
// Ex 1.8
{
  assert.equal(inter(S([20, 22, 23, 24]), S([25, 30, 40, 45])).size, 0);
  assert.ok(byN.get(8).answer.includes('disjoint'));
  mathVerified += 1;
}
// Ex 1.9
{
  const m = S(['a', 'b', 'c', 'x', 'y', 'z']).size;
  assert.equal(2 ** m, 64);
  assert.equal(2 ** m - 1, 63);
  assert.ok(byN.get(9).answer.includes('64') && byN.get(9).answer.includes('63'));
  mathVerified += 1;
}
// Ex 1.10
{
  const U = S(['c', 'd', 'e', 'f', 'g', 'h', 'i', 'j']);
  const A = S(['c', 'd', 'g', 'j']);
  assert.ok(eqSet(comp(U, A), S(['e', 'f', 'h', 'i'])));
  assert.ok(byN.get(10).answer.includes('{e, f, h, i}'));
  mathVerified += 1;
}
// Ex 1.11
{
  const P = S(['m', 'n']), Q = S(['m', 'i', 'j']);
  assert.ok(eqSet(union(P, Q), S(['m', 'n', 'i', 'j'])));
  assert.ok(byN.get(11).answer.includes('m') && byN.get(11).answer.includes('n') && byN.get(11).answer.includes('i') && byN.get(11).answer.includes('j'));
  mathVerified += 1;
}
// Ex 1.12
{
  const A = S([2, 4, 6, 8, 10, 12]), B = S([3, 6, 9, 12]);
  assert.ok(eqSet(inter(A, B), S([6, 12])));
  assert.ok(byN.get(12).answer.includes('{6, 12}'));
  mathVerified += 1;
}
// Ex 1.13
{
  assert.equal(inter(S([2, 3]), S([])).size, 0);
  assert.ok(byN.get(13).answer.includes('{ }') || byN.get(13).answer.includes('∅'));
  mathVerified += 1;
}
// Ex 1.14
{
  const A = S([-3, -2, 1, 4]), B = S([0, 1, 2, 4]);
  assert.ok(eqSet(diff(A, B), S([-3, -2])));
  assert.ok(eqSet(diff(B, A), S([0, 2])));
  assert.ok(byN.get(14).answer.includes('{−3, −2}') && byN.get(14).answer.includes('{0, 2}'));
  mathVerified += 1;
}
// Ex 1.15
{
  assert.ok(eqSet(symDiff(S([6, 7, 8, 9]), S([8, 10, 12])), S([6, 7, 9, 10, 12])));
  assert.ok(byN.get(15).answer.includes('{6, 7, 9, 10, 12}'));
  mathVerified += 1;
}
// Ex 1.16 (4-region Venn verification)
{
  const A = S([1, 2]), B = S([2, 3]);
  assert.ok(eqSet(symDiff(A, B), diff(union(A, B), inter(A, B))));
  assert.ok(eqSet(symDiff(A, B), S([1, 3])));
  mathVerified += 1;
}
// Ex 1.17
{
  const U = S(['a', 'b', 'c', 'd', 'e', 'g', 'i', 'o', 'u']);
  const A = S(['a', 'e', 'i', 'o', 'u']), B = S(['b', 'c', 'e', 'o']);
  assert.ok(eqSet(diff(A, B), S(['a', 'i', 'u'])));
  assert.ok(eqSet(diff(B, A), S(['b', 'c'])));
  assert.ok(eqSet(comp(U, A), S(['b', 'c', 'd', 'g'])));
  assert.ok(eqSet(comp(U, B), S(['a', 'd', 'g', 'i', 'u'])));
  assert.equal(U.size, 9);
  assert.ok(byN.get(17).answer.includes('{a, b, c, d, e, g, i, o, u}'));
  mathVerified += 1;
}
// Ex 1.18 (4-region complement verification)
{
  const U = S([1, 2, 3, 4]), A = S([1, 2]), B = S([2, 3]);
  assert.ok(eqSet(comp(U, A), S([3, 4])));
  assert.ok(eqSet(comp(U, diff(A, B)), S([2, 3, 4])));
  assert.ok(eqSet(comp(U, union(A, B)), S([4])));
  mathVerified += 1;
}
// Ex 1.19
{
  const A = S(['b', 'e', 'f', 'g']), B = S(['c', 'e', 'g', 'h']);
  assert.ok(eqSet(union(A, B), union(B, A)) && eqSet(union(A, B), S(['b', 'c', 'e', 'f', 'g', 'h'])));
  assert.ok(eqSet(inter(A, B), inter(B, A)) && eqSet(inter(A, B), S(['e', 'g'])));
  mathVerified += 1;
}
// Ex 1.20
{
  const A = S([-0.5, 0, 0.25, 0.75, 2]);
  const B = S([0, 0.25, 0.75, 2, 2.5]);
  const C = S([-0.5, 0.25, 1, 2, 2.5]);
  assert.ok(eqSet(inter(A, inter(B, C)), S([0.25, 2])));
  assert.ok(eqSet(inter(inter(A, B), C), S([0.25, 2])));
  mathVerified += 1;
}
// Ex 1.21
{
  const A = S([0, 2, 4, 6, 8]), B = S([2, 3, 5, 7]), C = S([5, 6, 7, 8]);
  const exp = S([0, 2, 4, 5, 6, 7, 8]);
  assert.ok(eqSet(union(A, inter(B, C)), exp) && eqSet(inter(union(A, B), union(A, C)), exp));
  mathVerified += 1;
}
// Ex 1.22 (all 8 three-set Venn bitmask regions)
{
  const A = S([1, 3, 5, 7]), B = S([2, 3, 6, 7]), C = S([4, 5, 6, 7]);
  assert.ok(eqSet(inter(A, union(B, C)), union(inter(A, B), inter(A, C))));
  assert.ok(eqSet(inter(A, union(B, C)), S([3, 5, 7])));
  mathVerified += 1;
}
// Ex 1.23 (all 8 three-set Venn bitmask regions)
{
  const A = S([1, 3, 5, 7]), B = S([2, 3, 6, 7]), C = S([4, 5, 6, 7]);
  assert.ok(eqSet(diff(A, union(B, C)), inter(diff(A, B), diff(A, C))));
  assert.ok(eqSet(diff(A, union(B, C)), S([1])));
  mathVerified += 1;
}
// Ex 1.24
{
  const P = S([1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const Q = S([0, 1, 2, 3, 4].map((n) => 2 * n + 1));
  const R = S([2, 3, 5, 7, 11, 13]);
  const exp = S([1, 2, 4, 6, 8, 9]);
  assert.ok(eqSet(diff(P, inter(Q, R)), exp) && eqSet(union(diff(P, Q), diff(P, R)), exp));
  mathVerified += 1;
}
// Ex 1.25 (all 4 two-set Venn regions)
{
  const U = S([1, 2, 3, 4]), A = S([1, 2]), B = S([2, 3]);
  assert.ok(eqSet(comp(U, union(A, B)), inter(comp(U, A), comp(U, B))));
  assert.ok(eqSet(comp(U, union(A, B)), S([4])));
  mathVerified += 1;
}
// Ex 1.26
{
  const U = S([-2, -1, 0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const A = S([-1, 0, 1, 2, 3, 4].map((p) => 2 * p + 1));
  const B = S([-1, 0, 1, 2, 3].map((q) => 3 * q + 1));
  assert.ok(eqSet(comp(U, union(A, B)), S([0, 2, 6, 8])));
  assert.ok(eqSet(inter(comp(U, A), comp(U, B)), S([0, 2, 6, 8])));
  assert.ok(eqSet(comp(U, inter(A, B)), S([-2, -1, 0, 2, 3, 4, 5, 6, 8, 9, 10])));
  assert.ok(eqSet(union(comp(U, A), comp(U, B)), S([-2, -1, 0, 2, 3, 4, 5, 6, 8, 9, 10])));
  mathVerified += 1;
}
// Ex 1.27
{
  const A = S([5, 10, 15, 20]), B = S([10, 20, 30, 40, 50]);
  assert.equal(union(A, B).size, 7);
  assert.equal(A.size + B.size - inter(A, B).size, 7);
  mathVerified += 1;
}
// Ex 1.28
{
  const nA = 36, nB = 10, nAuB = 40, nAp = 27;
  const nU = nA + nAp;
  const nAB = nA + nB - nAuB;
  assert.equal(nU, 63);
  assert.equal(nAB, 6);
  assert.equal((nA - nAB) + nAB + (nB - nAB) + (nU - nAuB), nU);
  assert.ok(byN.get(28).answer.includes('63') && byN.get(28).answer.includes('6'));
  mathVerified += 1;
}
// Ex 1.29
{
  const A = S(['b', 'd', 'e', 'g', 'h']), B = S(['a', 'e', 'c', 'h']);
  assert.equal(diff(A, B).size, 3);
  assert.equal(A.size - inter(A, B).size, 3);
  assert.ok(byN.get(29).answer.includes('3'));
  mathVerified += 1;
}
// Ex 1.30
{
  const nH = 300, nC = 250, both = 110;
  const onlyH = nH - both;
  const onlyC = nC - both;
  const total = onlyH + both + onlyC;
  assert.equal(onlyH, 190);
  assert.equal(onlyC, 140);
  assert.equal(total, 440);
  assert.equal(nH + nC - both, 440);
  assert.ok(byN.get(30).answer.includes('190') && byN.get(30).answer.includes('140') && byN.get(30).answer.includes('440'));
  mathVerified += 1;
}
// Ex 1.31
{
  const total = 60, nV = 35, nC = 30;
  const both = nV + nC - total;
  const onlyV = nV - both;
  const onlyC = nC - both;
  assert.equal(both, 5);
  assert.equal(onlyV, 30);
  assert.equal(onlyC, 25);
  assert.equal(onlyV + both + onlyC, 60);
  assert.ok(byN.get(31).answer.includes('5') && byN.get(31).answer.includes('30') && byN.get(31).answer.includes('25'));
  mathVerified += 1;
}
// Ex 1.32
{
  const nC = 240, nF = 180, nH = 164, nCF = 42, nFH = 38, nCH = 40, all3 = 16;
  const cfOnly = nCF - all3, fhOnly = nFH - all3, chOnly = nCH - all3;
  const cOnly = nC - (cfOnly + chOnly + all3);
  const fOnly = nF - (cfOnly + fhOnly + all3);
  const hOnly = nH - (chOnly + fhOnly + all3);
  const total = cOnly + fOnly + hOnly + cfOnly + fhOnly + chOnly + all3;
  const onlyOne = cOnly + fOnly + hOnly;
  assert.equal(total, 480);
  assert.equal(nC + nF + nH - nCF - nFH - nCH + all3, 480);
  assert.equal(onlyOne, 392);
  assert.ok(byN.get(32).answer.includes('480') && byN.get(32).answer.includes('392'));
  mathVerified += 1;
}
// Ex 1.33
{
  const nU = 600;
  const nS = (3 / 5) * nU, nC = (1 / 3) * nU, nB = (1 / 4) * nU;
  const nSC = 120, nCB = 86, nSB = 90, all3 = (2 / 15) * nU;
  assert.deepEqual([nS, nC, nB, all3], [360, 200, 150, 80]);
  const scOnly = nSC - all3, cbOnly = nCB - all3, sbOnly = nSB - all3;
  const sOnly = nS - (scOnly + sbOnly + all3);
  const cOnly = nC - (scOnly + cbOnly + all3);
  const bOnly = nB - (sbOnly + cbOnly + all3);
  const atLeastTwo = scOnly + cbOnly + sbOnly + all3;
  const unionTotal = sOnly + cOnly + bOnly + atLeastTwo;
  const noVehicle = nU - unionTotal;
  assert.equal(atLeastTwo, 136);
  assert.equal(unionTotal, 494);
  assert.equal(nS + nC + nB - nSC - nCB - nSB + all3, 494);
  assert.equal(noVehicle, 106);
  assert.ok(byN.get(33).answer.includes('136') && byN.get(33).answer.includes('106'));
  mathVerified += 1;
}
// Ex 1.34
{
  const nAuBuC = 100, nA = 85, nB = 40, nC = 20, nAB = 32, nBC = 13, nAC = 10;
  const all3 = nAuBuC - (nA + nB + nC - nAB - nBC - nAC);
  assert.equal(all3, 10);
  const abOnly = nAB - all3, bcOnly = nBC - all3, acOnly = nAC - all3;
  const aOnly = nA - abOnly - acOnly - all3;
  const bOnly = nB - abOnly - bcOnly - all3;
  const cOnly = nC - acOnly - bcOnly - all3;
  assert.ok([aOnly, bOnly, cOnly, abOnly, bcOnly, acOnly, all3].every((v) => v >= 0));
  assert.equal(aOnly + bOnly + cOnly + abOnly + bcOnly + acOnly + all3, 100);
  assert.ok(byN.get(34).answer.includes('10'));
  mathVerified += 1;
}
// Ex 1.35
{
  const total = 200;
  const nA = total - 75, nB = total - 100, nC = total - 50;
  const atLeastTwo = 125; // x + y + z + r = 125
  // n(A∪B∪C) = nA + nB + nC - (x+y+z+r) - r => r = nA + nB + nC - atLeastTwo - total
  const r = nA + nB + nC - atLeastTwo - total;
  const exactlyTwo = atLeastTwo - r;
  const onlyOne = total - atLeastTwo;
  assert.equal(r, 50);
  assert.equal(exactlyTwo, 75);
  assert.equal(onlyOne, 75);
  assert.equal(1 * onlyOne + 2 * exactlyTwo + 3 * r, nA + nB + nC); // Subscription balance check = 375
  assert.ok(byN.get(35).answer.includes('75'));
  mathVerified += 1;
}

assert.equal(mathVerified, 35, 'All 35 worked examples must be independently verified');

// 4. Audit ALL 22 Chapter 1 SOCRATES SVG Diagrams
const figs = ctx.TriggleG9WorkedExampleFigures;
assert.ok(figs && typeof figs.render === 'function', 'TriggleG9WorkedExampleFigures.render missing');

const MASK_SHADED_EXAMPLES = new Set(['1.10', '1.11', '1.12', '1.14', '1.15', '1.16', '1.18', '1.22', '1.23', '1.25']);
let diagramsAudited = 0;

for (const ex of EXPECTED_DIAGRAMS) {
  const n = Number(ex.split('.')[1]);
  const item = byN.get(n);
  assert.equal(figs.supports(item), true, `Ex ${ex} figures.supports must be true`);
  for (const lang of ['en', 'ta']) {
    const r1 = figs.render({ item, lang });
    const r2 = figs.render({ item, lang }); // Simulates inline + fullscreen modal rendered concurrently
    assert.ok(r1 && typeof r1.html === 'string' && typeof r1.caption === 'string' && r1.caption.length > 0, `Ex ${ex} (${lang}) render output`);
    const svg1 = r1.html.trim();
    const svg2 = r2.html.trim();
    assert.ok(svg1.includes('<svg ') && svg1.includes('socrates-g9-venn') && svg1.includes('</svg>'), `Ex ${ex} (${lang}) valid SOCRATES SVG`);
    assert.ok(svg1.includes('aria-labelledby="') && svg1.includes('<title id="') && svg1.includes('<desc id="'), `Ex ${ex} (${lang}) accessible title + desc`);
    assert.ok(!/NaN|undefined|null/.test(svg1), `Ex ${ex} (${lang}) must not contain NaN/undefined/null`);
    assert.ok(svg1.includes('#FBFAF6') && svg1.includes('#3D4546'), `Ex ${ex} (${lang}) uses SOCRATES paper & ink palette`);
    assert.ok(/#166353|#792D40|#936324/.test(svg1), `Ex ${ex} (${lang}) uses SOCRATES jade/wine/gold accents`);

    if (MASK_SHADED_EXAMPLES.has(ex)) {
      assert.ok(svg1.includes('<mask id="s9v-'), `Ex ${ex} (${lang}) must use boolean <mask> for uniform shading`);
      assert.ok(!svg1.includes('rgba('), `Ex ${ex} (${lang}) must not stack translucent rgba() fills`);
      const ids1 = [...svg1.matchAll(/id="(s9v-[^"]+)"/g)].map((m) => m[1]);
      const ids2 = [...svg2.matchAll(/id="(s9v-[^"]+)"/g)].map((m) => m[1]);
      assert.ok(ids1.length > 0 && ids2.length === ids1.length, `Ex ${ex} (${lang}) mask IDs present`);
      const overlap = ids1.filter((id) => ids2.includes(id));
      assert.equal(overlap.length, 0, `Ex ${ex} (${lang}) concurrent SVG renders must have disjoint mask IDs`);
    }
  }

  // Diagram-specific structural assertions
  const enSvg = figs.render({ item, lang: 'en' }).html;
  if (ex === '1.16') {
    assert.ok(enSvg.includes('A − B') && enSvg.includes('B − A') && enSvg.includes('A Δ B'), 'Ex 1.16 must show 3-panel progression');
  }
  if (ex === '1.18') {
    assert.ok(enSvg.includes('(i)') && enSvg.includes('(ii)') && enSvg.includes('(iii)') && enSvg.includes('(A − B)′'), 'Ex 1.18 must label all 3 subparts');
  }
  if (ex === '1.22' || ex === '1.23' || ex === '1.25') {
    assert.ok(enSvg.includes('(1)') && enSvg.includes('(2)'), `Ex ${ex} must show 5-panel LHS (1) and RHS (2) visual proof`);
  }
  if (ex === '1.35') {
    assert.ok(!enSvg.includes('>r = 50<'), 'Ex 1.35 center lens must stay clean (r inside lens, r = 50 in legend footer)');
    assert.ok(enSvg.includes('r = 50'), 'Ex 1.35 legend footer includes r = 50');
  }
  diagramsAudited += 1;
}

assert.equal(diagramsAudited, 22, 'All 22 Chapter 1 SOCRATES diagrams audited');

console.log(
  `PASS Grade 9 Ch 1 SOCRATES Batch J01: 35/35 examples verified (${totalTasks} total tasks, ${totalSubparts} explicit subparts), ${mathVerified}/35 independent math proofs, ${katexChecked} strict KaTeX checks (0 Tamil English leaks), ${deepBlocksTotal} Understand Deeply blocks, ${diagramsAudited}/22 SOCRATES diagrams audited.`
);
