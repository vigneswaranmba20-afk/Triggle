'use strict';

// Exercise the real concept cards, answer feedback and exercise links in both languages.
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const { server, launchOptions } = require('../../../../../site/tools/dashboard_test_support.cjs');
const expected = require('node:fs').readFileSync(path.join(__dirname, '../concept-routes.jsonl'), 'utf8').trim()
  .split('\n').map(line => JSON.parse(line));
const sectionCount = [10, 11, 9, 6, 6, 3, 5, 6]; // 2025 English/Tamil Contents, PDF pages 5–6.
(async () => {
  const app = process.env.G10_AUDIT_URL ? null : await server();
  const browser = await chromium.launch(launchOptions());
  try {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 }, serviceWorkers: 'block' });
    const errors = new Set();
    page.on('pageerror', e => errors.add(e.message));
    const url = process.env.G10_AUDIT_URL || app.base + '/index.html';
    const rows = [];
    for (const lang of ['en','ta']) {
      await page.goto(url + '?class=10&chapter=g10-ch1&section=concepts&concept=0&lang=' + lang);
      await page.locator('#chapterOverview [data-panel] h4').waitFor();
      for (const { chapter, index, id } of expected.filter(row => row.lang === lang)) {
        rows.push(await page.evaluate(({ chapter, index, id, lang }) => {
          const route = '?class=10&chapter=g10-ch' + chapter + '&section=concepts&concept=' + index + '&lang=' + lang;
          function enter() {
            history.replaceState(null, '', route);
            dispatchEvent(new PopStateEvent('popstate'));
            return document.querySelector('#chapterOverview [data-panel]');
          }
          const stage = chapter === 1 ? window.TRIGGLE_RELATIONS_LESSONS[index] : window['TRIGGLE_G10_CH'+chapter+'_PATH'].stages[index];
          const text = element => element?.textContent.trim() || '';
          const panel = enter();
          const first = chapter === 1;
          const choiceSelector = first ? '.g9-investigation-check .sp2-answers button' : '[data-answers] button';
          const choices = panel.querySelectorAll(choiceSelector);
          const correct = first ? stage.check.options.findIndex(option => option.correct) : stage.correct;
          const links = [stage.exercise, stage.practiceId, stage.secondaryPracticeId, stage.tertiaryPracticeId].filter(Boolean);
          const sourceSections = [...new Set([...stage.section.matchAll(/\d+\.\d+/g)].map(m=>m[0]))];
          const issues = [];
          if (!text(panel.querySelector('h4')).includes(stage.title[lang])) issues.push('wrong-heading');
          if (!text(panel).includes(stage[ first ? 'intro' : 'question' ][lang].slice(0,18)) && !first) {
            // Mathematical typesetting can split words across DOM elements.
            if (!panel.querySelector('.sp2-recall p')?.textContent.trim()) issues.push('missing-question');
          }
          if (panel.querySelector('.katex-error,[data-math-error="true"]')) issues.push('math-render');
          if (choices.length < 2 || !choices[correct]) issues.push('missing-check');
          else {
            choices[correct].click();
            const feedback = text(panel.querySelector(first ? '.g9-investigation-check [role=status]' : '[data-feedback]'));
            if (!feedback || (lang === 'ta' && !/\p{Script=Tamil}/u.test(feedback))) issues.push('feedback');
          }
          let opened = 0;
          for (const [i, expectedId] of links.entries()) {
            const button = enter().querySelectorAll('.g10ch2-practice-link')[i];
            button?.click();
            if (new URL(location.href).searchParams.get('question') === expectedId &&
                !document.querySelector('#lessonCard').hidden) opened++;
            else issues.push('link:' + expectedId);
          }
          return {chapter, index, id, lang, sourceSections, opened, expectedLinks:links.length, issues};
        }, { chapter, index, id, lang }));
      }
    }
    const chapters = sectionCount.map((count,i) => {
      const stages = rows.filter(r => r.chapter === i+1 && r.lang === 'en');
      const sections = Array.from({length:count},(_,j)=>(i+1)+'.'+(j+1));
      return {chapter:i+1,stages:stages.length,sections:sections.map(section=>({
        section, stages:stages.filter(r=>r.sourceSections.includes(section)).map(r=>r.id)}))};
    });
    const failures = rows.filter(r=>r.issues.length);
    const report = {source:'2025 Grade 10 textbook Contents in each medium, PDF pages 5–6; runtime stage section fields',origin:process.env.G10_AUDIT_URL || 'local',
      scope:'Source section labels and all rendered concept routes, correct-choice feedback and linked exercise destinations. Subsection-level syllabus and Tamil semantic review are separate.',
      routes:rows.length, links:rows.reduce((n,r)=>n+r.opened,0), chapters, failures, errors:[...errors]};
    fs.writeFileSync(path.join(process.env.G10_AUDIT_DIR || __dirname,'coverage.json'),JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify({routes:report.routes,links:report.links,failures:failures.length,errors:[...errors]}));
    if (failures.length || errors.size) process.exitCode=1;
  } finally { await browser.close(); await app?.close(); }
})().catch(e => {console.error(e); process.exitCode=1;});
