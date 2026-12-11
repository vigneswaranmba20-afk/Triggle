'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { readSocrates } = require('./test_g10_socrates.cjs');

const root = path.resolve(__dirname, '../..');
const read = filename => fs.readFileSync(path.join(root, filename), 'utf8');
const assets = 'site/assets/';
const output = assets + 'g10-socrates-visuals.js';
const inventory = 'docs/curriculum/grade-10/socrates/visual-coverage.jsonl';

function readVisuals() {
  return new Map(read(inventory).trim().split('\n').map(line => {
    const row = JSON.parse(line);
    return [row.id, row];
  }));
}

function runtimeSource(visuals) {
  const active = [...visuals.values()].filter(row => row.detailed || row.classification==='V1');
  const rows = active.map(({ id, classification, exam, detailed, asset }) =>
    `    ${JSON.stringify(id)}: ${JSON.stringify({ classification, exam, detailed, ...(asset.type === 'new' ? { model: asset.key } : {}), ...(asset.views ? { views: asset.views } : {}) })}`
  );
  return `/* Generated from the Grade 10 visual coverage inventory by test_g10_socrates_visuals.cjs --write. */
(() => {
  'use strict';
  const placements = {
${rows.join(',\n')}
  };
  window.TriggleG10SolutionVisuals = Object.freeze({
    lookup: id => Object.hasOwn(placements,id) ? placements[id] : null,
    render: (model,lang) => window.TriggleG10SolutionFigureModels.render(model,lang)
  });
})();
`;
}

const delta = (a, b) => a.map((value, i) => b[i] - value);
const dot = (a, b) => a.reduce((sum,value,i) => sum + value*b[i],0);
const distance = (a, b) => Math.hypot(...delta(a,b));
const cross = (a,b) => a[0]*b[1]-a[1]*b[0];
const close = (actual, expected, label) => assert(Math.abs(actual-expected) < 1e-8, `${label}: ${actual} ≠ ${expected}`);
const collinear = (a,b,c) => close(cross(delta(a,b),delta(a,c)),0,'collinear points');
const perpendicular = (a,b,c) => close(dot(delta(b,a),delta(b,c)),0,'perpendicular segment');
const angle = (a,b,c) => {
  const u = delta(b,a), v = delta(b,c);
  return Math.atan2(Math.abs(cross(u,v)),dot(u,v))*180/Math.PI;
};

