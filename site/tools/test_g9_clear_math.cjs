'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const {createHash}=require('node:crypto');
const {load,build,expression,rich}=require('./build_g9_math.cjs');
const katex=require('../assets/vendor/katex/katex.min.js');
const tableAudit=require('../../docs/audit/AUD14_02_FOUR_FIGURE_TABLE_EVIDENCE.json');
const tableFollowup=require('../../docs/audit/AUD14_02_Q4_Q6_TABLE_EVIDENCE.json');
const sourceChoices=require('../../docs/audit/AUD14_03_EX61_EX65_SOURCE_EVIDENCE.json');
const bilingualGeometry=require('../data/textbook-fidelity/g9-ch4-bilingual-20261124.json');
const [mensurationRatio]=require('../data/textbook-fidelity/g9-ch7-frontier-ratio.json').items;
const previousMcqRecords=new Map(require('../data/textbook-fidelity/g9-ch3-frontier-mcq.json').items.map(item=>[item.id,item.previousReader]));
const previousTrigonometryRecords=new Map(require('../data/textbook-fidelity/g9-ch6-frontier-source.json').items.filter(item=>item.originalReaderFields).map(item=>[item.id,item.originalReaderFields]));
const root=path.resolve(__dirname,'..'),read=file=>fs.readFileSync(path.join(root,file),'utf8');
assert.equal(read('data/g9-clear-math.js'),build(),'Reproducible presentation must track canonical content');
const ctx={window:{katex}};vm.createContext(ctx);
vm.runInContext(read('assets/math-notation.js'),ctx);
vm.runInContext(read('data/g9-clear-math.js'),ctx);
const {render}=ctx.window.TriggleNotation,{get}=ctx.window.TriggleG9Math;
const fallback=v=>Array.isArray(v)?v.map(fallback).join(''):typeof v==='string'?v:v.fallback;
let formulas=0;
function check(value,original,id){
 assert.equal(fallback(value),original,'Verbatim wording and every calculation: '+id);
 for(const part of Array.isArray(value)?value:[value]){
  if(typeof part==='string')assert.doesNotMatch(part,/\\(?:[a-z]{2,}|[()[\]])|[0-9A-Za-z]\^(?:\{|\(|[0-9A-Za-z])/i,'No raw TeX or caret powers in rendered prose: '+id);
  if(part?.questionOption)check(part.questionOption,part.fallback,id+' option');
  if(part?.latex){
   const html=render(part);assert(!html.includes('data-math-error'),id+': '+part.latex);
   assert(html.includes('<math')&&html.includes('katex-html'),'Accessible and visual math: '+id);formulas++;
  }
 }
}
const authored=load().filter(q=>q.notationSource==='authored');
assert.equal(authored.length,133);
for(const item of authored) assert.equal(get(item),undefined,item.id+' uses source-authored notation');
const items=load({legacyNotationOnly:true});assert.equal(items.length,624);
assert.equal(new Set(items.map(q=>q.id)).size,624,'Student-facing IDs must be unique');
assert.equal(items.filter(q=>q.kind!=='practice').length,615);
// Pin order, question wording, answers, equations and all other reasons to
// main at 31f4a4e, including the Algebra coefficient pilot. Approved changes:
// the edited Statistics reasons, and AUD13-02's three independently checked
// Grade 9 Ex5.2 distance-formula proofs. The original per-record preservation
// hashes remain immutable; test_standard_solutions checks the narrow exception
// using docs/audit/AUD13_02_CORRECTION_HASHES.json.
const revisedReasons={
 'g9-ch8-ex8.1-q5':[3],
 'g9-ch8-ex8.1-q7':[1,3],
 'g9-ch8-ex8.1-q8':[0,2],
 'g9-ch8-ex8.2-q5':[1,2,3],
 'g9-ch8-ex8.3-q5':[0,2],
 'g9-ch8-ex8.3-q6':[0,1,3],
};
const q5=items.find(q=>q.id==='g9-ch9-ex9.2-q5');
assert.equal(q5.steps.length,6,'Ex 9.2 Q5 retains 5 canonical steps plus AUD06-01 inclusive clarification');
assert.match(q5.steps[3].eq,/37\|50/);
// AUD14-02 restores the exact baseline projection only for this legacy whole-grade
// hash check. The actual six corrected source records are separately pinned by
// test_standard_solutions and test_g9_ch6_aud14_02; no check is weakened.
const ch5NewIds=items.slice(-50).map(q=>q.id);
assert.equal(ch5NewIds.filter(id=>/^g9-ch5-ex5\.[1-6]-q\d+$/.test(id)).length,50,'50 new Grade 9 Ch5 IDs appended');
const newIds=new Set(['q2-i','q2-ii','q2-iii','q2-iv','q2-v','q3-i','q3-ii'].map(p=>'c9-exercise-6-4-'+p).concat(ch5NewIds));
assert.equal(JSON.stringify(items.slice(-57).map(q=>q.id)),JSON.stringify([...newIds]),'Only approved legacy-notation Ch6 and Ch5 IDs appended');
const preservation=items.filter(q=>!newIds.has(q.id)).map(q=>{
 const legacy=tableAudit.records[q.id]||tableFollowup.records[q.id];
 const questionOriginal=sourceChoices.records[q.id];
 // Check the current record before reconstructing its original Tamil placeholders
 // for the old whole-grade digest. Original English, equations and order stay live inputs.
 const bilingual=bilingualGeometry.records[q.id];
 if(bilingual)assert.equal(createHash('sha256').update(JSON.stringify(q)).digest('hex'),bilingual.reviewedRecordSha256,'Exact bilingual geometry '+q.id);
 let question=questionOriginal?.originalRecord?.q||q.q;
 let steps=legacy?.originalSteps||legacy?.originalRecord?.steps||q.steps;
 if(/^g9-ch(?:7-ex7\.[1-4]|8-ex8\.[1-4]|9-ex9\.[1-3])-q\d+$/.test(q.id)){
  question={...q.q,ta:'English-language question; Tamil version pending. '+q.q.en};
  steps=q.steps.map(step=>({...step,ta:'English explanation (Tamil version pending): '+step.en}));
 }
 if(bilingual){
  question={...q.q,ta:'English-language question; Tamil version not changed. '+q.q.en};
  steps=q.steps.map(step=>({...step,ta:'English explanation (Tamil unchanged): '+step.en}));
 }
 // The original Exercise 1.2 release was English-only. Compare the same
 // projection here; the combined release test checks the new Tamil content.
 if(q.chapter==='1'&&q.exercise==='1.2'){
  question={en:q.q.en};
  steps=steps.map(({ta,...original})=>original);
 }
 const algebra=require('../data/textbook-fidelity/g9-ch3-ex3-1-q10-q12-bilingual.json').records[q.id];
 if(algebra){
  question=algebra.originalFields.q;
  steps=steps.map((step,index)=>({...step,ta:algebra.originalTamilReasons[index]}));
 }
 const ratio=q.id===mensurationRatio.id?mensurationRatio:null;
 if(ratio){
  const original=ratio.previousReader.lastStep;
  steps=[...steps.slice(0,2),{...original,ta:'English explanation (Tamil version pending): '+original.en}];
 }
 const previousMcq=previousMcqRecords.get(q.id);
 const previousTrigonometry=previousTrigonometryRecords.get(q.id);
 if(previousMcq)steps=previousMcq.steps;
 if(previousTrigonometry?.q)question=previousTrigonometry.q;
 if(previousTrigonometry?.steps)steps=previousTrigonometry.steps;
 if(q.id==='g9-ch3-ex3.12-q1-iv'){
  assert.match(steps[0].en,/either x or y is zero.*forces the other to be zero.*\(0, 0\) satisfies both equations.*divide by xy/);
  assert.match(steps[0].ta,/ஒன்று பூச்சியமானால்.*மற்றொன்றும் பூச்சியமாகும்.*\(0, 0\) இரு சமன்பாடுகளையும் நிறைவு செய்கிறது/);
  // Verify the original preservation hash after substituting the prior
  // wording of the one corrected step. Its equation remains hash-pinned.
  steps=[{...steps[0],
   en:'Put u = 1/x, v = 1/y: 3u + 6v = 7 and 9u + 3v = 11.',
   ta:'(0, 0) ஒரு தீர்வு. x, y ≠ 0 எனில் u = 1/x, v = 1/y என்க.'
  },...steps.slice(1)];
 }
 const answer=previousMcq?.answer??previousTrigonometry?.answer??ratio?.previousReader.answer??(legacy?(legacy.originalFinalAnswer||legacy.unchangedFinalAnswer):q.answer);
 return [q.id,q.chapter,q.exercise,q.kind,question,answer,
  steps.filter((_,idx)=>!(q.id==='g9-ch9-ex9.2-q5'&&idx===3)).map(({en,ta,eq},index)=>revisedReasons[q.id]?.includes(index)?[null,null,eq]:[en,ta,eq])];
});
console.log('AUD13-02 G9_GRADE_PRESERVATION_SHA256 '+createHash('sha256').update(JSON.stringify(preservation)).digest('hex'));
assert.equal(createHash('sha256').update(JSON.stringify(preservation)).digest('hex'),'b60a2f197253c14ef5df2c67d1cf33e8b6b7beeb947da5eb5e98866bc3bedcf0');
assert.deepEqual(Array.from({length:9},(_,i)=>items.filter(q=>+q.chapter===i+1).length),[65,121,226,12,59,47,37,31,26]);
assert.equal(items.filter(q=>q.chapter==='2'&&q.kind==='textbook-exercise').length,120);
assert.equal(items.filter(q=>q.chapter==='3'&&q.kind!=='practice').length,224);
let optionRecords=0;
for(const q of items){
 const before=JSON.stringify(q),p=get(q);assert(p,q.id);assert.equal(p.steps.length,q.steps.length);
 for(const lang of ['en','ta'])check(p.questionMath[lang]||p.questionMath.en,q.q[lang]||q.q.en,q.id+' '+lang);
 if(typeof q.answer==='object'||p.answerMath?.en){check(p.answerMath.en,q.answer?.en||q.answer,q.id+' answer en');if(p.answerMath.ta)check(p.answerMath.ta,q.answer?.ta||q.answerTa||q.answer,q.id+' answer ta');}
 else check(p.answerMath,q.answer,q.id+' answer');
 q.steps.forEach((s,i)=>{if(s.eq!==undefined)check(p.steps[i].math,s.eq,q.id+' step '+i);for(const lang of ['en','ta'])check(p.steps[i].reasonMath[lang]||p.steps[i].reasonMath.en,s[lang]||s.en,q.id+' reason '+i+' '+lang);});
 if(Array.isArray(p.questionMath.en)&&p.questionMath.en.some(part=>part?.questionOption)){
  optionRecords++;
  for(const lang of ['en','ta']){
   const choices=p.questionMath[lang].filter(part=>part?.questionOption);
   assert.deepEqual(Array.from(choices,part=>part.questionOption[0]),['(1) ','(2) ','(3) ','(4) '],q.id+' each option has its original label');
  }
 }
 assert.equal(JSON.stringify(q),before,'Canonical question object is never mutated');
}
// The 2025 English Exercise 6.5 original (1)–(4) choices are now visibly
 // restored on eight published MCQ records, in addition to the 50 prior
 // fully structured Grade 9 question-option records.
 const newlyRestored=['q1','q2','q3','q4','q7','q8','q9','q10'].map(id=>'c9-exercise-6-5-'+id);
 for(const id of newlyRestored){
  const q=items.find(x=>x.id===id),present=get(q);
  assert(q&&present,'Original 2025 MCQ record preserved '+id);
  for(const lang of ['en','ta']){
   const choices=present.questionMath[lang].filter(x=>x?.questionOption);
   assert.equal(choices.length,4,'2025 Grade 9 four-option source math layout '+id+' '+lang);
  }
 }
 assert.equal(optionRecords,50+newlyRestored.length,'Only eight original textbook choice sets added to the existing 50');
assert.match(get(items.find(q=>q.id==='g9-ch2-ex2-q4-i')).steps[1].math.latex,/\\Rightarrow.*\\Rightarrow/);
assert.match(get(items.find(q=>q.id==='g9-ch4-ex4.2-q1')).steps[2].math.latex,/\\Rightarrow/);
assert(formulas>3800,'Full question, explanation, working and answer coverage');
for(const q of [{id:items[0].id,classNum:10,chapter:'2'},{id:items[0].id,classNum:11,chapter:'1'},{id:'g9-ch2-example-1',classNum:9,chapter:'2'}])assert.equal(get(q),undefined,'Scope excludes other grades/chapters and archived examples');
const compact=source=>expression(source).latex.replace(/\s/g,'');
assert.equal(compact('3√5/√6'),'\\frac{3\\sqrt{5}}{\\sqrt{6}}','Coefficient and radical belong in the numerator');
assert.equal(compact('1/x²'),'\\frac{1}{x^{2}}','Power belongs to denominator');
assert.equal(compact('¹⁸√5⁶'),'\\sqrt[18]{5^{6}}','Multi-digit root index and radicand power');
assert.equal(compact('9^(−3/2)'),'9^{\\frac{-3}{2}}','Signed fractional exponent');
assert.equal(compact('√(4/5)'),'\\sqrt{\\frac{4}{5}}','Fraction inside the radical');
assert.equal(compact('0.3(4)'),'0.3\\overline{4}','Only recurring digits receive the bar');
assert.equal(compact('3⅔'),'3\\,\\frac{2}{3}','Mixed number retains its whole part');
assert.equal(compact('−5 3/11'),'-5\\,\\frac{3}{11}','Negative mixed number must not turn into a product or an improper numerator');
assert.equal(compact('4 9/35'),'4\\,\\frac{9}{35}','Mixed number whitespace is meaningful');
assert.equal(rich('a pure surd'),'a pure surd','Prose articles remain prose');
assert.equal(rich('Recurring, period 2'),'Recurring, period 2','Period length remains prose');
const roots=items.find(q=>q.id==='g9-ch3-ex3.2-q4'),rootPresentation=get(roots);
assert.equal(rootPresentation.questionMath.en.filter(p=>p?.latex).length,4,'All four polynomial equations are typeset, including labels separated by a single space');
assert.match(rootPresentation.answerMath.latex,/begin\{gathered\}/,'Answer labels stay with their fractional results');
for(const step of rootPresentation.steps)assert(!JSON.stringify(step.math).includes('[t]'),'No unsupported array position option may leak into the visible mathematics');
assert.match(rich('x²+1/x²=(2√5)²−2=20−2=18',{display:true}).latex,/begin\{aligned\}/,'Calculation chains align on separate lines');
assert.match(rich('√48=4√3; √32=4√2',{display:true}).latex,/begin\{gathered\}/,'Related equalities share compact rows');
assert.equal(fallback(rich('Find 1/x² (where x≠0).')),'Find 1/x² (where x≠0).');
const html=read('index.html'),sw=read('service-worker.js');
assert(html.indexOf('data/g9-clear-math.js')>html.indexOf('data/textbook-exercises/g9-ch3-ex3-2-q4-en.js'));
assert(html.indexOf('data/g9-clear-math.js')<html.indexOf('assets/app.js'));
assert(sw.includes("'./data/g9-clear-math.js'"));assert(sw.includes('g9-clear-math'));
console.log('PASS Grade 9: '+items.length+' records across all nine chapters, '+formulas+' valid offline TeX formulas, bilingual fallbacks, fractional powers, radical/fraction grouping, recurring decimals, aligned steps and isolated presentation.');
