'use strict';
const {viewportHeight} = require('../../../tools/mobile-viewports.cjs');
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {server,launchOptions}=require('../dashboard_test_support.cjs');
const {lockedGrades}=require('./project.cjs');
async function check(base,local){
  const browser=await chromium.launch({...launchOptions(),...(!local&&{channel:'chromium'})});
  try{
    const context=await browser.newContext({isMobile:true,hasTouch:true,viewport:{width:360,height:802}});
    const page=await context.newPage(),errors=[];
    page.on('pageerror',e=>errors.push(e.message));
    page.setDefaultTimeout(15000);
    const link=path=>new URL(path,base).href;
    const ex='?class=9&question=g9-ch1-ex1.2-q7';
    if(local){
      await page.goto(link('privacy.html'));
      await page.evaluate(async()=>{
        await navigator.serviceWorker.register('./previous.js');
        await navigator.serviceWorker.ready;
      });
      await page.evaluate(async()=>{
        localStorage.setItem('vault-progress-probe','preserved');
        const old=await caches.open('triggle-lightspeed-previous');
        await old.put('./index.html',new Response('old lesson'));
        await old.put('./assets/student-g9-ch1.stale.js',new Response('old payload'));
        await caches.open('samacheer-g12-preview-probe');
      });
    }
    for(const resource of ['data/class-9.js','data/class-10.js','sync/manifest.json','revision/g9-ch1.json','exam-papers/questions.json','assets/student-g9-ch1.stale.js']){
      const response=await context.request.get(link(resource));
      if(resource==='data/class-9.js')assert.match(await response.text(),/^location\.replace\(new URL\('\.\.\/',document.currentScript.src\)\);\s*$/);
      else assert([403,404].includes(response.status()),resource+' must be unavailable');
    }
    if(local){
      await page.goto(link(ex));
      assert.equal(await page.textContent('body'),'old lesson');
      await page.evaluate(()=>navigator.serviceWorker.register('./service-worker.js'));
      await page.waitForURL(/lang=en/);
    }else await page.goto(link(ex));
    await page.waitForFunction(()=>navigator.serviceWorker.controller?.scriptURL.endsWith('/service-worker.js'));
    await page.waitForFunction(async()=>!(await caches.keys()).includes('triggle-lightspeed-previous'));
    if(local)assert(await page.evaluate(async()=>localStorage.getItem('vault-progress-probe')==='preserved'&&await caches.has('samacheer-g12-preview-probe')));
    for(const width of [360,390,412,1280]){
      await page.setViewportSize({width,height:viewportHeight(width, 844)});
      for(const lang of ['en','ta']){
        await page.goto(link('?class=10&chapter=g10-ch2&lang='+lang));
        const cards=page.locator('.review-card[aria-disabled=true]');
        await cards.first().waitFor();
        assert.equal(await cards.count(),1);
        assert.equal(await cards.locator('svg').count(),1);
        assert.equal(await cards.locator('a,button').count(),0);
        assert.equal(await page.locator('[data-grade],#lessonCard,.discover-grade[href]:not(.discover-grade-12)').count(),0);
        for(const label of await cards.locator('.home-chapter-count').allInnerTexts())
          assert.equal(label,lang==='ta'?'ஆசிரியர் மதிப்பாய்வில் உள்ளது':'Under Teacher Review');
        assert.equal(await page.locator('.discover-grade-12').getAttribute('href'),'./g12-preview/?lang='+lang+'#home');
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        if(process.env.VAULT_SHOTS)await page.screenshot({path:process.env.VAULT_SHOTS+'/'+width+lang+'.png'});
      }
    }
    await page.locator('#langEn').click();
    assert.equal(await page.locator('html').getAttribute('lang'),'en');
    await context.setOffline(true);
    for(const url of [ex,'?class=10&exercise=1.1','revision/?chapter=g9-ch1','class9-classic.html']){
      await page.goto(link(url));
      await page.locator('.review-card').first().waitFor();
      assert.equal(await page.evaluate(()=>fetch(new URL('assets/student-g9-ch1.stale.js',navigator.serviceWorker.controller.scriptURL)).then(r=>r.status)),403);
    }
    await context.setOffline(false);
    assert.deepEqual(errors,[]);
    console.log('PASS Vault bilingual cards, direct routes, blocked assets, offline relaunch and isolation');
  }finally{await browser.close();}
}
async function main(){
  if(!lockedGrades.length)return;
  const local=!process.argv[2].startsWith('https://');
  const app=local?await server(process.argv[2]):null;
  const fixture=local&&require('node:path').join(process.argv[2],'previous.js');
  if(local)require('node:fs').writeFileSync(fixture,`
    self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
    self.addEventListener('fetch',e=>{
      if(e.request.mode==='navigate')e.respondWith(caches.match('./index.html'));
    });`,{flag:'wx'});
  try{await check(local?app.base+'/':process.argv[2],local);}
  finally{await app?.close();if(local)require('node:fs').unlinkSync(fixture);}
}
module.exports={check};
if(require.main===module)main().catch(error=>{console.error(error);process.exitCode=1;});
