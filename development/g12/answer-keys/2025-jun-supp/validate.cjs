'use strict';
// Validation passes 1 and 3 (completeness + exam consistency); pass 2 is verify.py (symbolic recomputation).
const assert = require('assert');
const { part1, part2, part3 } = require('./content.cjs');
const { part4 } = require('./content4.cjs');
const sum = a => a.reduce((x, y) => x + y.m, 0);
// Pass 1: completeness
assert.deepEqual(part1.map(q => q.n), Array.from({ length: 20 }, (_, i) => i + 1));
assert.deepEqual(part2.map(q => q.n), Array.from({ length: 10 }, (_, i) => i + 21));
assert.deepEqual(part3.map(q => q.n), Array.from({ length: 10 }, (_, i) => i + 31));
assert.deepEqual(part4.map(q => q.n), [41, 42, 43, 44, 45, 46, 47]);
for (const q of part1) { assert('abcd'.includes(q.opt) && q.val && q.en && q.ta, 'MCQ ' + q.n); }
for (const q of [...part2, ...part3]) { assert.equal(sum(q.steps), q.marks, 'marks Q' + q.n); assert(q.qen && q.qta, 'Q' + q.n); for (const s of q.steps) assert(s.en && s.ta || (!s.en && !s.ta && s.tex) , 'bilingual step Q' + q.n); }
for (const q of part4) {
  assert.deepEqual(q.choice.map(c => c.label), ['a', 'b'], 'Q' + q.n + ' both alternatives');
  for (const c of q.choice) { assert.equal(sum(c.steps), 5, `marks Q${q.n}${c.label}`); assert(c.qen && c.qta); for (const s of c.steps) assert(s.en && s.ta, `bilingual Q${q.n}${c.label}`); }
}
// Pass 3: exam consistency
assert.equal(part2.filter(q => q.compulsory).map(q => q.n).join(), '30');
assert.equal(part3.filter(q => q.compulsory).map(q => q.n).join(), '40');
assert.equal(20 + 7 * 2 + 7 * 3 + 7 * 5, 90);
console.log('validate.cjs: completeness and marks checks passed (47 questions, 14 Part IV alternatives)');
console.log('MCQ_KEY=' + JSON.stringify(Object.fromEntries(part1.map(q => [q.n, q.opt]))));
