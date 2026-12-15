'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const path=require('node:path');
const {chromium}=require('playwright');
const {server,launchOptions}=require('./dashboard_test_support.cjs');
(async()=>{
 const app=await server();
 const browser=await chromium.launch(launchOptions());
 try{
  const page=await browser.newPage({viewport:{width:360,height:852},serviceWorkers:'block'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  async function geometry(){
   return page.evaluate(()=>{
    const scroller=document.querySelector('.lesson-container');
    const footer=document.querySelector('.g9-set-journey .aurora-footer');
    const r=footer.getBoundingClientRect(),c=scroller.getBoundingClientRect();
    const panel=document.querySelector('.g9-set-journey[data-view="lesson"] .sp2-panel');
    const active=[...panel.querySelectorAll(':scope > [data-aurora-section]')]
      .filter(node=>node.getClientRects().length);
    // The new stage footer is inside the panel, after all active lesson
    // content and before the source reference. Ignore only hidden stages.
    return {position:getComputedStyle(footer).position,top:r.top,bottom:r.bottom,
     followsPanel:active.length>0&&active.every(node=>!!(node.compareDocumentPosition(footer)&Node.DOCUMENT_POSITION_FOLLOWING)),
     panelBottom:Math.max(...active.map(node=>node.getBoundingClientRect().bottom)),
     scrollerTop:c.top,scrollerBottom:c.bottom,scrollTop:scroller.scrollTop,
     maxScroll:scroller.scrollHeight-scroller.clientHeight,
     nextCount:footer.querySelectorAll('.aurora-next').length,
     prevHeight:footer.querySelector('button:first-child').getBoundingClientRect().height,
     nextHeight:footer.querySelector('.aurora-next').getBoundingClientRect().height,
     pageOverflow:document.documentElement.scrollWidth>innerWidth+1};
   });
  }
  async function footerInFlow(label){
   const g=await geometry();
   assert.equal(g.position,'static',label+' footer is part of the page, not sticky');
   assert(g.followsPanel&&g.top>=g.panelBottom-1,label+' footer follows the entire lesson');
   assert.equal(g.nextCount,1,label+' has one Next button');
   assert(g.prevHeight>=48 && g.nextHeight>=48,label+' both buttons are touchable '+JSON.stringify(g));
   assert(!g.pageOverflow,label+' no horizontal overflow');
   return g;
  }
  for(const width of [320,360,393,430]){
   await page.setViewportSize({width,height:852});
   for(const lang of ['en','ta']){
    await page.goto(app.base+'/index.html?class=9&chapter=g9-ch1&section=concepts');
    await page.locator(lang==='ta'?'#langTa':'#langEn').click();
    assert.equal(await page.locator('.aurora-footer:visible,.sp2-journey-footer:visible').count(),0,'Index has no navigation dock');
    await page.locator('.sp2-nav [data-index="1"]').click();
    assert.equal(await page.locator('.aurora-footer:visible,.sp2-journey-footer:visible').count(),1,'Lesson has exactly one navigation dock');
    const stages=page.locator('[data-aurora-stage]');
    assert.equal(await stages.count(),4,'Four stage controls');
    const footer=page.locator('.aurora-footer');
    const back=footer.locator('button:first-child');
    const next=footer.locator('.aurora-next');
    // Run the original scroll/focus assertions on the longer Apply stage,
    // with actual practice and exercise links loaded.
    await stages.nth(3).click();
    // The chapter-level revision entry is separate from this concept's
    // revision link. Wait for the actual Apply-stage content, not both.
    const revision=page.locator('.g9-set-journey[data-view="lesson"] .sp2-panel > .revision-entry[data-aurora-section="3"]');
    await revision.waitFor({state:'visible'});
    assert.equal(await revision.count(),1,'Exactly one lesson-specific revision link in Apply');
    assert.match(await revision.getAttribute('href'),/#forms$/,'Revision link targets this concept');
    assert(await page.locator('.sp2-panel > .sp2-recall').isVisible());
    const nextLabel=await next.innerText();
    assert(nextLabel.includes(lang==='ta'?'அடுத்த கருத்து':'Next idea'),
     'Next correctly says idea rather than page: '+JSON.stringify({lang,width,nextLabel,url:page.url()}));
    await page.locator('.lesson-container').evaluate(el=>el.scrollTop=0);
    const first=await footerInFlow('start '+width+' '+lang);
    assert(first.maxScroll>100,'Enough scrollable lesson content to validate dock behavior');
    await page.locator('.lesson-container').evaluate(el=>el.scrollTop=(el.scrollHeight-el.clientHeight)/2);
    await page.waitForTimeout(45);
    const middle=await footerInFlow('middle '+width+' '+lang);
    assert(middle.scrollTop>first.scrollTop+20,'Lesson scrolls forward '+width+' '+lang);
    assert(middle.top<first.top-20,'Footer moves with page instead of floating '+width+' '+lang);
    if(width===360){
      const dir=path.resolve('screenshots/g9-adaptive-dock');
      await fs.mkdir(dir,{recursive:true});
      await page.screenshot({path:path.join(dir,'dock-mid-360-'+lang+'.png'),fullPage:false});
    }
    const choices=page.locator('.sp2-panel > .sp2-recall [data-choice]');
    if(await choices.count()){
      await choices.last().focus();
      await page.waitForTimeout(55);
      const positions=await page.evaluate(()=>{
       const footer=document.querySelector('.aurora-footer').getBoundingClientRect();
       const focus=document.activeElement.getBoundingClientRect();
       return {focusBottom:focus.bottom,footerTop:footer.top};
      });
      assert(positions.focusBottom<=positions.footerTop+2,'Focused quiz answer stays above dock '+width+' '+lang+' '+JSON.stringify(positions));
    }
    await page.locator('.lesson-container').evaluate(el=>el.scrollTop=el.scrollHeight);
    await page.waitForTimeout(45);
    if(width===360){
      const dir=path.resolve('screenshots/g9-adaptive-dock');
      await page.screenshot({path:path.join(dir,'dock-end-360-'+lang+'.png'),fullPage:false});
    }
    const end=await geometry();
    assert(end.bottom<=end.scrollerBottom+3&&end.top>=end.scrollerTop-2,
     'Dock returns to its normal footer at page end '+JSON.stringify(end));
    // Stage navigation stays inside the same concept; concept navigation
    // remains available at the top. Test both instead of the retired dock.
    await back.click();
    assert.equal(await stages.nth(2).getAttribute('aria-current'),'step','Back opens Understand');
    assert.equal(new URL(page.url()).searchParams.get('concept'),'1');
    await next.click();
    assert.equal(await stages.nth(3).getAttribute('aria-current'),'step','Next restores Apply');
    await page.locator('.study-top-previous').click();
    assert.equal(new URL(page.url()).searchParams.get('concept'),'0','Previous opens prior idea');
    assert.equal(await page.locator('.study-top-previous').isDisabled(),true,'Previous concept disabled on first idea');
    await stages.nth(0).click();
    assert.equal(await back.isDisabled(),true,'Stage Back disabled on Discover');
    await next.click();
    assert.equal(await stages.nth(1).getAttribute('aria-current'),'step','Next opens Explore');
    await stages.nth(3).click();
    await next.click();
    assert.equal(new URL(page.url()).searchParams.get('concept'),'1','Apply footer Next opens following idea');
    await page.locator('[data-back-index]').click();
    assert.equal(await page.locator('.aurora-footer:visible,.sp2-journey-footer:visible').count(),0,'Dock disappears on Concepts index');
   }
  }
  assert.deepEqual(errors,[]);
  console.log('PASS adaptive bottom dock, non-obscured answers, language, and mobile widths');
  await page.close();
 }finally{await browser.close();await app.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
