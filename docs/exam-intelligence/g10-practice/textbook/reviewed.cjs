// Positive review sets. Keys refer to a source task, never a count of student cards.
'use strict';
const fs=require('node:fs'),path=require('node:path');
function leafEvidence(file) {
  const lines=fs.readFileSync(path.join(__dirname,file),'utf8').trim().split('\n');
  return new Map(lines.map(line=>{
    const item=JSON.parse(line);
    return [item.exercise+'/'+item.q+'/'+item.part,item];
  }));
}
const relations=leafEvidence('ch1-validation/tasks.jsonl');
const statistics=leafEvidence('ch8/tasks.jsonl');
const lateSequences=leafEvidence('ch2-validation/late-tasks.jsonl');
const earlyMath=leafEvidence('ch1-3/early-tasks.jsonl');
const earlyAlgebra=require('./ch3-early/coverage.json').results;
const mensuration=new Map(require('./ch7/coverage.json').rows.map(row=>[row.id,row]));
const algebra=require('../../../curriculum/grade-10/trace/g10-ch3-final-source-audit-20261125.json');
const chapter12=require('../../../../site/data/textbook-fidelity/g10-practice-20261202.json');
const restored=new Map(chapter12.items.map(row=>[row.id,row.subparts]));
const geometry=require('./ch4-5/review.json');
const verifiedGeometry=new Set(geometry.items.filter(row=>row.classification==='verified').map(row=>row.id));
const approvedAlgebra=new Set(Object.values(algebra.records).map(r=>r.key));
function reviewReference(task,lang) {
  const key=task.exercise+'/'+task.q+'/'+task.part;
  if(task[lang+'Issue'])return null;
  if(relations.get(key)?.[lang+'Verified'])return 'relations-and-functions-source-review';
  if(lateSequences.get(key)?.[lang+'Verified'])return 'numbers-and-sequences-source-review';
  if(earlyMath.get(key)?.[lang+'Verified'])return 'early-numbers-and-algebra-source-review';
  if(task.ids.some(id=>earlyAlgebra[id]))return 'early-algebra-symbolic-and-source-review';
  if(approvedAlgebra.has(key))return 'algebra-2025-final';
  if(task.ids.some(id=>restored.get(id)?.includes(task.part)))return 'chapter-1-3-source-review';
  if(task.ids.some(id=>verifiedGeometry.has(id)))return 'chapter-4-5-source-math-review';
  if(task.chapter===6)return 'trigonometry-paired-source-and-mathematics';
  if(task.ids.some(id=>mensuration.get(id)?.[lang]?.steps>0))return 'mensuration-source-recalculation';
  if(statistics.get(key)?.[lang+'Verified'])return 'statistics-probability-source-review';
  return null;
}
module.exports={reviewReference,statistics,mensuration,lateSequences,earlyMath,earlyAlgebra,relations};
