'use strict';
const fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const assert=require('node:assert/strict'),katex=require('katex');
const site=path.resolve(__dirname,'..');
const window={};
const run=file=>vm.runInNewContext(fs.readFileSync(path.join(site,file),'utf8'),{window,console},{filename:file});
const files={
 9:['set-language-path','real-numbers/g9-ch2-concepts','g9-algebra-chapter','g9-geometry-concepts','g9-coordinates-concepts','g9-trigonometry-concepts','g9-mensuration-chapter','g9-statistics-concepts','g9-probability-chapter'],
 10:['g10-relations-concepts',...Array.from({length:7},(_,i)=>'g10-ch'+(i+2)+'-concepts')]
};
const keys=['SET_PATH','REAL_PATH','ALGEBRA_PATH','GEOMETRY_LESSONS','COORDINATE_LESSONS','TRIGONOMETRY_LESSONS','MENSURATION_PATH','STATISTICS_LESSONS','PROB_PATH'];
const runtime=require('./curriculum_bulk.cjs').loadRuntime();
const records=[],ids=new Set(),routes=new Set(),badLinks=[];
run('assets/athena.js');
for(const grade of [9,10]){
 const questions=new Set(runtime.classes[grade].items.map(q=>q.id));
 for(const [index,name] of files[grade].entries()){
  const n=index+1,chapter=`g${grade}-ch${n}`;
  const source='data/'+name+'.js';
  run(source);
  if(chapter==='g9-ch7')run('data/g9-mensuration-remaining.js');
  const key=grade===9?keys[index]:n===1?'RELATIONS_LESSONS':'G10_CH'+n+'_PATH';
  const data=window['TRIGGLE_'+key];
  const stages=[...(data.stages||data)];
  if(chapter==='g9-ch5'){
    run('data/g9-ch5-distance-concept.js');
    stages.splice(2,0,...window.TRIGGLE_G9_CH5_PATH.stages);
  }
  for(const [i,s] of stages.entries()){
   const routeKey=chapter==='g9-ch5'?[1,2,0,3,4,5,6][i]:i;
   const id=s.id||chapter+'-section-'+s.section;
   const route=`/site/?class=${grade}&chapter=${chapter}&section=concepts&concept=${routeKey}`;
   assert(!ids.has(id)&&!routes.has(route),id);
   ids.add(id);routes.add(route);
   const prob=chapter==='g9-ch9'?window.TRIGGLE_PROB_LESSONS[i]:null;
   const title=prob?.heading||s.title;
   const lesson=prob||s;
   for(const lang of ['en','ta']){
     assert(title[lang]?.trim()&&!/English version only|content pending/.test(JSON.stringify(lesson)),id);
     assert((prob?.[lang]?.intro||s.idea?.[lang]||s.intro?.[lang]||s.firstGlance?.[lang]||s.lesson||s.explanation),id);
   }
   const check=prob?.en||s.practice||s;
   if(check.choices){
     const correct=prob?.correct??check.correct;
     assert(Number.isInteger(correct)&&correct>=0&&correct<check.choices.length,id);
     assert(check.why||check.feedback||prob?.ta?.hint,id);
   } else if(s.check){
     assert.equal(s.check.options.filter(o=>o.correct).length,1,id);
     assert(s.check.options.every(o=>o.feedback.en&&o.feedback.ta),id);
   } else assert(s.views?.length||s.transfers?.length||id==="g9-ch3-what-is-polynomial"&&s.lesson,id);
   if(s.views)for(const view of s.views){
     const practice=view.practice||s.practice;
     assert(practice.choices[practice.correct]&&practice.feedback.length===practice.choices.length,id);
   }
   const links=[ s.practiceId,s.secondaryPracticeId,s.tertiaryPracticeId,s.exercise,...(s.relatedQuestionIds||[]),...(s.additionalExercises||[])].filter(Boolean);
   if(chapter==='g9-ch1'){
     const seen=new Set(runtime.classes[grade].items.filter(q=>links.includes(q.id)).map(q=>q.exercise));
     for(const q of runtime.classes[grade].items){
       if(q.setConcept===id&&!seen.has(q.exercise)&&!/^Example/.test(q.label?.en||'')){
         seen.add(q.exercise);links.push(q.id);
       }
     }
   }
   for(const link of links)if(!questions.has(link))badLinks.push([id,link]);
   const video=s.localizedVideos?.en||s.video;
   if(video)assert(video.language==='en'&&/^https:\/\/pub-ed71b86e97a64b428086e292b26fb7a2\.r2\.dev\/.+\.mp4$/.test(video.src)&&video.durationSeconds>0,id);
   const lab=window.Athena.lesson(id,(en)=>en);
   if(lab){
     function sweep(args){
       if(args.length<lab.controls.length){
         const [,lo,hi,,step=1]=lab.controls[args.length];
         for(let v=lo;v<=hi;v+=step)sweep([...args,v]);
         return;
       }
       const [svg,,eq]=lab.draw(...args);
       assert(!/NaN|Infinity|undefined/.test(svg+eq),id);
       katex.renderToString(eq);
       const [a,b,n]=args;
       if(id==='g10-ch2-ap')assert(eq.endsWith('='+Array.from({length:n-1}).reduce(x=>x+b,a)));
       if(id==='real1')assert(eq.includes('='+ (1+2**(-a))+'<'));
       if(id==='g9-ch3-algebraic-identities')assert(eq.startsWith((a*a+2*a*b+b*b)+'='));
       if(id==='g9-ch5-distance-formula')assert(eq.endsWith('{'+Math.round(Math.hypot(a,b)**2)+'}'));
       if(id==='g10-ch4-similarity-vs-congruence')assert(eq.includes('{'+Math.hypot(3*a,4*a)+'}'));
       if(id==='g10-ch8-standard-deviation')assert(eq.includes('{'+(10-(10-a))**2+'+0+'+a*a+'}'));
     }
     sweep([]);katex.renderToString(lab.rule);
   }
   const renderer=prob?'g9-probability-concepts':s.check?'g9-concept-lessons':({'g9-ch1':'set-language-journey','g9-ch2':'real-numbers-journey','g9-ch3':'g9-algebra-concepts','g9-ch8':'g9-statistics-concepts'})[chapter]||'chapter-hub';
   records.push({id,grade,chapter,section:s.section,title,route,source:id==='g9-ch5-distance-formula'?'data/g9-ch5-distance-concept.js':chapter==='g9-ch7'&&i?'data/g9-mensuration-remaining.js':source,
     references:s.pages||s.page||{en:s.section,ta:s.section},renderer:'assets/'+renderer+'.js',
     interaction:s.visual?.id||s.visual?.kind||s.visual||(s.activity?'choice activity':s.views?'data views':s.lesson?'algebra exploration':prob?'probability simulation':'number line or experiment'),
     practice:id==="g9-ch3-what-is-polynomial"?"classification":s.transfers?'transfer':s.check?'choice with feedback':'MCQ',exercises:links,video:video||null,translation:'en + ta, independent review pending',athena:!!lab});
  }
 }
}
console.log('Missing targets',badLinks);
assert.equal(badLinks.length,0);
assert.equal(records.filter(r=>r.grade===9).length,58);
assert.equal(records.filter(r=>r.grade===10).length,97);
assert.equal(records.filter(r=>r.athena).length,6);
const file=path.resolve(site,'../docs/ATHENA_ZEN_CONCEPT_INVENTORY.json');
const output=JSON.stringify(records,null,2)+'\n';
if(process.argv.includes('--write'))fs.writeFileSync(file,output);
else assert(fs.readFileSync(file,'utf8')===output,'Inventory drift');
console.log('ATHENA verified',records.length,'routes and',records.filter(r=>r.video).length,'video records');
