'use strict';
const {viewportHeight} = require('../../../tools/mobile-viewports.cjs');
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {server, launchOptions} = require('../dashboard_test_support.cjs');

const widths = [360, 390, 412];

async function run() {
  const app = await server();
  const browser = await chromium.launch(launchOptions());
  let checks = 0;
  try {
    const page = await browser.newPage({serviceWorkers:'block'});
    for (const width of widths) {
      await page.setViewportSize({width,height:viewportHeight(width)});
      for (const lang of ['en','ta']) {
        for (const [grade,chapter,selector] of [[9,2,'.rnlab-line'],[10,6,'[data-trig-ratio-diagram]']]) {
          await page.goto(`${app.base}/index.html?class=${grade}&chapter=g${grade}-ch${chapter}&section=concepts&concept=0`);
          await page.locator(lang === 'en' ? '#langEn' : '#langTa').click();
          const svg = page.locator(selector);
          await svg.waitFor();
          const ranges = page.locator('[data-panel] input[type=range]');
          const extremes = grade === 9 ? [['min'],['max']] : [['min','min'],['min','max'],['max','min'],['max','max']];
          for (const states of extremes) {
            for (const [i,state] of states.entries()) {
              await ranges.nth(i).evaluate((slider,state)=>{
                slider.value = slider[state];
                slider.dispatchEvent(new Event('input',{bubbles:true}));
              }, state);
            }
            await page.evaluate(() => document.fonts.ready);
            const result = await svg.evaluate(svg => {
              const report = window.TriggleDiagramGuard.audit(svg,{discover:true});
              const labels = [...svg.querySelectorAll('text')].map(label=>label.textContent);
              return {issues:report.issues.filter(issue=>issue.kind==='label'),clipped:report.horizontalClipping,
                overflow:document.documentElement.scrollWidth>innerWidth+1,
                label:svg.getAttribute('aria-label'),labels};
            });
            const context = `${grade}, ${lang} ${width}px, ${states.join('/')}`;
            assert.deepEqual(result.issues,[],context);
            assert.ok(result.clipped.left < 0.1 && result.clipped.right < 0.1,context);
            assert.equal(result.overflow,false,context);
            if (lang==='ta') assert.match(result.label,/\p{Script=Tamil}/u,context);
            if (grade===10) assert.deepEqual(result.labels.slice(3,5),states[0]==='min'?['∠O = 15°','∠P = 75°']:['∠O = 75°','∠P = 15°']);
            checks++;
          }
        }
      }
    }
    console.log(`PASS diagram labels at ${checks} slider extremes in English and Tamil across three mobile widths.`);
  } finally {
    await browser.close();
    await app.close();
  }
}

run().catch(error=>{console.error(error);process.exitCode=1;});
