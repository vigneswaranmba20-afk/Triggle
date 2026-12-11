#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');

const SITE_DIR = path.resolve(__dirname, '..');
const EXPECTED_COUNTS = {
  1: 35,
  2: 31,
  3: 57,
  4: 15,
  5: 21,
  6: 16,
  7: 15,
  8: 18,
  9: 5,
};

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
  '.ttf': 'font/ttf',
  '.webmanifest': 'application/manifest+json',
};

function startServer() {
  const server = http.createServer((req, res) => {
    const cleanUrl = (req.url || '/').split('?')[0];
    const relPath = cleanUrl === '/' ? 'index.html' : cleanUrl.replace(/^\/+/, '');
    const filePath = path.join(SITE_DIR, relPath);
    if (!filePath.startsWith(SITE_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      res.writeHead(404);
      res.end('Not found');
      return;
    }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  });
  return new Promise((resolve) => {
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

(async () => {
  const { server, baseUrl } = await startServer();
  const defaultExe = chromium.executablePath();
  const fallbackExe = '/opt/ms-playwright/chromium-1255/chrome-linux64/chrome';
  const executablePath = process.env.CHROMIUM_PATH || (fs.existsSync(defaultExe) ? defaultExe : (fs.existsSync(fallbackExe) ? fallbackExe : undefined));
  const browser = await chromium.launch({ headless: true, executablePath });
  const errors = [];

  try {
    const context = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await context.newPage();
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    // 1. Verify all 9 Grade 9 chapters: hub order + worked example counts
    for (let ch = 1; ch <= 9; ch++) {
      await page.goto(`${baseUrl}/index.html?class=9&chapter=g9-ch${ch}`, { waitUntil: 'domcontentloaded' });
      const sectionOrder = await page.evaluate(() => {
        return Array.from(
          document.querySelectorAll('#chapterOverview [data-hub-section="concepts"], #chapterOverview [data-hub-section="examples"], #chapterOverview .hub-exercise-heading, #chapterOverview [data-hub-section="quizzes"]')
        ).map((el) => el.dataset.hubSection || 'exercises');
      });
      const idxConcepts = sectionOrder.indexOf('concepts');
      const idxExamples = sectionOrder.indexOf('examples');
      const idxExercises = sectionOrder.indexOf('exercises');
      assert.ok(idxConcepts !== -1 && idxExamples !== -1 && idxExercises !== -1, `Ch ${ch} missing hub sections: ${sectionOrder}`);
      assert.ok(idxConcepts < idxExamples && idxExamples < idxExercises, `Ch ${ch} hub order wrong: ${sectionOrder}`);

      await page.goto(`${baseUrl}/index.html?class=9&chapter=g9-ch${ch}&section=examples`, { waitUntil: 'domcontentloaded' });
      const listedCount = await page.locator('#chapterOverview .hub-question').count();
      assert.equal(listedCount, EXPECTED_COUNTS[ch], `Ch ${ch} listed worked examples count`);
    }

    // 2. Verify representative worked examples (KaTeX, SVG figures, coordinate plots, EN/TA toggle, Next/Prev)
    const samples = [
      { id: 'c9-1-example-1-1', expectSvg: false },
      { id: 'c9-1-example-1-25', expectSvg: true },
      { id: 'c9-2-example-2-15', expectSvg: false },
      { id: 'c9-3-example-3-44', expectSvg: true },
      { id: 'c9-4-example-4-6', expectSvg: true },
      { id: 'c9-4-example-4-7', expectSvg: true },
      { id: 'c9-5-example-5-17', expectSvg: true },
      { id: 'c9-6-example-6-1', expectSvg: true },
      { id: 'c9-7-example-7-4', expectSvg: true },
      { id: 'c9-7-example-7-5', expectSvg: false },
      { id: 'c9-7-example-7-12', expectSvg: true },
      { id: 'c9-8-example-8-12', expectSvg: false },
      { id: 'c9-9-example-9-3', expectSvg: false },
    ];

    for (const sample of samples) {
      await page.goto(`${baseUrl}/index.html?class=9&question=${sample.id}`, { waitUntil: 'domcontentloaded' });
      const modes = page.locator('.vp-toggle');
      const upgraded = await modes.isVisible();
      if (upgraded) {
        await page.locator('#stepsList .final-answer-value').waitFor();
        assert.equal(await modes.locator('[data-mode=exam]').textContent(), 'Exam Mode');
        await modes.locator('[data-mode=detailed]').click();
        assert.ok(await page.locator('#stepsList [data-solution-stage=plan]').isVisible());
      } else {
        await page.locator('#answerBox').waitFor({ state: 'visible' });
        assert.equal(await page.locator('#solutionHeading').textContent(), 'Quick Solution');
        assert.equal(await page.locator('#workedExampleDeep').getAttribute('open'), null);
        await page.locator('#workedExampleDeepLabel').click();
        assert.ok(await page.locator('#workedExampleDeepSteps .worked-step').first().isVisible());
      }
      assert.ok(await page.locator('#questionTopNav').isVisible());
      assert.ok(await page.locator('#questionNavDock').isVisible());
      const enCheck = await page.evaluate(() => {
        const katexCount = document.querySelectorAll('.katex').length;
        const fallbackCount = document.querySelectorAll('.math-fallback').length;
        const svgCount = document.querySelectorAll('#inlineFigure svg, #diagramContent svg, #stepsList .g10-solution-figure svg').length;
        const qText = document.querySelector('#questionText')?.textContent?.trim() || '';
        const ansText = document.querySelector('#stepsList .final-answer-value, #answerBox:not([hidden])')?.textContent?.trim() || '';
        return { katexCount, fallbackCount, svgCount, qText, ansText };
      });
      assert.ok(enCheck.katexCount >= 2, `${sample.id} EN should render KaTeX (got ${enCheck.katexCount})`);
      assert.equal(enCheck.fallbackCount, 0, `${sample.id} EN should have 0 .math-fallback`);
      assert.ok(enCheck.qText.length > 10 && enCheck.ansText.length > 0, `${sample.id} EN question & answer`);
      if (sample.expectSvg) {
        assert.ok(enCheck.svgCount >= 1, `${sample.id} should render SVG figure/plot`);
        if (sample.id === 'c9-4-example-4-7') {
          assert.equal(enCheck.svgCount, 4, 'Example 4.7 has four distinct source figures');
        }
        const expander = page.locator('#inlineFigureOpen:visible, #stepsList .g10-solution-expand:visible').first();
        await expander.click();
        await page.locator('#figureDialog').waitFor({ state: 'visible' });
        await page.keyboard.press('Escape');
        await page.locator('#figureDialog').waitFor({ state: 'hidden' });
        await page.waitForFunction(() => document.activeElement?.matches('#inlineFigureOpen, .g10-solution-expand'));
      }

      // Toggle to Tamil
      await page.click('#langTa');
      await page.waitForTimeout(100);
      const taCheck = await page.evaluate(() => {
        const katexCount = document.querySelectorAll('.katex').length;
        const fallbackCount = document.querySelectorAll('.math-fallback').length;
        const qText = document.querySelector('#questionText')?.textContent?.trim() || '';
        const hasTamil = /[\u0B80-\u0BFF]/.test(qText);
        return { katexCount, fallbackCount, hasTamil };
      });
      if (upgraded) {
        const detailed = modes.locator('[data-mode=detailed]');
        assert.equal(await detailed.textContent(), 'விரிவான முறை');
        assert.equal(await detailed.getAttribute('aria-pressed'), 'true');
      } else {
        assert.equal(await page.locator('#solutionHeading').textContent(), 'சுருக்கமான தீர்வு');
        assert.equal(await page.locator('#workedExampleDeep').getAttribute('open'), '');
      }
      assert.ok(taCheck.hasTamil, `${sample.id} TA should display Tamil text`);
      assert.ok(taCheck.katexCount >= 2, `${sample.id} TA should render KaTeX`);
      assert.equal(taCheck.fallbackCount, 0, `${sample.id} TA should have 0 .math-fallback`);
      await page.click('#langEn');
      await page.waitForTimeout(50);
    }

    // 3. Verify Next / Previous navigation within Worked Examples
    await page.goto(`${baseUrl}/index.html?class=9&question=c9-1-example-1-1`, { waitUntil: 'domcontentloaded' });
    await page.click('#questionTopNext');
    await page.waitForTimeout(100);
    assert.ok(page.url().includes('c9-1-example-1-2'), `Next should navigate to c9-1-example-1-2, got ${page.url()}`);
    await page.click('#previous');
    await page.waitForTimeout(100);
    assert.ok(page.url().includes('c9-1-example-1-1'), `Prev should navigate back to c9-1-example-1-1, got ${page.url()}`);
    await page.locator('#exerciseIndexLink').click();
    await page.waitForURL(url => url.searchParams.get('section') === 'examples');
    assert.equal(await page.locator('#chapterOverview .hub-question').count(), EXPECTED_COUNTS[1]);

    // 4. Verify zero horizontal page overflow across 320, 360, 390, 412px mobile viewports
    for (const [width, height] of [[320, 568], [360, 800], [390, 844], [412, 915]]) {
      await page.setViewportSize({ width, height });
      for (const id of ['c9-1-example-1-25', 'c9-2-example-2-6', 'c9-3-example-3-44', 'c9-7-example-7-5', 'c9-8-example-8-12']) {
        await page.goto(`${baseUrl}/index.html?class=9&question=${id}`, { waitUntil: 'domcontentloaded' });
        await page.locator('.vp-toggle [data-mode=detailed]:visible, #workedExampleDeepLabel:visible').click();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
        assert.ok(overflow <= 1, `Horizontal overflow at ${width}px on ${id}: ${overflow}px`);
      }
    }

    assert.equal(errors.length, 0, `Browser errors encountered:\n${errors.join('\n')}`);
    console.log('PASS Grade 9 worked examples browser test: 9 chapters, hub ordering, 213 listed examples, KaTeX, SVG figures/plots, EN/TA toggle, Next/Prev, and 320/360/390/412px viewports.');
  } finally {
    await browser.close();
    server.closeAllConnections?.();
    server.close();
  }
})();
