'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const rows=require('../../docs/socrates/coverage.json');
const sites=[process.env.BASE,process.env.SITE];
assert(sites.every(Boolean),'Set BASE and SITE to the staged /site/ roots');
const mid=data=>data.sort((a,b)=>a-b)[Math.floor(data.length/2)];
(async()=>{
 const b=await chromium.launch();
 try{
  for(const id of ['types','g10-ch6-trig-ratios','complex-lab-6']){
   const row=rows.find(r=>r.id===id);
   const samples=[[],[]];
   for(let round=0;round<5;round++)for(const i of [round%2,1-round%2]){
    const p=await b.newPage({viewport:{width:390,height:820},serviceWorkers:'block'});
    await p.goto(sites[i]+(row.grade===12?'g12-preview/':'')+row.route);
    if(i)await p.locator('.study-tabs').waitFor();
    await p.waitForLoadState('networkidle');
    const result=await p.evaluate(()=>{
      const resources=performance.getEntriesByType('resource');
      const nav=performance.getEntriesByType('navigation')[0];
      return {loadMs:Math.round(nav.loadEventEnd),bytes:nav.encodedBodySize+resources.reduce((sum,r)=>sum+r.encodedBodySize,0),
        scripts:resources.filter(r=>r.initiatorType==='script').reduce((sum,r)=>sum+r.encodedBodySize,0),
        heap:performance.memory?.usedJSHeapSize,lab:resources.some(r=>r.name.includes('explore.mjs'))};
    });
    assert(!result.lab);
    samples[i].push(result);await p.close();
   }
   console.log(id,samples.map(group=>Object.fromEntries(['loadMs','bytes','scripts','heap'].map(k=>[k,mid(group.map(x=>x[k]))]))));
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
