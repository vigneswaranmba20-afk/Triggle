'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const {server,launchOptions} = require('../../../../../site/tools/dashboard_test_support.cjs');

(async () => {
  const rows = fs.readFileSync(path.join(__dirname,'../source-tasks.jsonl'),'utf8')
    .trim().split('\n').map(JSON.parse).filter(row => row.chapter === 1);
  const ids = [...new Set(rows.flatMap(row => row.ids))];
  const app = process.env.G10_AUDIT_URL ? null : await server();
  const url = process.env.G10_AUDIT_URL || app.base+'/index.html';
  const browser = await chromium.launch(launchOptions());
  const records = {};
  try {
    const page = await browser.newPage({viewport:{width:360,height:800},serviceWorkers:'block'});
    await page.addInitScript(() => window.addEventListener('triggle:lessonchange', e => window.lesson = e.detail));
    await page.goto(url+'?class=10&chapter=g10-ch1&section=exercises');
    await page.waitForFunction(() => window.lesson?.chapter?.id === 'g10-ch1');
    for (const lang of ['en','ta']) {
      await page.locator(lang === 'en' ? '#langEn' : '#langTa').click();
      for (const id of ids) {
        const observed = await page.evaluate(({id,lang}) => {
          history.replaceState(null,'','?class=10&question='+id+'&lang='+lang);
          dispatchEvent(new PopStateEvent('popstate'));
          const root = document.querySelector('#lessonCard');
          function read(el) {
            const copy = el.cloneNode(true);
            for (const math of copy.querySelectorAll('[data-math-fallback]')) {
              math.replaceWith(document.createTextNode(math.dataset.mathFallback));
            }
            for (const child of copy.querySelectorAll('annotation,.katex-mathml')) child.remove();
            return copy.textContent.replace(/\s+/g,' ').trim();
          }
          let media = [...root.querySelectorAll('#inlineFigure:not([hidden]) img')];
          if (window.lesson.item.figureInSolution && !root.querySelector('#figureBtn').hidden) {
            root.querySelector('#figureBtn').click();
            media = [...document.querySelectorAll('#figureDialog img')];
            document.querySelector('#figureDialog').close();
          }
          return {routed:window.lesson?.item?.id===id && window.lesson?.lang===lang,
            question:read(root.querySelector('#questionText')),answer:read(root.querySelector('.final-answer-value')),
            reasons:[...root.querySelectorAll('.step-reason')].map(read),
            equations:[...root.querySelectorAll('.step-equation')].map(read),
            media:media.filter(img=>img.getAttribute('src')).map(img=>({src:img.getAttribute('src'),alt:img.alt})),
            tables:[...root.querySelectorAll('table')].map(table => [...table.rows].map(tr => [...tr.cells].map(read))),
            errors: root.querySelectorAll('.katex-error,[data-math-error]').length};
        }, {id,lang});
        assert.ok(observed.routed && observed.question && observed.answer && observed.reasons.length,id+' '+lang);
        assert.equal(observed.errors,0,id+' '+lang);
        if (lang==='ta') for (const s of [observed.question,...observed.reasons]) assert.match(s,/\p{Script=Tamil}/u,id);
        (records[id] ||= {})[lang] = observed;
      }
    }
    fs.writeFileSync(process.argv[2] || 'ch1-rendered.json',JSON.stringify(records,null,2)+'\n');
    console.log('Read '+ids.length+' question routes in both languages covering '+rows.length+' source tasks.');
  } finally {await browser.close(); await app?.close();}
})().catch(err => {console.error(err);process.exitCode=1;});
