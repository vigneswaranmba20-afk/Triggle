'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const os = require('node:os');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');
const { server, launchOptions } = require('./dashboard_test_support.cjs');

async function checkSittingCounts(page) {
  const result = await page.evaluate(() => {
    const index = window.TriggleEchoIndex;
    const key = 'frequency-test';
    const sets = [
      ['march-a','march','regular'],['march-b','march','regular'],
      ['july','july','supplementary'],['may','may','regular']
    ];
    index.byItem[key] = [];
    const summaries = [];
    for (const [slug,sitting,type] of sets) {
      index.sessions['10/'+slug] = [sitting,slug,slug,type];
      index.byItem[key].push([slug,slug,'EXACT','3','',2]);
      summaries.push(window.TriggleEcho.render(key,10,'en','/exam-papers/').querySelector('summary').textContent);
    }
    // A second occurrence, translation or variant in the same sitting cannot increase the exact count.
    index.byItem[key].push(['another-number','march-b','EXACT','9','',2],
      ['translation','march-a','EXACT','3','',2],['similar','may','VARIANT','6','',1]);
    const details = window.TriggleEcho.render(key,10,'en','/exam-papers/').querySelectorAll('details');
    return [summaries,details[0].querySelector('p').textContent,details[0].querySelectorAll('li').length,
      details[1].querySelector('summary').textContent];
  });
  assert.deepEqual(result,[['Asked in exams · 1','Asked in exams · 1','Asked in exams · 2',
    'Asked in exams · 3 · Frequently asked'],'Public exam · 2 / Supplementary · 1',6,'Similar exam questions · 1']);
}

async function main() {
  const root = path.resolve(__dirname, '../..');
  const stage = await fs.mkdtemp(path.join(os.tmpdir(), 'echo-readers-'));
  let browser, host;
  try {
    for (const entry of await fs.readdir(path.join(root,'site'))) {
      if (entry !== 'g12-preview') await fs.symlink(path.join(root,'site',entry), path.join(stage,entry));
    }
    execFileSync('python3',[path.join(root,'development/g12/build.py'),path.join(stage,'g12-preview'),'--production']);
    host = await server(stage);
    browser = await chromium.launch(launchOptions());
    const cases = [
      [10,'c10-8-example-8-21','tn-dge-g10-2026-jul-supp-maths-q27','EXACT',2],
      [10,'c10-2-ex2-10-q9','tn-g10-2025-q04','EXACT',2],
      [10,'c10-2-ex2-9-q1-vii','tn-dge-g10-2026-jul-supp-maths-q18','VARIANT',1],
      [10,'c10-2-example-2-51','tn-g10-2024-q42','VARIANT',2],
      [12,'g12-ch2-example-2.7','tn-dge-g12-2023-mar-maths-q39','EXACT',1],
      [12,'g12-ch7-example-7.11','tn-dge-g12-2023-mar-maths-q29','VARIANT',1],
      [12,'g12-ch7-ex7.1-q3-iii','tn-dge-g12-2026-mar-maths-q47-a','EXACT',1],
    ];
    for (const width of [320,360,390]) {
      for (const lang of ['en','ta']) {
        const context = await browser.newContext({ viewport:{width,height:844}, serviceWorkers:'block' });
        const page = await context.newPage();
        page.setDefaultTimeout(12000);
        const errors = [];
        page.on('pageerror', e => errors.push(e.message));
        for (const [grade,id,qid,kind,count] of cases) {
          const source = grade===12 ? '/g12-preview/?lang='+lang+'#'+id : '/?class=10&lang='+lang+'&question='+id;
          await page.goto(host.base+source);
          const ref = page.locator('#textbookExamReference');
          const title = kind==='VARIANT' ? (lang==='en'?'Similar exam questions':'இதேபோன்ற தேர்வு வினாக்கள்') :
            (lang==='en'?'Asked in exams':'தேர்வுகளில் கேட்கப்பட்டது');
          const summary = ref.locator('summary').filter({hasText:title});
          await summary.waitFor();
          assert.equal(await summary.innerText(),title+' · '+count,id);
          if (['c10-2-ex2-9-q1-vii','g12-ch7-example-7.11'].includes(id)) assert.equal(await ref.locator('summary').count(),1);
          await summary.focus();
          await page.keyboard.press('Enter');
          const link = ref.locator('a[href*="'+qid+'"]');
          await link.waitFor();
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth+1),id+' '+width);
          if (process.env.ECHO_SCREENSHOTS && width===390 && id==='c10-8-example-8-21') {
            await page.screenshot({path:path.join(process.env.ECHO_SCREENSHOTS,'example-'+lang+'.png')});
          }
          await link.click();
          await page.locator('#epSolution:not([hidden])').waitFor();
          assert.equal(await page.locator('.ep-lesson').getAttribute('data-question-id'),qid);
          assert.equal(await page.locator('html').getAttribute('lang'),lang);
          const backlink = page.locator('.ep-lesson a[href*="'+id+'"]');
          await backlink.first().waitFor();
          await page.goBack();
          await page.locator('#textbookExamReference details[open] a[href*="'+qid+'"]').waitFor();
        }
        await page.goto(host.base+'/?class=10&lang='+lang+'&question=c10-1-ex1-1-q2');
        await page.waitForFunction(() => window.TriggleEcho && document.querySelector('.ver-question-meta'));
        assert.equal(await page.locator('#textbookExamReference').count(),0);
        if (width === 320 && lang === 'en') await checkSittingCounts(page);
        assert.deepEqual(errors,[]);
        await context.close();
        console.log('PASS ECHO '+width+'px '+lang);
      }
    }
  } finally {
    if (browser) await browser.close();
    if (host) await host.close();
    await fs.rm(stage,{recursive:true,force:true});
  }
}
main().catch(e => { console.error(e); process.exitCode=1; });
