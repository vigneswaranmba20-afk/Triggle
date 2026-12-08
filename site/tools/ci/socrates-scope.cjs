'use strict';

// Only a canonical, non-executable question data document can qualify.
// All other paths, metadata or unsupported questions fail closed to Fortress.
const assert = require('node:assert/strict');
const dataPath = 'development/g12/web/socrates-ch6-data.js';
const prefix = 'window.SocratesCh6 = ';
const suffix = ';\n';
const range = n => Array.from({length:n}, (_,i)=>String(i+1));
const keysByExercise = {
  '6.1': range(14).filter(n=>n!=='9'),
  '6.2': range(10),
  '6.3': ['1-i','1-ii','2','3','4-i','4-ii','5','6','7','8'],
  '6.4': ['1','2','3','4','5-i','5-ii','5-iii','6','7','8','9'],
  '6.5': range(7),
};
const groups = Object.fromEntries(Object.entries(keysByExercise).map(([ex,keys])=>[ex,keys.map(k=>ex+'-q'+k)]));
const validKeys = new Set(Object.values(groups).flat());
const diagramKinds = new Set([null,'chord','isosceles','semicircle','rhombus','quadrilateral','parallel','centroid','sinesum','solid','normal','normals']);
const historical = {
  '6.1-q10': {session:'June 2025',question:'43A',marks:5},
  '6.2-q3': {session:'July 2024',question:'30',marks:2},
  '6.4-q3': {session:'March 2026',question:'34',marks:3},
  '6.4-q9': {session:'June 2025',question:'36',marks:3},
};
const knownKey = {session:'March 2024',question:'33',page:4,url:'https://padasalai.info/wp-content/uploads/2024/04/12th-Maths-Public-Exam-March-2024-Official-Answer-key-English-Medium-PDF-Download.pdf#page=4'};
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const obj = x => x && Object.getPrototypeOf(x) === Object.prototype;
const str = x => typeof x === 'string' && x.trim().length > 0 && x.length <= 12000;
function dataDocument(text) {
  assert(typeof text === 'string' && text.length <= 350000 && text.startsWith(prefix) && text.endsWith(suffix));
  const data = JSON.parse(text.slice(prefix.length,-suffix.length));
  assert(obj(data) && prefix + JSON.stringify(data,null,2) + suffix === text, 'Noncanonical SOCRATES data (or duplicate keys)');
  for (const [id,row] of Object.entries(data)) {
    assert(validKeys.has(id) && obj(row), 'Unknown question: '+id);
    assert(Object.keys(row).every(k=>['diagram','planEn','planTa','checkEn','checkTa','steps','historical','key'].includes(k)));
    assert(diagramKinds.has(row.diagram));
    for (const field of ['planEn','planTa','checkEn','checkTa']) assert(str(row[field]));
    assert(Array.isArray(row.steps) && row.steps.length >= 1 && row.steps.length <= 5);
    let total=0;
    for (const step of row.steps) {
      assert(obj(step) && Object.keys(step).sort().join(',')==='en,m,math,ta');
      assert(Number.isInteger(step.m) && step.m >= 1 && step.m <= 5);
      assert(str(step.en) && str(step.ta) && Array.isArray(step.math) && step.math.length <= 12 && step.math.every(str));
      total+=step.m;
    }
    assert([2,3,5].includes(total));
    // Published marking provenance is never inferred from authored data.
    if (historical[id]) {
      assert(same(row.historical,historical[id]) && total===historical[id].marks && !Object.hasOwn(row,'key'));
    } else if (id==='6.3-q3') {
      assert(same(row.key,knownKey) && same(row.steps.map(s=>s.m),[2,1]) && !Object.hasOwn(row,'historical'));
    } else {
      assert(!Object.hasOwn(row,'historical') && !Object.hasOwn(row,'key'));
    }
  }
  for (const [exercise,keys] of Object.entries(groups)) {
    const count=keys.filter(k=>Object.hasOwn(data,k)).length;
    assert(count===keys.length || (['6.4','6.5'].includes(exercise) && count===0), 'Incomplete exercise '+exercise);
  }
  return data;
}
function isSocratesEdit(changes) {
  return changes.length===1 && changes[0].status==='M' && same(changes[0].paths,[dataPath]) &&
    changes[0].fromMode==='100644' && changes[0].toMode==='100644' && changes[0].binary===false;
}
function socratesEdits(base,candidate,changes,read) {
  if (!isSocratesEdit(changes)) return [];
  try {
    const before=dataDocument(read(base)), after=dataDocument(read(candidate));
    if (Object.keys(before).some(id=>!Object.hasOwn(after,id))) return [];
    const changed=Object.keys(after).filter(id=>!same(before[id],after[id])).sort();
    return changed;
  } catch {
    return [];
  }
}
const exercisesFor = ids => [...new Set(ids.map(id=>id.split('-q')[0]))].sort();
module.exports = {dataPath,dataDocument,isSocratesEdit,socratesEdits,exercisesFor,validKeys,groups};
