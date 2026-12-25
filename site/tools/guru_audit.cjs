/** Run from the checkout root with the path to a built Socrates reader. */
'use strict';
const fs = require('node:fs');
const {createHash} = require('node:crypto');
const path = require('node:path');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const katex = require('katex');
const {loadRuntime} = require('./curriculum_bulk.cjs');
const prepare = require('../assets/student-records');
const read = file => fs.readFileSync(file,'utf8');
const build = process.argv[2];
assert(build, 'Supply the built Grade 12 directory');
const out = 'docs/curriculum/guru';
// A chapter review can run independently of the archived Grade 9 runtime.
const record321 = process.argv.includes('--record-321');
const december = process.argv.includes('--record-321-dec25');
const batch = december ? new Set(Object.entries(require('../../docs/curriculum/guru/reviews.json'))
  .filter(([,entry])=>entry.reason.startsWith('Record 321 (25 Dec, teacher reader)'))
  .map(([id])=>id)) : record321 ? new Set([
  ...[2,8,12,13,15,16,17].map(n=>'example-2.'+n),
  'ex2.2-q3','ex2.4-q7-i','ex2.4-q7-ii',
  ...[2,4,5,6,7,'10-i','10-ii','10-iii'].map(n=>'ex2.5-q'+n),
].map(k=>'g12-ch2-'+k)) : process.argv.includes('--rajeswaran') ?
  new Set(require('../../docs/curriculum/guru/rajeswaran-ch2.json').records.flatMap(r=>r.routes)) : null;
