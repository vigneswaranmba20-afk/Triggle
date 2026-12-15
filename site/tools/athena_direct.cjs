'use strict';
// Reopen bookmarks independently of the menu. The video is deliberately not played.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const inventory=require('../../docs/ATHENA_ZEN_CONCEPT_INVENTORY.json');
(async()=>{
 const browser=await chromium.launch();
 try{
  for(const record of inventory.filter(x=>x.athena)){
   const page=await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
   page.setDefaultTimeout(15000);
   const errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(new URL(record.route,process.argv[2]).href,{waitUntil:'domcontentloaded'});
   await page.waitForSelector('.athena');
   const read=()=>page.locator('.athena h5').innerText();
   const en=await read();
   await page.locator('#langTa').click();
   await page.waitForFunction(()=>/[அ-௿]/.test(document.querySelector('.athena h5')?.innerText));
   assert.notEqual(await read(),en);
   assert.equal(new URL(page.url()).searchParams.get('concept'),new URL(record.route,process.argv[2]).searchParams.get('concept'));
   const enabled=await page.evaluate(()=>window.TriggleFeatureFlags?.learnThroughVisuals===true);
   assert.equal(await page.locator('.sp2-concept-video-button').count(),Number(enabled&&!!record.video));
   if(enabled&&record.video){
     await page.locator('.sp2-concept-video-button').click();
     const media=page.locator('dialog[open] video');
     assert(await media.evaluate(v=>v.controls&&v.playsInline&&!v.autoplay&&v.preload==='none'));
     assert.equal(await media.getAttribute('src'),record.video.src);
     await page.keyboard.press('Escape');
   }
   await page.locator('[data-top-next]').click();
   assert.equal(await page.locator('.athena').count(),0);
   await page.locator('.study-top-previous').click();
   assert.equal(await page.locator('.athena').count(),1);
   await page.locator('[data-back-index]').click();
   assert(await page.locator('[data-nav]').isVisible());
   assert.deepEqual(errors,[]);
   console.log('PASS',record.id,record.route);
   await page.close();
  }
 }finally{await browser.close();}
})();
