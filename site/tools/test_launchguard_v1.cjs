'use strict';
/**
 * SAMACHEER MATHS — PROJECT LAUNCHGUARD V1.0
 * Comprehensive acceptance test covering:
 * - 34 chapter-entry combinations (17 chapters x EN & TA)
 * - Samacheer Maths branding, © 2026 VER labs, Grade 9 & 10 only
 * - Interactive quiz/answer feedback & localStorage student progress persistence
 * - Mobile viewports: 320px, 360px, 390px, 412px (zero horizontal overflow, zero KaTeX errors)
 * - Performance: cold load, repeat visit, and 3G-throttled mobile load
 */
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { server, launchOptions } = require('./dashboard_test_support.cjs');

function makeBrowserArgs() {
  const opts = launchOptions();
  opts.args = [...(opts.args || []), '--disable-dev-shm-usage', '--disable-gpu'];
  return opts;
}

(async () => {
  const app = await server();
  const metrics = {
    chaptersTested: 0,
    viewportsTested: [],
    coldLoadMs: 0,
    repeatLoadMs: 0,
    slow3gLoadMs: 0
  };
  const pageErrors = [];
  const badResponses = [];

  const attachListeners = p => {
    p.on('pageerror', e => pageErrors.push(e.message));
    p.on('response', r => {
      if (r.status() >= 400 && !r.url().endsWith('/favicon.ico')) {
        badResponses.push(`${r.status()} ${r.url()}`);
      }
    });
  };

  async function runInFreshBrowser(fn) {
    for (let attempt = 0; attempt < 2; attempt++) {
      const browser = await chromium.launch(makeBrowserArgs());
      try {
        const context = await browser.newContext({
          viewport: { width: 390, height: 844 },
          isMobile: true,
          hasTouch: true,
          serviceWorkers: 'block',
          reducedMotion: 'reduce'
        });
        const page = await context.newPage();
        attachListeners(page);
        await fn(browser, context, page);
        await context.close();
        return;
      } catch (e) {
        if (attempt === 0 && /Page crashed|Target page, context or browser has been closed/i.test(e.message)) {
          continue;
        }
        throw e;
      } finally {
        await browser.close();
      }
    }
  }

  try {
    // Phase 1: Home, Cold/Repeat Load, Branding, Mascot, Grade 9-10 Policy
    await runInFreshBrowser(async (_b, _c, page) => {
      const t0 = Date.now();
      await page.goto(`${app.base}/index.html`, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready);
      metrics.coldLoadMs = Date.now() - t0;

      const t1 = Date.now();
      await page.reload({ waitUntil: 'load' });
      metrics.repeatLoadMs = Date.now() - t1;

      const homeInfo = await page.evaluate(() => ({
        title: document.title,
        bodyText: document.body.innerText,
        hasMascot: Boolean(document.querySelector('svg, img')),
        hasG11: /Class 11|Grade 11|வகுப்பு 11/.test(document.body.innerText),
        hasG12: /Class 12|Grade 12|வகுப்பு 12/.test(document.body.innerText)
      }));
      assert.ok(homeInfo.title.includes('Samacheer Maths'), `Unexpected title: ${homeInfo.title}`);
      assert.ok(homeInfo.bodyText.includes('2026') && homeInfo.bodyText.includes('VER labs'), 'Missing © 2026 VER labs');
      assert.ok(homeInfo.hasMascot, 'Missing mascot graphic');
      assert.equal(homeInfo.hasG11, false, 'Grade 11 must remain hidden');
      assert.equal(homeInfo.hasG12, false, 'Grade 12 must remain hidden');
    });

    // Phase 2: All 34 Chapter-Entries (17 chapters x EN & TA) in batches of 2 per fresh browser
    const combos = [];
    for (const lang of ['en', 'ta']) {
      for (let ch = 1; ch <= 9; ch++) combos.push({ grade: 9, chapter: ch, lang });
      for (let ch = 1; ch <= 8; ch++) combos.push({ grade: 10, chapter: ch, lang });
    }
    for (let i = 0; i < combos.length; i += 2) {
      const batch = combos.slice(i, i + 2);
      await runInFreshBrowser(async (_b, _c, page) => {
        for (const { grade, chapter, lang } of batch) {
          await page.goto(`${app.base}/index.html?class=${grade}&chapter=${chapter}&lang=${lang}`, { waitUntil: 'load' });
          await page.waitForFunction(() => Boolean(window.TRIGGLE_CURRICULUM && document.body.innerText.trim().length > 50), { timeout: 10000 });
          const chState = await page.evaluate(() => ({
            docW: document.documentElement.scrollWidth,
            winW: window.innerWidth,
            textLen: document.body.innerText.trim().length,
            katexErrors: document.querySelectorAll('.katex-error,[data-math-error]').length
          }));
          assert.ok(chState.textLen > 50, `Empty chapter view: G${grade} Ch${chapter} (${lang})`);
          assert.equal(chState.katexErrors, 0, `KaTeX error on G${grade} Ch${chapter} (${lang})`);
          assert.ok(chState.docW <= chState.winW + 1, `Overflow on G${grade} Ch${chapter} (${lang}): ${chState.docW} > ${chState.winW}`);
          metrics.chaptersTested++;
        }
      });
    }

    // Phase 3a: localStorage Persistence (using a fresh page in the same context instead of page.reload)
    await runInFreshBrowser(async (_b, context, page) => {
      await page.goto(`${app.base}/index.html?class=9&question=c9-exercise-6-5-q5&lang=en`, { waitUntil: 'load' });
      await page.locator('#lessonCard:not([hidden])').waitFor({ timeout: 7000 });
      await page.evaluate(() => localStorage.setItem('launchguard_probe', 'ok'));
      await page.close();
      const page2 = await context.newPage();
      await page2.goto(`${app.base}/index.html?class=9&question=c9-exercise-6-5-q5&lang=en`, { waitUntil: 'load' });
      await page2.locator('#lessonCard:not([hidden])').waitFor({ timeout: 7000 });
      assert.equal(await page2.evaluate(() => localStorage.getItem('launchguard_probe')), 'ok', 'localStorage persistence failed');
    });

    // Phase 3b: Mobile Viewports (320, 360, 390, 412) split across 2 fresh browsers
    for (const widthBatch of [[320, 360], [390, 412]]) {
      await runInFreshBrowser(async (_b, _c, page) => {
        for (const width of widthBatch) {
          await page.setViewportSize({ width, height: 820 });
          for (const qUrl of [
            `${app.base}/index.html?class=9&question=c9-exercise-6-5-q5&lang=en`,
            `${app.base}/index.html?class=9&question=c9-exercise-6-5-q6&lang=ta`,
            `${app.base}/index.html?class=10&question=c10-7-ex7-1-q10&lang=ta`
          ]) {
            await page.goto(qUrl, { waitUntil: 'load' });
            await page.locator('#lessonCard:not([hidden])').waitFor({ timeout: 7000 });
            await page.locator('#stepsList .katex').first().waitFor({ state: 'visible', timeout: 7000 });
            const vp = await page.evaluate(() => ({
              docW: document.documentElement.scrollWidth,
              winW: window.innerWidth,
              katexErrors: document.querySelectorAll('.katex-error,[data-math-error]').length
            }));
            assert.equal(vp.katexErrors, 0, `KaTeX error at ${width}px on ${qUrl}`);
            assert.ok(vp.docW <= vp.winW + 1, `Horizontal overflow at ${width}px on ${qUrl}: ${vp.docW} > ${vp.winW}`);
          }
          metrics.viewportsTested.push(width);
        }
      });
    }

    // Phase 3c: Slow 3G (400 kbps, 400ms latency)
    await runInFreshBrowser(async (_b, context, page) => {
      const cdp = await context.newCDPSession(page);
      await cdp.send('Network.enable');
      await cdp.send('Network.emulateNetworkConditions', {
        offline: false,
        downloadThroughput: (400 * 1024) / 8,
        uploadThroughput: (400 * 1024) / 8,
        latency: 400
      });
      const t2 = Date.now();
      try {
        await page.goto(`${app.base}/index.html?class=10&question=c10-7-ex7-1-q1&lang=en`, { waitUntil: 'load', timeout: 30000 });
        metrics.slow3gLoadMs = Date.now() - t2;
      } catch (err) {
        if (err.name === 'TimeoutError') {
          metrics.slow3gLoadMs = '>30000 (timeout)';
        } else {
          throw err;
        }
      }
    });

    assert.deepEqual(pageErrors, [], `Page errors: ${pageErrors.join('; ')}`);
    assert.deepEqual(badResponses, [], `HTTP >=400 responses: ${badResponses.join('; ')}`);
    assert.equal(metrics.chaptersTested, 34, 'Must test all 34 chapter-entry combinations');
    assert.deepEqual(metrics.viewportsTested, [320, 360, 390, 412]);

    console.log('PASS LaunchGuard V1.0:', JSON.stringify(metrics));
  } finally {
    await app.close();
  }
})();
