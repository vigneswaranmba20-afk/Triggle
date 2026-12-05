'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const {
  cartesian, snap, sum, midpoint, rotate, stepped, inDomain
} = require('../assets/nexus-plane.js');
const models = require('../assets/nexus-plane.js');
const sandbox = {window:{TriggleNexus:models}};
vm.runInNewContext(fs.readFileSync(require.resolve('../assets/nexus-activities.js'),'utf8'), sandbox);
const activities = Object.values(sandbox.window.TriggleNexusActivities);
const numbers = point => Array.from(point, n => n || 0);

for (const range of [4,8]) {
  const c = cartesian(range);
  for (let x = -range; x <= range; x++) for (let y = -range; y <= range; y++) {
    assert.deepEqual(c.fromGraph(c.toGraph([x,y])),[x,y]);
    assert.equal(c.toGraph([x+1,y])[0]-c.toGraph([x,y])[0],c.scale);
    assert.equal(c.toGraph([x,y])[1]-c.toGraph([x,y+1])[1],c.scale);
  }
}
assert.deepEqual([-99,-3.5,-.49,0,.49,3.5,99].map(x => snap(x,4)),[-4,-4,0,0,0,4,4]);
assert.equal(stepped(-.62,{min:-1,max:1,step:.25}),-.5);
assert.equal(stepped(10,{min:0,max:2,step:.2}),2);
assert.equal(stepped(NaN,{min:0,max:2,step:.2}),null);
assert.equal(inDomain([NaN,1],8),false);
assert.equal(inDomain([0,1.5],8),false);
assert.deepEqual(midpoint([-4,1],[1,4]),[-1.5,2.5]);

const points = Array.from({length:81}, (_,i)=>[Math.floor(i/9)-4,i%9-4]);
const addition = activities.find(activity => activity.id === 'g12-argand-addition');
for (const a of points) {
  const opposite = a.map(n=>-n);
  assert.deepEqual(sum(a,opposite),[0,0]);
  assert.deepEqual(numbers(rotate(rotate(a),true)),a);
  for (const b of points) {
    const result = sum(a,b);
    assert.equal(inDomain(result,8),true);
    assert.deepEqual(result,[a[0]+b[0],a[1]+b[1]]);
    assert.deepEqual(sum(result,b.map(n=>-n)),a);
    assert.equal(addition.edges([a,b,result]).length,5);
  }
}
const expected = [[0,2],[-1,0],[2,-1],[-1,4],[-2,-3],[-1,2],[4,0],[-4,2]];
for (const [index,activity] of activities.entries()) {
  const result = activity.derive(...activity.inputs);
  assert.deepEqual(numbers(result),expected[index]);
  const formula = activity.formulas([...activity.inputs,result]);
  assert(formula.length && !formula.join(' ').match(/NaN|Infinity/),activity.id);
}
const slope = activities.find(activity => activity.id === 'g10-slope');
for (const b of [[0,3],[0,0]]) {
  assert(!slope.formulas([[0,0],b,[0,0]]).join('').includes('\\frac'));
  assert(slope.exploreNote([[0,0],b]));
}
console.log('PASS NEXUS equal-scale transforms, bounds, eight constructions and 6,561 exact addition/subtraction cases');
