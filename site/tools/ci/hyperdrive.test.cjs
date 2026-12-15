'use strict';

const assert = require('node:assert/strict');
const {test} = require('node:test');
const {tasks, digest, scriptCommands, socratesShards} = require('./registry.cjs');
const {classify, diff, git, parseDiff} = require('./change-plan.cjs');
const {createPlan, expectedJobs, selectBase, verifyEvidence, verifyPlan, verifyTargetedDiff} = require('./hyperdrive.cjs');
const {schedule, runner, maxLanes} = require('./schedule.cjs');

const original = 'fbfd5ef162ddb82ae6a53ba9d4c821675ea19ba5';
const sha = '1'.repeat(40);
const ctx = {sha, runId: '42', attempt: 1, event: 'pull_request', repository: 'owner/repo'};
const plan = createPlan(ctx, {baseline: null, reason: 'Missing trusted base', history: []});
const independentlyStaged = id => id.startsWith('g12-preview-');

function edit(file, overrides = {}) {
  return {status: 'M', paths: [file], fromMode: '100644', toMode: '100644', binary: false, ...overrides};
}

test('all source inventory occurs once, including standalone and dual-engine checks', () => {
  assert.equal(new Set(tasks.map(task => task.id)).size, tasks.length);
  const browser = tasks.filter(task => task.group === 'browser');
  for (const command of [...scriptCommands('test:browser'), ...scriptCommands('test:webkit')]) {
    assert.equal(browser.filter(task => task.command === command).length, 1, command);
  }
  for (const command of scriptCommands('test')) {
    assert.equal(tasks.filter(task => task.group === 'core' && task.command === command).length, 1, command);
  }
  for (const command of scriptCommands('test:webkit')) {
    assert.deepEqual(browser.find(task => task.command === command).engines, ['webkit']);
  }
  assert(browser.some(task => task.id === 'pages-staged'));
  assert(tasks.some(task => task.command.includes('test_auth_security.mjs')));
  assert(tasks.some(task => task.command.includes('infinity/test_content.py')));
  assert.deepEqual(verifyPlan(plan, ctx), plan);
});

test('Git delimits binary data, unusual path names, mode changes, renames and deletions', () => {
  const name = 'video name\nwith tabs\t.mp4';
  const raw = ':100644 100644 a b R90\0old\0' + name + '\0' +
    ':100644 000000 a 0 D\0deleted\0:100644 100755 a a M\0script\0';
  const numstat = '-\t-\t\0old\0' + name + '\u00000\t1\tdeleted\u00000\t0\tscript\0';
  const changes = parseDiff(Buffer.from(raw), Buffer.from(numstat));
  assert.deepEqual(changes, [
    edit('old', {status: 'R', paths: ['old', name], binary: true}),
    edit('deleted', {status: 'D', toMode: '000000'}),
    edit('script', {toMode: '100755'}),
  ]);
  assert.throws(() => parseDiff(Buffer.from(raw.slice(0, -1)), Buffer.from(numstat)));
  assert.equal(classify(changes).tier, 'Fortress');
});

test('scope projections include dependencies, and unproven coverage fails closed', () => {
  const rows = [
    ['development/g12/edition2025/difficulty.json', 'Express'],
    ['development/g12/web/reader.css', 'Precision'],
    ['site/videos/approved-lesson.mp4', 'Fortress'],
    ['site/data/video-lessons.json', 'Fortress'],
    ['site/data/textbook-examples/g10-ch1.js', 'Fortress'],
    ['site/data/textbook-exercises/g10-ch7-ex7-5.js', 'Fortress'],
    ['development/g12/edition2025/worked-examples.json', 'Fortress'],
    ['site/assets/g12-chapter-icon.svg', 'Fortress'],
    ['site/assets/chapter-hub.css', 'Fortress'],
    ['development/g12/web/reader.js', 'Fortress'],
    ['development/g12/infinity/infinity.js', 'Fortress'],
    ['site/exam-papers/index.html', 'Fortress'],
    ['site/assets/graph-engine.js', 'Fortress'],
    ['site/service-worker.js', 'Fortress'],
    ['site/tools/student_service_worker.js', 'Fortress'],
    ['site/tools/test_g10_ch7_ex75.cjs', 'Fortress'],
    ['package-lock.json', 'Fortress'],
    ['teacher-review/firestore.rules', 'Fortress'],
    ['.github/workflows/smart-ci.yml', 'Fortress'],
    ['unmapped-new-module', 'Fortress'],
  ];
  for (const [file, tier] of rows) assert.equal(classify([edit(file)]).tier, tier, file);
  const difficulty = classify([edit(rows[0][0])]);
  for (const task of tasks.filter(task => task.group === 'g12-preview' || task.id === 'pages-staged')) {
    assert(difficulty.ids.includes(task.id), task.id);
  }
  assert.equal(classify([edit(rows[0][0]), edit(rows[1][0])]).tier, 'Precision');
  assert.equal(classify([edit(rows[0][0]), edit(rows[2][0], {binary: true})]).ids.length, tasks.length);
});

