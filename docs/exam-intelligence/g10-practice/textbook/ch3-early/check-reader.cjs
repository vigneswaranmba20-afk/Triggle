'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {server,launchOptions}=require('../../../../../site/tools/dashboard_test_support.cjs');
const {results}=require('./coverage.json');

(async()=>{
  const app=process.env.G10_AUDIT_URL?null:await server();
  const browser=await chromium.launch(launchOptions());
  try {
    const page=await browser.newPage({viewport:{width:360,height:800},serviceWorkers:'block'});
    await page.addInitScript(()=>window.addEventListener('triggle:lessonchange',e=>window.activeStep=e.detail));
    const errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    await page.goto((process.env.G10_AUDIT_URL||app.base+'/index.html')+'?class=10&chapter=g10-ch3&section=exercises');
    await page.waitForFunction(()=>window.activeStep?.chapter?.id==='g10-ch3');
    for(const lang of ['en','ta']){
      await page.locator(lang==='en'?'#langEn':'#langTa').click();
      for(const [id,audit] of Object.entries(results)){
        const data=await page.evaluate(({id,lang})=>{
          history.replaceState(null,'','?class=10&question='+id+'&lang='+lang);
          dispatchEvent(new PopStateEvent('popstate'));
          const root=document.querySelector('#lessonCard');
          const question=root.querySelector('#questionText').textContent;
          const reasons=[...root.querySelectorAll('.step-reason')].map(el=>el.textContent);
          const answer=root.querySelector('.final-answer-value').textContent;
          return {id:window.activeStep.item.id,lang:window.activeStep.lang,question,reasons,answer,
            mathErrors:root.querySelectorAll('.katex-error,[data-math-error="true"]').length};
        },{id,lang});
        assert.equal(data.id,id);
        assert.equal(data.lang,lang);
        assert.equal(data.mathErrors,0,id);
        assert.ok(data.question && data.answer && data.reasons.length>=2,id);
        if(lang==='ta'){
          for(const text of [data.question,...data.reasons]) assert.match(text,/\p{Script=Tamil}/u,id);
        }
        if(audit.domain) assert.ok(data.reasons.some(s=>s.includes(audit.domain)),id+' '+lang+' domain');
        if(id==='c10-3-ex3-4-q2-iii'){
          assert.deepEqual(data.answer.match(/−?\d+/g),['1','−2','1'],lang+' boxed exclusions');
          if(lang==='ta') assert.match(data.answer,/மூலக் கோவை/);
        }
      }
    }
    assert.deepEqual(errors,[]);
    console.log('PASS 98 early Algebra student routes, bilingual restrictions and boxed exclusions.');
  } finally {await browser.close();await app?.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
