'use strict';
const {viewportHeight} = require('../../tools/mobile-viewports.cjs');
// Browser acceptance: adaptive mobile reading, grade coverage, and figures.
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
async function main(){
 const server=http.createServer(async(req,res)=>{
  try{
   const urlPath=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
   const file=path.resolve(root,'.'+(urlPath.endsWith('/')?urlPath+'index.html':urlPath));
   if(!file.startsWith(root+path.sep))throw Error('Outside site');
   const b=await fs.readFile(file);
   res.writeHead(200,{'content-type':({'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json','.png':'image/png'})[path.extname(file)]||'application/octet-stream','cache-control':'no-store'});res.end(b);
  }catch{res.writeHead(404);res.end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 let browser; const base='http://127.0.0.1:'+server.address().port;
 try{
  browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
  for(const width of [360,390,412,768,1280]){
   const ctx=await browser.newContext({viewport:{width,height:viewportHeight(width, 840)},serviceWorkers:'block',reducedMotion:'reduce'});
   const page=await ctx.newPage(),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   const grade10='c10-1-1-2-q5';
   await page.goto(base+'/index.html?class=10&question='+grade10);
   await page.locator('#questionHead').waitFor({state:'visible'});
   assert.match(await page.locator('#questionText').innerText(),/four categories of employees/i,'Original long question preserved');
   assert.ok((await page.locator('#stepsList li').count())>=4,'Worked steps preserved');
   assert.equal(await page.locator('#stepsList .final-answer-step').count(),1,'Final result highlighted at end');
   assert.equal(await page.locator('#allChaptersButton').isVisible(),false,'Remove duplicated chapter footer action');
   assert.equal(await page.locator('#previous').isVisible(),true);
   assert.equal(await page.locator('#next').isVisible(),true);
   // The reader measures its navigation dock on animation frames and after
   // font readiness. Observe the completed layout rather than racing that work.
   await page.evaluate(async()=>{
    await document.fonts.ready;
    await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
   });
   const metrics=await page.evaluate(()=>{
    const q=document.querySelector('#questionText'),s=document.querySelector('#stepsRegion'),nav=document.querySelector('#questionNavDock'),r=document.querySelector('#lessonCard');
    return {viewport:innerWidth,scrollWidth:document.documentElement.scrollWidth,
      qHeight:q.clientHeight,qScroll:q.scrollHeight,
      solutionOverflowY:getComputedStyle(s).overflowY,
      solutionScrollHeight:s.scrollHeight,solutionClientHeight:s.clientHeight,
      docScroll:document.documentElement.scrollHeight,bodyScroll:document.body.scrollHeight,
      viewHeight:innerHeight,navPosition:getComputedStyle(nav).position,
      navCols:nav.querySelectorAll('.page-button').length,
      cardOverflow:getComputedStyle(r).overflowY};
   });
   assert.ok(metrics.scrollWidth<=metrics.viewport+1,'No page horizontal overflow: '+width);
   assert.ok(metrics.qHeight+2>=metrics.qScroll,'Full question not clipped: '+width);
   assert.equal(metrics.navCols,2,'Exactly two navigation columns: '+width);
   if(width<=800){
    assert.equal(metrics.solutionOverflowY,'visible','No independently scrolling worked steps: '+width);
    assert.equal(metrics.navPosition,'static','Lower navigation follows the answer in document flow');
    assert.ok(metrics.docScroll>metrics.viewHeight+100||metrics.bodyScroll>metrics.viewHeight+100,'Long question must scroll naturally: '+width+' '+JSON.stringify(metrics));
    await page.evaluate(()=>{document.querySelector('#stepsList').style.paddingBottom='1000px';window.scrollTo(0,950);});
    await page.waitForTimeout(60);
    const jumped=await page.locator('#questionJump').isVisible();
    const past=await page.evaluate(()=>document.querySelector('#questionText').getBoundingClientRect().bottom<
      document.querySelector('.appbar').getBoundingClientRect().bottom+8);
    assert.equal(jumped,past,'Question return appears iff the full question has passed above the context: '+width);
    const previousY=await page.evaluate(()=>window.scrollY);
    assert.ok(previousY>60,'The document owns vertical scrolling');
    if(jumped){
      await page.locator('#questionJump').click();
      await page.waitForTimeout(60);
      assert.ok((await page.evaluate(()=>document.querySelector('#questionText').getBoundingClientRect().top))<175,
        'Question jump returns to its source');
    }
    await page.evaluate(()=>{document.querySelector('#stepsList').style.paddingBottom='';});
    assert.equal(await page.locator('.appbar').isVisible(),true);
    assert.equal(await page.locator('.status-row').isVisible(),true);
    const top=await page.locator('#questionTopNav').boundingBox();
    assert.ok(top.y+top.height<=(await page.locator('#questionText').boundingBox()).y);
    await page.locator('#questionNavDock').scrollIntoViewIfNeeded();
    const nav=await page.locator('#questionNavDock').boundingBox();
    const answer=await page.locator('.final-answer-step').boundingBox();
    assert.ok(answer.y+answer.height<=nav.y,'Navigation does not obscure the final answer');
    assert.ok(nav.y+nav.height<=metrics.viewHeight+2);
    if(width===390){
      await fs.mkdir(path.resolve(root,'..','screenshots'),{recursive:true});
      await page.evaluate(()=>window.scrollTo(0,0));
      await page.screenshot({path:path.resolve(root,'..','screenshots','adaptive-reader-grade10-q5-390.png'),fullPage:true});
    }
   }else{
    assert.notEqual(metrics.navPosition,'fixed','Desktop navigation remains in normal flow');
   }
   if(await page.locator('#next').isEnabled()){
     await page.locator('#next').click();
     assert.ok(new URL(page.url()).searchParams.get('question')!==grade10,'Next stays inside the current exercise');
     await page.locator('#previous').click();
     assert.equal(new URL(page.url()).searchParams.get('question'),grade10,'Previous restores');
   }else{
     assert.match(await page.locator('#next').innerText(),/End of exercise|பயிற்சி முடிந்தது/,'Last question stays at exercise boundary');
     assert.equal(await page.locator('#exerciseIndexLink').isVisible(),true,'Choose a different exercise from the index');
   }
   await page.locator('#crumb .crumb-link').nth(1).click();
   assert.equal(await page.locator('#pathDialog').evaluate(el=>el.open),true,'Chapter picker remains accessible');
   await page.locator('#pathClose').click();
   for(const [grade,id] of [[10,'c10-6-6-1-1'],[10,'c10-1-1-2-q5']]){
    await page.goto(base+'/index.html?class='+grade+'&question='+id);
    await page.locator('#stepsList .final-answer-step').waitFor({state:'visible'});
    assert.equal(await page.locator('#allChaptersButton').isVisible(),false,'Simplified navigation, Grade '+grade);
    assert.equal(await page.locator('#stepsRegion').isVisible(),true);
   }
   await page.locator('#langTa').click();
   assert.equal(await page.locator('html').getAttribute('lang'),'ta');
   assert.equal(await page.locator('#stepsRegion').isVisible(),true,'Tamil explanation retained');
   assert.deepEqual(errors,[],'No browser exceptions at '+width);
   await ctx.close();
  }
  console.log('PASS adaptive reader across active Grade 10: long question, full steps, one scroll, compact dock, question jump, Tamil, screenshots.');
 }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
