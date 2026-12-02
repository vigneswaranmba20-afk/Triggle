'use strict';
// Read the source ledgers, enter each chapter from its URL and use the real Next
// controls to check every original/alternative without repeatedly fetching the bank.
// Usage: node walk-exam-routes.cjs OUTPUT.json [https://host/site/exam-papers/]
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const { chromium } = require('playwright');
const { server, launchOptions } = require('../../../../site/tools/dashboard_test_support.cjs');
const root = path.resolve(__dirname, '../../../..');
const old = require('../../v0-6/canonical-exam-dataset-g10-v0-6.json').records;
const additional = require('../2022-23/inventory.json').questions;
const ordered = [...additional, ...old.map(q => ({id:q.exam_question_id, year:q.examination_year,
  marks:q.marks, chapter:q.chapter, number:q.question_number, pdfPage:q.source_pdf_page}))].sort((a,b) =>
    a.marks-b.marks || b.year-a.year || a.number.localeCompare(b.number,'en',{numeric:true}));
const manifest = require('../../../../site/exam-papers/manifest.json');
const index = require('../../../../site/exam-papers/intelligence.json');
const prompts = require('../../../../site/exam-papers/questions.json');

async function run() {
  const [, , out, deployment] = process.argv;
  assert(out,'Supply an output file');
  const srv = deployment ? null : await server(root);
  const url = deployment || srv.base+'/site/exam-papers/';
  const browser = await chromium.launch(launchOptions());
  const report = {target: deployment || 'local checkout', browser:browser.version(), checkedAt:new Date().toISOString(),
    originalNumberedAndOrRecords:ordered.length, results:[], errors:[]};
  try {
    await Promise.all(['en','ta'].map(async lang => {
      const context = await browser.newContext({viewport:{width:360,height:800}});
      const page = await context.newPage();
      page.on('pageerror',err=>report.errors.push({lang,error:err.message}));
      try {
        for(const {id:chapter} of index.chapters) {
          const rows = ordered.filter(q=>q.chapter===chapter);
          await page.goto(url+'?'+new URLSearchParams({lang,view:'chapters',chapter}));
          const cards = page.locator('a[data-exam-id^="tn-g10-"]');
          await cards.first().waitFor();
          assert.deepEqual(await cards.evaluateAll(els=>els.map(el=>el.dataset.examId)),rows.map(q=>q.id));
          await cards.first().click();
          for(const [i,q] of rows.entries()) {
            const obs = await page.evaluate(() => {
              const reader=document.querySelector('[data-question-id]');
              const status=document.querySelector('#epReveal');
              return {
                id:reader?.dataset.questionId || '',
                lang:document.documentElement.lang,
                source:document.querySelector('.ep-source a')?.href,
                hasAnswer:Boolean(status),
                prompt:reader?.querySelector('.ep-prompt')?.textContent || '',
                homeVisible:document.querySelector('#epHomeLabel')?.getBoundingClientRect().width>0,
              };
            });
            const paper = manifest.papers.find(p=>p.year===q.year);
            const solution = index.solutions[q.id];
            const problems = [];
            if(obs.id!==q.id || obs.lang!==lang) problems.push('Reader ID/language mismatch');
            if(obs.source!==paper.officialSource.pdfUrl+'#page='+q.pdfPage) problems.push('Source page mismatch');
            if(!obs.homeVisible) problems.push('Home label hidden');
            if(Boolean(solution)!==obs.hasAnswer) problems.push('Disclosure availability mismatch');
            if(prompts[q.id] && !obs.prompt) problems.push('Missing prompt');
            if(solution && obs.hasAnswer){
              await page.locator('#epReveal').click();
              const displayed = await page.locator('#epSolution').evaluate(el=>({
                steps:[...el.querySelectorAll('ol li')].map(li=>li.textContent),
                answer:el.querySelector('.ep-final')?.textContent,
                errors:el.querySelectorAll('[data-math-error]').length,
                open:!el.hidden,
              }));
              if(!displayed.open || !displayed.answer || displayed.errors ||
                displayed.steps.length!==solution.steps.length || solution.steps.some((s,n)=>!displayed.steps[n]?.includes(s.text[lang]))) {
                problems.push('Worked explanation, mathematical rendering or final answer mismatch');
              }
            }
            report.results.push([q.id,lang,obs.hasAnswer?'worked':obs.prompt?'question':'source',problems.length?'fail':'pass']);
            for(const error of problems) report.errors.push({id:q.id,lang,error});
            if(i+1<rows.length) await page.locator('a[rel="next"]').first().click();
          }
        }
      } finally { await context.close(); }
    }));
    assert.equal(report.results.length,ordered.length*2);
  } catch(e) {report.errors.push({error:e.message});}
  finally {
    await browser.close();
    if(srv) await srv.close();
    report.results.sort(([a, l],[b,m])=>a.localeCompare(b)||l.localeCompare(m));
    await fs.writeFile(out, JSON.stringify(report,null,2)+'\n');
    console.log(report.results.length+' route/locale observations, '+report.errors.length+' errors');
    assert.deepEqual(report.errors,[]);
  }
}
run().catch(e=>{console.error(e);process.exitCode=1;});
