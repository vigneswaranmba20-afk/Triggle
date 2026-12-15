'use strict';
/* Classic Triggle colours across the current lesson and navigation templates. */
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path');
const {chromium}=require('playwright');
const {server,launchOptions}=require('./dashboard_test_support.cjs');
const out=path.resolve(__dirname,'../../screenshots/paper-indigo');
const graphite='rgb(24, 27, 32)',white='rgb(255, 255, 255)',paper='rgb(247, 246, 242)',tint='rgb(243, 240, 233)',burgundy='rgb(110, 41, 51)';
const label=(page)=>page.evaluate(()=>({
  paper:getComputedStyle(document.body).backgroundColor,
  ink:getComputedStyle(document.body).color,
  accent:getComputedStyle(document.body).getPropertyValue('--ver-indigo').trim()
}));
async function visit(page,url){
 const r=await page.goto(url);
 await page.mouse.move(1,1);
 assert.ok(r?.ok(),'HTTP page must load: '+url);
 await page.locator('.appbar').waitFor({state:'visible'});
 // Wait for the actual VER Glyph CSS before asserting computed colors.
 // Network timing can leave the active button transparent for a frame.
 await page.locator('link[href*="ver-glyph.css"]').evaluate(el=>new Promise((resolve,reject)=>{
   if(el.sheet)return resolve();
   el.addEventListener('load',resolve,{once:true});
   el.addEventListener('error',()=>reject(Error('Theme stylesheet did not load')),{once:true});
 }));
 const l=await label(page);
 const expectedPaper=await page.locator('.chapter-hub[data-study=concepts]').count()?paper:await page.locator('.chapter-hub[data-study]').count()?'rgb(250, 249, 244)':paper;
 assert.deepEqual(l,{paper:expectedPaper,ink:graphite,accent:'#6E2933'},'Scoped student palette');
 assert.equal(await page.locator('.appbar').evaluate(el=>getComputedStyle(el).backgroundColor),white,'White app bar across all routes');
 // The reader moves the same browse control into the question picker.
 const reader=await page.locator('body.zen-reader').count();
 const browseInk=await page.locator(reader?'#pathDialog .browse-button':'.appbar .browse-button').evaluate(el=>getComputedStyle(el).color);
 const zenHeader=(await page.locator('body.chapter-overview-active').count())>0;
 assert.equal(browseInk,zenHeader?'rgb(31, 41, 35)':graphite,'Exercises control has dark text in classic and Zen headers');
 assert.equal(await page.locator('.appbar .basics-link').evaluate(el=>getComputedStyle(el).backgroundColor),white,'Home button is white');
 const toggleBackground=await page.locator('.appbar .lang-switch').evaluate(el=>getComputedStyle(el).backgroundColor);
 const approvedToggleBackgrounds=new Set([tint,'rgb(243, 241, 237)']);
 assert.ok(approvedToggleBackgrounds.has(toggleBackground),
   `Language toggle must use approved classic/Zen warm neutrals; got ${toggleBackground} on ${url}`);
 assert.equal(await page.locator('.appbar .lang-switch button.active').evaluate(el=>getComputedStyle(el).backgroundColor),white,'Selected language has a white background');

 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth);
 assert.ok(overflow<=1,'No horizontal scroll: '+overflow+' '+url);
}
async function main(){
 const app=await server(),browser=await chromium.launch(launchOptions());
 await fs.mkdir(out,{recursive:true});
 try{
  for(const width of [320,390,430]){
   const ctx=await browser.newContext({viewport:{width,height:852},serviceWorkers:'block',reducedMotion:'reduce'});
   const p=await ctx.newPage(),errors=[];
   p.on('pageerror',e=>errors.push(e.message));
   const base=app.base+'/index.html';
   await visit(p,base+'?class=9');
   const grade=p.locator('.discover-grade').first();
   if(await grade.isVisible())assert.equal(await grade.evaluate(el=>getComputedStyle(el).backgroundColor),white,'Home class card white');
   await visit(p,base+'?class=9&chapter=g9-ch1&section=concepts');
   await p.locator('.sp2-nav-button').first().waitFor({state:'visible'});
   assert.equal(await p.locator('.sp2-nav-button').first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)','Set Language ordered list uses an open paper surface');
   await p.locator('.sp2-nav-button').first().click();
   assert.equal(await p.locator('[data-top-next]').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(55, 78, 60)','Compact Sets Next uses Grade 12 forest');
   await visit(p,base+'?class=9&chapter=g9-ch2&section=concepts');
   const index=p.locator('.sp2-index-view'),buttons=index.locator('.sp2-nav-button');
   assert.equal(await buttons.count(),8,'All Real Numbers ideas retained');
   assert.equal(await buttons.first().evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(0, 0, 0, 0)','Real Numbers ordered list uses an open paper surface');
   await buttons.first().click();
   assert.equal(await p.locator('.sp2-demo').count(),1,'Mathematical demo stays intact');
   assert.equal(await p.locator('.sp2-footer-next').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(24, 27, 32)','Real Numbers Next uses charcoal');
   assert.equal(await p.locator('.sp2-footer-next').evaluate(el=>getComputedStyle(el).color),white,'Next label stays readable');
   assert.equal(await p.locator('.sp2-demo').evaluate(el=>getComputedStyle(el).backgroundColor),'rgba(122, 140, 167, 0.055)','Grade 9 demo uses Mensuration-inspired soft-tinted learning surface');
   await p.locator('#langTa').click();
   assert(await p.locator('.sp2-concept-heading').innerText().then(t=>/[\u0B80-\u0BFF]/.test(t)),'Tamil math lesson stays visible');
   assert.equal(await p.locator('.sp2-footer-next').evaluate(el=>getComputedStyle(el).backgroundColor),'rgb(24, 27, 32)','Tamil Next uses the same charcoal color');
   if(width===390)await p.screenshot({path:path.join(out,'g9-real-numbers-tamil-390.png'),fullPage:false});
   await visit(p,base+'?class=10&chapter=g10-ch1&section=exercises');
   await p.locator('.hub-exercise-link').first().waitFor({state:'visible'});
   assert.equal(await p.locator('.hub-exercise-link').first().evaluate(el=>getComputedStyle(el).backgroundColor),white,'Grade 10 numbered exercise index is white');
   assert.equal(await p.locator('.hub-exercise-link').first().evaluate(el=>getComputedStyle(el).color),graphite,'Grade 10 index uses graphite text');
   if(width===390)await p.screenshot({path:path.join(out,'g10-relations-functions-exercise-index-light-390.png'),fullPage:false});
   await visit(p,base+'?class=10&question=c10-1-ex1-1-q1-i');
   await p.locator('.lesson-card').waitFor({state:'visible'});
   assert.equal(await p.locator('.lesson-card').evaluate(el=>getComputedStyle(el).backgroundColor),paper,'Reader paper surrounds separate question and solution cards');
   for(const selector of ['#questionText','.vp-exam-heading','.vp-stage'])
    assert.equal(await p.locator(selector).first().evaluate(el=>getComputedStyle(el).backgroundColor),white,selector+' uses a white surface');
   assert.equal(await p.locator('#next').evaluate(el=>getComputedStyle(el).backgroundColor),graphite,'Exercise Next uses Grade 12 graphite');
   assert(await p.locator('#questionText').innerText(),'Original mathematical question preserved');
   assert.deepEqual(errors,[],'No JS page exceptions at '+width+'px');
   await ctx.close();
   console.log('PASS classic palette, white header, Tamil switch, Grade 10 chapter index + maths at '+width+'px');
  }
 }finally{await browser.close();await app.close();}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
