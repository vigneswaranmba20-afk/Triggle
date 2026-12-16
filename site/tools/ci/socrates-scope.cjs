'use strict';

// Only canonical data-only updates may use Express. The same versioned release
// bank defines every route; there are no handwritten exercise-ID ranges.
const fs = require('node:fs');
const assert = require('node:assert/strict');
const path = require('node:path');
const {execFileSync} = require('node:child_process');
const {socratesFigurePlacement} = require('../../../development/g12/web/socrates-ch6.js');
const root = path.resolve(__dirname,'../../..');
const dataPath = 'development/g12/web/socrates-ch6-data.js';
const reviewRegistry = JSON.parse(fs.readFileSync(path.join(root, 'development/g12/review_registry.json'), 'utf8'));
const teacherLockedChapters = new Set(Object.entries(reviewRegistry.chapters || {})
  .filter(([, entry]) => entry.accessStatus === 'public' && entry.reviewStatus === 'reviewed' && entry.reviewedByRole === 'teacher')
  .map(([chapter]) => Number(chapter)));
const prefix = 'window.SocratesGrade12 = ';
const suffix = ';\n';
const pilot = 'g12-ch6-ex6.1-q9';
const MAX_CHANGED = 80;
const records = JSON.parse(execFileSync('python3',
  ['development/g12/socrates_inventory.py'],
  {cwd:root,encoding:'utf8',maxBuffer:8*1024*1024,timeout:30000}));
const validKeys = new Set(Object.keys(records).filter(id=>id!==pilot &&
  (!records[id].assessmentHold || records[id].assessmentOverlay)));
const groups = {};
for (const id of validKeys) {
  const r=records[id];
  const group=r.example?'examples-'+r.chapter:r.exercise;
  (groups[group] ||= []).push(id);
}
const knownKeyId = 'g12-ch6-ex6.3-q3';
const knownKey = {session:'March 2024',question:'33',page:4,url:'https://padasalai.info/wp-content/uploads/2024/04/12th-Maths-Public-Exam-March-2024-Official-Answer-key-English-Medium-PDF-Download.pdf#page=4'};
const same = (a,b) => JSON.stringify(a) === JSON.stringify(b);
const obj = x => x && Object.getPrototypeOf(x) === Object.prototype;
const str = x => typeof x === 'string' && x.trim().length > 0 && x.length <= 12000;
function dataDocument(text) {
  assert(typeof text === 'string' && Buffer.byteLength(text) <= 12*1024*1024 && text.startsWith(prefix) && text.endsWith(suffix));
  const data = JSON.parse(text.slice(prefix.length,-suffix.length));
  assert(obj(data) && prefix + JSON.stringify(data,null,2) + suffix === text, 'Noncanonical SOCRATES data (or duplicate keys)');
  for (const [id,row] of Object.entries(data)) {
    assert(validKeys.has(id) && obj(row), 'Unknown or dedicated-pilot route: '+id);
    const evidence=records[id];
    assert(Object.keys(row).every(k=>['diagram','diagramPlacement','figureRequired','planEn','planTa','checkEn','checkTa','steps','historical','key'].includes(k)));
    for (const field of ['planEn','planTa','checkEn','checkTa']) assert(str(row[field]));
    assert(Array.isArray(row.steps) && row.steps.length >= 1 && row.steps.length <= 5);
    let total=0;
    for (const step of row.steps) {
      assert(obj(step) && Object.keys(step).sort().join(',')==='en,m,math,ta');
      assert(Number.isInteger(step.m) && step.m >= 1 && step.m <= 5);
      assert(str(step.en) && str(step.ta) && Array.isArray(step.math) && step.math.length <= 12 && step.math.every(str));
      total+=step.m;
    }
    assert([1,2,3,5].includes(total));
    socratesFigurePlacement(evidence,row);
    if (evidence.mcq) assert(total===1, 'MCQ practice mark must be one: '+id);
    if (id===knownKeyId) {
      assert(same(row.key,knownKey) && same(row.steps.map(s=>s.m),[2,1]) && !Object.hasOwn(row,'historical'));
    } else {
      assert(!Object.hasOwn(row,'key'), 'New official key requires independent provenance review');
      const whole=evidence.exact.filter(e=>!evidence.mcq||e.marks===1);
      if (Object.hasOwn(row,'historical')) {
        assert(whole.length && whole.some(e=>same(e,row.historical)) && row.historical.marks===total,
          'Historical total must match a whole-question ECHO exact match: '+id);
      } else if (whole.length) {
        // Teacher-locked public chapters cannot mutate canonical SOCRATES solutions
        // when newly verified ECHO exam occurrences are added post-approval.
        assert(teacherLockedChapters.has(evidence.chapter),
          'Historical total must match a whole-question ECHO exact match: '+id);
        assert(evidence.mcq||[2,3,5].includes(total), 'Unsupported suggested marks: '+id);
      } else {
        assert(evidence.mcq||[2,3,5].includes(total), 'Unsupported suggested marks: '+id);
      }
    }
  }
  // Each submitted exercise must cover its entire eligible group. Documented
  // source assessment holds keep their canonical unscored working.
  for (const [group,ids] of Object.entries(groups)) {
    if(group.startsWith('examples-')) continue;
    const count=ids.filter(id=>Object.hasOwn(data,id)).length;
    assert(count===0 || count===ids.length, 'Incomplete exercise '+group);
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
    return changed.length<=MAX_CHANGED?changed:[];
  } catch {
    return [];
  }
}
const exercisesFor = ids => [...new Set(ids.map(id=>{
  assert(validKeys.has(id), 'Unknown scoped route '+id);
  const r=records[id];
  return r.example?'examples-'+r.chapter:r.exercise;
}))].sort();
module.exports = {dataPath,dataDocument,isSocratesEdit,socratesEdits,exercisesFor,validKeys,groups,records,MAX_CHANGED};
