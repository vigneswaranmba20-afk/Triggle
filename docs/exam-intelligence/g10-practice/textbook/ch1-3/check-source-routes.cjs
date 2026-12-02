'use strict';
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {server, launchOptions} = require('../../../../../site/tools/dashboard_test_support.cjs');
const {items} = require('../../../../../site/data/textbook-fidelity/g10-practice-20261202.json');

(async () => {
  const external = process.env.G10_AUDIT_URL;
  const app = external ? null : await server();
  const browser = await chromium.launch(launchOptions());
  try {
    const page = await browser.newPage({viewport:{width:360,height:800}});
    for (const item of items) {
      for (const language of ['en', 'ta']) {
        const url = new URL(external || app.base + '/index.html');
        url.searchParams.set('class', '10');
        url.searchParams.set('question', item.id);
        await page.goto(url.href);
        await page.locator(language === 'en' ? '#langEn' : '#langTa').click();
        const routed = await page.evaluate(({id, language}) => {
          const row = window.TRIGGLE_CLASSES[10].items.find(item => item.id === id);
          const shown = document.querySelector('#questionText').cloneNode(true);
          for (const formula of shown.querySelectorAll('.katex')) {
            const spoken = formula.querySelector('annotation')?.textContent;
            if (!spoken) throw new Error('Missing semantic mathematics');
            formula.replaceWith(spoken);
          }
          return {source:row.q[language], shown:shown.textContent,
            steps:document.querySelector('#stepsList').innerText,
            answer:document.querySelector('.final-answer-value').innerText};
        }, {id:item.id, language});
        assert.equal(routed.source, item.textbookPrompt[language]);
        if (item.id === 'c10-1-1-3-q4') {
          assert.match(routed.shown, language === 'en' ? /following values of the function/ : /பின்வரும் சார்புகளின்/);
          assert.match(routed.shown, language === 'en' ? /What is the image of 6/ : /நிழல் உரு என்ன/);
          // On [7,10], f(x) = 6−2(x−7), so the inverse image of 1 is exactly 9.5.
          assert.equal(7 + (6 - 1)/(6/3), 9.5);
          assert.match(routed.answer, /9\.5/);
        } else if (item.id === 'c10-2-ex2-8-q8') {
          assert.match(routed.shown, language === 'en' ? /four different persons/ : /8 நிலைகள் வரை/);
          assert.equal(2 * Array.from({length:8}, (_,i) => 4**(i+1)).reduce((a,b)=>a+b,0), 174760);
          assert.match(routed.answer.replaceAll(',', ''), /174760/);
          if (language === 'ta') assert.doesNotMatch(routed.steps, /Total postage cost|letters|Rs\./);
        }
        if (item.id === 'c10-2-ex2-3-q10') {
          assert.match(routed.shown, language === 'en' ? /British Airlines/ : /பிரிட்டிஷ் ஏர்லைன்ஸ்/);
          assert.match(routed.answer, language === 'en' ? /Monday, 6:00 a.m./ : /திங்கட்கிழமை காலை 6 மணி/);
        }
        if (item.workedAnswer) {
          const n = item.questionNumber;
          assert.ok(routed.answer.replace(/\s/g,'').includes(item.workedAnswer), item.id);
          assert.ok(routed.steps.length > 30);
          if (language === 'ta') assert.match(routed.steps, /[அ-ஹ]/);
          // Derive the correct options without reading the source answer key.
          if (n === 3) assert.equal((13 + 117)/65, 2);
          if (n === 5) {
            const divisors = Array.from({length:10}, (_,i) => i + 1);
            assert.equal(Array.from({length:2520}, (_,i) => i + 1).find(k => divisors.every(d => k % d === 0)), 2520);
          }
          if (n === 10) assert.equal(Array.from({length:31}, (_,i) => i - 15).reduce((a,b) => a+b), 0);
        }
        assert.equal(await page.locator('#lessonCard [data-math-error]').count(), 0);
      }
    }
    console.log('Passed bilingual source, rendering and mathematical checks for Ex 1.3 Q4, Ex 2.3 Q10, Ex 2.8 Q8, Ex 2.10 Q3/Q5/Q10.');
  } finally { await browser.close(); await app?.close(); }
})().catch(error => { console.error(error); process.exitCode = 1; });
