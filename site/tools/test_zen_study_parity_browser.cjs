'use strict';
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
async function main(){
  const {server,url}=await serve();
  let browser;
  try{
    browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
    for(const width of [320,390,412]){
      const context=await browser.newContext({viewport:{width,height:840},isMobile:true,hasTouch:true,serviceWorkers:'block'});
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
        await open('/index.html?class=9&chapter=g9-ch2&section=examples');
        const examples=page.locator('.hub-example-grid > .hub-example-card');
        assert.ok(await examples.count()>5,'Grade 9 Worked Examples are preserved');
        assert.equal(await examples.first().locator('.hub-example-icon').count(),1);
        assert.equal(await examples.first().locator('.hub-example-difficulty').count(),1);
        assert.match(await examples.first().getAttribute('aria-label'),/Example/i);
        assert.equal(await page.locator('#browseBtn').isVisible(),true,'Chapter menu remains accessible');
        assert.equal(await page.locator('#homeBtn').isVisible(),true);
        const columns=await page.locator('.hub-example-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);
        assert.equal(columns,2,'Two example columns at '+width+'px');
        await withinViewport('Grade 9 Worked Examples '+width);
        await page.locator('#langTa').click();
        assert.ok((await examples.first().getAttribute('aria-label')).length>6,'Tamil example label remains accessible');
        await withinViewport('Tamil examples '+width);
        await open('/index.html?class=10&chapter=g10-ch2&section=examples');
        assert.ok(await page.locator('.hub-example-card').count()>2,'Grade 10 examples use shared cards');
        await withinViewport('Grade 10 examples '+width);
        await open('/index.html?class=9&chapter=g9-ch2&section=quizzes&lang=en');
        assert.equal(await page.locator('html').getAttribute('lang'),'en','Exam assertions use English labels after the Tamil check');
        const matrix=page.locator('.g9-study-grid');
        await matrix.waitFor();
        assert.ok(await page.locator('.g9-test-available').innerText(),'available count is shown');
        assert.ok(await matrix.locator('input[type=radio]').count()>2,'Learn/Exam and count combinations');
        await matrix.locator('input[aria-label^="Exam · 5"]').check({force:true});
        assert.match(await page.locator('.g9-test-selection').innerText(),/Exam · 5/);
        await page.locator('.g9-test-start').click();
        assert.match(await page.locator('.g9-test-position').innerText(),/1 \/ 5/);
        assert.equal(await page.locator('.g9-test-feedback').count(),0,'Exam mode does not reveal answers');
        await page.locator('.g9-test .options button').first().click();
        assert.equal(await page.locator('.g9-test-feedback').count(),0);
        await page.getByRole('button',{name:/End session/}).click();
        const modal=page.locator('.g9-test dialog');
        await modal.waitFor({state:'visible'});
        assert.match(await modal.innerText(),/Unanswered · 4/);
        await modal.getByRole('button',{name:/Submit and review/}).click();
        assert.equal(await page.locator('.g9-test .score').count(),1);
        assert.match(await page.locator('.g9-test .blank').first().innerText(),/Unanswered · 4/);
        await page.getByRole('button',{name:'New practice'}).click();
        const learn=page.locator('.g9-study-grid input[aria-label^="Learn · 5"]');
        await learn.check({force:true});
        await page.locator('.g9-test-start').click();
        await page.locator('.g9-test .options button').first().click();
        assert.equal(await page.locator('.g9-test-feedback').count(),1,'Learn mode provides immediate feedback');
        await withinViewport('Grade 9 MCQ '+width);
        assert.deepEqual(errors,[],'No JavaScript runtime errors at '+width+'px');
        if(process.env.ZEN_STUDY_SHOTS){
          await fs.mkdir(process.env.ZEN_STUDY_SHOTS,{recursive:true});
          await page.screenshot({path:path.join(process.env.ZEN_STUDY_SHOTS,'grade9-mcq-'+width+'.png')});
        }
        console.log('PASS Zen study UI',width);
      }finally{await context.close();}
    }
  }finally{
    if(browser)await browser.close();
    await new Promise(resolve=>server.close(resolve));
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});