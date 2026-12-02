'use strict';
// Alternate original/candidate trials to reduce drift in host load.
const fs = require('node:fs/promises');
const { chromium } = require('playwright');
const { server, launchOptions } = require('../../../../site/tools/dashboard_test_support.cjs');
async function trial(browser, url) {
  const context = await browser.newContext({viewport:{width:360,height:800}});
  try {
    const page = await context.newPage();
    const cdp = await context.newCDPSession(page);
    await cdp.send('Network.enable');
    await cdp.send('Network.setCacheDisabled', {cacheDisabled:true});
    await cdp.send('Network.emulateNetworkConditions', {offline:false,latency:60,downloadThroughput:500000,uploadThroughput:125000});
    await cdp.send('Emulation.setCPUThrottlingRate',{rate:4});
    await page.addInitScript(() => {
      window.sample = {cardsReadyMs:null, firstQuestionAfterClickMs:null, eventMs:null};
      document.addEventListener('click', event => {
        if (!event.target.closest('.discover-chapter')) return;
        const started = event.timeStamp;
        const ready = new MutationObserver(() => {
          if (document.querySelector('a[data-exam-id^="tn-g10-"]')) {
            sample.firstQuestionAfterClickMs = performance.now() - started;
            ready.disconnect();
          }
        });
        ready.observe(document, {subtree:true,childList:true});
      }, {capture:true,once:true});
      const obs = new MutationObserver(() => {
        if (document.querySelector('.discover-chapter')) {
          sample.cardsReadyMs = performance.now();
          obs.disconnect();
        }
      });
      obs.observe(document,{subtree:true,childList:true});
      new PerformanceObserver(list => {
        for (const e of list.getEntries()) if(e.name==='click' && e.interactionId) {
          sample.eventMs=e.duration;
          sample.inputDelayMs=e.processingStart-e.startTime;
          sample.handlerMs=e.processingEnd-e.processingStart;
        }
      }).observe({type:'event',durationThreshold:16});
    });
    await page.goto(url+'/site/exam-papers/?lang=en&view=chapters');
    await page.locator('.discover-chapter').first().waitFor();
    await page.evaluate(()=>document.fonts.ready);
    await page.waitForTimeout(500);
    await page.locator('.discover-chapter').first().click();
    await page.locator('a[data-exam-id^="tn-g10-"]').first().waitFor();
    await page.waitForTimeout(500);
    return await page.evaluate(()=>sample);
  } finally { await context.close(); }
}
(async()=>{
  const [before,after,out] = process.argv.slice(2);
  if(!out) throw new Error('Supply BEFORE_CHECKOUT AFTER_CHECKOUT OUTPUT.json');
  const servers = await Promise.all([server(before),server(after)]);
  const browser = await chromium.launch(launchOptions());
  const result = { browser:browser.version(), profile:{cssViewport:'360 × 800', transferMbpsDown:4,
    transferMbpsUp:1, rttMs:60, cpuSlowdown:4, httpCache:'disabled', contentEncoding:'identity'},
    click:'Chromium PerformanceEventTiming duration from trusted chapter-card click, quantized to 8 ms. Null = below 16 ms reporting threshold or unreported.', trials:[] };
  try {
    for (const i of [0,1,1,0,0,1,1,0,0,1]) {
      result.trials.push({revision:['before','after'][i],...await trial(browser,servers[i].base)});
    }
    await fs.writeFile(out,JSON.stringify(result,null,2)+'\n');
  } finally { await browser.close(); await Promise.all(servers.map(s=>s.close())); }
})().catch(e=>{console.error(e);process.exitCode=1;});
