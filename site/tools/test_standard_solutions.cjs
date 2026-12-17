'use strict';
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),crypto=require('node:crypto');
const read=p=>fs.readFileSync('site/'+p,'utf8'),html=read('index.html'),ctx={window:{}};
for(const m of html.matchAll(/<script src="\.\/(data\/[^?\"]+)[^\"]*"/g))vm.runInNewContext(read(m[1]),ctx,{filename:m[1]});
const {TRIGGLE_CLASSES:classes,TriggleDifficulty:registry}=ctx.window;
const preserved=require('../../docs/standard-solution-preservation.json');
const [salaryProof]=require('../data/textbook-fidelity/g10-ch2-frontier-salary.json').items;
const compositionEvidence=new Map(require('../data/textbook-fidelity/g10-frontier-compositions.json').items.map(item=>[item.id,item]));
const m04Batch=require('../../docs/curriculum/grade-10/batches/g10-ch2-ex2-1.json');
const m04ById=new Map(m04Batch.records.map(record=>[record.id,record]));
assert.equal(m04ById.size,10,'Exactly 10 independently reviewed Mission M04 records');
// Frozen English-only projections from the original immutable 2025-pilot baseline.
// Reviewers may add source-verified Tamil fields but must not rewrite English content.
const m04EnglishFingerprints={
  "c10-2-ex2-1-q1": "78da6f889b0fad9de22194b0ec45dd3cc239b2c0b2838d8fc79450fc82ed20d8",
  "c10-2-ex2-1-q2": "6215b1b7834ca05fcd40681372e65e1da4adb00c197416c47a10710815564eaa",
  "c10-2-ex2-1-q3": "e16dcb579c7f42413d0f3fabd93dcfcc1a9d35caa85fd4686457b71e5a4f3ac4",
  "c10-2-ex2-1-q4": "0728f6834e826ea20372acd94f9e7ae0780cabbfafda78140471b886741d6cbe",
  "c10-2-ex2-1-q5": "b6aa438449e2dd254a81a1783ed0253e774311bbf13072057a596e4eceba063c",
  "c10-2-ex2-1-q6": "a699b7f76caadb48f164d9aabfb46d28d77f148fbca08a6fd5c97c18fa4e69dc",
  "c10-2-ex2-1-q7": "c728874001eb9e910c0358d4246fccdd1c0ec8e6862a2ef05810e33a13b92990",
  "c10-2-ex2-1-q8": "c0fd2121834656ddf53f9fc4a6d27ed2036ba3415f184b86aead82e322b39567",
  "c10-2-ex2-1-q9": "8d75bc5353fbebeb86789bb568215759200fa827e240ce9439344844c13c5075",
  "c10-2-ex2-1-q10": "6e357e7d5f35eafbd682ca20e0e35eecc1461363b65903816c92a34dc68cfd44"
};
const m04EnglishProjection=record=>({id:record.id,classNum:record.classNum,chapter:record.chapter,exercise:record.exercise,topic:record.topic?.en,label:record.label?.en,title:record.title?.en,q:record.q?.en,steps:record.steps?.map(step=>({en:step.en,eq:step.eq})),answer:record.answer});
const approvedBatch=require('../../docs/curriculum/grade-10/batches/g10-ch2-ex2-2.json');
const approvedEx22=['1','2','3','4','5','6','7','8','9'].map(n=>'c10-2-ex2-2-q'+n);
const recoveredBatch=require('../../docs/curriculum/grade-10/g10-seven-recovery-20261113.json');
const recoveryIds=recoveredBatch.records.map(r=>r.id);
const statisticsBatch=require('../../docs/curriculum/grade-10/g10-ch8-ex8-1-q5-q10-20261113.json');
const statisticsIds=statisticsBatch.records.map(r=>r.id);
const statisticsEx82Batch=require('../../docs/curriculum/grade-10/g10-ch8-ex8-2-q1-q3-20261121.json');
const statisticsEx82FollowupBatch=require('../../docs/curriculum/grade-10/g10-ch8-ex8-2-q4-q8-20261121.json');
assert.equal(statisticsEx82FollowupBatch.records.length,5,'Exactly five source-verified Ex8.2 Q4-Q8 additions');
const statisticsEx82Ids=[...statisticsEx82Batch.records,...statisticsEx82FollowupBatch.records].map(r=>r.id);
assert.deepEqual(statisticsEx82Ids,Array.from({length:8},(_,i)=>'c10-8-ex8-2-q'+(i+1)),'All eight source-indexed Grade 10 Ex8.2 IDs');
const statisticsFollowup=require('../../docs/curriculum/grade-10/g10-ch8-ex8-1-q11-q15-20261113.json');
const followupIds=statisticsFollowup.records.map(r=>r.id);
assert.equal(statisticsIds.length,6);
assert.equal(followupIds.length,5);
assert.equal(recoveryIds.length,7);
const traceSourceGate=require('../../docs/curriculum/grade-10/trace/g10-ch2-source-gate.json');
const traceIds=traceSourceGate.records.map(r=>r.id);
assert.equal(traceIds.length,63,'Only the 63 reconciled Chapter 2 additions are approved');
// Source-image checked 2025 TN Mathematics Ex 2.3, printed page 51.
// Run in an isolated registry and freeze the same ten exact records used by
// the student's app; independent modular arithmetic has its own release gate.
const modularContext={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:2,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch2-ex2-3-modular-en.js'),modularContext,{filename:'g10-ch2-ex2-3-modular-en.js'});
const modularRecords=modularContext.window.TRIGGLE_CLASSES[10].items;
const modularIds=modularRecords.map(r=>r.id);
assert.equal(modularIds.length,10,'Ten source-verified modular tasks (Q1 five parts + Q2/Q3/Q4/Q8/Q9)');
assert.equal(new Set(modularIds).size,10);
const sequenceContext={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:2,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch2-ex2-4-sequences-en.js'),sequenceContext,{filename:'g10-ch2-ex2-4-sequences-en.js'});
const sequenceRecords=sequenceContext.window.TRIGGLE_CLASSES[10].items;
const sequenceIds=sequenceRecords.map(r=>r.id);
assert.equal(sequenceIds.length,10,'Ten original-page Ex 2.4 Q2–Q6 parts');
assert.equal(new Set(sequenceIds).size,10);
const ex25Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:2,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch2-ex2-5-ap-missing-en.js'),ex25Context,{filename:'g10-ch2-ex2-5-ap-missing-en.js'});
const ex25Records=ex25Context.window.TRIGGLE_CLASSES[10].items;
const ex25Ids=ex25Records.map(r=>r.id);
assert.equal(ex25Records.length,6,'Six source-reviewed Exercise 2.5 parts');
const ex26Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:2,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch2-ex2-6-ap-sum-missing-en.js'),ex26Context,{filename:'g10-ch2-ex2-6-ap-sum-missing-en.js'});
const ex26Records=ex26Context.window.TRIGGLE_CLASSES[10].items;
const ex26Ids=ex26Records.map(r=>r.id);
assert.equal(ex26Records.length,5,'Five source-reviewed Exercise 2.6 parts');
const ex28Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:2,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch2-ex2-8-gp-sum-missing-en.js'),ex28Context,{filename:'g10-ch2-ex2-8-gp-sum-missing-en.js'});
const ex28Records=ex28Context.window.TRIGGLE_CLASSES[10].items;
const ex28Ids=ex28Records.map(r=>r.id);
assert.equal(ex28Records.length,7,'Seven source-reviewed Exercise 2.8 parts');
const ex29Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:2,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch2-ex2-9-special-series-missing-en.js'),ex29Context,{filename:'g10-ch2-ex2-9-special-series-missing-en.js'});
const ex29Records=ex29Context.window.TRIGGLE_CLASSES[10].items;
const ex29Ids=ex29Records.map(r=>r.id);
assert.equal(ex29Records.length,9,'Nine source-reviewed Exercise 2.9 parts');
const ex27Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:2,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch2-ex2-7-gp-missing-en.js'),ex27Context,{filename:'g10-ch2-ex2-7-gp-missing-en.js'});
const ex27Records=ex27Context.window.TRIGGLE_CLASSES[10].items;
const ex27Ids=ex27Records.map(r=>r.id);
assert.equal(ex27Records.length,6,'Six source-reviewed Exercise 2.7 parts');
const ex210UnitContext={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:2,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch2-ex2-10-and-unit-en.js'),ex210UnitContext,{filename:'g10-ch2-ex2-10-and-unit-en.js'});
const ex210UnitRecords=ex210UnitContext.window.TRIGGLE_CLASSES[10].items;
const ex210UnitIds=ex210UnitRecords.map(r=>r.id);
assert.equal(ex210UnitRecords.length,15,'Fifteen source-reviewed Exercise 2.10 & Unit Exercise 2 parts');
const ex31Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-1-complete-en.js'),ex31Context,{filename:'g10-ch3-ex3-1-complete-en.js'});
const ex31Records=ex31Context.window.TRIGGLE_CLASSES[10].items;
const ex31Ids=ex31Records.map(r=>r.id);
assert.equal(ex31Records.length,6,'Six source-reviewed Exercise 3.1 parts');
const ex32Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-2-complete-en.js'),ex32Context,{filename:'g10-ch3-ex3-2-complete-en.js'});
const ex32Records=ex32Context.window.TRIGGLE_CLASSES[10].items;
const ex32Ids=ex32Records.map(r=>r.id);
assert.equal(ex32Records.length,10,'Ten source-reviewed Exercise 3.2 parts');
const ex33Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-3-complete-en.js'),ex33Context,{filename:'g10-ch3-ex3-3-complete-en.js'});
const ex33Records=ex33Context.window.TRIGGLE_CLASSES[10].items;
const ex33Ids=ex33Records.map(r=>r.id);
assert.equal(ex33Records.length,9,'Nine source-reviewed Exercise 3.3 parts');
const ex34Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-4-complete-en.js'),ex34Context,{filename:'g10-ch3-ex3-4-complete-en.js'});
const ex34Records=ex34Context.window.TRIGGLE_CLASSES[10].items;
const ex34Ids=ex34Records.map(r=>r.id);
assert.equal(ex34Records.length,8,'Eight source-reviewed Exercise 3.4 parts');
const ex35Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-5-complete-en.js'),ex35Context,{filename:'g10-ch3-ex3-5-complete-en.js'});
const ex35Records=ex35Context.window.TRIGGLE_CLASSES[10].items;
const ex35Ids=ex35Records.map(r=>r.id);
assert.equal(ex35Records.length,11,'Eleven source-reviewed Exercise 3.5 parts');
const ex36Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-6-complete-en.js'),ex36Context,{filename:'g10-ch3-ex3-6-complete-en.js'});
const ex36Records=ex36Context.window.TRIGGLE_CLASSES[10].items;
const ex36Ids=ex36Records.map(r=>r.id);
assert.equal(ex36Records.length,11,'Eleven source-reviewed Exercise 3.6 parts');
const ex37Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-7-complete-en.js'),ex37Context,{filename:'g10-ch3-ex3-7-complete-en.js'});
const ex37Records=ex37Context.window.TRIGGLE_CLASSES[10].items;
const ex37Ids=ex37Records.map(r=>r.id);
assert.equal(ex37Records.length,7,'Seven source-reviewed Exercise 3.7 parts');
const ex38Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-8-complete-en.js'),ex38Context,{filename:'g10-ch3-ex3-8-complete-en.js'});
const ex38Records=ex38Context.window.TRIGGLE_CLASSES[10].items;
const ex38Ids=ex38Records.map(r=>r.id);
assert.equal(ex38Records.length,8,'Eight source-reviewed Exercise 3.8 parts');
const ex39Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-9-complete-en.js'),ex39Context,{filename:'g10-ch3-ex3-9-complete-en.js'});
const ex39Records=ex39Context.window.TRIGGLE_CLASSES[10].items;
const ex39Ids=ex39Records.map(r=>r.id);
assert.equal(ex39Records.length,8,'Eight source-reviewed Exercise 3.9 parts');
const ex310Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-10-complete-en.js'),ex310Context,{filename:'g10-ch3-ex3-10-complete-en.js'});
const ex310Records=ex310Context.window.TRIGGLE_CLASSES[10].items;
const ex310Ids=ex310Records.map(r=>r.id);
assert.equal(ex310Records.length,6,'Six source-reviewed Exercise 3.10 parts');
const ex311Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-11-complete-en.js'),ex311Context,{filename:'g10-ch3-ex3-11-complete-en.js'});
const ex311Records=ex311Context.window.TRIGGLE_CLASSES[10].items;
const ex311Ids=ex311Records.map(r=>r.id);
assert.equal(ex311Records.length,7,'Seven source-reviewed Exercise 3.11 parts');
const ex312Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-12-complete-en.js'),ex312Context,{filename:'g10-ch3-ex3-12-complete-en.js'});
const ex312Records=ex312Context.window.TRIGGLE_CLASSES[10].items;
const ex312Ids=ex312Records.map(r=>r.id);
assert.equal(ex312Records.length,9,'Nine source-reviewed Exercise 3.12 parts');
const ex313Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-13-complete-en.js'),ex313Context,{filename:'g10-ch3-ex3-13-complete-en.js'});
const ex313Records=ex313Context.window.TRIGGLE_CLASSES[10].items;
const ex313Ids=ex313Records.map(r=>r.id);
assert.equal(ex313Records.length,10,'Ten source-reviewed Exercise 3.13 parts');
const ex314Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-14-complete-en.js'),ex314Context,{filename:'g10-ch3-ex3-14-complete-en.js'});
const ex314Records=ex314Context.window.TRIGGLE_CLASSES[10].items;
const ex314Ids=ex314Records.map(r=>r.id);
assert.equal(ex314Records.length,13,'Thirteen source-reviewed Exercise 3.14 parts');
const ex315Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:3,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch3-ex3-15-complete.js'),ex315Context,{filename:'g10-ch3-ex3-15-complete.js'});
const ex315Records=ex315Context.window.TRIGGLE_CLASSES[10].items;
const ex315Ids=ex315Records.map(r=>r.id);
assert.equal(ex315Records.length,12,'Twelve source-reviewed Exercise 3.15 parts');
const geometry=require('../data/textbook-fidelity/g10-ch4-ex4-1-to-4-2.json');
const geometryEx43=require('../data/textbook-fidelity/g10-ch4-ex4-3.json');
const geometryCompletion=[
  require('../data/textbook-fidelity/g10-ch4-ex4-4.json'),
  require('../data/textbook-fidelity/g10-ch4-ex4-5.json'),
  require('../data/textbook-fidelity/g10-ch4-unit.json')
].flatMap(exercise=>exercise.items);
const geometryCompletionIds=geometryCompletion.map(item=>item.id);
assert.equal(geometryCompletionIds.length,41,'Forty-one source-indexed Geometry additions');
assert.equal(new Set(geometryCompletionIds).size,41);
const geometryById=new Map([...geometry.items,...geometryEx43.items,...geometryCompletion].map(item=>[item.id,item]));
const geometryNewIds=geometry.items.filter(item=>!item.wasAvailableOnMain).map(item=>item.id);
assert.equal(geometryNewIds.length,32);
const geometryEx43NewIds=geometryEx43.items.map(item=>item.id);
assert.equal(geometryEx43NewIds.length,8,'Eight source-indexed Ex4.3 tasks');
const ch5Ex51=require('../data/textbook-fidelity/g10-ch5-ex5-1.json');
const ch5Ex51ById=new Map(ch5Ex51.items.map(item=>[item.id,item]));
const ch5Ex51NewIds=ch5Ex51.items.map(item=>item.id);
assert.equal(ch5Ex51NewIds.length,18,'Eighteen source-indexed Ch5 Ex5.1 tasks');
const ch5Ex52=require('../data/textbook-fidelity/g10-ch5-ex5-2.json');
const ch5Ex52ById=new Map(ch5Ex52.items.map(item=>[item.id,item]));
const ch5Ex52NewIds=ch5Ex52.items.map(item=>item.id);
assert.equal(ch5Ex52NewIds.length,17,'Seventeen source-indexed Ch5 Ex5.2 tasks');
const ch5Ex53=require('../data/textbook-fidelity/g10-ch5-ex5-3.json');
const ch5Ex53ById=new Map(ch5Ex53.items.map(item=>[item.id,item]));
const ch5Ex53NewIds=ch5Ex53.items.map(item=>item.id);
assert.equal(ch5Ex53NewIds.length,22,'Twenty-two source-indexed Ch5 Ex5.3 tasks');
const ch5Ex54=require('../data/textbook-fidelity/g10-ch5-ex5-4.json');
const ch5Ex54ById=new Map(ch5Ex54.items.map(item=>[item.id,item]));
const ch5Ex54NewIds=ch5Ex54.items.map(item=>item.id);
assert.equal(ch5Ex54NewIds.length,15,'Fifteen source-indexed Ch5 Ex5.4 tasks');
const ch5Ex55=require('../data/textbook-fidelity/g10-ch5-ex5-5.json');
const ch5Ex55ById=new Map(ch5Ex55.items.map(item=>[item.id,item]));
const ch5Ex55NewIds=ch5Ex55.items.map(item=>item.id);
assert.equal(ch5Ex55NewIds.length,15,'Fifteen source-indexed Ch5 Ex5.5 MCQs');
const ch5Unit=require('../data/textbook-fidelity/g10-ch5-ex5-unit.json');
const ch5UnitById=new Map(ch5Unit.items.map(item=>[item.id,item]));
const ch5UnitNewIds=ch5Unit.items.map(item=>item.id);
assert.equal(ch5UnitNewIds.length,10,'Ten source-indexed Ch5 Unit Ex5 questions');
const ch6Ex61=require('../data/textbook-fidelity/g10-ch6-ex6-1.json');
const ch6Ex61ById=new Map(ch6Ex61.items.map(item=>[item.id,item]));
const ch6Ex61NewIds=ch6Ex61.items.map(item=>item.id);
assert.equal(ch6Ex61NewIds.length,18,'Eighteen new source-indexed Ch6 Ex6.1 tasks (+1 preserved Q2(i))');
const ch6Ex62=require('../data/textbook-fidelity/g10-ch6-ex6-2.json');
const ch6Ex62ById=new Map(ch6Ex62.items.map(item=>[item.id,item]));
const ch6Ex62NewIds=ch6Ex62.items.map(item=>item.id);
assert.equal(ch6Ex62NewIds.length,7,'Seven source-indexed Ch6 Ex6.2 tasks');
const ch6Ex63=require('../data/textbook-fidelity/g10-ch6-ex6-3.json');
const ch6Ex63ById=new Map(ch6Ex63.items.map(item=>[item.id,item]));
const ch6Ex63NewIds=ch6Ex63.items.map(item=>item.id);
assert.equal(ch6Ex63NewIds.length,6,'Six source-indexed Ch6 Ex6.3 questions');
const ch6Ex64=require('../data/textbook-fidelity/g10-ch6-ex6-4.json');
const ch6Ex64ById=new Map(ch6Ex64.items.map(item=>[item.id,item]));
const ch6Ex64NewIds=ch6Ex64.items.map(item=>item.id);
assert.equal(ch6Ex64NewIds.length,9,'Nine source-indexed Ch6 Ex6.4 tasks');
const ch6Ex65=require('../data/textbook-fidelity/g10-ch6-ex6-5.json');
const ch6Ex65ById=new Map(ch6Ex65.items.map(item=>[item.id,item]));
const ch6Ex65NewIds=ch6Ex65.items.map(item=>item.id);
assert.equal(ch6Ex65NewIds.length,15,'Fifteen source-indexed Ch6 Ex6.5 MCQs');
const ch6Unit=require('../data/textbook-fidelity/g10-ch6-ex6-unit.json');
const ch6UnitById=new Map(ch6Unit.items.map(item=>[item.id,item]));
const ch6UnitNewIds=ch6Unit.items.map(item=>item.id);
assert.equal(ch6UnitNewIds.length,13,'Thirteen source-indexed Ch6 Unit Ex6 tasks');
const ch7PilotPassports=require('../../docs/curriculum/grade-10/g10-ch7-ex7-1-pilot-passports-20261122.json');
const ch7PilotById=new Map(ch7PilotPassports.records.map(record=>[record.id,record]));
const ch7PilotIds=ch7PilotPassports.records.map(record=>record.id);
assert.equal(ch7PilotIds.length,5,'Five source-passport-indexed Chapter 7 pilot records');
assert.equal(ch7PilotPassports.source.pageImagesVerified,true,'Require documented 2025 source page-image verification');
assert.equal(ch7PilotPassports.source.english.answerAppendix.pdfPage,347,'English source answer page evidence');
assert.equal(ch7PilotPassports.source.tamil.answerAppendix.pdfPage,362,'Tamil source answer page evidence');
assert.equal(ch7PilotPassports.independentMathAudit.q1to5MathPassed,true,'Frozen Neon blind mathematical verification');
assert.equal(ch7PilotPassports.independentMathAudit.sourcePageImagesNotInspectedByNeon,true,'Do not retroactively attribute page inspection to Neon');
assert.equal(ch7PilotPassports.source.tamilWorkedSolutionsApproved,false,'Tamil lesson review remains pending');
const ch7BPassports=require('../../docs/curriculum/grade-10/g10-ch7-ex7-1-q6-q10-passports-20261122.json');
const ch7BById=new Map(ch7BPassports.records.map(record=>[record.id,record]));
const ch7BIds=ch7BPassports.records.map(record=>record.id);
assert.deepEqual(ch7BIds,[6,7,8,9,10].map(n=>'c10-7-ex7-1-q'+n),'Five source-indexed Q6-Q10 records');
assert.equal(ch7BPassports.source.questionPageImagesInspected,true,'Q6-Q10 official source page-images reviewed');
assert.equal(ch7BPassports.source.q10FigureInspected,true,'Frustum diagram dimensions verified from original image');
assert.equal(ch7BPassports.source.independentBlindAuditCompleted,true,'Require independently frozen Neon Phase 1 source/maths verification');
assert.equal(ch7BPassports.independentAudit.phase1.status,'PASS');
assert.equal(ch7BPassports.independentAudit.phase1.sourceUnblockAddendum.sha256,'54c1ffb7b66d0d721c5885953564c41de2002c010b6ce13a232c3553f6924745');
assert.equal(ch7BPassports.independentAudit.phase2.status,'CONDITIONAL_GO_REMEDIATION_IN_PROGRESS','Do not claim release-ready from conditional Phase 2 audit');
assert.equal(ch7BPassports.independentAudit.phase2.reportSha256,'bd84ad87f1593d7ab4d1539710a89ba4876071005e760628df8b31c06b8c0079');
assert.equal(ch7BPassports.releaseGates.merged,false,'Do not claim publication while draft');
const ch7Ex72Inv=require('../../docs/trace/source-inventories/g10-ch7-ex7-2.json');
assert.equal(ch7Ex72Inv.questionParts,10,'Ten source-indexed Ch7 Ex7.2 parts');
const ch7Ex72Ids=ch7Ex72Inv.questions.map(q=>'c10-7-ex7-2-q'+q.question);
const ch7Ex73Inv=require('../../docs/trace/source-inventories/g10-ch7-ex7-3.json');
assert.equal(ch7Ex73Inv.questionParts,9,'Nine source-indexed Ch7 Ex7.3 parts');
const ch7Ex73Ids=ch7Ex73Inv.questions.flatMap(q=>q.parts.length===1&&q.parts[0]==='whole'?['c10-7-ex7-3-q'+q.question]:q.parts.map(p=>'c10-7-ex7-3-q'+q.question+'-'+p));
// The new Mensuration records are admitted only through frozen textbook manifests.
// Keep the global exact-ID ordering and immutable baseline checks intact.
const mensurationBatches=[
 {manifest:require('../data/textbook-fidelity/g10-ch7-ex7-4.json'),exercise:'7.4',prefix:'c10-7-ex7-4-q',count:8},
 {manifest:require('../data/textbook-fidelity/g10-ch7-ex7-5.json'),exercise:'7.5',prefix:'c10-7-ex7-5-q',count:15},
 {manifest:require('../data/textbook-fidelity/g10-ch7-unit7.json'),exercise:'7.unit',prefix:'c10-7-unit-q',count:10}
];
const mensurationById=new Map(),mensurationIds=[];
for(const {manifest,exercise,prefix,count} of mensurationBatches){
 assert.equal(manifest.grade,10);assert.equal(manifest.chapter,7);
 assert.equal(manifest.exercise,exercise);assert.equal(manifest.questionParts,count);
 assert.deepEqual(manifest.items.map(e=>e.id),Array.from({length:count},(_,i)=>prefix+(i+1)));
 for(const e of manifest.items){
  assert(!mensurationById.has(e.id),'Unique source-indexed Mensuration ID '+e.id);
  assert.equal(e.part,'whole');
  for(const lang of ['en','ta']){
   assert.equal(e.visualStatus[lang],'page-checked');
   assert.ok(e.textbookPrompt[lang]);
   const pages=[e.sourcePages[lang].pdf].flat(),printed=[e.sourcePages[lang].printed].flat();
   assert.ok(pages.length&&pages.every(Number.isInteger));
   assert.deepEqual(pages.map(n=>n-6),printed);
  }
  assert.ok(e.answerKey,'Textbook answer key '+e.id);
  mensurationById.set(e.id,{e,exercise});mensurationIds.push(e.id);
 }
}
assert.equal(mensurationById.size,33);
const ch8Ex83Inv=require('../../docs/trace/source-inventories/g10-ch8-ex8-3.json');
assert.equal(ch8Ex83Inv.questionParts,29,'Twenty-nine source-indexed Ch8 Ex8.3 parts');
const ch8Ex83Context={window:{TRIGGLE_CLASSES:{10:{items:[]}},TRIGGLE_CURRICULUM:{grades:[{grade:10,chapters:[{number:8,textbookQuestionIds:[]}]}]}}};
vm.runInNewContext(read('data/textbook-exercises/g10-ch8-ex8-3-q1-q6.js'),ch8Ex83Context,{filename:'g10-ch8-ex8-3-q1-q6.js'});
vm.runInNewContext(read('data/textbook-exercises/g10-ch8-ex8-3-q7-q13.js'),ch8Ex83Context,{filename:'g10-ch8-ex8-3-q7-q13.js'});
const ch8Ex83Records=ch8Ex83Context.window.TRIGGLE_CLASSES[10].items;
const ch8Ex83Ids=ch8Ex83Inv.questions.flatMap(q=>q.parts.length===1&&q.parts[0]==='whole'?['c10-8-ex8-3-q'+q.question]:q.parts.map(p=>'c10-8-ex8-3-q'+q.question+'-'+p));
const ch8PublishedEvidence = [
  require('../data/textbook-fidelity/g10-ch8-ex8-4.json'),
  require('../data/textbook-fidelity/g10-ch8-ex8-5.json'),
  require('../data/textbook-fidelity/g10-ch8-unit.json')
];
const ch8PublishedRows = ch8PublishedEvidence.flatMap(exercise => exercise.items);
const ch8PublishedById = new Map(ch8PublishedRows.map(row => [row.id, row]));
assert.equal(ch8PublishedById.size, ch8PublishedRows.length);
const ch8PublishedIds = [...ch8PublishedById.keys()];
const finalAlgebra = ['a','b','c','d'].flatMap(letter => require('../../docs/curriculum/grade-10/batches/g10-ch3-final-'+letter+'.json').records);
const eurekaChapterCounts = [[1,24],[2,58],[3,73],[4,34],[5,37],[6,33],[7,31],[8,31]];
const eurekaExampleIds = eurekaChapterCounts.flatMap(([ch,total]) => Array.from({length:total}, (_,i) => `c10-${ch}-example-${ch}-${i+1}`));
const eurekaExampleSet = new Set(eurekaExampleIds);
const approvedNewIds=[...approvedEx22,...traceIds,...modularIds,...sequenceIds,...ex25Ids,...ex26Ids,...ex27Ids,...ex28Ids,...ex29Ids,...recoveryIds,...statisticsIds,...followupIds,...statisticsEx82Ids,...ch8Ex83Ids,...ch8PublishedIds,...ex210UnitIds,...ex31Ids,...ex32Ids,...ex33Ids,...ex34Ids,...ex35Ids,...ex36Ids,...ex37Ids,...ex38Ids,...ex39Ids,...ex310Ids,...ex311Ids,...ex312Ids,...ex313Ids,...ex314Ids,...ex315Ids,...geometryNewIds,...geometryEx43NewIds,...geometryCompletionIds,...ch5Ex51NewIds,...ch5Ex52NewIds,...ch5Ex53NewIds,...ch5Ex54NewIds,...ch5Ex55NewIds,...ch5UnitNewIds,...ch6Ex61NewIds,...ch6Ex62NewIds,...ch6Ex63NewIds,...ch6Ex64NewIds,...ch6Ex65NewIds,...ch6UnitNewIds,...ch7PilotIds,...ch7BIds,...ch7Ex72Ids,...ch7Ex73Ids,...mensurationIds,...finalAlgebra.map(record=>record.id),...eurekaExampleIds];
const sourceClarifications=new Map(require('../data/textbook-fidelity/aegis-2025-source-clarifications.json').items.map(row=>[row.id,row]));
assert.equal(sourceClarifications.size,8);

assert.deepEqual(approvedBatch.records.map(r=>r.id),approvedEx22);
assert(!approvedNewIds.some(id=>Object.hasOwn(preserved.sha256,id)));

assert.match(preserved.baselineCommit,/^[a-f0-9]{40}$/);
const old={window:{}};vm.runInNewContext(fs.readFileSync('docs/history/discontinued-explanation-modes/g12-explanation-catalog.js','utf8'),old);
let count=0,reviewed=0;
for(const [grade,data] of Object.entries(classes)){
 const baselineIds=preserved.grades[grade],currentIds=data.items.map(item=>item.id).filter(id=>!sourceClarifications.has(id));
 assert.equal(JSON.stringify(currentIds.slice(0,baselineIds.length)),JSON.stringify(baselineIds),'Original 568 IDs/order preserved as the exact prefix');
 assert.equal(JSON.stringify(currentIds.slice(baselineIds.length)),JSON.stringify(grade==='10'?approvedNewIds:[]),'Only source-aligned, evidence-indexed Grade 10 additions allowed');
 for(const item of data.items){
  const hash=crypto.createHash('sha256').update(JSON.stringify(item)).digest('hex');
  if(sourceClarifications.has(item.id)){
   const evidence=sourceClarifications.get(item.id);
   assert.equal(item.classNum,evidence.grade);
   assert.equal(item.q.en,evidence.textbookPrompt.en);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta);
   assert.equal(item.translationReview,'pending');
   assert.ok(item.steps.length>=2&&item.steps.every(step=>step.en&&/\p{Script=Tamil}/u.test(step.ta)));
   assert.equal(item.correctIndex,undefined,'A source clarification must be unscored');
  }else if(grade==='10'&&geometryById.has(item.id)){
   const evidence=geometryById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Geometry English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Geometry Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch5Ex51ById.has(item.id)){
   const evidence=ch5Ex51ById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch5 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch5 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch5Ex52ById.has(item.id)){
   const evidence=ch5Ex52ById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch5 Ex5.2 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch5 Ex5.2 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch5Ex53ById.has(item.id)){
   const evidence=ch5Ex53ById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch5 Ex5.3 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch5 Ex5.3 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch5Ex54ById.has(item.id)){
   const evidence=ch5Ex54ById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch5 Ex5.4 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch5 Ex5.4 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch5Ex55ById.has(item.id)){
   const evidence=ch5Ex55ById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch5 Ex5.5 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch5 Ex5.5 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch5UnitById.has(item.id)){
   const evidence=ch5UnitById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch5 Unit Ex5 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch5 Unit Ex5 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch6Ex61ById.has(item.id)){
   const evidence=ch6Ex61ById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch6 Ex6.1 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch6 Ex6.1 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch6Ex62ById.has(item.id)){
   const evidence=ch6Ex62ById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch6 Ex6.2 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch6 Ex6.2 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch6Ex63ById.has(item.id)){
   const evidence=ch6Ex63ById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch6 Ex6.3 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch6 Ex6.3 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch6Ex64ById.has(item.id)){
   const evidence=ch6Ex64ById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch6 Ex6.4 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch6 Ex6.4 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch6Ex65ById.has(item.id)){
   const evidence=ch6Ex65ById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch6 Ex6.5 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch6 Ex6.5 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch6UnitById.has(item.id)){
   const evidence=ch6UnitById.get(item.id);
   assert.equal(item.q.en,evidence.textbookPrompt.en,'Ch6 Unit Ex6 English source fidelity '+item.id);
   assert.equal(item.q.ta,evidence.textbookPrompt.ta,'Ch6 Unit Ex6 Tamil source fidelity '+item.id);
   assert.equal(item.translationReview,'pending');
  }else if(grade==='10'&&ch7PilotById.has(item.id)){
   const passport=ch7PilotById.get(item.id);
   assert.equal(item.q.en,passport.englishQuestion,'Chapter 7 question matches archived English source text '+item.id);
   assert.equal(item.edition,'2025');
   assert.equal(item.translationReview,'pending');
   assert.equal(item.sourceFidelity?.status,'page-visual-checked');
   assert.ok(item.q?.ta&&item.answerTa&&item.steps.every(s=>s.ta),'Bilingual 2025 Tamil question, steps and answer '+item.id);
  }else if(grade==='10'&&ch7BById.has(item.id)){
   const passport=ch7BById.get(item.id);
   assert.equal(item.q.en,passport.englishQuestion,'G10 2025 Mensuration 7.1 Q6-Q10 English source fidelity '+item.id);
   assert.equal(item.edition,'2025');
   assert.equal(item.translationReview,'pending');
   assert.equal(item.sourceFidelity?.status,'page-visual-checked');
   assert.ok(item.q?.ta&&item.answerTa&&item.steps.every(s=>s.ta),'Bilingual 2025 Tamil question, steps and answer '+item.id);
  }else if(grade==='10'&&(ch7Ex72Ids.includes(item.id)||ch7Ex73Ids.includes(item.id))){
   assert.equal(item.edition,'2025');
   assert.equal(item.sourceFidelity?.status,'page-visual-checked');
   assert.equal(item.translationReview,'2025-tamil-pdf-checked-teacher-review-pending');
   assert.ok(item.q?.en&&item.q?.ta,'Bilingual 2025 source question '+item.id);
   assert.ok(item.answer&&item.answerTa,'Bilingual answer '+item.id);
  }else if(grade==='10'&&mensurationById.has(item.id)){
   const {e,exercise}=mensurationById.get(item.id);
   assert.equal(item.classNum,10);assert.equal(item.chapter,'7');assert.equal(item.exercise,exercise);
   assert.equal(item.edition,'2025');assert.equal(item.kind,'textbook');
   assert.equal(item.sourceFidelity?.status,'page-visual-checked');
   assert.equal(item.translationReview,'2025-tamil-pdf-checked-teacher-review-pending');
   assert.equal(item.review.tamilEditorial,'pending');assert.equal(item.review.teacher,'pending');
   for(const lang of ['en','ta']){
    assert.equal(item.q[lang],e.textbookPrompt[lang],'Mensuration exact source wording '+item.id+' '+lang);
    const pdf=[e.sourcePages[lang].pdf].flat(),printed=[e.sourcePages[lang].printed].flat();
    assert.equal(item.sourceFidelity.sourcePdfPage[lang],pdf[0]);
    assert.equal(item.sourceFidelity.sourcePrintedPage[lang],printed[0]);
    if(exercise==='7.unit'){
     assert.equal(JSON.stringify(item.sourceFidelity.sourcePdfPages[lang]),JSON.stringify(pdf));
     assert.equal(JSON.stringify(item.sourceFidelity.sourcePrintedPages[lang]),JSON.stringify(printed));
    }
    const answer=lang==='en'?item.answer:item.answerTa;
    assert.ok(answer,'Bilingual final answer '+item.id);
    if(e.answerValue)assert.equal(answer,e.answerValue[lang],'Source-indexed answer '+item.id+' '+lang);
    if(exercise==='7.5')assert.equal(item.correctOption[lang],e.answerKey[lang]);
   }
   assert(item.steps.length&&item.steps.every(step=>step.en&&step.ta),'All bilingual reasoning retained '+item.id);
  }else if(grade==='10'&&m04ById.has(item.id)){
    // Approved bilingual extension of the existing immutable Exercise 2.1 source.
    // Original English question, title, working and answer remain pinned independently.
    const approved=m04ById.get(item.id);
    const evidence=m04Batch.mapping.find(row=>row.recordId===item.id);
    assert(Object.hasOwn(preserved.sha256,item.id),'M04 extension must refer to an original preserved ID '+item.id);
    assert(evidence&&evidence.visualChecked?.en===true&&evidence.visualChecked?.ta===true,'EN/TA page-image source evidence '+item.id);
    assert.equal(item.q.en,evidence.sourceText.en,'Immutable 2025 English textbook question '+item.id);
    assert.equal(item.q.ta,evidence.sourceText.ta,'Verified Tamil textbook question '+item.id);
    const englishDigest=crypto.createHash('sha256').update(JSON.stringify(m04EnglishProjection(item))).digest('hex');
    assert.equal(englishDigest,m04EnglishFingerprints[item.id],'M04 original English content preservation '+item.id);
    assert.equal(hash,crypto.createHash('sha256').update(JSON.stringify(approved)).digest('hex'),'Exact independently checked M04 bilingual record '+item.id);
    assert.equal(item.translationReview,'pending','Do not claim Tamil editorial signoff '+item.id);
    assert.equal(item.tamilWorkedSolutionReview,'pending','Do not claim Tamil solution signoff '+item.id);
  }else if(grade==='10' && /^c10-1-1-(?:2-q[1-5]|(?:[35]|unit)-q(?:[1-9]|10)|4-q(?:[1-9]|1[0-2])|6-q(?:[1-9]|1[0-5]))$/.test(item.id)){
   const original=JSON.parse(JSON.stringify(item));
   for(const field of ['q','topic','label','title']) delete original[field].ta;
   for(const step of original.steps){delete step.ta;delete step.mathTa;}
   for(const field of ['questionMath','answerTa','answerMath']) delete original[field];
   if(item.id==='c10-1-1-3-q4'){
    const evidence=require('../data/textbook-fidelity/g10-practice-20261202.json').items.find(record=>record.id===item.id);
    assert.deepEqual(evidence.pageImageReviewed,['en','ta']);
    for(const language of ['en','ta']) assert.equal(item.q[language],evidence.textbookPrompt[language],'Printed graph question '+language);
    original.q.en=evidence.previousEnglishQuestion;
   }
   if(item.id==='c10-1-1-6-q7'){
    assert.match(original.q.en,/\(A\)m\^n \(B\)n\^m/);
    original.q.en=original.q.en.replace('(A)m^n (B)n^m','(A)mn (B)nm');
   }
   if(item.id==='c10-1-1-6-q13'){
    assert(original.steps[1].en.includes('[f(xy)]²=1+x²y²'));
    original.steps[1].en='Compare with f(xy)=1+x²y².';
   }
   if(item.id==='c10-1-1-3-q10'){
    assert.match(original.q.en,/\(iii\).+40 cm.+\(iv\).+53\.3 inches/);
    assert.deepEqual(original.steps.slice(4).map(step=>step.eq),['y=0.9(40)+24.5=60.5 inches','x=(53.3−24.5)/0.9=32 cm']);
    original.steps=original.steps.slice(0,4);
    original.q.en=original.q.en.split(' (iii) Find the height')[0];
    original.answer=original.answer.split('; (iii) 60.5 inches')[0];
   }
   if(compositionEvidence.has(item.id)){
    const previous=compositionEvidence.get(item.id).previousEnglish;
    if(item.id==='c10-1-1-5-q1')original.steps[2]=previous.steps[2];
    else Object.assign(original,previous);
   }
   assert.equal(crypto.createHash('sha256').update(JSON.stringify(original)).digest('hex'),preserved.sha256[item.id]);
   assert.match(item.q.ta,/\p{Script=Tamil}/u);
   assert(item.steps.every(step=>/\p{Script=Tamil}/u.test(step.ta)));
  }else if(Object.hasOwn(preserved.sha256,item.id)){
   assert.equal(hash,preserved.sha256[item.id],'Entire original question, mathematical working, notation, answer and metadata: '+item.id);
  }else{
   const approvedG10=grade==='10'&&approvedNewIds.includes(item.id);
   assert.ok(approvedG10,'No unapproved question '+item.id);
   if (eurekaExampleSet.has(item.id)) {
     assert.equal(item.kind, 'textbook-example', 'Worked example kind ' + item.id);
     assert.equal(item.edition, '2025', 'Worked example 2025 edition ' + item.id);
     assert.equal(item.translationReview, 'pending', 'Truthful Tamil review state ' + item.id);
     assert.ok(item.q?.en && item.q?.ta, 'Bilingual question ' + item.id);
     assert.ok(item.answer && item.answerTa && item.answerMath?.latex, 'Bilingual answer & KaTeX ' + item.id);
     assert.ok(item.steps.length >= 3 && item.steps.every(s => s.en && s.ta && s.math?.latex && s.math.fallback === s.eq), 'Bilingual KaTeX working ' + item.id);
     assert.ok(item.steps[0].en.startsWith('Quick Solution Plan:') && item.steps[0].ta.startsWith('விரைவுத் தீர்வு:'), 'Quick Solution lead ' + item.id);
     assert.ok(item.steps.some(s => s.en.includes('Understand Deeply')) && item.steps.some(s => s.ta.includes('ஆழமாகப் புரிந்துகொள்ளுங்கள்')), 'Understand Deeply ' + item.id);
   }else if (ch8PublishedById.has(item.id)) {
     const evidence = ch8PublishedById.get(item.id);
     assert.deepEqual({...item.q}, evidence.textbookPrompt, 'Chapter 8 checked prompt ' + item.id);
     assert.equal(item.sourceFidelity.status, 'page-visual-checked');
     assert.equal(item.translationReview, 'pending');
     assert.ok(item.answer.en && item.answer.ta);
     assert.ok(item.steps.every(step => step.en && step.ta));
   }else{
     const trace=traceSourceGate.records.find(r=>r.id===item.id);
     if(trace){
       const salaryCorrection=item.id===salaryProof.id;
       const reviewedBefore=salaryCorrection?{...item,...salaryProof.previousEnglishFields}:item;
       const reviewedDigest=salaryCorrection?crypto.createHash('sha256').update(JSON.stringify(reviewedBefore)).digest('hex'):hash;
       assert.equal(reviewedDigest,trace.recordSha256,'Immutable Grade 10 Chapter 2 source record '+item.id);
       assert.equal(reviewedBefore.q.en,trace.question,'Textbook question wording frozen '+item.id);
       assert.equal(reviewedBefore.answer,trace.answer,'Authored answer frozen '+item.id);
       if(salaryCorrection){
         assert.equal(item.q.en,salaryProof.publishedPrompt.en);
         assert.match(item.answer,/₹24,039\.99.*₹219\.67/);
       }
       assert.equal(item.edition,'2025','TRACE source edition '+item.id);
       assert.equal(item.translationReview,'pending','Do not invent Tamil teacher approval '+item.id);
     }else{
       const approved=approvedBatch.records.find(r=>r.id===item.id)||recoveredBatch.records.find(r=>r.id===item.id)||statisticsBatch.records.find(r=>r.id===item.id)||statisticsFollowup.records.find(r=>r.id===item.id)||statisticsEx82Batch.records.find(r=>r.id===item.id)||statisticsEx82FollowupBatch.records.find(r=>r.id===item.id)||ch8Ex83Records.find(r=>r.id===item.id)||modularRecords.find(r=>r.id===item.id)||sequenceRecords.find(r=>r.id===item.id)||ex25Records.find(r=>r.id===item.id)||ex26Records.find(r=>r.id===item.id)||ex27Records.find(r=>r.id===item.id)||ex28Records.find(r=>r.id===item.id)||ex29Records.find(r=>r.id===item.id)||ex210UnitRecords.find(r=>r.id===item.id)||ex31Records.find(r=>r.id===item.id)||ex32Records.find(r=>r.id===item.id)||ex33Records.find(r=>r.id===item.id)||ex34Records.find(r=>r.id===item.id)||ex35Records.find(r=>r.id===item.id)||ex36Records.find(r=>r.id===item.id)||ex37Records.find(r=>r.id===item.id)||ex38Records.find(r=>r.id===item.id)||ex39Records.find(r=>r.id===item.id)||ex310Records.find(r=>r.id===item.id)||ex311Records.find(r=>r.id===item.id)||ex312Records.find(r=>r.id===item.id)||ex313Records.find(r=>r.id===item.id)||ex314Records.find(r=>r.id===item.id)||ex315Records.find(r=>r.id===item.id)||finalAlgebra.find(r=>r.id===item.id);
       const localizedFinalAnswer=['c10-8-ex8-2-q6','c10-8-ex8-3-q2','c10-8-ex8-3-q6-i','c10-8-ex8-3-q10'].includes(item.id);
       const preservedRecord=localizedFinalAnswer?{...item,answerMath:approved.answerMath}:item;
       if(localizedFinalAnswer){
         assert.equal(item.answerMath.en.fallback,approved.answer.en,item.id);
         assert.equal(item.answerMath.ta.fallback,approved.answer.ta,item.id);
         assert.match(item.answerMath.ta.latex,/\p{Script=Tamil}/u,item.id);
       }
       assert.equal(crypto.createHash('sha256').update(JSON.stringify(preservedRecord)).digest('hex'),crypto.createHash('sha256').update(JSON.stringify(approved)).digest('hex'),'New content exactly matches source-verified batch '+item.id);
     }
   }
  }
  const meta=registry.get(item);assert.ok(meta,'Explicit difficulty '+item.id);
  assert.ok(['easy','medium','difficult'].includes(meta.level));assert.ok(meta.basis&&meta.review);
  assert.equal(meta.grade,item.classNum);assert.ok(item.steps.length&&item.answer);
  if(grade==='12'){
   const prior=old.window.TriggleG12Catalog.entries[item.id];
   assert.equal(meta.level,prior.difficulty==='hard'?'difficult':prior.difficulty);
   assert.equal(JSON.stringify(meta.priorClassification),JSON.stringify(prior));reviewed++;
  }
  if(item.difficulty==='hard'){assert.equal(meta.level,'difficult');reviewed++;}
  count++;
 }
}
const activeClarificationCount=Array.from(sourceClarifications.values()).filter(row=>row.grade!==9).length;
const approvedCount=Object.entries(preserved.grades).reduce((sum,[grade,originalIds])=>sum+(grade==='9'?0:originalIds.length+(grade==='10'?approvedNewIds.length:0)),activeClarificationCount);
assert.equal(count,approvedCount,'Every source-preserved or explicitly approved question has one difficulty record');assert.equal(reviewed,54);assert.equal(Object.keys(registry.entries).length,count);
assert.equal(registry.get({id:'unavailable',classNum:12}),null);
assert.equal(registry.get({id:classes[12].items[0].id,classNum:11}),null);
assert.ok(registry.solutionReviews['g12-ch1-ex1.1-q8'],'Flag cofactor completeness for review');
const app=read('assets/app.js'),sw=read('service-worker.js');
assert.doesNotMatch(html+app,/g12ModeChooser|TriggleG12Explain|tabGuided|solutionModeRow|guidedDialog|role="tab(?:list|panel)?"/);
for(const file of ['g12-explain-modes.js','g12-explain-modes.css','matrix-pilot.js','deep-lessons.js','deep-experience.js','guided-lessons.js','real-numbers-deep.js']){
 assert.ok(!fs.existsSync('site/assets/'+file),'Remove orphaned '+file);
 assert.ok(!sw.includes('./assets/'+file),'Do not cache retired '+file);
}
assert.ok(sw.includes('./data/problem-difficulty.js'));
assert.ok(html.indexOf('data/problem-difficulty.js')<html.indexOf('assets/app.js'));
assert.doesNotMatch(app,/localStorage\.clear|removeItem/,'Student progress is never cleared');
console.log('PASS original ID order, preserved records and source-audited additions, '+count+' explicit difficulties, '+reviewed+' retained classifications, single solutions and offline metadata.');
