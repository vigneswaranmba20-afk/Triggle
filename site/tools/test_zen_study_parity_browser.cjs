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
// The question reader shares textbook routes with practice, but only ordinary
// visits expose the complete solution immediately. Check both navigation rows.
async function checkReader(browser,url){
  const page=await browser.newPage({serviceWorkers:'block'});
  const errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  try {
    for(const [grade,id] of [[9,'c9-1-example-1-1'],[10,'c10-1-ex1-1-q1-i']]){
      await page.goto(url+'/index.html?lang=en&class='+grade+'&question='+id);
      const active=mode=>page.locator('.vp-toggle [data-mode='+mode+'][aria-pressed=true]');
      await active('exam').waitFor();
      assert.equal(await page.locator('#questionHead').innerText(),grade===9?'Example 1.1':'Question 1(i)');
      assert(await page.locator('#questionTopPrevious').isDisabled());
      assert(await page.locator('#previous').isDisabled());
      for(const width of [320,360,390,412,768,1280]){
        await page.setViewportSize({width,height:844});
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
    console.log('PASS bilingual question reader, both modes and navigation at six widths');
  }finally{await page.close();}
}

async function main(){
  const {server,url}=await serve();
  let browser;
  try{
    browser=await chromium.launch({headless:true,...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),args:['--no-sandbox']});
    await checkReader(browser,url);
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
        await open('/index.html?class=9&chapter=g9-ch1&section=examples&lang=en');
        const pilotExamples=page.locator('.hub-example-grid > .hub-example-card');
        assert.equal(await pilotExamples.count(),35,'Pilot preserves all Chapter 1 examples');
        assert.equal(await pilotExamples.first().locator('.hub-example-difficulty').count(),1);
        assert.equal(await pilotExamples.first().locator('.hub-example-icon svg').count(),1);
        assert.equal(await page.locator('.hub-example-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),3);
        assert.equal(await page.locator('.pilot-logo-home').isVisible(),true);
        assert.equal(await page.locator('.appbar #crumb .crumb-link').count(),2);
        await withinViewport('Pilot examples '+width);
        await page.goto(url+'/index.html?class=9&question=c9-1-example-1-1&lang=en');
        await page.locator('#pilotOriginalQuestion summary').waitFor();
        assert.match(await page.locator('#questionText').innerText(),/Fill in using/);
        await page.locator('#pilotOriginalQuestion summary').click();
        assert.match(await page.locator('#pilotOriginalQuestion>div').innerText(),/Consider the set/);
        assert.equal(await page.locator('#g10PracticeEntry').isVisible(),false);
        await page.locator('.vp-toggle [data-mode=detailed]').click();
        assert.match(await page.locator('#questionText').innerText(),/Fill in using/);
        await page.locator('.vp-toggle [data-mode=exam]').click();
        await withinViewport('Pilot reader '+width);
        await page.goto(url+'/revision/index.html?grade=9&chapter=1&lang=en');
        await page.locator('article.paper').first().waitFor();
        assert.equal(await page.locator('.modes').count(),0);
        assert.equal(await page.locator('article.paper .actions').count(),0);
        assert.equal(await page.locator('article.paper').count(),7);
        await withinViewport('Pilot revision '+width);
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