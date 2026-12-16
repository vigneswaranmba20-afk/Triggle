'use strict';

const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const {loadRuntime,hashRecord}=require('./curriculum_bulk.cjs');
const prepare=require('../assets/student-records.js');
const katex=require('../assets/vendor/katex/katex.min.js');
const site=path.resolve(__dirname,'..');
const registry='data/g9-ch1-zen-presentation.js';
const plain=parts=>parts.map(part=>typeof part==='string'?part:part.fallback).join('');

function sources(){
  const scope=vm.createContext({window:{},console});
  for(const file of loadRuntime(undefined,{omit:[registry]}).loaded){
    vm.runInContext(fs.readFileSync(path.join(site,file),'utf8'),scope,{filename:file});
  }
  const items=prepare(scope.window)[9].items.filter(item=>String(item.chapter)==='1'&&item.kind!=='practice');
  return {scope,items:JSON.parse(JSON.stringify(items))};
}

function validate(){
  const {scope,items}=sources();
  const before=hashRecord(scope.window.TRIGGLE_CLASSES);
  vm.runInContext(fs.readFileSync(path.join(site,registry),'utf8'),scope,{filename:registry});
  const data=JSON.parse(JSON.stringify(scope.window.TriggleG9Ch1ZenPresentation));
  assert.equal(hashRecord(scope.window.TRIGGLE_CLASSES),before,'Presentation must not mutate canonical records');
  assert.equal(data.scope,'g9-ch1');
  assert.equal(data.editorialReview,'assistant-reviewed');
  assert.equal(data.teacherReview,'pending','AI review must never imply teacher approval');
  assert.equal(items.length,155);
  assert.deepEqual(Object.keys(data.items).sort(),items.map(item=>item.id).sort(),'Every exercise and example reviewed, practice excluded');
  vm.runInContext(fs.readFileSync(path.join(site,'assets/zen-presentation.js'),'utf8'),scope);
  const engine=scope.window.TriggleZen;
  const item=items[0],working={math:{latex:'x'},en:'Source'};
  for(const grade of [9,10,12]){
    const registry={scope:'g'+grade+'-ch1',items:{[item.id]:{question:{en:[]},exam:{0:{en:['Short']}}}}};
    assert.equal(engine.resolve(registry,grade,{...item,chapter:2},'en'),null);
    assert.equal(engine.resolve(registry,grade,{...item,kind:'practice'},'en'),null);
    const view=engine.resolve(registry,grade,item,'en');
    assert.equal(view.question,null,'empty copy uses source');
    assert.equal(view.examWorking(0,working).math,working.math);
    assert.equal(view.examWorking(0,working).en,'Short');
    assert.equal(engine.resolve(registry,grade,item,'ta').examWorking(0,working),working);
    assert.equal(working.en,'Source');
  }
  let formulas=0,prose=0;
  function segments(parts,label,lang){
    assert(Array.isArray(parts)&&parts.length,label+' has authored content');
    for(const part of parts){
      if(typeof part==='string')continue;
      assert(part&&typeof part==='object'&&typeof part.latex==='string'&&typeof part.fallback==='string'&&part.fallback.trim(),label+' explicit math and fallback');
      assert(Object.keys(part).every(key=>['latex','fallback','display'].includes(key)),label+' supported segment');
      katex.renderToString(part.latex,{displayMode:part.display===true,throwOnError:true,strict:'error',trust:false});
      formulas++;
    }
    assert(plain(parts).trim(),label+' nonempty');
    if(lang==='ta'&&parts.some(part=>typeof part==='string'&&part.trim()))assert(/\p{Script=Tamil}/u.test(plain(parts)),label+' Tamil wording');
  }
  // The pilot spells out two side counts and writes the doubling relation as y = 2x.
  // Compare numeric givens offline, including repeated occurrences.
  const numbers=text=>text.replace(/ஒன்று முதல் 100/g,'1 முதல் 100').replace(/four equal sides/g,'4 equal sides')
    .replace(/five sides|ஐந்து பக்கங்கள்/g,'5').replace(/two times of x|இருமடங்கு/g,'2')
    .match(/\d+/g)?.sort()||[];
  for(const item of items){
    const entry=data.items[item.id];
    assert.equal(entry.sourceSha256,hashRecord(item),item.id+' source changed: presentation needs review');
    assert(Object.keys(entry).every(key=>['question','exam','sourceSha256'].includes(key)),item.id+' presentation-only fields');
    for(const lang of ['en','ta']){
      segments(entry.question[lang],item.id+' question '+lang,lang);
      assert.deepEqual(numbers(plain(entry.question[lang])),numbers(item.q[lang]),item.id+' '+lang+' numeric givens');
      const labels=text=>[...text.matchAll(/\((i|ii|iii|iv|v|vi|vii)\)/g)].map(match=>match[1]);
      assert.deepEqual(labels(plain(entry.question[lang])),labels(item.q[lang]),item.id+' '+lang+' subpart order');
    }
    for(const [index,copy] of Object.entries(entry.exam||{})){
      assert(/^\d+$/.test(index)&&Number(index)<item.steps.length,item.id+' existing source step '+index);
      const stages=scope.window.TriggleG9SocratesChapter1[item.id]?.stages;
      if(stages)assert(stages.some(stage=>stage.indexes.includes(Number(index))),item.id+' exam source step '+index);
      assert.deepEqual(Object.keys(copy).sort(),['en','ta']);
      for(const lang of ['en','ta'])segments(copy[lang],item.id+' step '+index+' '+lang,lang);
      prose++;
    }
  }
  for(const id of ['g9-ch1-ex1.6-q8','g9-ch1-ex1.7-q12']){
    assert(!scope.window.TriggleG9SocratesChapter1[id],id+' existing assessment exclusion preserved');
  }
  // Independent checks of the two diagnostic results: no invented premise.
  assert.equal(400+200-50,550);
  assert(550>500);
  assert.equal(Math.max(0,35+20-50),5);
  assert.equal(Math.min(35,20),20);
  const a=plain(data.items['g9-ch1-ex1.6-q8'].question.en);
  for(const value of ['500','400','200','50'])assert(a.includes(value),'inconsistent survey given '+value);
  const b=plain(data.items['g9-ch1-ex1.7-q12'].question.en);
  assert(!/everyone|every boy|all (?:the )?boys|at least one/i.test(b),'Do not add the missing sports premise');
  return {records:items.length,formulas,examExplanations:prose};
}