test('replay Spectrum and distinguish a service-worker revision from a semantic edit', () => {
  // CI needs a full clone for historical replays. Shallow local clones still run synthetic tests.
  let parent;
  try {
    parent = git(['rev-parse', '--verify', original + '^1']).toString().trim();
  } catch {
    return;
  }
  const changes = diff(parent, original);
  const result = classify(changes, parent, original);
  assert.equal(result.tier, 'Fortress');
  assert.equal(result.ids.length, tasks.length);
  assert(result.reasons.some(reason => reason.includes('development/g12/web/reader.js')));
  assert(result.reasons.some(reason => reason.includes('site/exam-papers/')));
  assert(result.reasons.some(reason => reason.includes('site/tools/student_service_worker.js')));
});

test('invalid, missing and forced baselines cannot establish trust', () => {
  const mustNotDiscover = () => assert.fail('An invalid push must not query history');
  const push = {...ctx, event: 'push'};
  assert.equal(selectBase(push, mustNotDiscover, {forced: true}).baseline, null);
  assert.equal(selectBase(push, mustNotDiscover, {ref: 'refs/heads/main', after: sha, before: '0'.repeat(40), forced: false}).baseline, null);
  assert.equal(selectBase(ctx, mustNotDiscover, {}).baseline, null);
  const missing = createPlan(ctx, {baseline: {sha}, history: []}, 'web',
    {diffChanges: () => {throw Error('Missing history');}});
  assert.equal(missing.base, null);
  assert.equal(missing.projection.tier, 'Fortress');
  assert.equal(createPlan({...ctx, event: 'workflow_dispatch'}, {history: []}, 'android').projection.tier, 'Release');
});

test('only existing Grade 12 labels can use targeted execution on a verified diff', () => {
  const path = 'development/g12/edition2025/difficulty.json';
  const base = '2'.repeat(40);
  const trusted = {baseline: {sha: base}, history: []};
  const sample = {levels: {'g12-ch1-ex1.4-q1-i': 'easy'}, review: {}};
  const changed = {levels: {'g12-ch1-ex1.4-q1-i': 'hard'}, review: {}};
  const encode = value => JSON.stringify(value, null, 2) + '\n';
  const readDifficulty = revision => encode(revision === base ? sample : changed);
  const actual = [edit(path)];
  const options = {diffChanges: () => actual, readDifficulty};
  const pilot = createPlan(ctx, trusted, 'web', options);
  assert.equal(pilot.strategy, 'grade-12-difficulty');
  assert.deepEqual(pilot.changedDifficultyIds, ['g12-ch1-ex1.4-q1-i']);
  assert.equal(verifyPlan(pilot, ctx), pilot);
  verifyTargetedDiff(pilot, options.diffChanges, readDifficulty, () => true);
  assert.throws(() => verifyTargetedDiff(pilot, () => [...actual, edit('unknown')], readDifficulty, () => true));
  assert.throws(() => verifyTargetedDiff(pilot, options.diffChanges, readDifficulty, () => false));
  assert.throws(() => verifyTargetedDiff({...pilot, changedDifficultyIds: ['g12-ch2-fake']},
    options.diffChanges, readDifficulty, () => true));
  assert.throws(() => verifyPlan(pilot, ctx, {forceFull: true}));
  const executed = pilot.lanes.flatMap(lane => lane.tests);
  const expected = tasks.filter(task => task.id !== 'socrates-preflight' &&
    (task.group === 'security' || pilot.projection.ids.includes(task.id)));
  assert.deepEqual([...executed].sort(), expected.map(task => task.id).sort());
  assert(executed.includes('pages-staged'));
  assert(pilot.lanes.some(lane => lane.setupClass === 'webkit'));
  assert(executed.length < plan.lanes.flatMap(lane => lane.tests).length);
  assert.deepEqual(expectedJobs(pilot), expectedJobs(plan));
  const missingReleaseEvidence = structuredClone(pilot);
  const pagesLane = missingReleaseEvidence.lanes.find(lane => lane.tests.includes('pages-staged'));
  pagesLane.tests = pagesLane.tests.filter(id => id !== 'pages-staged');
  assert.throws(() => verifyPlan(missingReleaseEvidence, ctx));
  const docs = [
    encode(sample),
    encode({levels: {...changed.levels, 'g12-ch2-new': 'easy'}, review: {}}),
    encode({levels: {}, review: {}}),
    encode({levels: changed.levels, review: {'g12-ch2-held': 'new reason'}}),
    encode({levels: {'g12-ch1-ex1.4-q1-i': 'invalid'}, review: {}}),
    encode({...changed, extra: true}),
    encode(changed).replace('"hard"', '"easy",\n    "g12-ch1-ex1.4-q1-i": "hard"'),
    'invalid JSON',
  ];
  for (const data of docs) {
    assert.equal(createPlan(ctx, trusted, 'web', {
      ...options, readDifficulty: revision => revision === base ? encode(sample) : data,
    }).strategy, 'shadow', data);
  }
  for (const changes of [[edit(path, {binary: true})], [edit(path, {toMode: '100755'})],
    [edit(path, {status: 'A', fromMode: '000000'})], [...actual, edit('site/assets/app.js')],
    [edit('development/g12/web/reader.css')]]) {
    assert.equal(createPlan(ctx, trusted, 'web', {...options, diffChanges: () => changes}).strategy, 'shadow');
  }
  assert.equal(createPlan(ctx, {baseline: null, history: []}, 'web', options).strategy, 'shadow');
  assert.equal(createPlan(ctx, trusted, 'web', {...options, forceFull: true}).strategy, 'shadow');
  assert.equal(createPlan({...ctx, event: 'workflow_dispatch'}, trusted, 'web', options).strategy, 'shadow');
  assert.equal(createPlan({...ctx, event: 'push'}, trusted, 'web', options).strategy, 'grade-12-difficulty');
});

