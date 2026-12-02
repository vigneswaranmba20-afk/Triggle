'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {ROOT} = require('../curriculum_bulk.cjs');
const {loadPublishedRuntime, getPublishedQuestions} = require('../audit_hint_intelligence.cjs');

const frontierPath = 'docs/trace/final-frontier/TRACE_FINAL_FRONTIER_INVENTORY.json';
const auditPath = 'docs/exam-intelligence/g10-practice/textbook/source-tasks.jsonl';
const evidencePath = 'site/data/textbook-fidelity/aegis-2025-source-clarifications.json';
const reports = 'docs/aegis';
const baselineCommit = 'a4971e31d0b5e12991a12641eae23ee4b85c379a';
const languages = ['en', 'ta'];
const read = file => fs.readFileSync(path.join(ROOT,file),'utf8');
const json = file => JSON.parse(read(file));
const key = (grade,chapter,exercise,number,part) => `g${grade}/ch${chapter}/ex${exercise}/q${number}/${part}`;
const pair = fn => Object.fromEntries(languages.map(lang=>[lang,fn(lang)]));
const union = values => [...new Set(values)];

const classifications = {
  'g9/ch1/ex1.7/q12/whole':'ambiguous-source-statement',
  'g9/ch3/ex3.15/q9/whole':'ambiguous-source-statement',
  'g9/ch3/ex3.15/q28/whole':'ambiguous-source-statement',
  'g9/ch6/ex6.1/q6/whole':'ambiguous-source-statement',
  'g9/ch7/ex7.4/q7/whole':'ambiguous-source-statement',
  '1.5/5':'ambiguous-source-statement',
  '2.2/8':'incorrect-textbook-answer-key',
  '2.7/12':'ambiguous-source-statement',
  '2.10/1':'translation-mismatch',
  '2.unit/4':'contradictory-source-statement',
  '2.unit/7':'translation-mismatch',
  '3.13/4':'ambiguous-source-statement',
  '4.2/8/i':'contradictory-source-statement',
  '4.unit/8':'insufficient-source-evidence',
  '5.2/12':'contradictory-source-statement',
  '5.3/11/i':'insufficient-source-evidence',
  '5.5/12':'incorrect-textbook-answer-key',
  '6.1/7/i':'contradictory-source-statement',
  '6.1/7/ii':'contradictory-source-statement',
  '6.unit/3':'ambiguous-source-statement',
  '6.unit/7/i':'ambiguous-source-statement',
  '6.unit/7/ii':'ambiguous-source-statement',
  '6.unit/7/iii':'translation-mismatch',
  '6.unit/7/iv':'translation-mismatch',
  '8.1/5':'translation-mismatch'
};
const revisedSolutions = new Set(['c10-3-ex3-13-q4','c10-5-ex5-5-q12']);

