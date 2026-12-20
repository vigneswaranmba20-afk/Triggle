'use strict';
const {viewportHeight} = require('../../tools/mobile-viewports.cjs');
/* Visual and functional parity with Grade 12's minimalist student reader.
 * Run: node site/tools/test_zen_study_parity_browser.cjs */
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
// The question reader shares textbook routes with practice, but only ordinary
// visits expose the complete solution immediately. Check both navigation rows.
async function checkReader(browser,url){
  const page=await browser.newPage({serviceWorkers:'block'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  try {
    for(const [grade,id] of [[10,'c10-1-ex1-1-q1-i']]){
      await page.goto(url+'/index.html?lang=en&class='+grade+'&question='+id);
      const active=mode=>page.locator('.vp-toggle [data-mode='+mode+'][aria-pressed=true]');
      await active('exam').waitFor();
      assert.equal(await page.locator('#questionHead').innerText(),grade===9?'Example 1.1':'Question 1(i)');
      assert(await page.locator('#questionTopPrevious').isDisabled());
      assert(await page.locator('#previous').isDisabled());
      for(const width of [360,390,412,768,1280]){
        await page.setViewportSize({width,height:viewportHeight(width, 844)});
        for(const language of ['En','Ta']){
          await page.locator('#lang'+language).click();
          for(const mode of ['exam','detailed']){
            await page.locator('.vp-toggle [data-mode='+mode+']').click();
            assert(await active(mode).isVisible());
            const layout=await page.evaluate(async()=>{
              await document.fonts.ready;
              const box=selector=>document.querySelector(selector).getBoundingClientRect();
              return {
                fits:document.documentElement.scrollWidth<=innerWidth+1,
                top:box('#questionTopNav').bottom<=box('#questionText').top,
                bottom:box('.final-answer-step').bottom<=box('#questionNavDock').top,
                normalFlow:getComputedStyle(document.querySelector('#questionNavDock')).position==='static',
                answers:document.querySelectorAll('.final-answer-step').length,
                hints:document.querySelector('#g9GeometryHint').offsetHeight>0
              };
            });
            assert.deepEqual(layout,{fits:true,top:true,bottom:true,normalFlow:true,answers:1,hints:grade===10&&mode==='detailed'},[id,width,language,mode].join(' '));
          }
        }
      }
      await page.locator('#questionTopNext').click();
      assert.notEqual(new URL(page.url()).searchParams.get('question'),id);
      assert(await active('detailed').isVisible());
      await page.locator('#previous').click();
      assert.equal(new URL(page.url()).searchParams.get('question'),id);
      assert.equal(await page.locator('html').getAttribute('lang'),'ta');
    }
    assert.deepEqual(errors,[]);
    console.log('PASS bilingual question reader, both modes and navigation at five widths');
  }finally{await page.close();}
}

async function main(){
  const {server,url}=await serve();
  let browser;
  try{
    browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
    await checkReader(browser,url);
    for(const width of [360,390,412]){
      const context=await browser.newContext({viewport:{width,height:viewportHeight(width, 840)},isMobile:true,hasTouch:true,serviceWorkers:'block'});
      try {
        const page=await context.newPage();
        const errors=[];
        page.on('pageerror',e=>errors.push(e.message));
        async function open(route){
          await page.goto(url+route,{waitUntil:'domcontentloaded'});
          await page.locator('.chapter-hub').waitFor();
          assert.equal(await page.locator('body').evaluate(el=>el.classList.contains('chapter-overview-active')),true);
          assert.ok(await page.locator('body').evaluate(el=>getComputedStyle(el).backgroundColor));
        }
        async function withinViewport(label){
          const widths=await page.evaluate(()=>({viewport:innerWidth,document:document.documentElement.scrollWidth}));
          assert.ok(widths.document<=widths.viewport+2,label+' overflows '+JSON.stringify(widths));
        }
        await open('/index.html?class=10&chapter=g10-ch2&section=examples');
        assert.ok(await page.locator('.hub-example-card').count()>2,'Grade 10 examples use shared cards');
        await withinViewport('Grade 10 examples '+width);
        await open('/index.html?class=10&chapter=g10-ch3&section=quizzes&lang=en');
        assert.equal(await page.locator('html').getAttribute('lang'),'en','Exam assertions use English labels after the Tamil check');
        assert.ok(await page.locator('.hub-quiz-question').count()>0,'Grade 10 Chapter 3 quizzes remain accessible');
        await withinViewport('Grade 10 MCQ '+width);
        assert.deepEqual(errors,[],'No JavaScript runtime errors at '+width+'px');
        console.log('PASS Zen study UI',width);
      }finally{await context.close();}
    }
  }finally{
    if(browser)await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});