'use strict';
/* Supplemental Grade 9 Chapter 1 pilot acceptance. Not a registered Hyperdrive task until independently audited. */
const assert=require('node:assert/strict');
const fs=require('node:fs/promises');
const http=require('node:http');
const path=require('node:path');
const {chromium}=require('playwright');
const root=path.resolve(__dirname,'..');
async function serve(){
  const server=http.createServer(async(req,res)=>{
    try{
      const pathname=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);
      const file=path.resolve(root,'.'+(pathname.endsWith('/')?pathname+'index.html':pathname));
      if(!file.startsWith(root+path.sep))throw Error('Outside site');
      const bytes=await fs.readFile(file);
      const types={'.js':'application/javascript','.css':'text/css','.html':'text/html','.json':'application/json',
        '.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.webmanifest':'application/manifest+json'};
      res.writeHead(200,{'content-type':types[path.extname(file)]||'application/octet-stream','cache-control':'no-store'});
      res.end(bytes);
    }catch{res.writeHead(404);res.end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  return {server,url:'http://127.0.0.1:'+server.address().port};
}

async function main(){
  const {server,url}=await serve();
  let browser;
  try{
    browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
    for(const width of [320,360,390,412]){
      const context=await browser.newContext({viewport:{width,height:840},isMobile:true,hasTouch:true,serviceWorkers:'block'});
      try{
        const page=await context.newPage(),errors=[];
        page.on('pageerror',e=>errors.push(e.message));
        async function open(route){await page.goto(url+route,{waitUntil:'domcontentloaded'});await page.locator('.chapter-hub').waitFor();}
        async function withinViewport(label){assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+2),label+' overflows');}
        await open('/index.html?class=9&chapter=g9-ch1&section=examples&lang=en');
        const pilotExamples=page.locator('.hub-example-grid > .hub-example-card');
        assert.equal(await pilotExamples.count(),35,'Pilot preserves all Chapter 1 examples');
        assert.equal(await pilotExamples.first().locator('.hub-example-difficulty').count(),1);
        assert.equal(await pilotExamples.first().locator('.hub-example-icon svg').count(),1);
        assert.equal(await page.locator('.hub-example-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),3);
        assert.equal(await page.locator('#homeBtn').isVisible(),true);
        assert.equal(await page.locator('.hub-back-menu').isVisible(),true);
        assert.equal(await page.locator('.pilot-class-link').isVisible(),true);
        assert.equal(await page.locator('#crumb button:visible').count(),0);
        await withinViewport('Pilot examples '+width);
        await page.goto(url+'/index.html?class=9&question=c9-1-example-1-1&lang=en');
        await page.locator('#pilotOriginalQuestion summary').waitFor();
        assert.match(await page.locator('#questionText').innerText(),/Fill in the blanks/);
        await page.locator('#pilotOriginalQuestion summary').click();
        assert.match(await page.locator('#pilotOriginalQuestion>div').innerText(),/Consider the set/);
        assert.equal(await page.locator('#g10PracticeEntry').isVisible(),false);
        const answer=await page.locator('.final-answer-value').textContent();
        await page.locator('.vp-toggle [data-mode=detailed]').click();
        assert.equal(await page.locator('.final-answer-value').textContent(),answer,'Both modes retain the same final answer');
        assert.match(await page.locator('#questionText').innerText(),/Fill in the blanks/);
        await page.locator('.vp-toggle [data-mode=exam]').click();
        await withinViewport('Pilot reader '+width);
        await page.goto(url+'/revision/index.html?grade=9&chapter=1&lang=en');
        await page.locator('article.paper').first().waitFor();
        assert.equal(await page.locator('.modes').count(),0);
        assert.equal(await page.locator('article.paper .actions').count(),0);
        assert.equal(await page.locator('article.paper').count(),7);
        await withinViewport('Pilot revision '+width);

        assert.deepEqual(errors,[]);
        console.log('PASS G9 Ch1 Zen pilot',width);
      }finally{await context.close();}
    }
  }finally{if(browser)await browser.close();await new Promise(resolve=>server.close(resolve));}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
