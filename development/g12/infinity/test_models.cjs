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
let stateCount = 0;
for (const [id, scene] of Object.entries(scenes)) {
  const grid = scene.params.reduce((rows, {min, max, step}) => rows.flatMap(row =>
    Array.from({length: Math.round((max-min)/step)+1}, (_, i) => [...row, min+i*step])), [[]]);
  for (const input of grid) {
    const output = scene.model(input);
    for (const chart of [output, output.secondGraph].filter(Boolean)) {
      if (chart.bounds) {
        const [left,right,bottom,top] = chart.bounds;
        assert(left<right && bottom<top, id);
      }
      for (const point of [...(chart.points??[]), ...(chart.lines??[]).flatMap(shape=>shape.points),
        ...(chart.polygons??[]).flatMap(shape=>shape.points)]) {
        assert(point.every(Number.isFinite), id + ' generated a non-finite coordinate');
      }
    }
    stateCount++;
  }
}
console.log(`PASS ${stateCount} supported input states across ${Object.keys(scenes).length} Grade 12 scenes, including limits, singular matrices, reciprocal inverses, conics, asymptotes, linearization, cooling, moments and truth assignments.`);

require('./test_spatial.cjs');

for (let angle=0; angle<=360; angle+=15) for (const radius of [2,3,4]) {
  const model = scenes.circleTangent.model([angle,radius]);
  const [x,y] = model.points[0];
  const [first,last] = model.lines[1].points;
  assert(Math.abs(x*x+y*y-radius*radius)<1e-9);
  assert(Math.abs(x*(last[0]-first[0])+y*(last[1]-first[1]))<1e-9);
  assert(model.lines[1].points.every(([a,b])=>Math.abs(x*a+y*b-radius*radius)<1e-9));
}
for (const power of [.5,.75,1,1.25,1.5,1.75,2]) for (let b=2; b<=12; b++) {
  const model = scenes.improperPower.model([power,b]);
  const width = (b-1)/10000;
  const integral = Array.from({length:10000},(_,i)=>(1+(i+.5)*width)**(-power))
    .reduce((sum,value)=>sum+value*width,0);
  assert(Math.abs(Number(model.equations[0].split('\\approx ').at(-1))-integral)<.000051);
  assert.equal(model.equations[1].includes('\\infty'),true);
  assert.equal(model.equations[1].endsWith('+\\infty'),power<=1);
}
console.log('PASS 75 circle tangent cases and 77 improper integral cutoff cases');

for (let shift=-2;shift<=2;shift+=.5) {
  const shifted = scenes.shiftedRoots.model([shift]);
  for (const [x,y] of shifted.points) near((x-shift+2)*(x-shift-1)*(x-shift-3),y);
  const roots = shifted.points.map(point=>point[0]);
  assert.equal(roots.reduce((sum,x)=>sum+x,0),2+3*shift);
}
for (let level=-4;level<=4;level+=.5) {
  const intersections = scenes.intersection.model([level]);
  assert.equal(intersections.points.length,level<-2 ? 0 : level===-2 ? 1 : 2);
  for (const [x,y] of intersections.points) near(x*x-2,y);
}
for (let a=-2;a<=2;a+=.5) for(let b=-4;b<=2;b++) {
  const model = scenes.repeatedRoots.model([a,b]);
  const mult = model.labels.reduce((sum,label)=>sum+Number(label.text.slice(2)),0);
  assert.equal(mult,b>0 ? 2 : 4);
  const roots = new Set(model.points.map(([x])=>x));
  assert.equal(roots.size,model.points.length);
  for (const [x] of model.points) near((x-a)**2*(x*x+b),0);
}
for (let angle=-180;angle<=180;angle+=15) {
  const [[,folded]] = scenes.principalIdentity.model([angle]).points;
  near(folded,180/Math.PI*Math.asin(Math.sin(angle*Math.PI/180)));
  assert(Math.abs(folded)<=90);
}
for (let a=-3;a<=-1;a+=.5) for(let b=0;b<=3;b+=.5) {
  const model = scenes.meanValue.model([a,b]);
  const [pointA,pointB,pointC] = model.points;
  const slope=(pointB[1]-pointA[1])/(b-a);
  assert(pointC[0]>a && pointC[0]<b);
  near(2*pointC[0],slope);
}
for (const degree of [0,2,4,6]) for (let x=-3;x<=3;x+=.25) {
  const model = scenes.maclaurin.model([degree,x]);
  const factorial = n => n<=1 ? 1 : n*factorial(n-1);
  let term = 0;
  for (let n=0;n<=degree;n+=2) term += (-1)**(n/2)*x**n/factorial(n);
  near(model.points[1][1],term);
  if (x) assert(Math.abs(Number(model.equations[1].split('\\approx ').at(-1))-(1-Math.cos(x))/x**2)<.000051);
  else assert(model.equations[1].startsWith('\\lim'));
}
console.log('PASS shifted and repeated roots, branch composition, chord and tangent equality, and series error cases');

