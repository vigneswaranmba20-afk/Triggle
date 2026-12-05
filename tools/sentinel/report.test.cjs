'use strict';

const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {normalize, run} = require('./report.cjs');

const defects = ['missing-accessible-name','clipped-math','broken-link','missing-chapter-feature',
  'duplicate-labels','wrong-feedback-state','overlapping-labels'];

test('merge equivalent observations and retain all affected cases', () => {
  for (const key of defects) {
    const observation = {key, engine:'browser', evidence:'initial.json', status:'confirmed',
      route:'/fixture', historicalIds:['legacy-1']};
    const second = {...observation, engine:'inventory', evidence:'second.json', route:'/fixture-2'};
    const [finding] = normalize([observation, second]);
    assert.equal(finding.id, normalize([second])[0].id);
    assert.deepEqual(finding.engines, ['browser', 'inventory']);
    assert.deepEqual(finding.evidence, ['initial.json', 'second.json']);
    assert.deepEqual(finding.historicalIds, ['legacy-1']);
    assert.deepEqual(finding.affected.map(row => row.route), ['/fixture', '/fixture-2']);
    assert.throws(() => normalize([observation, {...second,status:'resolved'}]), /conflicting evidence/);
  }
  assert.deepEqual(normalize([]), []);
  assert.throws(() => normalize([{key:'unsupported',engine:'browser',status:'confirmed'}]), /Incomplete finding/);
});

test('engine receipts distinguish valid, stale, failed and interrupted evidence', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(),'sentinel-fixture-'));
  try {
    const id = 'fixture';
    const log = path.join(dir,id + '-data.json');
    const command = process.execPath;
    const validate = result => result.pass === true;
    const job = {id, command, args:['-e','console.log(JSON.stringify({pass:true}))'], validate};
    const identity = {sha:'fixture-sha'};
    assert.equal((await run(job,dir,identity,false)).status, 'EXECUTED PASS');
    assert.equal((await run(job,dir,identity,true)).status, 'REUSED VALID EVIDENCE');
    fs.writeFileSync(log,'stale');
    assert.equal((await run(job,dir,identity,true)).status, 'EXECUTED PASS');
    fs.writeFileSync(path.join(dir,id+'.json'), JSON.stringify({status:'BLOCKED'}));
    assert.equal((await run(job,dir,identity,true)).status, 'EXECUTED PASS');
    assert.equal((await run(job,dir,{sha:'different'},true)).status, 'EXECUTED PASS');
    assert.equal((await run({...job,args:['-e','console.log("invalid")']},dir,identity,false)).status, 'EXECUTED FAIL');
    assert.equal((await run({...job,args:['-e','process.exitCode=8']},dir,identity,false)).status, 'EXECUTED FAIL');
    assert.equal((await run({...job,command:path.join(dir,'unavailable')},dir,identity,false)).status, 'BLOCKED');
  } finally {
    fs.rmSync(dir,{recursive:true,force:true});
  }
});