const representatives=[
  'g9-ch1-ex1.1-q3-a-i','g9-ch1-ex1.2-q4-iv','g9-ch1-ex1.3-q6',
  'g9-ch1-ex1.5-q3','g9-ch1-ex1.6-q8','g9-ch1-ex1.7-q1',
  'g9-ch1-ex1.7-q12','c9-1-example-1-30','c9-1-example-1-35'
];

async function checkBrowser(page,base,{all=false,width=390}={}){
  await page.setViewportSize({width,height:844});
  const ids=all?sources().items.map(item=>item.id):representatives;
  const tested=[];
  for(const id of ids){
    const url=new URL('index.html',base);url.search=new URLSearchParams({class:'9',question:id,lang:'en'});
    // Bound history writes per document when exercising all routes in WebKit.
    if(all&&tested.length%20)await page.evaluate(route=>{
      history.pushState({},'',route);
      dispatchEvent(new PopStateEvent('popstate'));
    },url.href);
    else await page.goto(url.href,{waitUntil:'domcontentloaded'});
    await page.locator('#pilotOriginalQuestion').waitFor();
    const results=await page.evaluate(({id,width})=>{
      const failures=[];
      const source=window.TRIGGLE_CLASSES[9].items.find(item=>item.id===id);
      const entry=window.TriggleG9Ch1ZenPresentation.items[id];
      const q=()=>document.getElementById('questionText');
      const flatten=parts=>parts.map(part=>typeof part==='string'?part:part.fallback).join('');
      const readable=element=>{
        const copy=element.cloneNode(true);
        copy.querySelectorAll('[data-math-fallback]').forEach(math=>math.replaceWith(math.dataset.mathFallback));
        return copy.textContent;
      };
      const sourceBefore=JSON.stringify(source);
      const equations=()=>Object.fromEntries([...document.querySelectorAll('#stepsList [data-source-step]')].map(row=>[row.dataset.sourceStep,row.querySelector('.step-equation')?.innerHTML]));
      for(const lang of ['en','ta']){
        document.getElementById(lang==='en'?'langEn':'langTa').click();
        const original=document.querySelector('#pilotOriginalQuestion>div');
        if(original?.dataset.originalQuestion!==source.q[lang])failures.push(lang+' original source');
        if(original&&readable(original)!==source.q[lang])failures.push(lang+' rendered original wording');
        if(source.dataTable){
          const table=q().querySelector('table');
          const expected=[source.dataTable[lang]?.headers||source.dataTable.headers,...source.dataTable.rows];
          const cells=table&&Array.from(table.rows,row=>Array.from(row.cells,cell=>readable(cell).trim()));
          if(q().querySelectorAll('table').length!==1||JSON.stringify(cells)!==JSON.stringify(expected.map(row=>row.map(String))))failures.push(lang+' table headers or values');
        }
        const actual=q().cloneNode(true);actual.querySelectorAll('.triggle-mcq-choices,.triggle-mcq-feedback,.triggle-table-wrap').forEach(el=>el.remove());
        if(readable(actual)!==flatten(entry.question[lang]))failures.push(lang+' default authored question');
        if(source.choices&&q().querySelectorAll('.triggle-mcq-btn').length!==source.choices.length)failures.push(lang+' MCQ choices');
        document.querySelector('.vp-toggle [data-mode=exam]')?.click();
        const exam=equations(),answer=document.querySelector('.final-answer-value')?.innerHTML;
        for(const [index,copy] of Object.entries(entry.exam||{})){
          const reason=document.querySelector('#stepsList [data-source-step="'+index+'"] .step-reason');
          if(!reason){failures.push(lang+' missing exam source step '+index);continue;}
          if(readable(reason)!==flatten(copy[lang]))failures.push(lang+' concise reason '+index);
        }
        const prompt=q().innerHTML;
        document.querySelector('.vp-toggle [data-mode=detailed]')?.click();
        const detailed=equations();
        for(const [index,math] of Object.entries(exam))if(detailed[index]!==math)failures.push(lang+' equation changed '+index);
        if(document.querySelector('.final-answer-value')?.innerHTML!==answer)failures.push(lang+' final answer changed');
        if(q().innerHTML!==prompt)failures.push(lang+' prompt differs between modes');
        document.getElementById('pilotOriginalQuestion').open=true;
        if(document.querySelector('#lessonCard .katex-error,#lessonCard .math-fallback'))failures.push(lang+' formula error');
        if(document.documentElement.scrollWidth>width+1)failures.push(lang+' page overflow');
        if(document.getElementById('g10PracticeOpen')?.getBoundingClientRect().height)failures.push(lang+' similar-question launch');
        document.getElementById('pilotOriginalQuestion').open=false;
      }
      if(JSON.stringify(source)!==sourceBefore)failures.push('canonical source mutated');
      return failures;
    },{id,width});
    assert.deepEqual(results,[],id+' bilingual presentation');
    tested.push(id);
  }
  return tested;
}

module.exports={validate,checkBrowser,sources};
if(require.main===module)console.log('Grade 9 Chapter 1 Zen presentation:',validate());
