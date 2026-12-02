// Reconcile the source inventory with browser observations without dropping blocked or bundled tasks.
'use strict';
const fs=require('node:fs');
const path=require('node:path');
const {ROOT,loadRuntime}=require('../../../../site/tools/curriculum_bulk.cjs');
const {reviewReference,statistics,mensuration,lateSequences,earlyMath,earlyAlgebra,relations}=require('./reviewed.cjs');
const source=require('../../../curriculum/grade-10/trace/g10-2025-complete-inventory.json');
const {items:clarifications}=require('../../../../site/data/textbook-fidelity/aegis-2025-source-clarifications.json');
const grade10Clarifications=new Map(clarifications.filter(row=>row.grade===10).map(row=>[
  [row.exercise,row.number,row.part].join('/'),row
]));
const read=filename=>JSON.parse(fs.readFileSync(filename,'utf8'));
const numbers=v=>[...new Set([v].flat(Infinity).filter(Number.isInteger))].sort((a,b)=>a-b);
function pages(v) {
  if(!v)return [];
  if(Array.isArray(v))return numbers(v.flatMap(pages));
  return typeof v==='number'?[v]:numbers(v.pdf??v.pdfPage??v.pdfPages);
}
function itemPages() {
  const result=new Map();
  const dir=path.join(ROOT,'site/data/textbook-fidelity');
  for(const f of fs.readdirSync(dir).filter(f=>/^g10.*\.json$/.test(f)).sort()) {
    const file=read(path.join(dir,f));
    for(const row of [...file.items||[],...file.records||[]]) {
      if(!row.id)continue;
      const en=pages(row.sourcePages?.en??row.english_pdf_page),ta=pages(row.sourcePages?.ta??row.tamil_pdf_page);
      if(en.length&&ta.length)result.set(row.id,{en,ta,basis:'item evidence',file:f});
    }
  }
  for(const item of loadRuntime().classes[10].items) {
    const evidence=item.sourceFidelity?.sourcePdfPage;
    if(!result.has(item.id)&&pages(evidence?.en).length&&pages(evidence?.ta).length)result.set(item.id,{en:pages(evidence.en),ta:pages(evidence.ta),basis:'item sourceFidelity'});
  }
  return result;
}
const holds={
  '1.5/5':{both:'The printed key assumes unrestricted natural-number source sets. The answer gives the image conditionally on the unspecified sets.'},
  '2.2/8':{both:'Literal minimum 7 with zero quotients. The keyed minimum 3647 requires positive quotients.'},
  '2.7/12':{both:'The claim requires a condition on the bases, such as positivity. With a,b,c=1,3/2,2 and x,y,z=1,−1,1 the expression is −1.'},
  '2.10/1':{ta:'Tamil calls q and r positive. Exact division permits r=0, and under positive r two printed choices hold.'},
  '2.unit/4':{en:'The printed universal quantifier fails. The equality 107=4q+3 holds only for q=26.'},
  '2.unit/7':{ta:'The printed Tamil sentence equates the constant gap between the sequences to their own common difference, which need not be the same.'},
  '3.13/4':{both:'The claim about distinct roots fails when a=b. In particular, a=b=1 gives a linear equation, and a=b=0 gives an identity.'},
  '4.unit/8':{both:'The location and height of the light are unspecified. The keyed shadow length assumes a point light at height 30.'},
  '5.2/12':{both:'ABCD in the printed vertex order self-crosses. The four points give the pictured trapezium in order ABDC.'},
  '5.3/11/i':{both:'The source defines the dependent variable as a proportion. Converting it to MB requires a total storage size.'},
  '5.5/12':{both:'The exact y-intercept is 21/8 = 2.625, absent from the four choices. Option A requires rounding.'},
  '6.1/7/i':{both:'No real angle has sin θ + cos θ = √3 since the maximum is √2.'},
  '6.1/7/ii':{both:'The premise forces tan θ = 1/√3. Both the triple-angle tangent and the displayed quotient are undefined.'},
  '6.unit/3':{both:'The desired conclusion requires nonzero sine and cosine. Both givens also hold for θ=0°, x=y=0.'},
  '6.unit/7/i':{both:'The first 35° angle has no reference axis. The printed key measures westward from north.'},
  '6.unit/7/ii':{both:'The first 35° angle has no reference axis. The printed key measures westward from north.'},
  '6.unit/7/iii':{ta:'The Tamil wording describes a change in angle. Its north reference comes from the English bearing and the answer key.'},
  '6.unit/7/iv':{ta:'The Tamil wording describes a change in angle. Its north reference comes from the English bearing and the answer key.'},
  '8.1/5':{ta:'Tamil specifies ten workers but lists nine wages. Only the nine-entry calculation is determined.'}
};
const reconciliations={
  '1.2/4':{'i':['i.a','i.b','i.c'],'ii':['ii.a','ii.b','ii.c']},
  '1.3/4':{'i':['i.a','i.b','i.c','i.d'],'iii':['iii.i','iii.ii']},
  '1.3/10':{'ii':['ii','iii','iv']},
  '5.unit/1':{'i':['whole'],'ii':['whole'],'iii':['whole']},
  '6.3/5':{'i':['whole'],'ii':['whole']}
};
const correctedPages={
  '1.2/4':{en:[15],ta:[16]},'1.3/4':{en:[20],ta:[21]},'1.3/10':{en:[20,21],ta:[21,22]},
  '4.unit/6':{en:[207],ta:[214]},'4.unit/10':{en:[207],ta:[214]},
  '7.5/2':{en:[303],ta:[311]},'7.5/11':{en:[304],ta:[312]}
};
function report(out,rows,concepts,errors,origin) {
  const records=new Map(rows.map(r=>[r.id,r])), locators=itemPages(),tasks=[];
  const starts=new Map(fs.readFileSync(path.join(__dirname,'number-start-pages.jsonl'),'utf8').trim().split('\n').map(line=>{
    const {key,en,ta}=JSON.parse(line);return [key,{en,ta}];
  }));
  for(const ex of source.exercises)for(const q of ex.questions) {
    const key=ex.exercise+'/'+q.question, parts=new Map();
    for(const t of q.tasks) {
      for(const part of reconciliations[key]?.[t.part]||[t.part]) {
        if(!parts.has(part))parts.set(part,{prior:[],ids:new Set(),t});
        const entry=parts.get(part);entry.prior.push(t.part);t.studentRecordIds.forEach(id=>entry.ids.add(id));
      }
    }
    for(const [part,{prior,ids,t}] of parts) {
      const clarification=grade10Clarifications.get(key+'/'+part);
      if(clarification)ids.add(clarification.id);
      const recordsForPart=[...ids].map(id=>records.get(id));
      const available=lang=>recordsForPart.length===1&&['route','question','steps','answer'].every(k=>recordsForPart[0]?.[lang]?.[k])&&!recordsForPart[0]?.[lang]?.mathError;
      const hold=holds[key+'/'+part]??holds[key]??{};
      const baseReason=t.status==='BLOCKED'?t.note:null;
      const rel=relations.get(key+'/'+part),early=earlyMath.get(key+'/'+part), alg=[...ids].map(id=>earlyAlgebra[id]).find(Boolean),seq=lateSequences.get(key+'/'+part),stats=statistics.get(key+'/'+part), mens=[...ids].map(id=>mensuration.get(id)).find(Boolean);
      const located=rel?{...rel.pdf,basis:'chapter 1 page checks'}:early?{...early.pdf,basis:'early numbers and algebra page checks'}:alg?{en:[alg.pdf.en],ta:[alg.pdf.ta],basis:'algebra source audit'}:seq?{...seq.pdf,basis:'chapter 2 page checks'}:mens?{...mens.pdf,basis:'chapter 7 page checks'}:stats?{...stats.pdf,basis:'chapter 8 page checks'}:correctedPages[key]?{...correctedPages[key],basis:'page check'}:[...ids].map(id=>locators.get(id)).find(Boolean)??{en:[starts.get(key).en],ta:[starts.get(key).ta],basis:'printed number start; subpart continuation unverified'};
      const pass={};
      for(const lang of ['en','ta']){
        const resolvedMedium=clarification&&!clarification.sourceHold.includes(lang);
        const reason=!resolvedMedium&&(baseReason||hold.both||hold[lang]||(early?.[lang+'Verified']===false&&early.issue));
        pass[lang]=reason||(!available(lang)?'Rendered question, final answer, complete localized reasons, or route unavailable':null);
      }
      tasks.push({exercise:ex.exercise,chapter:ex.chapter,q:q.question,part,priorParts:prior,ids:[...ids],pdf:located,numberStartsAt:starts.get(key),
        printed:{en:located.en.map(n=>n-6),ta:located.ta.map(n=>n-6)},enRendered:available('en'),taRendered:available('ta'),enIssue:pass.en,taIssue:pass.ta});
    }
  }
  for(const task of tasks){
    const clarification=grade10Clarifications.get([task.exercise,task.q,task.part].join('/'));
    const review=lang=>clarification&&!task[lang+'Issue']?'aegis-2025-source-clarification':reviewReference(task,lang);
    task.review={en:review('en'),ta:review('ta')};
  }
  fs.writeFileSync(path.join(out,'source-tasks.jsonl'),tasks.map(r=>JSON.stringify(r)).join('\n')+'\n');
  function total(set) {return {tasks:set.length,enReviewed:set.filter(t=>t.review.en).length,taReviewed:set.filter(t=>t.review.ta).length,enRendered:set.filter(t=>t.enRendered).length,taRendered:set.filter(t=>t.taRendered).length,enWithoutKnownBlock:set.filter(t=>!t.enIssue).length,taWithoutKnownBlock:set.filter(t=>!t.taIssue).length};}
  const summary={basis:'Rendered availability and known source holds. Absence of an identified issue does not certify every derivation, translation, figure or printed transcription.',origin,
    browserEvidence:fs.existsSync(path.join(out,'browser-evidence.json'))?read(path.join(out,'browser-evidence.json')):null,
    edition:source.edition,sourceBooks:source.sourceBooks,sections:source.exercises.length,numbers:source.totals.numberedQuestions,previousTaskCount:source.totals.subpartTasks,
    uniqueRoutes:rows.length,...total(tasks),byChapter:Array.from({length:8},(_,i)=>({chapter:i+1,...total(tasks.filter(t=>t.chapter===i+1))})),
    byExercise:source.exercises.map(ex=>({exercise:ex.exercise,...total(tasks.filter(t=>t.exercise===ex.exercise))})),observedPageErrors:errors,
    conceptRoutes:concepts.length,conceptCheckFailures:concepts.filter(c=>!c.route||c.missingTargets.length).length};
  fs.writeFileSync(path.join(out,'summary.json'),JSON.stringify(summary,null,2)+'\n');
  console.log(JSON.stringify({origin,...total(tasks),routes:rows.length,concepts:concepts.length,errors}));
}
module.exports={report};