function verifyModels(context,keys) {
  const provider = context.window.TriggleG10SolutionFigureModels;
  assert.deepEqual([...keys].sort(), ['function-intervals',...Object.keys(provider.models)].sort(), 'Covered geometry models');
  for (const model of keys) for (const lang of ['en','ta']) {
    const result = provider.render(model,lang);
    assert.match(result.html, /<svg[^>]*viewBox="0 0 [\d.]+ [\d.]+"[^>]*role="img"/,model);
    assert.doesNotMatch(result.html, /\b(?:NaN|Infinity|undefined)\b/,model);
    assert.match(result.caption,lang==='ta'?/\p{Script=Tamil}/u:/[a-z]{3}/i);
  }
  for (const { panels } of Object.values(provider.models)) {
    for (const { vertices, squares = [] } of panels) {
      for (const [b,a,c] of squares) perpendicular(vertices[a],vertices[b],vertices[c]);
    }
  }
  const points = id => provider.models[id].panels[0].vertices;
  const base = points('base-trisection');
  collinear(base.Q,base.S,base.R);
  close(distance(base.Q,base.S)/distance(base.S,base.R),3,'trisection ratio');
  const tangent = points('radius-from-tangent');
  close(distance(tangent.O,tangent.P),25,'distance to centre');
  close(distance(tangent.T,tangent.P),24,'length of tangent');
  const incircle = points('right-triangle-incircle');
  const edgeDistance = (o,a,b) => Math.abs(cross(delta(a,b),delta(a,o)))/distance(a,b);
  for (const [a,b] of [['L','M'],['M','N'],['N','L']]) close(edgeDistance(incircle.O,incircle[a],incircle[b]),2,'incircle radius');
  const diameter = points('diameter-and-tangent');
  collinear(diameter.Q,diameter.O,diameter.R);
  close(angle(diameter.P,diameter.O,diameter.R),120,'given central angle');
  const chord = points('chord-and-tangent');
  close(angle(chord.A,chord.B,chord.T),65,'given tangent-chord angle');
  close(distance(chord.O,chord.A),distance(chord.O,chord.B),'chord endpoints');
  const concentric = points('concentric-chord');
  close(distance(concentric.O,concentric.M),6,'inner radius');
  close(distance(concentric.A,concentric.B),16,'chord length');
  const circles = points('orthogonal-circles');
  for (const p of [circles.P,circles.Q]) {
    close(distance(circles.O,p),3,'the first circle');
    close(distance(circles.X,p),4,'the second circle');
  }
  close(distance(circles.P,circles.Q),4.8,'orthogonal common chord');
  const bisectors = points('concurrent-bisectors');
  for (const [a,b,c,d] of [['B','A','C','D'],['C','B','A','E'],['A','C','B','F']]) {
    collinear(bisectors[b],bisectors.I,bisectors[d]);
    close(angle(bisectors[a],bisectors[b],bisectors.I),angle(bisectors.I,bisectors[b],bisectors[c]),'true angle bisector');
  }
  const ratios = points('ceva-ratios');
  for (const [a,b,d] of [['A','B','D'],['B','C','E'],['C','A','F']]) {
    collinear(ratios[a],ratios[d],ratios[b]);
    close(angle(ratios[a],ratios.O,ratios[d]),angle(ratios[d],ratios.O,ratios[b]),'bisector of an angle about O');
  }
  const median = points('median-and-altitude');
  collinear(median.B,median.D,median.C);
  close(distance(median.B,median.D),distance(median.C,median.D),'midpoint');
  const mirror = points('mirror-height');
  close(angle(mirror.T,mirror.B,mirror.A),angle(mirror.E,mirror.B,mirror.C),'mirror elevation angles');
  const shadow = points('shadow-triangles');
  collinear(shadow.B,shadow.D,shadow.E);
  const secants = points('secants-and-tangent');
  collinear(secants.P,secants.A,secants.C);
  collinear(secants.P,secants.B,secants.D);
  for (const [center,points] of [['O',['P','A','B']],['Z',['A','B','C','D']]]) {
    for (const point of points) close(distance(secants[center],secants[point]),5,'circle incidence');
  }
  close(cross(delta(secants.U,secants.V),delta(secants.C,secants.D)),0,'parallel chord and tangent');
  const observers = points('two-observation-heights');
  close(angle(observers.C,observers.A,observers.T),30,'30° elevation');
  close(angle(observers.D,observers.B,observers.C),60,'60° depression');
  const buildings = points('building-depression');
  close(angle(buildings.H,buildings.B,buildings.D),30,'upper building observation');
  close(angle(buildings.H,buildings.B,buildings.C),60,'lower building observation');
  const cloud = points('cloud-reflection');
  close(distance(cloud.M,cloud.C),distance(cloud.M,cloud.R),'equal reflection heights');
  close(angle(cloud.H,cloud.A,cloud.R),45,'45° downward sightline');
  const tent = points('cone-tent-section');
  close(distance(tent.P,tent.B),25,'slant height of tent');
  const open = points('open-frustum-section');
  close(distance(open.B,open.D),20,'slant height of the open frustum');
  const funnel = points('funnel-section');
  close(distance(funnel.B,funnel.D),13,'slant height of the funnel');
  close(distance(funnel.B,funnel.F),10,'cylinder length');
  const line = provider.render('function-intervals','en').html;
  assert.deepEqual([...line.matchAll(/cx="(\d+)" cy="\d+"[^>]*data-included="(true|false)"/g)].map(m=>m.slice(1)),
    [['108','false'],['108','true'],['232','false'],['232','true']], 'open and closed interval endpoints');
}

