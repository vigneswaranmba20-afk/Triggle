'use strict';
// One write per item field. Saving a bookmark in another tab cannot replace a
// rating. A chapter reset changes the assessment generation, never the keys
// of bookmarks or of retired topics.
(function(root){
  const day=86400000, intervals=[3,7,14,30];
  const ratings=['forgot','unsure','got'];
  const validTime=n=>Number.isSafeInteger(n)&&n>=0&&n<8.64e15;
  function schedule(prior,confidence,now){
    if(!ratings.includes(confidence)||!validTime(now))throw RangeError('assessment');
    const last=prior?.streak||0;
    const sameDay=last&&prior.at<=now&&new Date(now).toDateString()===new Date(prior.at).toDateString();
    const streak=confidence==='got'?Math.min(4,(prior?.at>now?0:last)+(sameDay?0:1)):0;
    const delay=streak?intervals[streak-1]*day:confidence==='forgot'?600000:day;
    return {confidence,at:now,due:now+delay,streak};
  }
  // Only material changes in the chapter item affect its review date.
  function revision(item){
    const source=JSON.stringify([item.rules,item.rulesTa,item.intro,item.conditions,item.ideas,item.application]);
    let hash=2166136261;
    for(const c of source)hash=Math.imul(hash^c.codePointAt(0),16777619);
    return hash>>>0;
  }
  function open(key,items,local,legacy,clock=Date.now){
    const prefix='revision-v2:'+key+':',cache=new Map();
    const versions=new Map(items.map(t=>[t.id,revision(t)]));
    const ids=[...versions.keys()];
    let volatile=!local;
    function read(field){
      if(!volatile){
        try{cache.set(field,local.getItem(prefix+field))}catch{volatile=true}
      }
      try{
        const data=JSON.parse(cache.get(field));
        if(data?.v===2&&validTime(data.updated))return data;
      }catch{}
    }
    function write(field,value){
      const json=JSON.stringify({...value,v:2,updated:clock()});
      cache.set(field,json);
      if(!volatile)try{local.setItem(prefix+field,json)}catch{volatile=true}
    }
    const epoch=()=>read('reset')?.updated??null;
    const saved=id=>read('save:'+id)?.value===true;
    function get(id){
      const r=read('mark:'+id);
      if(!versions.has(id)||!r||r.epoch!==epoch()||!ratings.includes(r.confidence))return;
      if(!Number.isInteger(r.streak)||r.streak<0||r.streak>4)return;
      if(r.at===null&&r.due===0&&r.streak===0)return r;
      if(!validTime(r.at)||!validTime(r.due)||r.due<r.at||r.due-r.at>30*day)return;
      if(r.revision!==versions.get(id)||r.at>clock())return {...r,due:0,streak:0};
      return r;
    }
    // Legacy data is tab-local. A migrated field is its own marker, allowing
    // another tab to contribute missing IDs without replaying a chapter reset.
    let old;
    try{old=JSON.parse(legacy?.getItem('revision-v1:'+key))}catch{}
    for(const id of ids){
      saved(id);
      const existing=get(id);
      if(!existing&&epoch()===null&&['again','recall'].includes(old?.[id])){
        write('mark:'+id,{epoch:null,revision:versions.get(id),confidence:old[id]==='again'?'forgot':'got',at:null,due:0,streak:0});
      }
    }
    function restore(){
      const session=read('deck');
      if(!session||session.epoch!==epoch()||!Array.isArray(session.ids)||!Number.isInteger(session.index))return;
      const deck=[...new Set(session.ids.filter(id=>versions.has(id)))];
      if(!deck.length)return;
      const index=Math.max(0,deck.indexOf(session.ids[session.index]));
      const marks=Object.fromEntries(deck.filter(id=>ratings.includes(session.marks?.[id])).map(id=>[id,session.marks[id]]));
      return {ids:deck,index,marks,done:session.done===true,epoch:session.epoch,focus:session.focus};
    }
    function lists(){
      const result={all:ids,saved:[],weak:[],due:[]},urgent=[],fresh=[],other=[];
      for(const id of ids){
        const r=get(id),weak=r&&r.confidence!=='got',due=r&&r.due<=clock();
        if(saved(id))result.saved.push(id);
        if(due)result.due.push(id);
        if(weak)result.weak.push(id);
        (weak||due?urgent:r?other:fresh).push(id);
      }
      const order=urgent.concat(fresh,other);
      return {...result,five:order.slice(0,5),ten:order.slice(0,10)};
    }
    return {
      get,saved,lists,restore,epoch,prefix,
      get temporary(){return volatile},
      get mode(){return read('mode')?.memory===true},
      modeChange(memory){write('mode',{memory})},
      bookmark(id,value){if(versions.has(id))write('save:'+id,{value})},
      persist(deck){if(deck.epoch===epoch())write('deck',deck)},
      rate(deck,confidence){
        const id=deck.ids[deck.index];
        if(deck.done||!versions.has(id)||deck.epoch!==epoch()||!ratings.includes(confidence))return false;
        if(deck.marks[id]!==confidence||get(id)?.confidence!==confidence){
          const mark=schedule(get(id),confidence,clock());
          write('mark:'+id,{...mark,epoch:deck.epoch,revision:versions.get(id)});
          deck.marks[id]=confidence;
        }
        return true;
      },
      reset(){write('reset',{})}
    };
  }
  const api={open,schedule,ratings};
  if(typeof module==='object'&&module.exports)module.exports=api;
  else root.RevisionNotebook=api;
})(globalThis);
