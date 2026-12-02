'use strict';
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {server, launchOptions} = require('../../../../site/tools/dashboard_test_support.cjs');

// Directly transcribed from the English and Tamil options on DGE PDF pages 82 and 18.
const choices = {
  '2022-q01': [3, ['(2,−2)', '(5,1)', '(2,3)', '(3,−2)']],
  '2022-q02': [1, ['4','2','1','3']],
  '2022-q03': [3, ['(8n−1)d','(8n−2)d','(7n−2)d','(7nd)']],
  '2022-q04': [1, ['3','5','6','8']],
  '2022-q05': [1, ['4x^2','16x^2','8x^2','−8x^2']],
  '2023-q01': [2, ['8','20','12','16']],
  '2023-q02': [3, ['0','1','2^{pq}−1','2^{pq}']],
  '2023-q03': [3, ['3','5','8','11']],
  '2023-q04': [1, {
    en: ['a Geometric Progression','an Arithmetic Progression','neither an Arithmetic Progression nor a Geometric Progression','a constant sequence'],
    ta: ['ஒரு பெருக்குத் தொடர் வரிசை','ஒரு கூட்டுத் தொடர் வரிசை','ஒரு கூட்டுத் தொடர் வரிசையுமல்ல, பெருக்குத் தொடர் வரிசையுமல்ல','ஒரு மாறிலித் தொடர் வரிசை']
  }]
};
const norm = text => text.replace(/\s/g, '').replaceAll('-', '−').toLowerCase();
(async () => {
  const app = await server();
  const browser = await chromium.launch(launchOptions());
  try {
    const page = await browser.newPage({viewport:{width:360,height:800}});
    for (const [slug, [correct, values]] of Object.entries(choices)) {
      for (const lang of ['en','ta']) {
        await page.goto(app.base + '/exam-papers/?view=chapters&question=tn-g10-' + slug + '&lang=' + lang);
        await page.locator('#epReveal').click();
        const rows = await page.locator('.ep-options li').evaluateAll(nodes => nodes.map(node =>
          node.querySelector('annotation')?.textContent || node.textContent.replace(/^\([^)]+\)\s*/, '')));
        assert.deepEqual(rows.map(norm), (values[lang] || values).map(norm), slug + ' ' + lang);
        const key = (lang === 'en' ? ['a','b','c','d'] : ['அ','ஆ','இ','ஈ'])[correct];
        assert.ok((await page.locator('.ep-final h3').innerText()).endsWith('('+key+')'), slug);
        assert.ok((await page.locator('#epSolution ol li').first().innerText()).length > 10);
        assert.equal(await page.locator('#epSolution [data-math-error]').count(), 0);
      }
    }
    console.log('Passed 72 printed choices and 18 revealed answer keys across 9 English/Tamil questions.');
  } finally { await browser.close(); await app.close(); }
})().catch(error => {console.error(error); process.exitCode = 1;});