function main() {
  const rows = read(inventory).trim().split('\n');
  const visuals = readVisuals();
  const { overlays, routes } = readSocrates();
  assert.equal(visuals.size,rows.length,'Unique visual route IDs');
  assert.deepEqual([...visuals.keys()],[...routes.map(item=>item.id)],'Complete traced inventory in route order');
  const keys = new Set();
  const exam = new Set();
  for (const route of routes) {
    const visual = visuals.get(route.id);
    assert.equal(visual.chapter,route.chapter,route.id);
    const data = overlays.get(route.id);
    if (!data) {
      assert.equal(visual.classification,null,route.id);
      assert.equal(visual.asset,null,route.id);
      assert.equal(visual.exam,null,route.id);
      assert.equal(visual.detailed,null,route.id);
      continue;
    }
    assert.match(visual.classification,/^V[0-4]$/,route.id);
    const requiresExam = /^V[34]$/.test(visual.classification);
    assert.equal(requiresExam,Number.isInteger(visual.exam),route.id);
    if (requiresExam) assert(visual.exam>=1 && visual.exam<=data.stages.length,route.id);
    if (/^V[234]$/.test(visual.classification)) {
      assert(visual.detailed==='understand' || Number.isInteger(visual.detailed) &&
        visual.detailed>=1 && visual.detailed<=data.stages.length,route.id);
    } else assert.equal(visual.detailed,null,route.id);
    if (route.chapter===4 && route.constructionCandidate) assert.equal(visual.classification,'V4',route.id);
    if (visual.classification === 'V0') assert.equal(visual.asset,null,route.id);
    else assert(['new','existing'].includes(visual.asset?.type),route.id);
    if (visual.asset?.type === 'new') keys.add(visual.asset.key);
    else if (visual.asset) assert.equal(visual.asset.key,route.id,route.id);
    if (visual.asset?.views) {
      assert.equal(route.id,'c10-8-ex8-3-q2');
      assert.equal(visual.asset.views.length,6);
      for (const lang of ['', 'ta/']) {
        const svg = read(assets+'grade10-ch8/'+lang+'ex8-3-q2-tree.svg');
        const boxes = [...svg.matchAll(/<g transform="translate\((\d+), (\d+)\)">\s*<rect width="(\d+)" height="(\d+)"/g)];
        assert.deepEqual(visual.asset.views,boxes.map(match=>match.slice(1).map(Number)),route.id);
        const leaves=[...svg.matchAll(/>\(([1-6]), ([1-6])\)<\/text>/g)].map(match=>match[1]+match[2]);
        assert.deepEqual([...new Set(leaves)].sort(),Array.from({length:6},(_,i)=>i+1).flatMap(i=>
          Array.from({length:6},(_,j)=>j+1).filter(j=>j!==i).map(j=>''+i+j)),route.id+' 30 possible ordered outcomes');
      }
    }
    if (visual.officialDiagramMarks) {
      const { scheme, question, pdfPage, schemeTamil, pdfPageTamil }=visual.officialDiagramMarks;
      assert.equal(scheme,'tn-g10-2025-mar-ak-em-kalvinesan');
      assert.equal(schemeTamil,'tn-g10-2025-mar-ak-tm-kalvinesan');
      assert(route.historicalTags.some(([id,session,type,q,part])=>id && session==='2025-mar' && type==='EXACT' && q===question && !part));
      assert(Number.isInteger(pdfPage)&&pdfPage>0);
      assert(Number.isInteger(pdfPageTamil)&&pdfPageTamil>0);
      assert(requiresExam,route.id);
      exam.add(question);
    }
  }
  assert.deepEqual([...exam].sort(),['30','43(a)','43(b)','44(a)','44(b)']);
  const context = vm.createContext({window:{}});
  vm.runInContext(read(assets+'g10-worked-example-figures.js'),context);
  vm.runInContext(read(assets+'g10-socrates-figure-models.js'),context);
  verifyModels(context,keys);
  const source = runtimeSource(visuals);
  if (process.argv.includes('--write')) fs.writeFileSync(path.join(root,output),source);
  assert.equal(read(output),source,'Regenerate the runtime registry after an inventory change');
  vm.runInContext(source,context);
  assert.equal(context.window.TriggleG10SolutionVisuals.lookup('c10-4-ex4-2-q8-i'),null,'Blocked route stays diagnostic');
  assert.equal(context.window.TriggleG10SolutionVisuals.lookup('c10-1-example-1-5').classification,'V1');
  assert.equal(context.window.TriggleG10SolutionVisuals.lookup('c10-4-ex4-2-q12').classification,'V4');
  for (const script of [output,assets+'g10-socrates-figure-models.js']) {
    const reference = './'+script.slice(5);
    assert(read('site/index.html').includes(`src="${reference}?`),script+' reader');
    assert(read('site/service-worker.js').includes(`'${reference}'`),script+' offline');
  }
  console.log(`PASS Grade 10 visual inventory: ${overlays.size} eligible routes, ${keys.size} original models and ${exam.size} official diagram-credit records.`);
}

if (require.main === module) main();
module.exports = { readVisuals };
