'use strict';
const assert=require('node:assert/strict'),{test}=require('node:test');
const {packageList,simulationReady,dependenciesPresent}=require('./turbo-provision.cjs');
const {workerCount,partitions}=require('./turbo-workers.cjs');
const packages=['liba','libb','libc','libd','libe','libf','libg','libh','libi','libj'];
const dry='sudo -- sh -c "apt-get update&& apt-get install -y --no-install-recommends '+packages.join(' ')+'"';
const ready={status:0,stdout:'0 upgraded, 0 newly installed, 0 to remove and 11 not upgraded.\n'};
const ubuntu='ID=ubuntu\nVERSION_ID="24.04"\n';
test('TURBO accepts only an explicit safe pinned dependency list',()=>{
  assert.deepEqual(packageList(dry),packages);
  for(const invalid of ['',dry+'; touch /tmp/bad',dry.replace('liba','--force-yes'),
    dry.replace('liba','$(id)'),dry+'\nunknown',dry.replace('liba','../bad')]){
    assert.equal(packageList(invalid),null);
  }
  assert.equal(packageList('apt-get install -y --no-install-recommends onlyone'),null);
});
test('TURBO fast path requires a successful native dependency simulation',()=>{
  assert(simulationReady(ready));
  for(const bad of [{...ready,status:1},{...ready,stdout:'All good'},
    {...ready,stdout:'Inst liba\n'+ready.stdout},
    {...ready,stdout:'0 upgraded, 1 newly installed, 0 to remove and 0 not upgraded.'},
    {...ready,signal:'SIGTERM'},{...ready,error:new Error('missing')}])assert(!simulationReady(bad));
  const calls=[];
  const run=(command,args)=>{calls.push([command,args]);return calls.length===1?{status:0,stdout:dry}:ready;};
  assert(dependenciesPresent(['chromium'],run,ubuntu,'/mock/cli.js'));
  assert.deepEqual(calls[1],['apt-get',['-s','install','--no-install-recommends',...packages]]);
  assert(!dependenciesPresent(['chromium'],()=>assert.fail('Wrong OS'),'ID=debian\nVERSION_ID="12"','/mock/cli.js'));
  assert(!dependenciesPresent(['firefox'],()=>assert.fail('Wrong engine'),ubuntu,'/mock/cli.js'));
  assert(!dependenciesPresent(['chromium'],()=>({status:0,stdout:'unrecognized'}),ubuntu,'/mock/cli.js'));
});
test('TURBO partitions every notation fixture exactly once and gates concurrency',()=>{
  const rows=Array.from({length:127},(_,i)=>({id:'q'+i}));
  assert.deepEqual(partitions(rows,1),[rows]);
  const split=partitions(rows,2);
  assert.deepEqual(split.map(group=>group.length),[64,63]);
  assert.equal(new Set(split.flat().map(r=>r.id)).size,127);
  assert.throws(()=>partitions([rows[0],rows[0]],2));
  assert.throws(()=>partitions(rows,3));
  const mem=8*1024**3;
  assert.equal(workerCount({},8,mem),1);
  assert.equal(workerCount({HYPERDRIVE_TURBO_WORKERS:'2'},2,mem),1);
  assert.equal(workerCount({HYPERDRIVE_TURBO_WORKERS:'2'},4,1024),1);
  assert.equal(workerCount({HYPERDRIVE_TURBO_WORKERS:'2'},4,mem),2);
});

test('TURBO accepts the actual cross-realm curriculum array shape',()=>{
  const vm=require('node:vm');
  const fixtures=vm.runInNewContext("Array.from({length:127},(_,i)=>({id:'q'+i}))");
  for(const capacity of [1,2]){
    const groups=partitions(fixtures,capacity);
    assert.deepEqual(groups.flat().map(row=>row.id).sort(),Array.from(fixtures,row=>row.id).sort());
    assert.equal(groups.flat().length,fixtures.length);
    assert(groups.flat().every(row=>fixtures.includes(row)));
  }
});