test('uncorroborated artifacts cannot alter inventory or omit setup', () => {
  const browser = tasks.filter(task => task.group === 'browser');
  const initial = schedule(browser);
  const forged = {sha, runId: '42', attempt: 1, metrics: {version: 1, sha, digest, runId: '42', attempt: 1,
    lanes: [{id: 'browser-0', setupClass: 'chromium', runner, setupMs: 1, results: [
      {id: browser[0].id, outcome: 'passed', ms: 200},
    ]}]}};
  assert.deepEqual(initial, schedule(browser, [forged]));
  assert.deepEqual(initial, schedule(browser));
  assert(initial.lanes.length <= maxLanes);
  assert.equal(initial.lanes.flatMap(lane => lane.tests).length, browser.length);
  const valid = structuredClone(forged);
  valid.metrics.lanes = initial.lanes.map(lane => ({id: lane.id, setupClass: lane.setupClass, runner,
    setupMs: 10000, results: lane.tests.map(id => ({id, outcome: 'passed', ms: 15000}))}));
  assert.notDeepEqual(initial, schedule(browser, [valid]));
});

test('gate rejects skipped, failed, cancelled, incomplete, duplicate and stale evidence', () => {
  const results = expectedJobs(plan);
  const stageMeta = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64), fileCount: 1780};
  const records = plan.lanes.map(lane => ({
    version: 2, id: lane.id, sha, digest, treeSha: plan.treeSha, toolchainFingerprint: plan.toolchainFingerprint, runId: '42', attempt: 1,
    planHash: 'hash', runner, setupClass: lane.setupClass, setupMs: 1, testMs: 2,
    ...(lane.id === 'g12-stage' ? {stageArtifact: stageMeta} : {}),
    ...(plan.g12SharedStage && (lane.id === 'g12-preview' || lane.id.startsWith('g12-preview-'))
      ? {preparation: {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', ...stageMeta, ms: 1}}
      : {}),
    results: lane.tests.map(id => ({id, outcome: 'passed', ms: 1})),
  }));
  verifyEvidence(plan, 'hash', records, results);
  for (const invalid of ['skipped', 'failure', 'cancelled', 'timed_out']) {
    assert.throws(() => verifyEvidence(plan, 'hash', records, {...results, 'full-browser': invalid}));
  }
  assert.throws(() => verifyEvidence(plan, 'hash', records, {...results, 'android-audit': 'success'}));
  assert.throws(() => verifyEvidence(plan, 'hash', records.slice(1), results));
  assert.throws(() => verifyEvidence(plan, 'hash', [records[1], ...records.slice(1)], results));
  for (const stale of [{attempt: 2}, {sha: '2'.repeat(40)}, {planHash: 'forged'}, {results: []}]) {
    assert.throws(() => verifyEvidence(plan, 'hash', [{...records[0], ...stale}, ...records.slice(1)], results));
  }
  const incomplete = structuredClone(plan);
  incomplete.lanes.at(-1).tests.pop();
  assert.throws(() => verifyPlan(incomplete, ctx));
});


