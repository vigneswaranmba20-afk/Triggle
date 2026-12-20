'use strict';
const {viewportHeight} = require('../../tools/mobile-viewports.cjs');
// Source-to-browser acceptance for the real bulk pilot, including offline reload.
const assert=require('node:assert/strict');
const fs=require('node:fs/promises'),http=require('node:http'),path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
const batch=require('../../docs/curriculum/grade-10/batches/g10-ch2-ex2-1.json');
async function main(){
 const server=http.createServer(async(req,res)=>{
  try{
   const pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
   const file=path.resolve(root,'.'+(pathname.endsWith('/')?pathname+'index.html':pathname));
   if(!file.startsWith(root+path.sep))throw Error('Outside site');
   const bytes=await fs.readFile(file);
   res.writeHead(200,{'content-type':({'.html':'text/html','.js':'application/javascript','.css':'text/css','.json':'application/json','.png':'image/png','.svg':'image/svg+xml','.webmanifest':'application/manifest+json'})[path.extname(file)]||'application/octet-stream'});
   res.end(bytes);
  }catch{res.writeHead(404);res.end();}
 });
 await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
 const base='http://127.0.0.1:'+server.address().port;
 let browser;
 try{
  browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
  for(const width of [360,390,412,1280]){
   const ctx=await browser.newContext({viewport:{width,height:viewportHeight(width, 850)},serviceWorkers:'block'});
   const page=await ctx.newPage(),errors=[],missing=[];
   page.on('pageerror',error=>errors.push(error.message));
   page.on('response',response=>{if(response.status()===404)missing.push(response.url());});
   await page.goto(base+'/index.html?class=10&chapter=g10-ch2');
   assert.equal(new URL(page.url()).searchParams.has('section'),false);
   await page.locator('.hub-exercise-link[data-exercise="2.1"]').click();
   assert.equal(new URL(page.url()).searchParams.get('question'),batch.records[0].id);
   for(let i=0;i<batch.records.length;i++){
    const record=batch.records[i];
    assert.equal(new URL(page.url()).searchParams.get('question'),record.id,'Every record navigable in order');
    const rendered=await page.locator('#questionText').innerText();
    const exactQuestion=await page.locator('#questionText').evaluate(host=>{
      function sourceText(node){
        if(node.nodeType===Node.TEXT_NODE)return node.textContent;
        if(node.nodeType!==Node.ELEMENT_NODE)return '';
        if(node.classList.contains('triggle-tex'))return node.getAttribute('data-math-fallback')||'';
        return Array.from(node.childNodes,sourceText).join('');
      }
      return sourceText(host);
    });
    assert.equal(exactQuestion,record.q.en,'Exact source question including author-approved maths '+record.id);
    assert.equal(await page.locator('#stepsList .final-answer-step').count(),1,'One final answer in How It Works');
    // KaTeX renders genuine fractions/powers instead of the legacy flat string.
    // Verify the source-exact accessible fallback AND the visual semantic maths.
    const final=page.locator('#stepsList .final-answer-step');
    assert.equal(await final.locator('.triggle-tex').getAttribute('data-math-fallback'),record.answer,'Exact authored final answer retained for accessibility');
    assert.ok(await final.locator('math').count()>0,'Authored final answer rendered as semantic maths');
    assert.ok(await page.locator('#stepsRegion').isVisible());
    assert.equal(await page.locator('#inlineFigureOpen:visible, #figureBtn:visible').isVisible(),false,'No invented compulsory diagram');
    assert.equal(await page.locator('#answerBox').isVisible(),false,'Existing final-answer presentation');
    const metrics=await page.evaluate(()=>({width:innerWidth,scroll:document.documentElement.scrollWidth,overflow:getComputedStyle(document.querySelector('#stepsRegion')).overflowY}));
    assert.ok(metrics.scroll<=metrics.width+1,'No page overflow at '+width+' '+record.id);
    assert.notEqual(metrics.overflow,'scroll','Continuous document reader preserved');
    if(i+1<batch.records.length)await page.locator('#next').click();
   }
   await page.locator('#previous').click();
   assert.equal(new URL(page.url()).searchParams.get('question'),batch.records.at(-2).id);
   await page.locator('#langTa').click();
   assert.equal(await page.locator('#questionHead').innerText(),batch.records.at(-2).label.ta.split(' · ').slice(1).join(' · '),'Tamil switch preserves the verified question label in the compact heading');
   assert.equal(await page.locator('#questionText').innerText(),batch.records.at(-2).q.ta,'Tamil switch displays the verified Tamil textbook question');
   await page.locator('#langEn').click();
   assert.equal(await page.locator('#questionText').innerText(),batch.records.at(-2).q.en,'Switching back restores the English textbook question');
   assert.deepEqual(errors,[],'No browser errors');assert.deepEqual(missing,[],'No missing content or assets');
   await ctx.close();
  }
  const ctx=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'allow'});
  const page=await ctx.newPage();
  const url=base+'/index.html?class=10&question='+batch.records[0].id;
  await page.goto(url);
  await page.evaluate(async()=>{
   await navigator.serviceWorker.ready;
   if(!navigator.serviceWorker.controller)await new Promise(resolve=>navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true}));
  });
  const cached=await page.evaluate(async module=>{
   const keys=await caches.keys();
   for(const key of keys){if(await (await caches.open(key)).match('./'+module,{ignoreSearch:true}))return true;}
   return false;
  },batch.module);
  assert.equal(cached,true,'New module precached');
  await ctx.setOffline(true);await page.reload();
  assert.equal((await page.locator('#questionText').innerText()).replace(/\s+/g,' ').trim(),batch.records[0].q.en.replace(/\s+/g,' ').trim(),'Question available offline');
  await page.locator('#next').click();
  assert.equal(new URL(page.url()).searchParams.get('question'),batch.records[1].id,'Offline navigation');
  await ctx.close();
  console.log('PASS bulk pilot: exact questions, all navigation, final answers, truthful Tamil, continuous reader, no 404/overflow, offline reload at mobile and desktop widths.');
 }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