const chapterTwo = batch || process.argv.includes('--g12-ch2');
const context = vm.createContext({window:{},console});
if(!chapterTwo)for(const file of loadRuntime().loaded) vm.runInContext(read('site/'+file),context);
vm.runInContext(read(path.join(build,'socrates-ch6-data.js')),context);
const runtime = context.window;
const classes = chapterTwo ? null : prepare(runtime);
const questions = JSON.parse(read(path.join(build,'questions.json')));
const books = require('../../docs/reference-library/2025-user-textbook-manifest.json').books;
const tasks = require('../../docs/aegis/CURRICULUM_COMPLETION_LEDGER.json').tasks;
const csv = v => /[,"\n]/.test(v) ? '"'+String(v).replaceAll('"','""')+'"' : v;
function write(name, rows) {
  const keys = Object.keys(rows[0]);
  const table = [keys,...rows.map(row=>keys.map(k=>row[k]??''))];
  fs.writeFileSync(path.join(out,name+'.csv'),table.map(row=>row.map(csv).join(',')).join('\n')+'\n');
}
const list = x => [x].flat().filter(Boolean);
const numbers = s => (s.normalize('NFKC').replace(/−/g,'-').match(/-?\d+(?:\.\d+)?/g)||[]).sort().join('|');
const inline = s => (s.match(/«[^»]+»/g)||[]).sort().join('|');
const tamil = /[\u0b80-\u0bff]/;
// A review applies only to the exact bilingual question and overlay inspected.
const reviews = require('../../docs/curriculum/guru/reviews.json');
const excluded = new Set(require('../../docs/curriculum/guru/excluded.json'));
assert.equal(excluded.size,66);
const inventory = [], totals = new Map(), ids = new Set(), seen = new Set();
let formulas = 0;
function validate(step) {
  if ('en' in step || 'ta' in step) assert(step.en?.trim() && tamil.test(step.ta), 'Incomplete bilingual derivation');
  assert(step.math?.length);
  for(const m of step.math) {
    katex.renderToString(m.latex||m,{throwOnError:true,trust:false,strict:'error'});
    formulas++;
  }
}
for(const grade of chapterTwo ? [12] : [9,10,12]){
  const rows = grade===12 ? questions : classes[grade].items.map(q=>
    grade===9 && runtime.TriggleG9Ch5Overrides?.get(q.id) || q);
  const locators = new Map(grade===12 ? [] :
    read('docs/curriculum/grade-'+grade+'/socrates/route-inventory.jsonl').trim()
      .split('\n').map(line=>JSON.parse(line)).map(v=>[v.id,v]));
  for(const q of rows){
    const {id,chapter} = q;
    if(chapterTwo && (chapter!==2 || (batch && !batch.has(id)))) continue;
    assert(!ids.has(id),id);
    ids.add(id);
    const source = locators.get(id);
    if(source) seen.add(id);
    const upper = grade===12;
    const item = upper ? runtime.SocratesGrade12[id] : runtime['TriggleG'+grade+'SocratesChapter'+chapter]?.[id];
    const steps = q.sharedWorking ? q.examSteps || q.examDisclosure : upper ? item?.steps||q.quick : q.steps;
    if(q.alternativeMethod){
      q.alternativeMethod.examSteps.forEach(validate);
      Object.values(q.alternativeMethod.derivations).flat().forEach(validate);
    }
    const detailedSteps = steps.map((step,i)=>({...step,...q.detailedSteps?.[i+1]}));
    const derivations = upper ? q.derivations : item?.derivations;
    const additions = Object.entries(derivations||{});
    for(const [index, step] of additions){
      assert(steps[Number(index)-(upper?1:0)], id+' step '+index);
      list(step).forEach(validate);
    }
    if(q.walkthroughs) q.walkthroughs.flat().forEach(validate);
    if(q.detailCommon) q.detailCommon.forEach(validate);
    const rank = grade===12 && chapter===1 && q.echelonMethod;
    const alternate = rank ? [rank.plan,...rank.steps,...(rank.cases||[]),rank.why,rank.check] : [];
    if(rank) {
      assert(!q.walkthroughs,id+' already has a walkthrough');
      alternate.forEach(validate);
    }
    const changed = !!(q.walkthroughs || additions.length || rank);
    const digest = createHash('sha256').update(JSON.stringify([q,item])).digest('hex');
    const review = reviews[id];
    if(excluded.has(id)) assert(!review && !changed,'Excluded route modified or reviewed '+id);
    if(review) assert.equal(digest,review.sha256, 'Review has expired for '+id);
    if(changed) assert.equal(review?.status,'repaired', 'Unreviewed derivation for '+id);
    const example = q.kind==='textbook-example';
    const diagnostic = source?.reason || source?.tasks?.find(t=>t.status==='BLOCKED')?.note;
    const type = example?'example':q.kind==='practice'?'practice':q.options||q.choices||source?.type==='mcq'?'mcq':'exercise';
    const overlayCopy = upper && item ? [{en:item.planEn,ta:item.planTa},{en:item.checkEn,ta:item.checkTa}] :
      [item?.understand,item?.plan,item?.verify].filter(x=>x?.en||x?.ta);
    const fields = {
      guidance: [...overlayCopy,...list(q.detailPlan),...list(q.detailCheck),...list(q.detailCommonTitle)],
      prompt: upper ? q.prompt : [q.q],
      choices: list(q.options || q.choices).flat(),
      work: q.walkthroughs?.flat() || [...detailedSteps,...list(q.detailCommon),...list(q.deep),...additions.flatMap(([,v])=>list(v)),...alternate],
      final: upper || typeof q.answer==='object' ? [q.answer] : [{en:q.answer,ta:q.answerTa}],
    };
    for(const lang of ['en','ta']){
      const volume = q.volume || (upper ? 1 : null);
      const book = books.find(b=>b.grade===grade && b.medium===lang && b.volume===volume);
      assert(book, id);
      const pages = upper ? [q.pages[lang]+(q.pdfOffset??8)] : grade===9 ?
        list(source?.source?.pages?.[lang]).map(p=>p.pdf) : list(source?.sourcePages?.[lang+'Pdf']);
      const flags = new Set();
      if(!pages.length) flags.add('no-locator');
      if(pages.some(p=>!Number.isInteger(p)||p<1||p>book.pdfPages)) flags.add('page-range');
      if(q.assessmentHold?.includes(lang)) flags.add('assessment-hold');
      if(!item) flags.add(id==='g12-ch6-ex6.1-q9'?'vector-pilot':'no-overlay');
      if(diagnostic || source?.detailedMode==='pending') flags.add('source-diagnostic');
      if(!steps.length) flags.add('no-steps');
      for(const [field,blocks] of Object.entries(fields)){
        for(const block of blocks){
          const text = v => list(v).map(x=>typeof x==='string'?x:x.latex||'').join(' ');
          const en = text(block?.en), ta = text(block?.ta);
          const copy = lang==='en'?en:ta;
          if(!copy && (en||ta) && !(field==='final'&&q.answerMath)) flags.add(field+'-unpaired');
          if(lang==='ta' && !tamil.test(copy) && /[a-zA-Z]{4,}/.test(copy.replace(/«[^»]*»/g,''))) flags.add(field+'-latin');
          if(en && ta && numbers(en)!==numbers(ta)) flags.add(field+'-numbers');
          if(en && ta && inline(en)!==inline(ta)) flags.add(field+'-inline');
          if(/\b(?:TODO|FIXME|TBD)\b/.test(copy)) flags.add(field+'-placeholder');
        }
      }
      const status = excluded.has(id)?'excluded':review?.status||'blocked';
      const focus = [
        [/matrix|adjoint|cofactor|transpose/i,'order, signs and products'],
        [/probability|random variable|sample space/i,'sample space and normalization'],
        [/differentiat|derivative|tangent line/i,'domain and differentiation rule'],
        [/integrat|\\int\b|antiderivative/i,'substitution, limits and constants'],
        [/triangle|\bangle|congruent|circle/i,'geometric hypotheses'],
        [/area|volume|perimeter/i,'dimensions and units'],
        [/\b(?:sin|cos|tan|sec|cot)(?![a-z]{2,})/i,'angle range and denominators'],
        [/root|quadratic|polynomial/i,'factorization and root checks'],
        [/equation|solve/i,'equivalence and substitution'],
        [/vector|perpendicular/i,'orientation and nonzero lengths'],
        [/graph|axis/i,'coordinates and scale'],
      ].find(([pattern])=>pattern.test(fields.prompt.map(p=>p?.en).join(' ')))?.[1] || 'givens, intermediate work and conclusion';
      const reason = review?.reason || diagnostic || (id==='g12-ch2-ex2.9-q3'?'EN lists z, iz and z+iz. TA omits z.':
        q.assessmentHold?.length?'Source assessment hold in '+q.assessmentHold.join('/'):
        !pages.length?'Unmapped source':
        'Reasoning and translation review open');
      inventory.push({grade,chapter,id,lang,type,volume,pdf:pages.join('|'),baseSteps:steps.length,focus,
        // Count optional working alongside the primary Detailed Mode methods.
        methods:q.detailSupplement?q.walkthroughs.length+1:id==='g12-ch2-ex2.8-q5'?3:rank||q.alternativeMethod?2:q.walkthroughs?.length||1,status,reason,signals:[...flags].join('|')});
      const k=[grade,chapter,lang].join('/');
      if(!totals.has(k))totals.set(k,{grade,chapter,lang,routes:0,examples:0,overlays:0,repaired:0,compliant:0,blocked:0,excluded:0,holds:0,unmapped:0});
      const t=totals.get(k);
      t.routes++; t.examples+=+example; t.overlays+=+!!item; t[status]++;
      t.holds+=+flags.has('assessment-hold'); t.unmapped+=+flags.has('no-locator');
    }
  }
  for(const id of locators.keys())assert(seen.has(id),'Source inventory route absent from student data '+id);
}
const order = (a,b)=>a.grade-b.grade||a.chapter-b.chapter||a.lang.localeCompare(b.lang)||(a.id||'').localeCompare(b.id||'');
if(chapterTwo){
  assert.equal(ids.size,december?42:record321?18:batch?27:148);
  const byKey = new Map(inventory.map(row=>[row.id+','+row.lang,row]));
  const file = path.join(out,'routes.csv');
  const rows = read(file).split('\n').map(line=>{
    if(!line.startsWith('12,2,'))return line;
    const [,,id,lang]=line.split(',');
    if(batch && !batch.has(id))return line;
    const key=id+','+lang;
    assert(byKey.has(key),key);
    const row=byKey.get(key);
    byKey.delete(key);
    return Object.values(row).map(csv).join(',');
  });
  assert.equal(byKey.size,0);
  fs.writeFileSync(file,rows.join('\n'));
  console.log('PASS Chapter 2 GURU',ids.size,'routes,',formulas,'formula checks');
  process.exit(0);
}
for(const id of Object.keys(reviews)) assert(ids.has(id),'Review route removed '+id);
for(const id of excluded) assert(ids.has(id),'Excluded route removed '+id);
const missing = tasks.filter(t=>!t.applicationCards.some(id=>ids.has(id)));
write('routes',inventory.sort(order));
write('chapters',[...totals.values()].sort(order));
console.log('Routes',ids.size,'language records',inventory.length,'new formula render checks',formulas);
console.log('Unmatched Grade 9/10 source tasks',missing.length,missing.map(t=>t.id));
assert.equal(missing.length,0);
for(const key of new Set(inventory.flatMap(r=>r.signals.split('|')).filter(Boolean))){
  console.log(key,inventory.filter(r=>r.signals.split('|').includes(key)).length);
}