test('SOCRATES universal route registry and fail-closed data-only eligibility', () => {
  const fs=require('node:fs');
  const path=require('node:path');
  const {root}=require('./registry.cjs');
  const {dataPath,dataDocument,groups,exercisesFor,records,validKeys,MAX_CHANGED}=require('./socrates-scope.cjs');
  const originalText=fs.readFileSync(path.join(root,dataPath),'utf8');
  const originalData=dataDocument(originalText);
  const encode=value=>'window.SocratesGrade12 = '+JSON.stringify(value,null,2)+';\n';
  assert.equal(Object.keys(records).length,1563);
  const holds={
    'g12-ch11-example-11.20':['en'],
    'g12-ch11-example-11.22':['en','ta'],
    'g12-ch1-ex1.8-q1':['en','ta'],
    'g12-ch2-ex2.7-q3-ii':['en','ta'],
    'g12-ch2-ex2.8-q4-i':['en','ta'],
    'g12-ch2-ex2.8-q4-ii':['en','ta'],
    'g12-ch2-ex2.8-q4-iii':['en','ta'],
    'g12-ch2-ex2.8-q4-iv':['en','ta'],
    'g12-ch2-ex2.9-q3':['ta'],
    'g12-ch3-ex3.7-q7':['en','ta'],
    'g12-ch3-ex3.7-q8':['en','ta'],
    'g12-ch3-ex3.7-q9':['ta'],
    'g12-ch4-ex4.5-q5':['en','ta'],
    'g12-ch5-ex5.6-q6':['en','ta'],
    'g12-ch5-ex5.6-q15':['ta'],
    'g12-ch9-ex9.10-q20':['en','ta'],
    'g12-ch10-ex10.2-q2':['ta'],
    'g12-ch11-ex11.6-q3':['ta'],
    'g12-ch11-ex11.6-q10':['en','ta'],
    'g12-ch11-ex11.6-q11':['en','ta'],
    'g12-ch11-ex11.6-q18':['ta'],
    'g12-ch11-ex11.6-q20':['en','ta'],
    'g12-ch12-ex12.2-q3-iii':['en'],
  };
  assert.deepEqual(Object.fromEntries(Object.entries(records).filter(([,r])=>r.assessmentHold)
    .map(([id,r])=>[id,r.assessmentHold])),holds);
  const languageLimitedRubrics = new Set(['g12-ch10-ex10.2-q2', 'g12-ch11-example-11.20', 'g12-ch12-ex12.2-q3-iii']);
  assert.equal(validKeys.size,1562-Object.keys(holds).length+languageLimitedRubrics.size);
  for (const rid of Object.keys(holds)) {
    assert.equal(validKeys.has(rid), languageLimitedRubrics.has(rid));
    assert.equal(Boolean(records[rid].assessmentOverlay), languageLimitedRubrics.has(rid));
  }
  assert.equal(Object.values(records).filter(r=>r.example).length,467);
  assert.deepEqual([...new Set(Object.values(records).map(r=>r.chapter))].sort((a,b)=>a-b),Array.from({length:12},(_,i)=>i+1));
  assert.deepEqual([...groups['6.4']].sort(),['1','2','3','4','5-i','5-ii','5-iii','6','7','8','9'].map(k=>'g12-ch6-ex6.4-q'+k).sort());
  const id='g12-ch6-ex6.1-q1', base='2'.repeat(40);
  const trusted={baseline:{sha:base},history:[]};
  const edited=structuredClone(originalData);
  edited[id].planEn+=' Test revision.';
  const actual=[edit(dataPath)];
  const read=revision=>revision===base?originalText:encode(edited);
  const opts={diffChanges:()=>actual,readSocrates:read};
  const pilot=createPlan(ctx,trusted,'web',opts);
  assert.equal(pilot.strategy,'grade-12-socrates');
  assert.deepEqual(pilot.changedSocratesIds,[id]);
  assert.deepEqual(exercisesFor(pilot.changedSocratesIds),['6.1']);
  assert.deepEqual(verifyPlan(pilot,ctx),pilot);
  verifyTargetedDiff(pilot,opts.diffChanges,undefined,()=>true,read);
  assert.throws(()=>verifyTargetedDiff(pilot,opts.diffChanges,undefined,()=>false,read));
  assert.throws(()=>verifyTargetedDiff({...pilot,changedSocratesIds:['g12-ch6-ex6.2-q1']},opts.diffChanges,undefined,()=>true,read));
  assert.throws(()=>verifyTargetedDiff(pilot,()=>[...actual,edit('development/g12/web/reader.js')],undefined,()=>true,read));
  assert.throws(()=>verifyPlan(pilot,ctx,{forceFull:true}));
  const executed=pilot.lanes.flatMap(lane=>lane.tests);
  for(const required of ['socrates-preflight','g12-staged','pages-staged',
    'node development/g12/test_auth_security.mjs "$G12_STAGE"','npm run test:security']) assert(executed.includes(required),required);
  assert(executed.length<plan.lanes.flatMap(lane=>lane.tests).length);
  assert.deepEqual(expectedJobs(pilot),{...expectedJobs(plan),'g12-stage':'skipped'});
  const missing=structuredClone(pilot);
  const lane=missing.lanes.find(l=>l.id==='g12-preview');
  lane.tests=lane.tests.filter(x=>x!=='socrates-preflight');
  assert.throws(()=>verifyPlan(missing,ctx));
  assert.throws(()=>verifyPlan({...pilot,changedSocratesIds:['g12-ch6-ex6.4-q99']},ctx));

  function fixture(rid){
    const r=records[rid];
    const exact=r.exact.find(e=>!r.mcq||e.marks===1);
    const mark=exact?.marks??(r.mcq?1:3);
    const value={diagram:null,planEn:'Test fixture only',planTa:'சோதனை',checkEn:'Test fixture only',checkTa:'சோதனை',
      steps:[{m:mark,en:'Test fixture',ta:'சோதனை',math:['1+1=2']}]};
    if(exact)value.historical=exact;
    return value;
  }
  // Synthetic before/after documents must not depend on real authoring progress.
  // Rehearse additions even after every exercise and example has been converted.
  // Existing records retain their exact metadata (including the reviewed key).
  const without=(source,ids)=>Object.fromEntries(Object.entries(source).filter(([rid])=>!ids.includes(rid)));
  const addition=(ids)=>{
    const before=without(originalData,ids);
    const after=structuredClone(before);
    for(const rid of ids)after[rid]=structuredClone(originalData[rid]??fixture(rid));
    const readAddition=rev=>rev===base?encode(before):encode(after);
    const additionPlan=createPlan(ctx,trusted,'web',{...opts,readSocrates:readAddition});
    assert.equal(additionPlan.strategy,'grade-12-socrates',ids.join(','));
    assert.deepEqual(additionPlan.changedSocratesIds,[...ids].sort());
    verifyTargetedDiff(additionPlan,opts.diffChanges,undefined,()=>true,readAddition);
    // The reverse change is a deletion, which must still fail closed.
    assert.equal(createPlan(ctx,trusted,'web',{...opts,readSocrates:rev=>rev===base?encode(after):encode(before)}).strategy,'shadow');
  };
  const integration=groups['9.10'];
  assert.equal(integration.length,19);
  addition(integration);
  const integrationBase=without(originalData,integration);
  const incompleteIntegration={...integrationBase,...Object.fromEntries(integration.slice(1).map(rid=>[rid,fixture(rid)]))};
  assert.equal(createPlan(ctx,trusted,'web',{...opts,readSocrates:rev=>rev===base?encode(integrationBase):encode(incompleteIntegration)}).strategy,'shadow');
  const held='g12-ch9-ex9.10-q20';
  assert.throws(()=>dataDocument(encode({...originalData,[held]:fixture(held)})));
  for(let chapter=1;chapter<=12;chapter++){
    const candidates=Object.keys(groups).filter(g=>!g.startsWith('examples-')&&
      records[groups[g][0]].chapter===chapter&&groups[g].length<=MAX_CHANGED);
    assert(candidates.length,'No eligible exercise group in chapter '+chapter);
    // Exercise both completed and not-yet-completed groups when present.
    const completed=candidates.find(g=>groups[g].every(k=>Object.hasOwn(originalData,k)));
    const unconverted=candidates.find(g=>groups[g].every(k=>!Object.hasOwn(originalData,k)));
    for(const group of new Set([completed,unconverted].filter(Boolean)))addition(groups[group]);
  }
  const examples=Array.from(validKeys).filter(k=>records[k].example);
  assert(examples.length);
  const exampleIds=[examples.find(k=>Object.hasOwn(originalData,k)),examples.find(k=>!Object.hasOwn(originalData,k))].filter(Boolean);
  for(const exampleId of exampleIds)addition([exampleId]);
  const mcqGroups=Object.keys(groups).filter(g=>groups[g].every(k=>records[k].mcq)&&groups[g].length<=MAX_CHANGED);
  assert(mcqGroups.length);
  const completedMcq=mcqGroups.find(g=>groups[g].every(k=>Object.hasOwn(originalData,k)));
  const unconvertedMcq=mcqGroups.find(g=>groups[g].every(k=>!Object.hasOwn(originalData,k)));
  for(const group of new Set([completedMcq,unconvertedMcq].filter(Boolean)))addition(groups[group]);
  // A synthetic empty group lets the partial-addition rejection remain testable
  // even after every real exercise group has been released.
  const partialGroup=Object.keys(groups).find(g=>!g.startsWith('examples-')&&groups[g].length>1&&groups[g].length<=MAX_CHANGED);
  assert(partialGroup);
  const partial=groups[partialGroup][0];
  const partialBase=without(originalData,groups[partialGroup]);
  const partialCandidate={...partialBase,[partial]:originalData[partial]??fixture(partial)};
  assert.equal(createPlan(ctx,trusted,'web',{...opts,readSocrates:rev=>rev===base?encode(partialBase):encode(partialCandidate)}).strategy,'shadow');
  const rejected=[
    originalText,encode(edited)+'alert(1);',
    encode({...edited,'g12-ch6-ex6.4-q99':edited[id]}),
    encode(Object.fromEntries(Object.entries(edited).filter(([k])=>k!==id))),
    encode({...edited,[id]:{...edited[id],planTa:''}}),
    encode({...edited,[id]:{...edited[id],diagram:'unreviewed-diagram'}}),
    encode({...edited,[id]:{...edited[id],historical:{session:'invented',question:'99',marks:5}}}),
    encode({...edited,'g12-ch6-ex6.1-q10':{...edited['g12-ch6-ex6.1-q10'],historical:{session:'June 2025',question:'43B',marks:5}}}),
    encode({...edited,'g12-ch6-ex6.3-q3':{...edited['g12-ch6-ex6.3-q3'],key:{...edited['g12-ch6-ex6.3-q3'].key,url:'https://example.invalid/'}}}),
    encode(edited).replace('"'+id+'": {','"'+id+'": {},\n  "'+id+'": {'),
  ];
  for(const value of rejected)assert.equal(createPlan(ctx,trusted,'web',{...opts,readSocrates:rev=>rev===base?originalText:value}).strategy,'shadow');
  for(const changes of [[edit(dataPath,{binary:true})],[edit(dataPath,{toMode:'100755'})],
    [edit(dataPath,{status:'A',fromMode:'000000'})],[...actual,edit('development/g12/web/reader.js')],
    [...actual,edit('.github/workflows/smart-ci.yml')]]) {
    assert.equal(createPlan(ctx,trusted,'web',{...opts,diffChanges:()=>changes}).strategy,'shadow');
  }
  assert.equal(createPlan(ctx,{baseline:null,history:[]},'web',opts).strategy,'shadow');
  assert.equal(createPlan(ctx,trusted,'web',{...opts,forceFull:true}).strategy,'shadow');
  assert.equal(createPlan({...ctx,event:'workflow_dispatch'},trusted,'web',opts).strategy,'shadow');
  assert.equal(createPlan({...ctx,event:'push'},trusted,'web',opts).strategy,'grade-12-socrates');
});