function build() {
  const frontier = json(frontierPath);
  const audit = read(auditPath).trim().split('\n').map(line=>JSON.parse(line));
  const source = json(evidencePath);
  const results = json(`${reports}/READER_VALIDATION_REPORT.json`);
  const clarifications = new Map(source.items.map(row=>[key(row.grade,row.chapter,row.exercise,row.number,row.part),row]));
  const scope = loadPublishedRuntime();
  const published = getPublishedQuestions(scope);
  const runtime = new Map(published.map(({item})=>[item.id,item]));
  const registered = new Map([9,10].flatMap(grade=>scope.TRIGGLE_CLASSES[grade].items.map(item=>[item.id,item])));
  const traced = new Map();
  const tasks = [];

  function makeTask({id,grade,chapter,exercise,number,part,pages,basis,prior,status,reasons,idsBefore,renderedBefore,classification}) {
    const clarification = clarifications.get(id);
    assert.ok(!clarification || runtime.has(clarification.id), id);
    const cards = clarification ? [...idsBefore,clarification.id] : idsBefore;
    const aliases = union([
      ...cards.filter(id=>registered.has(id) && !runtime.has(id)),
      ...(prior?.state.current.records ?? []).filter(record=>!record.catalogueVisible && registered.has(record.id)).map(record=>record.id),
      ...[...registered.values()].filter(item=>cards.includes(item.duplicateOf)).map(item=>item.id)
    ]);
    const activeCards = cards.filter(card=>runtime.has(card));
    const allCards = union([...cards,...aliases]);
    const addedAndTested = Boolean(clarification && results.focused.routes === clarifications.size);
    const reader = pair(lang=>renderedBefore[lang]||addedAndTested);
    const languageReview = pair(lang=>clarification && !clarification.sourceHold.includes(lang) && reader[lang]
      ? 'AEGIS-source-and-independent-mathematics' : status[lang]);
    const figures = prior?.knownVisualRequirements ?? {};
    const currentFigure = allCards.some(card=>{
      const item = registered.get(card);
      return item?.figureSrc || item?.diagram || item?.figure;
    });
    return {id,grade,chapter,exercise,questionNumber:number,part,edition:source.edition,sourcePages:pages,sourcePageBasis:basis,
      applicationCards:activeCards,legacyAliases:aliases,
      questionAvailable:pair(lang=>reader[lang]),workedSolutionAvailable:pair(lang=>reader[lang]),
      readerVerified:{before:renderedBefore,candidate:reader,method:grade===9?'TRACE legacy sweep and AEGIS clarification sweep':'Grade 10 targeted source inventory and AEGIS candidate sweep'},
      verifiedBefore:status,languageSourceReview:languageReview,
      mathematicalVerification:languageReview.en||languageReview.ta?'evidence-linked':clarification?'independent-clarification-only':'source-held',
      intermediateStepVerification:clarification||cards.some(card=>revisedSolutions.has(card))?'AEGIS-independent-derivation':'see-linked-existing-evidence',
      tamilSemanticVerification:languageReview.ta?'source-and-content-evidence':'source-held',editorialReview:'pending',
      diagram:{requirements:figures,registeredFigure:Boolean(currentFigure),reviewStatus:prior?.visualReviewOutstanding?.length?'review-outstanding':'see-evidence'},
      hint:activeCards.map(card=>({card,bilingual:Boolean(scope.TriggleExerciseHints.resolveForQuestion(grade,runtime.get(card))?.ta)})),
      production:{historicalObservation:prior?.productionReaderObservation ?? null,candidate:'pending-release'},
      androidIntegration:'not-verified-for-this-revision',
      verificationEvidence:{inventory:grade===9?frontierPath:auditPath,predecessor:prior?.taskId??null,aegis:clarification?evidencePath:null},
      ...(classification?{sourceException:{classification,reasons,heldLanguages:languages.filter(lang=>!languageReview[lang]),
        readerClarification:Boolean(clarification)||cards.some(card=>revisedSolutions.has(card)),
        missingImplementationBefore:languages.some(lang=>!renderedBefore[lang])}}:{})};
  }

  for (const ex of frontier.exercises) for (const question of ex.questions) for (const task of question.tasks) {
    const id = key(ex.grade,ex.chapter,ex.exercise,question.number,task.part);
    traced.set(id,task);
    if (ex.grade !== 9) continue;
    const current = task.state.current;
    const blocked = current.status === 'SOURCE_BLOCKED';
    const clarification = clarifications.get(id);
    const rendered = pair(lang=>Boolean(current.records.some(row=>row.registered && row.fields?.[lang]?.question && row.fields?.[lang]?.workedSteps && row.fields?.[lang]?.finalAnswer)));
    tasks.push(makeTask({id,grade:9,chapter:ex.chapter,exercise:ex.exercise,number:question.number,part:task.part,
      pages:question.source,basis:question.basis,prior:task,status:pair(()=>current.bilingualContentVerified?'TRACE-bilingual-source-and-mathematics':null),
      reasons:pair(()=>blocked?current.reasons.join(' '):null),idsBefore:current.records.map(row=>row.id),renderedBefore:rendered,
      classification:clarification?.classification??classifications[id]}));
  }
  for (const row of audit) {
    const id = key(10,row.chapter,row.exercise,row.q,row.part);
    const prior = traced.get(id) ?? row.priorParts.map(part=>traced.get(key(10,row.chapter,row.exercise,row.q,part))).find(Boolean);
    const classification = clarifications.get(id)?.classification ?? classifications[`${row.exercise}/${row.q}/${row.part}`] ?? classifications[`${row.exercise}/${row.q}`];
    const reasons = pair(lang=>row[`${lang}Issue`]);
    tasks.push(makeTask({id,grade:10,chapter:row.chapter,exercise:row.exercise,number:Number(row.q),part:row.part,
      pages:pair(lang=>({pdfPages:row.pdf[lang],printedPages:row.printed[lang]})),basis:row.pdf.basis,prior,status:row.review,
      reasons,idsBefore:row.ids,renderedBefore:pair(lang=>row[`${lang}Rendered`]),classification}));
  }
  assert.equal(new Set(tasks.map(task=>task.id)).size,1782,'Canonical task IDs');
  const exceptionTasks = tasks.filter(task=>task.sourceException);
  assert.equal(exceptionTasks.length,33,'All known source exceptions');
  assert.ok(tasks.every(task=>task.sourcePages.en.pdfPages.length && task.sourcePages.ta.pdfPages.length));

  function summarize(rows) {
    const verified = field=>({en:rows.filter(row=>row[field].en).length,ta:rows.filter(row=>row[field].ta).length,
      both:rows.filter(row=>row[field].en&&row[field].ta).length});
    const bothReaders = stage=>rows.filter(row=>languages.every(lang=>row.readerVerified[stage][lang])).length;
    const held = rows.filter(row=>row.sourceException?.heldLanguages.length).length;
    return {prescribedTasks:rows.length,numberedQuestions:new Set(rows.filter(row=>row.questionNumber>0).map(row=>`${row.exercise}/${row.questionNumber}`)).size,
      labelledSubquestions:rows.filter(row=>!['whole',''].includes(row.part)).length,
      exerciseSections:new Set(rows.map(row=>row.exercise)).size,
      applicationCards:union(rows.flatMap(row=>row.applicationCards)).length,legacyAliases:union(rows.flatMap(row=>row.legacyAliases)).length,
      authored:rows.filter(row=>row.applicationCards.length||row.legacyAliases.length).length,
      independentlyResolvableInBoth:rows.length-held,sourceBlockedForFullBilingual:held,
      sourceBlockedInBoth:rows.filter(row=>row.sourceException?.heldLanguages.length===2).length,
      before:{readerVerified:bothReaders('before'),missingReader:rows.length-bothReaders('before'),sourceVerified:verified('verifiedBefore')},
      candidate:{readerVerified:bothReaders('candidate'),missingReader:rows.length-bothReaders('candidate'),sourceVerified:verified('languageSourceReview')},
      mathEvidence:rows.filter(row=>row.mathematicalVerification==='evidence-linked').length,
      editoriallyApproved:null,productionVerifiedForCandidate:null,androidIntegratedForCandidate:null};
  }
  const grades = [9,10].map(grade=>{
    const rows = tasks.filter(task=>task.grade===grade);
    const chapterIds = union(rows.map(task=>task.chapter));
    const metrics = summarize(rows);
    return {grade,...metrics,applicationCards:published.filter(row=>row.grade===grade).length,
      applicationCardsBefore:published.filter(row=>row.grade===grade).length-source.items.filter(row=>row.grade===grade).length,
      chapters:chapterIds.map(chapter=>({chapter,...summarize(rows.filter(row=>row.chapter===chapter))}))};
  });
  assert.deepEqual(grades.map(row=>[row.prescribedTasks,row.numberedQuestions,row.exerciseSections]),[[843,482,60],[939,664,69]]);
  assert.deepEqual(grades.map(row=>[row.before.missingReader,row.candidate.missingReader]),[[2,0],[6,0]]);
  assert.deepEqual(grades.map(row=>row.candidate.sourceVerified.both),[836,913]);
  assert.equal(grades[1].candidate.readerVerified,results.grade10Candidate.enRendered);
  const summary = {schemaVersion:1,baselineCommit,edition:source.edition,totalTasks:tasks.length,
    countingNotes:[
      'A printed numbered question can contain several canonical tasks. A single application card can serve several tasks. An alias preserves access to an existing route.',
      'Grade 9 includes four unnumbered tasks in Exercise 6.3. Grade 10 expands four bundled tasks into twelve labelled leaves in Exercises 1.2 and 1.3, yielding 939 tasks rather than TRACE’s 931.',
      'A source-held task can render an unscored, checked explanation. English and Tamil are verified independently. Editorial, current production and Android are separate evidence fields.'
    ],evidence:{grade9:frontierPath,grade10:auditPath,clarifications:evidencePath,reader:`${reports}/READER_VALIDATION_REPORT.json`},grades};
  const exceptions = {schemaVersion:1,baselineCommit,count:exceptionTasks.length,items:exceptionTasks.map(task=>({
    id:task.id,grade:task.grade,exercise:task.exercise,questionNumber:task.questionNumber,part:task.part,
    sourcePages:task.sourcePages,applicationCards:task.applicationCards,...task.sourceException,
    resolution:task.sourceException.heldLanguages.length?'Retain the printed wording and disclose the issue. Require a corrected source or official clarification to close the hold.':'Resolved'
  }))};
  return {summary,tasks,exceptions};
}

function renderLedger(summary,tasks) {
  // One task per line keeps the checked-in evidence reviewable and compact.
  return JSON.stringify(summary,null,2).slice(0,-2)+',\n  "tasks": [\n'+tasks.map(task=>'    '+JSON.stringify(task)).join(',\n')+'\n  ]\n}\n';
}

function write(file, content) {
  if (process.argv.includes('--check')) assert.equal(read(file), content, `${file} is stale`);
  else fs.writeFileSync(path.join(ROOT,file),content);
}

if (require.main === module) {
  const {summary,tasks,exceptions} = build();
  write(`${reports}/CURRICULUM_COMPLETION_LEDGER.json`,renderLedger(summary,tasks));
  write(`${reports}/SOURCE_EXCEPTION_REGISTER.json`,JSON.stringify(exceptions,null,2)+'\n');
  console.log(`PASS curriculum ledger: ${tasks.length} prescribed tasks, ${exceptions.count} source exceptions.`);
}
