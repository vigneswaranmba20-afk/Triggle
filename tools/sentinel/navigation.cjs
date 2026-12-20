'use strict';
const {viewportHeight} = require('../mobile-viewports.cjs');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const base = new URL(process.argv[2]);
const settings = [[9,'en',390,100],[9,'ta',360,100],[9,'ta',360,200],[10,'en',412,100],[10,'ta',360,100],[10,'ta',360,200],[12,'en',390,100],[12,'ta',360,100],[12,'ta',360,200]];
const record = [];
(async () => {
  const browser = await chromium.launch({...require('../../site/tools/dashboard_test_support.cjs').launchOptions(),...(!['127.0.0.1','localhost'].includes(base.hostname) && process.env.HTTPS_PROXY ? {proxy:{server:process.env.HTTPS_PROXY}} : {})});
  try {
    for (const [grade, lang, width, textSize] of settings) {
      const result = {grade,lang,width,textSize,steps:[]};
      record.push(result);
      const context = await browser.newContext({viewport:{width,height:viewportHeight(width)},isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});
      await context.addInitScript(size => {
        document.addEventListener('DOMContentLoaded',() => {document.documentElement.style.fontSize = `${size}%`;},{once:true});
      },textSize);
      const page = await context.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.setDefaultTimeout(7000);
      const verify = async (stage, selector) => {
        const element = page.locator(selector).first();
        await element.waitFor();
        await page.evaluate(()=>document.fonts.ready);
        const metrics = await page.evaluate(() => ({cssWidth:innerWidth,bodyWidth:document.documentElement.scrollWidth,fontSize:getComputedStyle(document.documentElement).fontSize}));
        const box = await element.boundingBox();
        const label = (await element.innerText()).trim();
        result.steps.push({stage,route:page.url(),label,metrics,box});
        assert.equal(await page.locator('html').getAttribute('lang'),lang,stage);
        assert(metrics.bodyWidth <= width + 1, `${stage} document width ${metrics.bodyWidth}`);
        assert.equal(metrics.cssWidth,width,stage);
        assert.equal(metrics.fontSize,textSize === 200 ? '32px':'16px',stage);
        assert(box && box.x >= -1 && box.x + box.width <= width + 1, stage);
        return element;
      };
      try {
        await page.goto(new URL(`?lang=${lang}`,base).href);
        const card = await verify('home', grade === 12 ? '.discover-grade-12' : `.discover-grade[data-grade="${grade}"]`);
        await card.tap();
        const chapter = await verify('class',grade === 12 ? '.chapter-hub-grid a[href="#chapter-1"]' : `[data-chapter-grid] a[data-chapter="g${grade}-ch1"]`);
        if (grade !== 12) {
          assert.equal(await page.locator('[data-study=directory] input[type=search]').count(),0);
          const switcher = page.locator('[data-switch-class]');
          await switcher.focus();
          await page.keyboard.press('Enter');
          assert.equal(await switcher.getAttribute('aria-expanded'),'true');
          await page.keyboard.press('Escape');
          assert.equal(await switcher.getAttribute('aria-expanded'),'false');
        }
        await chapter.tap();
        const conceptTile = await verify('chapter',grade === 12 ? 'main a[href="#concepts-1"]' : '.hub-section-card[data-hub-section=concepts]');
        await conceptTile.tap();
        const conceptLink = await verify('concepts',grade === 12 ? '.concept-index a' : '#chapterOverview [data-index-view] a');
        if (grade !== 12) {
          const eyebrow = await page.locator('.hub-header .hub-eyebrow').innerText();
          assert(eyebrow.includes(String(grade)) && eyebrow.includes('1'),eyebrow);
          assert.equal(await page.locator('#chapterOverview [data-switch-class]').count(),0);
        }
        await conceptLink.tap();
        await verify('lesson',grade === 12 ? 'main h1' : '#chapterOverview [data-detail-view]:not([hidden])');
        await page.goBack();
        await verify('browser Back',grade === 12 ? '.concept-index a' : '#chapterOverview [data-index-view] a');
        await page.goForward();
        await verify('browser Forward',grade === 12 ? 'main h1' : '#chapterOverview [data-detail-view]:not([hidden])');
        await page.locator(grade === 12 ? '#site-home' : '#homeBtn').tap();
        await verify('Home return','.discover-home-minimal h1');
        assert.deepEqual(errors,[]);
        result.status='EXECUTED PASS';
      } catch(error) {
        result.status='EXECUTED FAIL';
        result.error=error.message;
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
    console.log(JSON.stringify(record,null,2));
  }
  if (record.some(row=>row.status==='EXECUTED FAIL')) process.exitCode=1;
})().catch(error=>{console.error(error);process.exitCode=1;});
