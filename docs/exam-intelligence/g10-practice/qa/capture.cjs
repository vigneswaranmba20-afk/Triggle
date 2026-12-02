'use strict';
// Usage: CHROMIUM_PATH=/usr/bin/chromium node capture.cjs CHECKOUT OUTPUT_DIR
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');
const { server, launchOptions } = require('../../../../site/tools/dashboard_test_support.cjs');

async function metrics(page) {
  return page.evaluate(() => {
    const el = document.querySelector('#epHomeLabel');
    const first = document.querySelector('.ep-question-list [data-exam-id]');
    return {
      homeVisible: Boolean(el && el.getBoundingClientRect().width && el.getBoundingClientRect().height),
      pageOverflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
      headerHeight: Math.round(document.querySelector('.ep-header').getBoundingClientRect().height),
      firstQuestionY: first ? Math.round(first.getBoundingClientRect().top) : null,
      unlabelledFormulaScrolls: [...document.querySelectorAll('.triggle-tex')].filter(e =>
        e.clientWidth && e.scrollWidth > e.clientWidth + 1 && !(e.tabIndex === 0 && e.getAttribute('aria-label'))).length,
    };
  });
}

async function run() {
  const [root, dest] = process.argv.slice(2);
  if (!dest) throw new Error('Specify a source checkout and output directory');
  await fs.mkdir(dest, { recursive: true });
  const srv = await server(root);
  const browser = await chromium.launch(launchOptions());
  const url = srv.base + '/site/exam-papers/?';
  const report = { browser: browser.version(), measurements: [], layout: [] };
  try {
    const paper = require(path.resolve(root, 'site/exam-papers/intelligence.json'));
    const prompts = require(path.resolve(root, 'site/exam-papers/questions.json'));
    for (const lang of ['en', 'ta']) {
      const longest = Object.entries(prompts).filter(([id]) => paper.solutions[id]?.steps.length)
        .sort(([id1, p1], [id2, p2]) => {
          const length = (id, p) => p[lang].length + paper.solutions[id].steps.reduce((n,s) =>
            n + (s.text[lang] || '').length + (s.math?.latex || '').length, 0);
          return length(id2, p2) - length(id1, p1);
        })[0][0];
      for (const [width,height,scale] of [[320,800,1],[360,800,1],[390,844,1],[412,915,1],[768,1024,1],[1366,768,1],[800,360,1],[320,800,2]]) {
        const ctx = await browser.newContext({ viewport:{width,height}, reducedMotion:'reduce' });
        const page = await ctx.newPage();
        for (const [view,params,selector] of [
          ['overview',{view:'chapters'},'.discover-chapter'],
          ['chapter',{view:'chapters',chapter:'1'},'[data-exam-id]'],
          ['question',{view:'chapters',chapter:paper.questions.find(q=>q.id===longest).chapter,question:longest,answer:'1'},'#epSolution'],
        ]) {
          await page.goto(url + new URLSearchParams({ lang, ...params }));
          await page.locator(selector).first().waitFor();
          if(scale===2) await page.addStyleTag({content:'html { font-size:200% !important; }'});
          await page.evaluate(async () => {await document.fonts.ready; await new Promise(requestAnimationFrame);});
          const record = { lang, view, width, height, textScale:scale, ...await metrics(page) };
          if(view==='question') record.id=longest;
          report.layout.push(record);
          if (width===360 && scale===1) {
            await page.screenshot({path:path.join(dest,view+'-'+lang+'.png')});
          }
          if(process.env.QA_VIEWPORT_IMAGES) {
            const dir = process.env.QA_VIEWPORT_IMAGES;
            await fs.mkdir(dir, {recursive:true});
            await page.screenshot({path:path.join(dir,[width,height,scale,view,lang].join('-')+'.png')});
          }
        }
        await ctx.close();
      }
    }
    report.profile = { viewport:'360 × 800 CSS px', language:'en', cpuSlowdown:4, rttMs:60, downloadMbps:4, uploadMbps:1, runs:3, cache:'disabled', server:'loopback HTTP, uncompressed static checkout' };
    for(let trial=1; trial<=3; trial++) {
      const ctx=await browser.newContext({viewport:{width:360,height:800}});
      const page=await ctx.newPage();
      await page.addInitScript(() => {
        window.lab = { lcpMs: null, cls:0 };
        new PerformanceObserver(list=>{for(const e of list.getEntries()) window.lab.lcpMs=e.startTime;}).observe({type:'largest-contentful-paint',buffered:true});
        new PerformanceObserver(list=>{for(const e of list.getEntries()) if(!e.hadRecentInput) window.lab.cls+=e.value;}).observe({type:'layout-shift',buffered:true});
      });
      const cdp=await ctx.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.setCacheDisabled',{cacheDisabled:true});
      await cdp.send('Network.emulateNetworkConditions',{offline:false,latency:60,downloadThroughput:500000,uploadThroughput:125000});
      await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
      await page.goto(url+'lang=en&view=chapters');
      await page.locator('.discover-chapter').first().waitFor();
      await page.evaluate(()=>document.fonts.ready);
      await page.waitForTimeout(500);
      const reading=await page.evaluate(()=>({...window.lab, transferBytes:performance.getEntriesByType('resource').reduce((a,r)=>a+r.transferSize,0)}));
      // This one handler-to-paint sample is explicitly a lab diagnostic, not field INP.
      await page.locator('.discover-chapter').first().evaluate(el=>el.addEventListener('click',()=>{
        const start=performance.now();
        requestAnimationFrame(()=>requestAnimationFrame(()=>{window.clickToFrames=performance.now()-start;}));
      },{once:true}));
      await page.locator('.discover-chapter').first().click();
      await page.waitForFunction(()=>typeof window.clickToFrames==='number');
      reading.chapterClickToSecondFrameMs=await page.evaluate(()=>window.clickToFrames);
      report.measurements.push(reading);
      await ctx.close();
    }
    await fs.writeFile(path.join(dest,'measurements.json'),JSON.stringify(report,null,2)+'\n');
  } finally { await browser.close(); await srv.close(); }
}
run().catch(err=>{console.error(err);process.exitCode=1;});