test('SOCRATES diagram schema shares placement defaults and rejects conflicting figure declarations', () => {
  const fs = require('node:fs');
  const {root} = require('./registry.cjs');
  const {dataPath, dataDocument, records} = require('./socrates-scope.cjs');
  const {socratesFigurePlacement} = require('../../../development/g12/web/socrates-ch6.js');
  const document = dataDocument(fs.readFileSync(require('node:path').join(root, dataPath), 'utf8'));
  const id = 'g12-ch6-example-6.1';
  const row = document[id];
  const question = records[id];
  assert.deepEqual(socratesFigurePlacement(question, row), {exam: 1, detailed: 'plan'});
  const prompt = {...question, figure: {...question.figure, placement: 'prompt'}};
  assert.deepEqual(socratesFigurePlacement(prompt, row), {prompt: true});
  assert.deepEqual(socratesFigurePlacement(question, {...row, diagramPlacement: {prompt: true}}), {prompt: true});
  assert.deepEqual(socratesFigurePlacement(question, {...row, diagramPlacement: {examStep: 2, detailedStep: 3}}),
    {exam: 2, detailed: 3});
  assert.throws(() => socratesFigurePlacement(prompt, {...row, diagramPlacement: {examStep: 1}}), /Invalid diagramPlacement/);
  assert.throws(() => socratesFigurePlacement({...question, figure: undefined}, row), /Missing required textbook figure/);
  assert.throws(() => socratesFigurePlacement({id}, {...row, figureRequired: true}), /Missing required textbook figure/);
  assert.throws(() => socratesFigurePlacement({id}, {...row, diagramPlacement: {prompt: true}}), /Placement requires a figure/);
  const bad = [{diagram: 'rhombus'}, {figureRequired: false}, ...[
    null, [], {}, {prompt: true, examStep: 1}, {examStep: '1'}, {examStep: 0}, {detailedStep: 6}, {slot: 'below'},
  ].map(diagramPlacement => ({diagramPlacement}))];
  for (const changes of bad) {
    const candidate = {...document, [id]: {...row, ...changes}};
    assert.throws(() => dataDocument('window.SocratesGrade12 = ' + JSON.stringify(candidate, null, 2) + ';\n'));
  }
});

