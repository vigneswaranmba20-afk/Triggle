'use strict';
const {viewportHeight} = require('../../tools/mobile-viewports.cjs');
// Run against either the staged student release or the public site.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const base=process.argv[2]||'http://localhost:3100/site/';
(async()=>{
  const browser=await chromium.launch();
  try{
    const page=await browser.newPage({serviceWorkers:'block',reducedMotion:'reduce'});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    page.setDefaultTimeout(10000);
    const settle=()=>page.evaluate(async()=>{
      await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
    });
    for(const [grade,chapter] of [[9,1],[9,2],[9,4],[10,4],[10,8]]){
      for(const lang of ['en','ta']){
        await page.goto(base+'?class='+grade+'&chapter=g'+grade+'-ch'+chapter+'&section=concepts&concept=0&lang='+lang+(grade===9&&chapter===1?'&conceptView=reference':''),{waitUntil:'domcontentloaded'});
        await page.waitForSelector('.concept-crumbs');
        for(const width of [360,390,412,768,1280]){
          await page.setViewportSize({width,height:viewportHeight(width, 844)});
          await settle();
          const boxes=await page.evaluate(()=>['.brand-mobile b','#homeBtn','#langTa','.concept-crumbs','.sp2-back-index',
            '.study-lesson-count','.sp2-concept-heading','.study-top-previous','[data-top-next]'].map(s=>document.querySelector(s).getBoundingClientRect().toJSON()));
          const [brand,home,language,crumb,back,count,title,prev,next]=boxes;
          assert(boxes.every(b=>b.width>0&&b.left>=-1&&b.right<=width+1),JSON.stringify({width,grade,chapter,lang,boxes}));
          assert(brand.right<=home.left&&home.right<=language.left);
          assert(crumb.bottom<=back.top&&back.right<=count.left&&back.bottom<=title.top&&title.bottom<=prev.top);
          assert(prev.right+8<=next.left&&prev.height>=44&&next.height>=44&&prev.top===next.top);
        }
        await page.setViewportSize({width:360,height:802});
        if(grade===9&&chapter===1){
          await page.locator('[data-demo]').waitFor({state:'visible'});
          for(const value of [3,2,5,6,8]){
            await page.click('[data-demo-mode="'+value+'"]');
            await settle();
            assert.deepEqual(await page.locator('.lc-scene').evaluate(svg=>window.TriggleDiagramGuard.audit(svg,{discover:true}).issues),[]);
          }
        }
        const title=page.locator('.sp2-concept-heading h4');
        const initial=await title.innerText();
        await page.click('[data-top-next]');
        assert.notEqual(await title.innerText(),initial);
        await page.click('.study-top-previous');
        assert.equal(await title.innerText(),initial);
        await page.click('[data-back-index]');
        await page.waitForSelector('[data-view=index] [data-nav] a');
        await page.locator('[data-nav] a').first().click();
        await page.click(lang==='ta'?'.concept-class':'.concept-chapter');
        await page.waitForSelector('.concept-crumbs',{state:'hidden'});
        assert.deepEqual(errors,[]);
        console.log('PASS',grade,chapter,lang);
      }
    }
  }finally{await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
