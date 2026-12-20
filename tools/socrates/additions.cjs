'use strict';
const {viewportHeight} = require('../mobile-viewports.cjs');
// Check the new material on its actual Concepts route, independently of the
// revision reader. Use the authored content as the expected text and TeX.
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const rows = require('../../docs/socrates/coverage.json');
const root = process.env.SITE || 'http://localhost:3211/site/';

async function test(browser, row, ideas) {
  const {grade, route} = row;
  const page = await browser.newPage({viewport:{width:360,height:802}});
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  try {
    for (const lang of ['en','ta']) {
      const first = ideas[0].id;
      const url = grade === 12
        ? 'g12-preview/?lang='+lang+'&idea='+first+route
        : route+'&lang='+lang+'#idea-'+first;
      await page.goto(root+url);
      const section = page.locator('#idea-'+first);
      await section.waitFor();
      await page.evaluate(() => document.fonts.ready);
      for (const item of ideas) {
        const id = '#idea-'+item.id;
        const body = page.locator(id);
        assert(await body.isVisible(), url+id);
        assert.equal(await body.locator('strong').first().textContent(), item.title[lang]);
        const prose = await body.locator('p').evaluate(p => {
          const copy = p.cloneNode(true);
          for (const span of copy.querySelectorAll(':scope > span')) {
            span.replaceWith('«'+span.querySelector('annotation').textContent+'»');
          }
          return copy.textContent;
        });
        assert.equal(prose, item.text[lang]);
        if (item.tex) {
          const math = body.locator(':scope > .study-equation');
          assert.equal(await math.locator('annotation').textContent(), item.tex);
          assert.equal(await math.getAttribute('tabindex'), '0');
        }
      }
      for (const width of [360,390,412]) {
        await page.setViewportSize({width,height:viewportHeight(width)});
        assert(await page.evaluate(() => !document.querySelector('.katex-error,.math-fallback')
          && document.documentElement.scrollWidth <= innerWidth + 1), url+' '+width);
      }
      await page.locator('.study-tabs button').last().click();
      assert(await section.isHidden(), url);
      await page.locator('.study-tabs button').first().click();
      assert(await section.isVisible(), url);
      assert.deepEqual(errors, [], url);
    }
  } finally {
    await page.close();
  }
}

(async () => {
  const browser = await chromium.launch();
  let count = 0, routes = 0;
  try {
    for (const row of rows.slice().sort((a,b) => b.grade - a.grade)) {
      const folder = row.grade === 12 ? 'development/g12' : 'site';
      const chapter = require('../../'+folder+'/revision/g'+row.grade+'-ch'+row.chapter+'.json');
      const topic = chapter.topics.find(t => t.id === row.id);
      const ideas = topic.ideas?.filter(i => i.supplement);
      if (!ideas?.length) continue;
      await test(browser, row, ideas);
      count += ideas.length;
      routes++;
      console.log('PASS',row.id,ideas.length);
    }
    assert.equal(count,168);
    console.log('PASS',count,'additions on',routes,'routes in both languages');
  } finally {
    await browser.close();
  }
})().catch(e => { console.error(e); process.exitCode=1; });