test('HYPERDRIVE V2 textbook proof recognizes isolated math layout and rejects semantic or structural changes', () => {
  const {textbookEdits} = require('./textbook-scope.cjs');
  const {dataPath, dataDocument} = require('./socrates-scope.cjs');
  const fs = require('node:fs');
  const path = require('node:path');
  const {root} = require('./registry.cjs');
  const base = '2'.repeat(40);
  const trusted = {baseline: {sha: base}, history: []};
  const sourcePath = 'development/g12/edition2025/ch6_examples.py';
  const actual = [edit(sourcePath)];
  const source = 'from content import block as b, pair as p\n' +
    'INV={1:(225,245),2:(225,245)}\n' +
    'def records():\n    return [\n' +
    '        ex(1,[b("Question","வினா")],[b("Step","படி",r"x=\\frac{2}{3}")],[b("Check","சரி")],b("Answer","விடை",r"x=\\frac{2}{3}"),figure=fig("a.svg")),\n' +
    '        ex(2,[b("Question 2","வினா 2")],[b("Step","படி",r"\\vec{r}=2\\hat{i},\\qquad x=2")],[b("Check","சரி")],b("Answer","விடை",r"x=2")),\n    ]\n';
  const id1 = 'g12-ch6-example-6.1', id2 = 'g12-ch6-example-6.2';
  const formatted = source
    .replace('r"x=\\frac{2}{3}"', 'r"x = \\dfrac23"')
    .replace('r"\\vec{r}=2\\hat{i},\\qquad x=2"', 'r"\\vec r = 2\\hat i", r"x = 2"');
  const readTextbook = (revision, file) => {
    assert.equal(file, sourcePath);
    return revision === base ? source : formatted;
  };
  const opts = {diffChanges: () => actual, readTextbook};
  const pilot = createPlan(ctx, trusted, 'web', opts);
  assert.equal(pilot.strategy, 'grade-12-textbook');
  assert.equal(pilot.projection.tier, 'Precision');
  assert.deepEqual(pilot.textbookProof, {sourceIds: [id1, id2], dataIds: []});
  assert.deepEqual(verifyPlan(pilot, ctx), pilot);
  verifyTargetedDiff(pilot, opts.diffChanges, undefined, () => true, undefined, readTextbook);
  assert.throws(() => verifyTargetedDiff(pilot, opts.diffChanges, undefined, () => false, undefined, readTextbook));
  assert.throws(() => verifyTargetedDiff({...pilot, textbookProof: {sourceIds:[id1],dataIds:[]}},
    opts.diffChanges, undefined, () => true, undefined, readTextbook));
  assert.throws(() => verifyPlan(pilot, ctx, {forceFull:true}));
  const executed = pilot.lanes.flatMap(l => l.tests);
  for (const task of tasks.filter(t => t.id !== 'socrates-preflight' &&
    (t.group === 'g12-preview' || t.group === 'security' || t.id === 'pages-staged' || t.domains.includes('shared')))) {
    assert(executed.includes(task.id), 'Required textbook dependency '+task.id);
  }
  assert(executed.length < plan.lanes.flatMap(l => l.tests).length);
  assert.deepEqual(expectedJobs(pilot), expectedJobs(plan));
  const broken = structuredClone(pilot);
  const shard = broken.lanes.find(lane => lane.tests.includes(socratesShards[0]));
  shard.tests = [];
  assert.throws(() => verifyPlan(broken,ctx));

  const negative = [
    source,
    source.replace('r"x=\\frac{2}{3}"','r"x=\\frac{2}{4}"'),
    source.replace('r"x=\\frac{2}{3}"','r"x=-\\frac{2}{3}"'),
    source.replace('Question','Changed prompt'),
    source.replace('Step','Changed explanation'),
    source.replace('விடை','Changed Tamil answer'),
    source.replace('a.svg','other.svg'),
    source.replace('225,245','226,245'),
    source.replace('ex(2,','ex(3,'),
    source.replace('return [','return sorted([').replace('    ]\n','    ])\n'),
    source+'print("unexpected execution")\n',
    source.replace('r"x=\\frac{2}{3}"','r"x=\\text{2/3}"'),
    source.replace('r"\\vec{r}=2\\hat{i},\\qquad x=2"','r"\\vec{r}=2\\hat{i}", r"x=3"'),
    source.replace('r"x=\\frac{2}{3}"','r"x=\\frac{2}{3}",r"y=5"'),
  ];
  for (const after of negative) {
    const read = revision => revision === base ? source : after;
    assert.equal(textbookEdits(base,sha,actual,read),null,after);
    const rejected=createPlan(ctx,trusted,'web',{...opts,readTextbook:read});
    assert.equal(rejected.strategy,'shadow',after);
    assert.equal(rejected.projection.tier,'Fortress',after);
  }
  const ambiguous = source.replace('r"\\vec{r}=2\\hat{i},\\qquad x=2"','r"(x=1,\\qquad y=2)"');
  const invalidSplit = ambiguous.replace('r"(x=1,\\qquad y=2)"','r"(x=1",r"y=2)"');
  assert.equal(textbookEdits(base,sha,actual,rev=>rev===base?ambiguous:invalidSplit),null);
  for (const changes of [[edit(sourcePath,{binary:true})], [edit(sourcePath,{status:'A',fromMode:'000000'})],
    [edit(sourcePath,{toMode:'100755'})], [...actual,edit('development/g12/web/reader.js')],
    [...actual,edit('.github/workflows/smart-ci.yml')], [...actual,edit('development/g12/edition2025/ch7_examples.py')]]) {
    assert.equal(createPlan(ctx,trusted,'web',{...opts,diffChanges:()=>changes}).strategy,'shadow');
  }
  assert.equal(createPlan(ctx,trusted,'web',{...opts,forceFull:true}).strategy,'shadow');
  assert.equal(createPlan(ctx,{baseline:null,history:[]},'web',opts).strategy,'shadow');
  assert.equal(createPlan({...ctx,event:'workflow_dispatch'},trusted,'web',opts).strategy,'shadow');
  assert.equal(createPlan({...ctx,event:'push'},trusted,'web',opts).strategy,'grade-12-textbook');

  // Hybrid data + textbook layout changes require both independent proofs.
  const original = fs.readFileSync(path.join(root,dataPath),'utf8');
  const data = dataDocument(original);
  const row = 'g12-ch6-ex6.1-q1';
  const revised = structuredClone(data);
  revised[row].planEn += ' Test fixture.';
  const encode = value => 'window.SocratesGrade12 = '+JSON.stringify(value,null,2)+';\n';
  const readSocrates = revision => revision === base ? original : encode(revised);
  const hybrid = [...actual,edit(dataPath)];
  const hybridOpts = {...opts,diffChanges:()=>hybrid,readSocrates};
  const hybridPlan=createPlan(ctx,trusted,'web',hybridOpts);
  assert.equal(hybridPlan.strategy,'grade-12-textbook');
  assert.deepEqual(hybridPlan.textbookProof,{sourceIds:[id1,id2],dataIds:[row]});
  verifyTargetedDiff(hybridPlan,hybridOpts.diffChanges,undefined,()=>true,readSocrates,readTextbook);
  assert.equal(createPlan(ctx,trusted,'web',{...hybridOpts,readSocrates:rev=>rev===base?original:encode(revised)+'alert(1);'}).strategy,'shadow');
  assert.equal(createPlan(ctx,trusted,'web',{...hybridOpts,readSocrates:()=>original}).strategy,'shadow');
});

