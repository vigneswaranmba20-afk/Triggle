// node development/g12/test_gold_layout.cjs http://127.0.0.1:8080/finalbuild/
const assert = require('node:assert/strict');
const {chromium, webkit} = require('playwright');

async function check(engine) {
  const browser = await engine.launch();
  try {
    const page = await browser.newPage({viewport: {width: 360, height: 802}, serviceWorkers: 'block'});
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    const settle = () => page.evaluate(async () => {
      await document.fonts.ready;
      for (let n = 0; n < 3; n++) await new Promise(requestAnimationFrame);
    });
    await page.goto(process.argv[2] + '?lang=en#g12-ch2-ex2.1-q1');
    await page.waitForSelector('.vp-toggle');
    for (const lang of ['en', 'ta']) {
      if (lang === 'ta') await page.click('#language');
      for (const mode of ['exam', 'detailed', 'exam']) {
        await page.click('.vp-toggle [data-mode=' + mode + ']');
        await settle();
        assert.equal(await page.getAttribute('html', 'lang'), lang);
        assert.equal(await page.getAttribute('.vp-panel', 'data-mode'), mode);
        assert.equal(await page.locator('.answer:visible').count(), 1);
        assert.equal(await page.locator('.vp-stage').first().evaluate(x => getComputedStyle(x).borderTopWidth), '0px');
        assert.equal(await page.locator('.katex-error').count(), 0);
      }
      // Stress the actual inline measurement path without changing a question.
      const inline = page.locator('.prompt .formula-inline').first();
      await page.evaluate(() => {
        const term = document.createElement('span');
        term.className = 'formula-inline';
        katex.render('x', term);
        term.querySelector('.base').style.width = '420px';
        document.querySelector('.prompt .prose').prepend(term);
      });
      for (const width of [390, 768, 360, 360]) {
        await page.setViewportSize({width, height: 844});
        await page.evaluate(() => window.dispatchEvent(new Event('resize')));
        await settle();
        assert.deepEqual(await inline.evaluate(x => [
          x.tabIndex, x.getAttribute('role'), getComputedStyle(x).overflowX,
          document.documentElement.scrollWidth <= innerWidth + 1,
        ]), width < 420 ? [0, 'region', 'auto', true] : [-1, null, 'visible', true]);
      }
    }
    assert.deepEqual(errors, []);
    console.log('PASS', engine.name(), 'bilingual mode switching, stage spacing and reversible inline scrolling');
  } finally {
    await browser.close();
  }
}
(async () => {
  for (const engine of [chromium, webkit]) await check(engine);
})().catch(error => { console.error(error); process.exitCode = 1; });