for (let initial=0;initial<=100;initial+=20) for (let k=-.5;k<=.5;k+=.25) {
  const model=scenes.population.model([initial,k]);
  near(model.points[0][1],initial);
  near(model.points[1][1],initial*Math.exp(4*k));
  const curve = model.lines.at(-1).points;
  const i=48, delta=(curve[i+1][0]-curve[i-1][0])/2;
  const derivative=(curve[i+1][1]-curve[i-1][1])/(2*delta);
  assert(Math.abs(derivative-k*curve[i][1])<.02);
}
for (const initial of [0,20,40,60,80]) for(let t=0;t<=4;t+=.5) {
  const model=scenes.cooling.model([t,initial]);
  const [temp] = model.points;
  near(temp[1],20+(initial-20)*Math.exp(-t/2));
  if (initial===20) near(temp[1],20);
  else assert(Math.abs(temp[1]-20)<=Math.abs(initial-20));
}
for (const dice of [0,1]) for (let n=25;n<=200;n+=25) {
  const model=scenes.massExperiment.model([dice,n]);
  const counts = model.table.slice(1).map(row=>row[2]);
  assert.equal(counts.reduce((a,b)=>a+b,0),n);
  assert(model.table.slice(1).every(row=>Math.abs(row[2]/n-row[3])<.000051));
  points(model.table,scenes.massExperiment.model([dice,n]).table);
  const faces = dice?6:2, sums=counts.map(()=>0);
  for (let a=0;a<faces;a++) for(let b=0;b<faces;b++) sums[a+b]++;
  for (const [i,[,p]] of model.points.entries()) near(p,sums[i]/faces**2);
  near(model.points.reduce((a,[,p])=>a+p,0),1);
}
for(let a=0;a<=2;a+=.5) for(let b=2;b<=4;b+=.5) {
  const model=scenes.densityInterval.model([a,b]);
  near(signedArea(model.polygons[0].points),(a-b)/4);
  const [left,right]=model.secondGraph.points;
  near(right[1]-left[1],(b-a)/4);
  assert(model.secondGraph.lines[0].points.every((p,i,points)=>!i || p[1]>=points[i-1][1]));
}
for(let a=-2;a<=2;a++) for(let d=0;d<=2;d+=.5) {
  const model=scenes.probabilitySpread.model([a,d]), dist=model.points;
  const expectation=dist.reduce((acc,[x,p])=>acc+x*p,0);
  const variance=dist.reduce((acc,[x,p])=>acc+(x-expectation)**2*p,0);
  near(dist.reduce((acc,[,p])=>acc+p,0),1);
  near(expectation,a+d);
  near(variance,d*d/2);
}
for(let m=2;m<=6;m++) for(const times of [0,1]) {
  const model=scenes.cayley.model([m,times]), table=model.table;
  const op=(a,b)=>table[a+1][b+1];
  for(let a=0;a<m;a++) for(let b=0;b<m;b++) {
    assert.equal(op(a,b),(times?a*b:a+b)%m);
    assert.equal(op(a,times),a);
    for(let c=0;c<m;c++) assert.equal(op(op(a,b),c),op(a,op(b,c)));
    const partner=model.additionalTable[a+1][1];
    if(partner!=='–') assert.equal(op(a,partner),times);
    else assert(times && !Array.from({length:m},(_,i)=>op(a,i)).includes(1));
  }
}
for(const p of [0,1]) for(const q of [0,1]) for(const r of [0,1]) {
  const expected = [[p,1],[0,q]].map(row=>[[1,r],[0,1]].map(column=>
    Number(row.some((entry,i)=>entry && column[i]))));
  const model=scenes.booleanProduct.model([p,q,r]);
  assert(model.equations[1].includes(expected[0].join('&')+'\\\\'+expected[1].join('&')));
  for(const [a,b,left,right] of scenes.logic.model([p,q]).additionalTable.slice(1)) {
    assert.equal(left,1-a*b);
    assert.equal(right,Math.max(1-a,1-b));
  }
}
console.log('PASS growth and cooling solutions, seeded frequencies and normalization, density/CDF, moments, Cayley tables and Boolean operations');

