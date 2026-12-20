'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const root=process.env.SITE||'http://localhost:3219/site/';
(async()=>{
 const b=await chromium.launch();
 try{
  const p=await b.newPage({viewport:{width:360,height:802},serviceWorkers:'block'});
  p.setDefaultTimeout(10000);
  for(const lang of ['en','ta'])for(const [grade,n,idx] of [[9,1,0],[9,4,0],[10,5,0],[10,6,9]]){
   const url=root+'?class='+grade+'&chapter=g'+grade+'-ch'+n+'&section=concepts&concept='+idx+'&lang='+lang;
   await p.goto(url);
   await p.locator('.study-tabs').waitFor();
   const key=await p.locator('.study-tools').getAttribute('data-topic');
   await p.locator('[data-panel] .g10ch2-practice-link').first().click();
   await p.waitForSelector('#lessonCard:not([hidden])');
   assert(new URL(p.url()).searchParams.has('question'));
   await p.goBack();
   await p.locator('[data-back-index]').waitFor();
   await p.locator('.study-tools[data-topic="'+key+'"]').waitFor();
   if(grade===10)await p.waitForSelector('.g10ch4-studio');
   assert.equal(new URL(p.url()).searchParams.get('concept'),String(idx));
   console.log('PASS',lang,key,'exercise return');
  }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
