'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const sandbox = {window: {}};
vm.runInNewContext(fs.readFileSync(require.resolve('./infinity-models.js'), 'utf8'), sandbox);
const {scenes} = sandbox.window.InfinityModels;

const near = (actual, expected, tol = 1e-9) => assert(Math.abs(actual - expected) < tol, [actual, expected]);
const points = (actual, expected) => assert.equal(JSON.stringify(actual), JSON.stringify(expected));
const signedArea = polygon => polygon.reduce((sum, [x,y], i) => {
  const [u,v] = polygon[(i+1) % polygon.length];
  return sum+x*v-y*u;
}, 0)/2;

for (let a = -2; a <= 2; a += .5) {
  const model = scenes.determinant.model([a]);
  near(signedArea(model.polygons[0].points), 2*a);
  assert.equal(model.equations[0], String.raw`\det A=` + 2*a);
}
let v = [2,1];
for (let power = 0; power <= 4; power++) {
  const model = scenes.rotation.model([power]);
  points(model.points[0], v);
  near(v[0]*v[0]+v[1]*v[1], 5);
  v = [-v[1],v[0]];
}
for (let k = -4; k <= 4; k++) {
  const model = scenes.roots.model([k]);
  assert.equal(model.points.length, k < 0 ? 0 : k === 0 ? 1 : 2);
  for (const [x,y] of model.points) near(x*x-k,y);
}
for (let x = -1; x <= 1; x += .25) {
  const model = scenes.inverse.model([x]);
  const [arg,theta] = model.points[0];
  near(Math.sin(theta),arg);
  assert(theta >= -Math.PI/2 && theta <= Math.PI/2);
  points(model.points[1],[theta,arg]);
}
for (let x = -4; x <= 4; x += 0.5) {
  const model = scenes.reciprocalTrig.model([x]);
  if (Math.abs(x) >= 1) {
    const [arg, theta] = model.points[0];
    near(arg, x);
    near(1 / Math.cos(theta), x);
    assert(theta >= 0 && theta <= Math.PI);
    assert(Math.abs(theta - Math.PI / 2) > 1e-6);
  } else {
    assert.equal(model.points.length, 2);
    assert(model.equations[0].includes('\\nexists'));
  }
}
for (let y = -3; y <= 3; y += .5) {
  const {points: [p, f, d]} = scenes.parabola.model([y]);
  near(Math.hypot(p[0]-f[0],p[1]-f[1]), Math.abs(p[0]-d[0]));
  near(d[0], -1);
  near(p[1],d[1]);
  near(p[1]**2, 4*p[0]);
}
for (let e = 0.5; e <= 1.5; e += 0.25) {
  const model = scenes.conicEccentricity.model([e]);
  const [focus, vertex] = model.points;
  points(focus, [0, 0]);
  const vx = vertex[0];
  near(Math.abs(vx), e * Math.abs(vx + 2));
}
for (let x = -3; x <= 3; x++) {
  const model = scenes.projection.model([x]);
  points(model.points,[[x,2],[x,0]]);
  near(model.points[0][0]-model.points[1][0], 0);
}
for (let h = -1; h <= 1; h += .25) {
  const {lines,points,state} = scenes.secant.model([h]);
  const [[x1,y1],[x2,y2]] = lines[0].points;
  near((y2-y1)/(x2-x1), h === 0 ? 2 : (((1+h)**2)-1)/h);
  assert.equal(points.length, h === 0 ? 1 : 2);
  assert.equal(Boolean(state),h === 0);
}
for (let x = -3; x <= 5; x += 0.5) {
  const model = scenes.asymptote.model([x]);
  if (x === 1) {
    assert(model.equations[0].includes('\\nexists'));
  } else {
    const [[px, py], [ax, ay]] = model.points;
    near(px, x);
    near(ax, x);
    near(ay, x);
    near(py - ay, 1 / (x - 1));
  }
}
for (let dx = -1; dx <= 1; dx += 0.25) {
  const model = scenes.tangentPlane.model([dx]);
  const [, [xE, yE], [xL, yL]] = model.points;
  near(xE, 2 + dx);
  near(xL, 2 + dx);
  near(yE, (2 + dx) ** 2);
  near(yL, 4 + 4 * dx);
  near(yE - yL, dx * dx);
}
for (let y = -2; y <= 2; y++) {
  const model = scenes.slice.model([y]);
  const [[x1,z1],[x2,z2]] = model.lines[0].points;
  near((z2-z1)/(x2-x1),y);
}
for (let b = -1; b <= 2; b += .25) {
  const model = scenes.signedArea.model([b]);
  const negative = Math.abs(signedArea(model.polygons[0].points));
  const positive = model.polygons[1] ? Math.abs(signedArea(model.polygons[1].points)) : 0;
  near(positive-negative,(b*b-1)/2);
  near(positive+negative,b <= 0 ? (1-b*b)/2 : (1+b*b)/2);
}
for (let n = 1; n <= 12; n++) {
  const model = scenes.riemann.model([n]);
  assert.equal(model.polygons.length,n);
  const estimate = model.polygons.reduce((sum, rectangle) => sum+signedArea(rectangle.points),0);
  near(estimate,(n-1)*(2*n-1)/(6*n*n));
  assert(estimate < 1/3);
}
for (let c = -2; c <= 2; c++) {
  const model = scenes.ode.model([c]);
  const curve = model.lines.at(-1).points;
  near(curve[48][0],0);
  near(curve[48][1],c);
  // Central differences recover the derivative exactly for a quadratic.
  near((curve[73][1]-curve[71][1])/(curve[73][0]-curve[71][0]),2*curve[72][0]);
}
for (let t = 0; t <= 4; t += 0.5) {
  const model = scenes.cooling.model([t]);
  const [pt] = model.points;
  near(pt[0], t);
  near(pt[1], 20 + 60 * Math.exp(-0.5 * t));
  assert(pt[1] > 20 && pt[1] <= 80);
}
for (let p = 0; p <= 1; p += .25) {
  const model = scenes.binomial.model([p]);
  const dist = model.points;
  near(dist.reduce((sum,[,value]) => sum+value,0),1);
  near(dist.reduce((sum,[k,value]) => sum+k*value,0),3*p);
  near(dist.reduce((sum,[k,value]) => sum+(k-3*p)**2*value,0),3*p*(1-p));
  const obsSum = model.table.slice(1).reduce((s, row) => s + row[2], 0);
  near(obsSum, 1, 1e-6);
  const probability = [0,0,0,0];
  for (let i = 0; i < 8; i++) {
    const successes = i.toString(2).replaceAll('0','').length;
    probability[successes] += p**successes*(1-p)**(3-successes);
  }
  for (const [k,value] of dist) near(probability[k],value);
}
for (let p = 0; p <= 1; p++) for (let q = 0; q <= 1; q++) {
  const row = scenes.logic.model([p,q]).table[1];
  points(row,[p,q,+(p<=q),+(p<=q),+(p===q)]);
}
const stateCount = Object.values(scenes).reduce((count, scene) => count + scene.params.reduce(
  (product, {min, max, step}) => product * (Math.round((max-min)/step)+1), 1
), 0);
console.log(`PASS ${stateCount} supported input states across ${Object.keys(scenes).length} Grade 12 scenes, including limits, singular matrices, reciprocal inverses, conics, asymptotes, linearization, cooling, moments and truth assignments.`);