test('TURBO browser capacity preserves exact test inventory and engine requirements', () => {
  const browser = tasks.filter(task => task.group === 'browser');
  assert.equal(maxLanes, 10);
  for (const capacity of [1, 2, 4, 6, 8, 10]) {
    const result = schedule(browser, [], capacity);
    assert(result.lanes.length <= capacity);
    assert.deepEqual(result.lanes.flatMap(lane => lane.tests).sort(), browser.map(task => task.id).sort());
    for (const lane of result.lanes) {
      assert.equal(lane.setupClass, lane.tests.some(id =>
        browser.find(task => task.id === id).engines.includes('webkit')) ? 'webkit' : 'chromium');
    }
  }
});

test('TURBO / V2 full Grade 12 lanes require verified shared staging and exact student + SOCRATES inventory', () => {
  const stageLane = plan.lanes.find(lane => lane.id === 'g12-stage');
  const primary = plan.lanes.find(lane => lane.id === 'g12-preview');
  const studentLanes = plan.lanes.filter(lane => lane.id === 'g12-preview-student' || lane.id.startsWith('g12-preview-student-'));
  const socratesLanes = plan.lanes.filter(lane => lane.id.startsWith('g12-preview-socrates-'));
  assert(stageLane && primary && studentLanes.length === 3 && socratesLanes.length === 4);
  assert.equal(plan.g12SharedStage, true);
  assert.deepEqual(stageLane.tests, ['g12-staged']);
  assert.deepEqual(socratesLanes.flatMap(lane => lane.tests).sort(), [...socratesShards].sort());
  for (const [index, id] of socratesShards.entries()) {
    const task = tasks.find(task => task.id === id);
    assert(task.command.endsWith('--shard ' + (index + 1) + '/' + socratesShards.length));
  }
  const ids = require('./g12-inventory.cjs').student.map(command =>
    command.replaceAll('/tmp/samacheer-release', '"$G12_STAGE"').replaceAll('/tmp/g12-screenshots', '"$G12_SCREENSHOTS"'));
  assert.deepEqual(studentLanes.flatMap(lane => lane.tests).sort(), [...ids].sort());
  assert.deepEqual([
    ...stageLane.tests,
    ...primary.tests,
    ...studentLanes.flatMap(lane => lane.tests),
    ...socratesLanes.flatMap(lane => lane.tests),
  ].sort(), tasks.filter(task => task.group === 'g12-preview' && task.id !== 'socrates-preflight').map(task => task.id).sort());

  const stageMeta = {manifestSha256: 'a'.repeat(64), sourceFingerprint: 'b'.repeat(64), fileCount: 1780};
  const evidence = plan.lanes.map(lane => ({
    version: 2, id: lane.id, sha, digest, treeSha: plan.treeSha, toolchainFingerprint: plan.toolchainFingerprint, runId: '42', attempt: 1, planHash: 'hash',
    runner, setupClass: lane.setupClass, setupMs: 1, testMs: 2,
    ...(lane.id === 'g12-stage' ? {stageArtifact: stageMeta} : {}),
    ...(lane.id === 'g12-preview' || lane.id.startsWith('g12-preview-')
      ? {preparation: {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', ...stageMeta, ms: 1}}
      : {}),
    results: lane.tests.map(id => ({id, outcome: 'passed', ms: 1})),
  }));
  verifyEvidence(plan, 'hash', evidence, expectedJobs(plan));
  for (const id of [primary.id, ...studentLanes.map(l => l.id), ...socratesLanes.map(l => l.id)]) {
    for (const invalid of [
      undefined,
      {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'failed', ...stageMeta, ms: 1},
      {id: 'g12-stage-verify', mode: 'verified-artifact', outcome: 'passed', manifestSha256: '0'.repeat(64), sourceFingerprint: stageMeta.sourceFingerprint, ms: 1},
      {id: 'wrong', outcome: 'passed', ms: 1},
    ]) {
      const broken = structuredClone(evidence);
      broken.find(record => record.id === id).preparation = invalid;
      assert.throws(() => verifyEvidence(plan, 'hash', broken, expectedJobs(plan)));
    }
  }
  const duplicate = structuredClone(plan);
  duplicate.lanes.find(lane => lane.id === studentLanes[1].id).tests.push(studentLanes[0].tests[0]);
  assert.throws(() => verifyPlan(duplicate, ctx));
  const missing = structuredClone(plan);
  missing.lanes.find(lane => lane.id === socratesLanes[0].id).tests = [];
  assert.throws(() => verifyPlan(missing, ctx));
});
