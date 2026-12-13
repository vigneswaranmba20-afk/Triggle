// Build from the same journey order as ATHENA and INFINITY. Only content used by
// the compact reader is exported. No exercise bank, protected routes or media.
'use strict';
const fs = require('node:fs'), vm = require('node:vm'), path = require('node:path');
const {execFileSync} = require('node:child_process');
const assert = require('node:assert/strict');
const root = path.resolve(__dirname,'../..');
const site = path.join(root,'site');
const g12 = path.join(root,'development/g12');
const chapters = require('../../docs/ATHENA_ZEN_CONCEPT_INVENTORY.json');
const {enrich, tamil} = require('./rules.cjs');
const window = {};
const context = vm.createContext({window});
function read(dir,file){
  vm.runInContext(fs.readFileSync(path.join(dir,file),'utf8'),context,{filename:file});
}
const keys = ['SET_PATH','REAL_PATH','ALGEBRA_PATH','GEOMETRY_LESSONS','COORDINATE_LESSONS','TRIGONOMETRY_LESSONS','MENSURATION_PATH','STATISTICS_LESSONS','PROB_PATH'];
const catalogue = new Map();
const inventory = [];
const focus=require('./focus.cjs');
const books=require('../../docs/reference-library/2025-user-textbook-manifest.json').books;
const audit=[];
function provenance(grade,n){
  return Object.fromEntries(['en','ta'].map(lang=>{
    const b=books.find(x=>x.grade===grade&&x.medium===lang&&x.chapterNumbers.includes(n));
    const page=b.printedStartPages[b.chapterNumbers.indexOf(n)];
    return [lang,{volume:b.volume,sha256:b.sha256,printedStart:page,pdfStart:page+(grade!==12?6:b.volume===1?8:4)}];
  }));
}
const pair = (en,ta)=>({en,ta});
function add(grade,chapter,title,lesson,source,route,index,probability){
  const id = lesson.id || 'g'+grade+'-ch'+chapter+'-section-'+lesson.section;
  const key = 'g'+grade+'-ch'+chapter;
  if(!catalogue.has(key)) catalogue.set(key,{grade,chapter,title,topics:[]});
  const s = lesson;
  const {math} = s;
  const notes = s.deepDive;
  const intro = probability ? pair(probability.en.detail[0],probability.ta.detail[0]) :
    s.opening || s.meaning || s.intuition || s.explanation || s.firstGlance || s.idea ||
    s.views?.[0].notes[0] || (notes?.en && pair(notes.en[0],notes.ta[0]));
  const rules = probability ? [probability.en.math.latex] :
    s.rules || (math?.latex ? [math.latex] : grade===12 && s.rule ? [s.rule] : []);
  const topic = {
    id, route, title:probability?.heading||s.title, section:s.sections?.join(', ')||s.section,
    source, type:rules.length?'formula':'definition', intro, rules,
    conditions:null, verification:'source-reviewed', applicable:true
  };
  // The native real-numbers viewer uses its own stacked fraction markup.
  if(id==='real4')topic.intro=Object.fromEntries(['en','ta'].map(lang=>
    [lang,topic.intro[lang].replace('[[1|n]]','«\\frac{1}{n}»')]));
  enrich(topic,key,index);
  const review=require('./chapters/'+grade+'.'+chapter+'.json');
  if(focus[id])topic.ideas=focus[id];
  if(review.add[id]){
    topic.ideas=[...topic.ideas||[],...review.add[id].map(item=>({...item,supplement:true}))];
  }
  if(review.notes[id]){
    const combined=lang=>[topic.conditions?.[lang],review.notes[id][lang]].filter(Boolean).join(' ');
    topic.conditions=pair(combined('en'),combined('ta'));
  }
  for(const idea of topic.ideas||[]){
    idea.type??='definition';
    assert(idea.title.en&&idea.text.en&&/\p{Script=Tamil}/u.test(idea.text.ta),idea.id);
    if(idea.tex)require('katex').renderToString(idea.tex,{throwOnError:true,strict:'ignore',trust:false});
  }
  const application=require('./applications.cjs')[id];
  if(application)topic.application=application;
  if(!topic.rules.length)topic.type='definition';
  const translated=topic.rules.map(rule=>tamil(rule===math?.latex && math.latexTa || rule));
  if (JSON.stringify(translated)!==JSON.stringify(topic.rules)) topic.rulesTa=translated;
  for(const k of ['title','intro','conditions']){
    if(k==='conditions' && !topic[k])continue;
    assert(typeof topic[k]?.en==='string' && /\p{Script=Tamil}/u.test(topic[k].ta),id+' '+k);
  }
  assert(!/English version only|content pending/i.test(JSON.stringify(topic)),id);
  for(const rule of [...topic.rules,...topic.rulesTa||[]]){
    require('katex').renderToString(rule,{throwOnError:true,strict:'ignore',trust:false});
  }
  topic.entries=Array.from({length:Math.max(topic.rules.length,1)},(_,i)=>id+'-r'+(i+1));
  catalogue.get(key).topics.push(topic);
  const check=probability?.en||s.check||s.practice||s;
  const fact = chapters.find(x=>x.id===id);
  inventory.push({grade,chapter,id,title:topic.title,source,route,section:topic.section,
    definition:'see chapter evidence',notation:topic.rules.length?'present':'review-pending',
    example:s.example||s.examples||s.application?'present':'review-pending',
    counterexample:'review-pending',reasoning:s.reason||s.why||s.reasoning||s.proof?'present':'review-pending',
    explore:id==='types'?'distinct members':grade===12&&[2,3].includes(chapter)?'dynamic '+topic.title.en:s.scene||fact?.interaction||s.workshop||'matrix lab',
    knowledgeCheck:check.question||s.check||s.prompt?'present':fact?.practice||((grade===12&&items.some(q=>q.concept===id))?'linked':'review-pending'),
    existingReferences:fact?.references,existingVideo:fact?.video,
    applicationValidation:application?'see math.mjs':grade===12?'see infinity/test_content.py':'existing bank, review pending',
    sourceSectionStatus:topic.section?'mapped, review pending':'no native section tag',
    transfer:application?'authored':s.transfers?.length?'present':grade===12&&items.some(q=>q.concept===id)?'linked':'review-pending',
    revision:[...topic.entries,...(topic.ideas||[]).map(x=>id+'-'+x.id)],english:'source-reviewed',tamil:'source-reviewed',
    mathematicalValidation:'see revision-audit and chapter_math.py',mobile:'see REPORT.md for tested build and widths',deployment:'see release workflow for this revision',
    limitations:['Source review applies to the listed statements. No human sign-off.']});
}
read(site,'data/curriculum.js');
for(const grade of [9,10]){
  const gradeInfo = window.TRIGGLE_CURRICULUM.grades.find(g=>g.grade===grade);
  for(const [i,c] of gradeInfo.chapters.entries()){
    const n=i+1, rows=chapters.filter(x=>x.chapter===c.id);
    for(const file of new Set(rows.map(row=>row.source)))read(site,file);
    const data=window['TRIGGLE_'+(grade===9?keys[i]:i?'G10_CH'+n+'_PATH':'RELATIONS_LESSONS')];
    const stages=[...(data.stages||data)];
    if(c.id==='g9-ch5')stages.splice(2,0,...window.TRIGGLE_G9_CH5_PATH.stages);
    assert.equal(stages.length,rows.length,c.id);
    for(const [j,s] of stages.entries()){
      const row=rows[j];
      assert.equal(s.id||c.id+'-section-'+s.section,row.id);
      add(grade,n,c.title,s,'site/'+row.source,row.route.slice(6),j,c.id==='g9-ch9'?window.TRIGGLE_PROB_LESSONS[j]:null);
    }
  }
}
const {lessons,legacyConcepts,items}=JSON.parse(execFileSync('python3',['-c','import infinity,json;print(json.dumps(infinity.catalogue()))'],{cwd:g12,maxBuffer:5e6}));
read(site,'assets/matrix-core.js');
read(g12,'web/labs.js');
read(g12,'prism_fusion/lessons.js');
const labs=vm.runInContext('Labs',context);
const titles=vm.runInContext('('+fs.readFileSync(path.join(g12,'web/reader.js'),'utf8').match(/const chapterTitles=(\{[^;]+\});/)[1]+')',context);
titles[1]=pair('Applications of Matrices and Determinants','அணிகள் மற்றும் அணிக்கோவைகளின் பயன்பாடுகள்');
titles[2]=pair('Complex Numbers','கலப்பு எண்கள்');
for(let n=1;n<=12;n++){
  const fusion=window.PrismFusion.journey(n);
  const rows=fusion.length?fusion:[...legacyConcepts,...lessons].filter(s=>s.chapter===n);
  for(const [j,s] of rows.entries()){
    const matrix=s.id.startsWith('lab-');
    const source=matrix?'web/labs.js':fusion.length?'prism_fusion/lessons.js':'infinity/'+(n<5?'algebra':n<7?'geometry':n<11?'calculus':'probability')+'.py';
    add(12,n,titles[n],matrix?{...s,...labs[j]}:s,'development/g12/'+source,'#'+(s.route||'concept/'+s.id),j);
  }
}
assert.equal(catalogue.size,29);
for(const id of Object.keys(focus))assert(inventory.some(r=>r.id===id),id);
for(const [key,{grade,chapter,topics}] of catalogue){
  const entries=topics.flatMap(x=>[
    ...x.entries.map((id,i)=>({id,topic:x.id,type:x.type,record:x.rules.length?'rules/'+i:'intro'})),
    ...(x.ideas||[]).map((v,i)=>({id:x.id+'-'+v.id,topic:x.id,type:v.type,record:'ideas/'+i}))
  ]);
  const books=provenance(grade,chapter);
  const {evidence,numbered}=require('./chapters/'+grade+'.'+chapter+'.json');
  assert.deepEqual(new Set(Object.keys(evidence)),new Set(entries.map(e=>e.id)),key);
  for(const id of Object.values(numbered))assert(evidence[id],id);
  for(const entry of entries){
    Object.assign(entry,require('./comparisons.cjs')(entry.id,books));
    const {argument,basis,pages}=evidence[entry.id];
    const labels=Object.keys(numbered).filter(l=>numbered[l]===entry.id);
    const locate=lang=>pages[lang].map(pdf=>({pdf,printed:pdf-books[lang].pdfStart+books[lang].printedStart}));
    assert(argument&&['text','application'].includes(basis)&&pages.en.length&&pages.ta.length,entry.id);
    entry.sourceReview={edition:2025,en:locate('en'),ta:locate('ta'),basis,argument,labels};
  }
  audit.push({key,grade,chapter,books,topics:topics.length,entries,
    status:'Bilingual source review with mathematical arguments. No editorial certification.',
    reviewedEntries:entries.length,...require('./audit.cjs')(grade,chapter,topics)});
}
for(const row of audit){
  const mapped=new Set(row.sections.flatMap(s=>[...s.candidates,...s.editorialLinks]));
  for(const e of row.entries)assert(mapped.has(e.topic),e.id+' lacks a section candidate');
  for(const lang of ['en','ta']){
    const b=row.books[lang];
    let last=b.pdfStart;
    for(const s of row.sections){
      const pdf=s.headingPdfPage[lang];
      assert(Number.isInteger(pdf)&&pdf>=last,row.key+' '+s.id+' '+lang);
      last=pdf;
    }
  }
}
const ids=audit.flatMap(x=>x.entries.map(y=>y.id));
assert.equal(new Set(ids).size,ids.length);
assert.equal(new Set(inventory.map(x=>x.id)).size,inventory.length);
function write(file,data){
  const text=JSON.stringify(data,null,2)+'\n';
  if(process.argv.includes('--check'))assert.equal(fs.readFileSync(file,'utf8'),text,file);
  else fs.writeFileSync(file,text);
}
for(const grade of [9,10,12]){
  const dir=path.join(grade===12?g12:site,'revision');
  const list=[];
  for(const [key,c] of catalogue)if(c.grade===grade){
    list.push({chapter:c.chapter,title:c.title});
    write(path.join(dir,key+'.json'),c);
  }
  write(path.join(dir,'g'+grade+'.json'),list);
}
write(path.join(root,'docs/socrates/revision-audit.json'),audit);
write(path.join(root,'docs/socrates/coverage.json'),inventory);
console.log(catalogue.size,'chapters',inventory.length,'concepts',inventory.flatMap(x=>x.revision).length,'revision entries');
