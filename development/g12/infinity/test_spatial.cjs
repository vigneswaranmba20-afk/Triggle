'use strict';

const assert = require('node:assert/strict');
global.window = {};
require('./infinity-spatial.js');
const {vectorRelations, closestLines, linePlane, twoPlanes, reflection, viewPoint} = window.InfinitySpatial;
const dot = ([x,y,z], [a,b,c]) => x*a+y*b+z*c;
const subtract = ([x,y,z], [a,b,c]) => [x-a,y-b,z-c];
const norm = a => Math.hypot(...a);
const near = (actual, expected) => assert(Math.abs(actual-expected) < 1e-8, actual + ' != ' + expected);
const equal = (actual, expected) => actual.forEach((value, i) => near(value, expected[i]));
const zero = [0,0,0], xAxis = [1,0,0], yAxis = [0,1,0], zAxis = [0,0,1];

const vectors = [zero,[1,2,3],[2,4,6],[-1,-2,-3],[1,-2,3],[0,-3,3],[3,0,0],[-2,0,0],yAxis,zAxis];
for (const a of vectors) for (const b of vectors) for (const c of vectors) {
  const model = vectorRelations(a,b,c);
  const [x,y,z] = a, [i,j,k] = b, [p,q,r] = c;
  const determinant = x*(j*r-k*q)-y*(i*r-k*p)+z*(i*q-j*p);
  near(model.triple, determinant);
  near(model.volume, Math.abs(determinant));
  near(dot(model.normal,a), 0);
  near(dot(model.normal,b), 0);
  assert(model.area >= 0);
  near(model.area**2, Math.max(0, norm(a)**2*norm(b)**2-dot(a,b)**2));
  equal(model.nested, b.map((value,index) => value*dot(a,c)-c[index]*dot(a,b)));
  if (norm(a) && norm(b)) near(Math.cos(model.angle*Math.PI/180), dot(a,b)/(norm(a)*norm(b)));
  else assert.equal(model.angle, null);
  if (norm(b)) {
    near(dot(subtract(a,model.onto),b), 0);
    near(norm(model.onto), Math.abs(dot(a,b))/norm(b));
  } else assert.equal(model.onto, null);
}
near(vectorRelations(xAxis, [-1,0,0]).angle, 180);
near(vectorRelations(xAxis, yAxis).angle, 90);
near(vectorRelations(xAxis, xAxis).angle, 0);
equal(vectorRelations([1,-1,2], [2,1,-3]).sum, [3,0,-1]);
equal(vectorRelations([1,-1,2], [2,1,-3]).difference, [-1,-2,5]);

const a = [1,2,0], u = [1,1,0], b = [2,1,3], v = [0,1,1];
const skew = closestLines(a,u,b,v);
assert.equal(skew.kind, 'skew');
equal(skew.point, [1/3, 4/3, 0]);
equal(skew.other, [2, -1/3, 5/3]);
const commonSegment = subtract(skew.other,skew.point);
near(dot(commonSegment,u),0);
near(dot(commonSegment,v),0);
near(skew.distance,norm(commonSegment));
near(skew.distance,closestLines(b,v,a,u).distance);
assert.equal(closestLines(a,u,b,zero).kind, 'invalid');
assert.equal(closestLines(zero,xAxis,[1,0,0],yAxis).kind, 'intersecting');
assert.equal(closestLines(zero,xAxis,[1,0,0],[-2,0,0]).kind, 'coincident');
near(closestLines(zero,xAxis,[1,-2,3],[-2,0,0]).distance, Math.sqrt(13));

const line = linePlane([4,-1,1],[1,2,3],[-1,1,2],9);
assert.equal(line.kind, 'point');
near(dot(line.point,[-1,1,2]), 9);
near(line.t, 12/7);
equal(line.point,[40/7,17/7,43/7]);
assert.equal(linePlane(zero,xAxis,zAxis,0).kind, 'contained');
assert.equal(linePlane(zero,xAxis,zAxis,-1).kind, 'parallel');
assert.equal(linePlane(zero,zero,zAxis,0).kind, 'invalid');
assert.equal(linePlane(zero,xAxis,zero,0).kind, 'invalid');

const intersection = twoPlanes([2,-1,1],1,[1,2,1],-3);
assert.equal(intersection.kind,'line');
for (const [normal, offset] of [[[2,-1,1],1], [[1,2,1],-3]]) {
  near(dot(intersection.point,normal),offset);
  near(dot(intersection.direction,normal),0);
}
equal(intersection.direction, [-3,-1,5]);
assert.equal(twoPlanes(zAxis,1,[0,0,-3],-3).kind,'coincident');
near(twoPlanes(zAxis,1,[0,0,-3],-9).distance,2);
assert.equal(twoPlanes(zAxis,1,zero,0).kind,'invalid');

for (const point of vectors) for (const normal of vectors.slice(1)) {
  const {foot,image,distance} = reflection(point,normal,2);
  near(dot(foot,normal),2);
  equal(point.map((value,index) => (value+image[index])/2),foot);
  equal(reflection(image,normal,2).image,point);
  near(distance,Math.abs(dot(point,normal)-2)/norm(normal));
}
assert.equal(reflection(zero,zero,0),null);
near(reflection([2,4,1],zAxis,1).distance,0);
equal(viewPoint([2,3,4],[0,0]),[2,4]);
equal(viewPoint([2,3,4],[0,90]),[2,-3]);
equal(viewPoint([2,3,4],[90,0]),[-3,4]);
console.log('PASS 1,000 vector triples and independent geometry invariants for line, plane, reflection and view cases');

const {coneSlice, pathLimit, washerVolume} = window.InfinitySpatial;
const classifications = [['point','circle'],['point','ellipse'],['line','parabola'],['lines','hyperbola'],['lines','hyperbola']];
for (let i=0; i<5; i++) for (let h=0; h<=2; h++) {
  const slope = i/2;
  const cut = coneSlice(slope,h);
  assert.equal(cut.classification, classifications[i][Math.min(1,h)]);
  if (cut.classification === 'point') assert.equal(cut.curves.length,0);
  else assert(cut.curves.length);
  for (const [u,v] of cut.curves.flat()) {
    const [x,y,z] = cut.flatToSpace([u,v]);
    near(z,h+slope*x);
    near(x*x+y*y,z*z);
    near(norm(subtract([x,y,z],[0,0,h])),Math.hypot(u,v));
  }
  if (slope === 0 && h) {
    for (const [u,v] of cut.curves.flat()) near(Math.hypot(u,v),h);
  }
}
for (const t of [1, .25, 1e-7, -1e-7, -.5]) {
  near(pathLimit(t,0),0);
  near(pathLimit(t,t),.5);
  near(pathLimit(t,-t),-.5);
  near(pathLimit(t,2*t),.4);
}
assert.equal(pathLimit(0,0),null);
for (const radius of [2,2.5,3]) for (const length of [1,1.5,2,2.5,3]) for (const slope of [0,.25,.5]) {
  const rectangles = 400;
  const width = length/rectangles;
  let sum = 0;
  for (let i=0; i<rectangles; i++) {
    const inner = slope*(i+.5)*width;
    assert(inner < radius);
    sum += Math.PI * (radius**2-inner**2)*width;
  }
  assert(Math.abs(sum-washerVolume(radius,length,slope)) < 2e-5);
}
console.log('PASS conic sections in orthonormal coordinates, path limits and independent washer integration');
