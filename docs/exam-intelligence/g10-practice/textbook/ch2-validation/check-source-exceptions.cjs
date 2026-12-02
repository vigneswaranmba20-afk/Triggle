'use strict';

const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {server, launchOptions} = require('../../../../../site/tools/dashboard_test_support.cjs');

const cases = [
  {id: 'c10-2-ex2-10-q1', lang: 'ta', question: 'தனித்த மிகை முழுக்கள்', reason: '6=3×2+0', answer: '0≤r<b'},
  {id: 'c10-2-unit-q4', lang: 'en', question: 'for any integer', reason: 'q = 0', answer: '26'},
  {id: 'c10-2-unit-q7', lang: 'ta', question: 'பொது வித்தியாசத்திற்குச் சமமாக உள்ளது என நிறுவுக', reason: 'd=1', answer: 'd=5'},
  {id: 'c10-2-unit-q7', lang: 'en', question: 'any two corresponding terms', reason: 'n = 21', answer: '5'}
];

(async () => {
  const app = await server();
  const browser = await chromium.launch(launchOptions());
  try {
    const page = await browser.newPage();
    for (const item of cases) {
      await page.goto(app.base + '/index.html?class=10&question=' + item.id);
      await page.locator(item.lang === 'ta' ? '#langTa' : '#langEn').click();
      for (const [selector, expected] of [
        ['#questionText', item.question], ['#stepsList', item.reason], ['#answerText', item.answer]
      ]) {
        assert.ok((await page.locator(selector).innerText()).includes(expected), item.id + ' ' + item.lang + ' ' + selector);
      }
      assert.equal(await page.locator('.katex-error').count(), 0);
    }
    console.log('Passed the four source-wording and counterexample routes.');
  } finally {
    await browser.close();
    await app.close();
  }
})().catch(error => {console.error(error); process.exitCode = 1;});
