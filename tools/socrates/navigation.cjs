'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const root=process.env.SITE||'http://localhost:3213/site/';
const rows=require('../../docs/socrates/coverage.json');
const base=g=>root+(g===12?'g12-preview/':'');
async function check(p,grade,n,lang){
  const senior=grade===12;
  const url=base(grade)+'?lang='+lang+(senior?(n?'#chapter-'+n:'#home'):'&class='+grade+(n?'&chapter=g'+grade+'-ch'+n:''));
  await p.goto(url);
  const selector=n?(senior?'.study-paths':'.hub-section-grid'):'';
  const entry=p.locator(selector+' a[href*="revision/index.html"]').first();
  await entry.waitFor();
  if(n)assert(await entry.evaluate(a=>a.previousElementSibling?.matches('.study-concepts,[data-hub-section=concepts]')),'incorrect entry order');
  assert(await entry.evaluate(a=>document.documentElement.scrollWidth<=innerWidth+1&&a.getBoundingClientRect().width<=innerWidth+1),'chapter layout '+url);
  await entry.click();
  await p.locator(n?'article':'.directory').first().waitFor();
  assert.equal(await p.locator('html').getAttribute('lang'),lang);
  if(n){
    const r=rows.find(r=>r.grade===grade&&r.chapter===n);
    const target=p.locator('article a').first();
    await target.click();
    await p.locator('.study-tools[data-topic="'+r.id+'"]').waitFor();
    assert.equal(await p.locator('html').getAttribute('lang'),lang);
    await p.goBack();
    await p.locator('article').first().waitFor();
  }
}
async function testOffline(b,grade){
  const ctx=await b.newContext();
  try{
    const p=await ctx.newPage();
    await p.goto(base(grade)+(grade===12?'#home':'?class='+grade));
    await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:30000});
    const n=grade===12?2:1;
    await p.goto(base(grade)+'revision/index.html?grade='+grade+'&chapter='+n+'&lang=ta');
    await p.locator('article').first().waitFor();
    await p.reload();await p.locator('article').first().waitFor();
    await ctx.setOffline(true);
    await p.reload();await p.locator('article .katex').first().waitFor();
    console.log('PASS offline',grade);
  }finally{await ctx.close()}
}
(async()=>{
 const b=await chromium.launch();
 const errors=[];
 try{
  for(const grade of [9,10,12]){
    const p=await b.newPage({serviceWorkers:'block',viewport:{width:360,height:802}});
    p.setDefaultTimeout(6000);
    p.on('pageerror',e=>errors.push(e.message));
    for(const lang of ['en','ta'])for(let n=0;n<=(grade===9?9:grade===10?8:12);n++){
      try{await check(p,grade,n,lang);console.log('PASS navigation',grade,n,lang)}
      catch(e){console.log('FAIL navigation',grade,n,lang,e.message.slice(0,155));errors.push(e.message)}
    }
    await p.close();
    try{await testOffline(b,grade)}catch(e){console.log('FAIL offline',grade,e.message.slice(0,180));errors.push(e.message)}
  }
 }finally{await b.close()}
 assert.equal(errors.length,0,errors.slice(0,3).join(' '));
})();
