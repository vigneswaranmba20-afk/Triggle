'use strict';
const assert=require('node:assert/strict');
const {open,schedule}=require('../../site/revision/notebook.js');
const crypto=require('node:crypto'),fs=require('node:fs'),vm=require('node:vm');
const ledger=require('../../docs/atelier/coverage.json');
const day=86400000,start=Date.UTC(2026,2,7,16);
let now=start;
for(const zone of ['Asia/Kolkata','America/New_York','Pacific/Auckland']){
  process.env.TZ=zone;
  let prior;
  for(const [i,days] of [3,7,14,30,30].entries()){
    const at=start+i*day;
    prior=schedule(prior,'got',at);
    assert.equal(prior.due,at+days*day);
    assert.equal(schedule(prior,'got',at+5000).streak,prior.streak);
  }
  assert.equal(schedule(prior,'forgot',now).due,now+600000);
  assert.equal(schedule(prior,'unsure',now).due,now+day);
  assert.equal(schedule(prior,'got',now).streak,1);
}
assert.throws(()=>schedule(null,'got',NaN));
assert.throws(()=>schedule(null,'open',start));
const map=new Map();
const storage={getItem:key=>map.get(key),setItem:(key,value)=>map.set(key,value)};
const ids=['a','b','c','d','e','f','g'];
const items=ids.map(id=>({id,rules:[id]}));
const chapter=(key='g9-ch1',list=items,store=storage)=>open(key,list,store,storage,()=>now);
map.set('revision-v1:g9-ch1',JSON.stringify({a:'recall',b:'again',c:'open',d:'bad',gone:'recall'}));
const a=chapter(),b=chapter();
assert.equal(a.get('a').at,null);
assert.deepEqual(a.lists().due,['a','b']);
assert.deepEqual(a.lists().weak,['b']);
assert(!a.get('c')&&!a.get('d')&&!a.get('gone'));
const deck={ids,index:1,epoch:a.epoch(),marks:{}};
assert(a.rate(deck,'got'));
assert(a.rate(deck,'got'));
assert.equal(b.get('b').streak,1);
assert.equal(chapter().get('b').confidence,'got');
assert.deepEqual(a.lists().five,['a','c','d','e','f']);
a.bookmark('b',true);b.bookmark('c',true);
assert.deepEqual(chapter().lists().saved,['b','c']);
deck.index=3;a.rate(deck,'forgot');a.persist(deck);
assert.equal(b.restore().index,3);
assert.deepEqual(b.restore().marks,{b:'got',d:'forgot'});
now+=599999;assert(!b.lists().due.includes('d'));
now++;assert(b.lists().due.includes('d'));
assert(chapter('g9-ch1',[{id:'b',rules:['changed']}]).lists().due.includes('b'));
assert.deepEqual(chapter('g9-ch1',[items[1]]).restore().ids,['b']);
assert.deepEqual(chapter('g10-ch1').lists().due,[]);
chapter('g10-ch1').bookmark('b',true);
map.set(a.prefix+'mark:c','{');
assert(!chapter().get('c'));
map.set(a.prefix+'mark:c',JSON.stringify({...a.get('b'),at:1e30}));
assert(!chapter().get('c'));
a.reset();
assert(!b.rate(deck,'got'));
assert(!chapter().restore());
assert.deepEqual(chapter().lists().due,[]);
assert.deepEqual(chapter().lists().saved,['b','c']);
assert(chapter('g10-ch1').saved('b'));
for(const store of [null,{getItem(){throw Error('denied')}},{...storage,setItem(){throw Error('quota')}}]){
  const local=chapter('g12-ch1',items,store);
  local.bookmark('b',true);
  assert(local.temporary&&local.saved('b'));
}
let total=0;
for(const row of ledger){
  const bytes=fs.readFileSync(row.pack);
  assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'),row.sha256);
  const {topics}=JSON.parse(bytes);
  if(!topics)continue;
  const context={window:{}};
  vm.runInNewContext(fs.readFileSync(require('node:path').join(require('node:path').dirname(row.pack),'cues.js'),'utf8'),context);
  assert.deepEqual(topics.map(t=>t.id),row.topics.map(t=>t.id));
  for(const t of topics){
    const [en,ta]=context.window.revisionCues[t.id]||[t.application.stem.en,t.application.stem.ta];
    assert(en&&/\p{Script=Tamil}/u.test(ta),t.id);
    total++;
  }
}
console.log('PASS notebook, migration, calendar, storage, pack fingerprints and bilingual cues',total);
