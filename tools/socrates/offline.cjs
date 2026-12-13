// Run from the repository root against a local production-mode build.
'use strict';
const {chromium}=require(require.resolve('playwright',{paths:[process.cwd()]}));
const assert=require('node:assert/strict');
const root=process.env.SITE;
assert(root&&root.endsWith('/site/'));
const list=require(process.cwd()+'/docs/socrates/coverage.json');
async function test(browser,grade){
 const context=await browser.newContext({viewport:{width:320,height:568}});
 try{
  const p=await context.newPage();
  const errors=[];p.on('pageerror',e=>errors.push(e.message));
  const base=root+(grade===12?'g12-preview/':'');
  await p.goto(base+(grade===12?'#home':'?class='+grade));
  await p.waitForFunction(()=>!!navigator.serviceWorker.controller,null,{timeout:60000});
  const count={9:9,10:8,12:12}[grade];
  for(const offline of [false,true]){
   await context.setOffline(offline);
   for(let n=0;n<=count;n++){
    const link=base+'revision/index.html?grade='+grade+'&lang=en'+(n?'&chapter='+n:'');
    await p.goto(link,{waitUntil:'domcontentloaded'});
    await p.waitForSelector(n?'article':'.directory');
    assert(await p.evaluate(()=>!!navigator.serviceWorker.controller));
    if(!offline){continue;}
    assert.equal(await p.evaluate(()=>navigator.onLine),false);
    const entries=list.filter(r=>r.grade===grade&&r.chapter===n);
    const ids=entries.map(r=>r.id);
    for(const lang of ['en','ta']){
     if(lang==='ta')await p.locator('#language').click();
     assert(await p.evaluate(()=>Array.from(document.styleSheets).some(s=>s.href?.endsWith('/socrates-study.css'))),'Shared math layout must be available offline');
     assert.equal(await p.locator('html').getAttribute('lang'),lang);
     assert.equal(await p.locator('.katex-error').count(),0);
     if(n){
      assert.deepEqual(await p.locator('article').evaluateAll(els=>els.map(e=>e.id)),ids);
      assert(await p.locator('article .katex').count()>0);
      const hrefs=await p.locator('article a').evaluateAll(els=>els.map(e=>e.href));
      assert.deepEqual(hrefs,entries.map(row=>new URL(grade===12?'?lang='+lang+row.route:row.route+'&lang='+lang,base).href));
      await p.locator('.modes button').nth(1).press('Enter');
      if(await p.locator('.setup').count())await p.locator('[data-deck=all]').press('Enter');
      assert.equal(await p.locator('article').count(),1);
      const btn=p.locator('article [aria-expanded]').last();
      await btn.press('Enter');assert.equal(await btn.getAttribute('aria-expanded'),'true');
      await p.locator('.modes button').last().press('Enter');assert.equal(await btn.getAttribute('aria-expanded'),'false');
      await p.locator('.modes button').first().press('Enter');
     }else assert.equal(await p.locator('.directory a').count(),count);
     assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
     console.log('PASS offline',grade,n,lang,ids.length);
    }
   }
  }
  assert.deepEqual(errors,[]);
 }finally{await context.close()}
}
(async()=>{
 const b=await chromium.launch();
 try{for(const g of [9,10,12])await test(b,g)}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