for (let t=0;t<=3;t+=.5) for(let h=0;h<=2;h+=.25) {
  const model = scenes.motion.model([t,h]);
  const [p,q] = model.points;
  near(p[1],t*t);
  if (h) near((q[1]-p[1])/(q[0]-p[0]),2*t+h);
  else assert(model.equations[1].startsWith('\\lim'));
}
for (let x=-2;x<=2;x+=.25) {
  const model = scenes.curveShape.model([x]);
  const [, tangent] = model.lines;
  const [[x1,y1],[x2,y2]] = tangent.points;
  near((y2-y1)/(x2-x1),3*x*x-3);
}
for (let y=-2;y<=2;y+=.25) {
  const model = scenes.horizontalSlices.model([y]);
  const [left,right] = model.points;
  near(left[0],y*y);
  near(right[0]-left[0],4-y*y);
}
for (let n=1;n<=6;n++) {
  const model = scenes.gammaRecurrence.model([n]);
  const [current,next] = model.lines;
  for (let i=1;i<current.points.length;i++) {
    near(next.points[i][1],current.points[i][0]*current.points[i][1]);
  }
}
for (let center=-1;center<=1;center+=.5) for(const degree of [0,2,4,6]) {
  const atCenter=scenes.maclaurin.model([degree,center,center]).points;
  near(atCenter[0][1],atCenter[1][1]);
  const step=.001;
  if (degree) {
    const up=scenes.maclaurin.model([degree,center+step,center]).points[1][1];
    const down=scenes.maclaurin.model([degree,center-step,center]).points[1][1];
    assert(Math.abs((up-down)/(2*step)+Math.sin(center))<2e-7);
  }
}
console.log('PASS motion limits, derivative slopes, horizontal widths, Gamma integrands and Taylor centres');


// PRISM Chapter 4: all slider positions and all three reciprocal modes.
for (let x=-1;x<=1;x+=.25) {
  const cosine=scenes.prismInverseCosine.model([x]);
  near(Math.cos(cosine.points[0][1]),x);
  points(cosine.points[1],[cosine.points[0][1],x]);
  const complement=scenes.prismInverseComplement.model([x]);
  near(complement.points[0][1]+complement.points[1][1],Math.PI/2);
}
for (let x=-8;x<=8;x+=.5) {
  const m=scenes.prismInverseTangent.model([x]);
  near(Math.tan(m.points[0][1]),x);
  assert(Math.abs(m.points[0][1])<Math.PI/2);
}
for (let mode=0;mode<3;mode++) for (let x=-4;x<=4;x+=.5) {
  const m=scenes.prismReciprocalInverses.model([mode,x]);
  assert(m.lines.every(line=>line.points.every(point=>point.every(Number.isFinite))), [mode,x]);
  if (mode!==2 && Math.abs(x)<1) {
    assert.equal(m.points.length,2);
    assert(m.equations[0].includes('undefined'));
    continue;
  }
  const [input,theta]=m.points.at(-1);
  near(input,x);
  near(mode===0?1/Math.sin(theta):mode===1?1/Math.cos(theta):Math.cos(theta)/Math.sin(theta),x);
  if (mode===0) assert(Math.abs(theta)<=Math.PI/2 && theta!==0);
  if (mode===1) assert(theta>=0 && theta<=Math.PI && theta!==Math.PI/2);
  if (mode===2) assert(theta>0 && theta<Math.PI);
}
for (let degrees=-180;degrees<=180;degrees+=15) {
  const m=scenes.principalIdentity.model([degrees]);
  const angle=m.points[0][1];
  near(Math.sin(degrees*Math.PI/180),Math.sin(angle*Math.PI/180));
  assert(Math.abs(angle)<=90);
}
console.log('PASS PRISM V3 all inverse-graph slider positions, reciprocal modes, exact endpoints and angle folding');

// PRISM Chapter 5: exhaustive supported slider states.
for(let h=-3;h<=3;h++) for(let k=-3;k<=3;k++) for(let r=1;r<=5;r++) for(let a=0;a<=360;a+=15){
  const m=scenes.prismCircleStandard.model([h,k,r,a]);
  const [x,y]=m.points[1]; near((x-h)**2+(y-k)**2,r*r);
  for(const [u,v] of m.lines[0].points)near((u-h)**2+(v-k)**2,r*r);
}
for(let g=-3;g<=3;g++) for(let f=-3;f<=3;f++) for(let c=-12;c<=18;c++){
  const m=scenes.prismCircleGeneral.model([g,f,c]),s=g*g+f*f-c;
  assert.equal(m.points.length,s>0?2:s===0?1:0);
  if(s>0)for(const [x,y] of m.lines[0].points)near(x*x+y*y+2*g*x+2*f*y+c,0);
}
for(let a=1;a<=5;a++)for(let y=-6;y<=6;y+=.5){
  const m=scenes.prismParabola.model([a,y]), [focus,vertex,p,q,l1,l2]=m.points;
  near(Math.hypot(p[0]-focus[0],p[1]-focus[1]),Math.hypot(p[0]-q[0],p[1]-q[1]));
  near(p[1]**2,4*a*p[0]); near(Math.hypot(l1[0]-l2[0],l1[1]-l2[1]),4*a);
  for(const [x,y] of m.lines[1].points)near(y*y,4*a*x);
}
console.log('PASS PRISM Chapter 5 circle and parabola slider geometry, degenerate cases and focus/directrix distances');
