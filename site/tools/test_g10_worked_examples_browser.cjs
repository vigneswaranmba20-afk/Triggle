'use strict';
// Project EUREKA V1.0 — Grade 10 Worked Examples mobile, bilingual, navigation & KaTeX browser test.
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

const siteRoot = path.resolve(__dirname, '..');
const mime = {
  '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp',
  '.woff2': 'font/woff2', '.woff': 'font/woff', '.ttf': 'font/ttf',
  '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon'
};

function startServer() {
  return new Promise(resolve => {
    const server = http.createServer((req, res) => {
      const clean = decodeURIComponent((req.url || '/').split('?')[0]);
      const filePath = path.join(siteRoot, clean === '/' ? 'index.html' : clean);
      if (!filePath.startsWith(siteRoot) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        res.writeHead(404); res.end('Not found'); return;
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => resolve(server));
  });
}

async function noOverflow(page, label) {
  const metrics = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    innerWidth: window.innerWidth
  }));
  assert(metrics.scrollWidth <= metrics.innerWidth + 1, `${label}: horizontal overflow ${metrics.scrollWidth} > ${metrics.innerWidth}`);
}

async function main() {
  const screenshotDir = process.env.EUREKA_SCREENSHOT_DIR || '';
  const server = await startServer();
  const port = server.address().port;
  const base = `http://127.0.0.1:${port}`;
  const browser = await chromium.launch({ headless: true });

  try {
    // 1. Verify learning sequence Concepts -> Worked Examples -> Exercises -> Practice across all 8 Grade 10 chapters
    const ctx390 = await browser.newContext({ viewport: { width: 390, height: 844 } });
    const page = await ctx390.newPage();
    const pageErrors = [];
    page.on('pageerror', err => pageErrors.push(err.message));

    const expectedCounts = [
      ['g10-ch1', 24], ['g10-ch2', 58], ['g10-ch3', 73], ['g10-ch4', 34],
      ['g10-ch5', 37], ['g10-ch6', 33], ['g10-ch7', 31], ['g10-ch8', 31]
    ];

    for (const [chId, count] of expectedCounts) {
      await page.goto(`${base}/index.html?class=10&chapter=${chId}`, { waitUntil: 'networkidle' });
      const card = page.locator('.hub-section-card[data-hub-section="examples"]');
      assert.equal(await card.count(), 1, `${chId}: missing Worked Examples entry`);
      const countText = await card.locator('.hub-section-count').innerText();
      assert.match(countText, new RegExp(`\\b${count}\\s+examples\\b`, 'i'), `${chId}: count text "${countText}"`);

      // Verify vertical DOM/visual learning sequence: Concepts -> Worked Examples -> Exercises -> Practice
      const order = await page.evaluate(() => {
        const items = [];
        for (const el of document.querySelectorAll('#chapterOverview [data-hub-section="concepts"], #chapterOverview [data-hub-section="examples"], #chapterOverview .hub-exercise-heading, #chapterOverview [data-hub-section="quizzes"]')) {
          const r = el.getBoundingClientRect();
          const key = el.dataset.hubSection || 'exercises';
          items.push({ key, top: Math.round(r.top), left: Math.round(r.left) });
        }
        return items;
      });
      const keys = order.map(o => o.key);
      const idxEx = keys.indexOf('examples');
      const idxExercises = keys.indexOf('exercises');
      assert(idxEx >= 0 && idxExercises > idxEx, `${chId}: Worked Examples must precede Exercises (${JSON.stringify(keys)})`);
      if (keys.includes('concepts')) assert(keys.indexOf('concepts') < idxEx, `${chId}: Concepts must precede Worked Examples`);
      if (keys.includes('quizzes')) assert(keys.indexOf('quizzes') > idxExercises, `${chId}: Practice must follow Exercises`);
      await noOverflow(page, `${chId} overview 390px`);
    }

    if (screenshotDir) {
      await page.goto(`${base}/index.html?class=10&chapter=g10-ch3`, { waitUntil: 'networkidle' });
      await page.screenshot({ path: path.join(screenshotDir, 'eureka_g10_ch3_hub_en_390.png'), fullPage: false });
    }

    // 2. Open Worked Examples list & navigate into an example (Ch 3 matrices + Ch 1 + Ch 6 + Ch 8)
    await page.goto(`${base}/index.html?class=10&chapter=g10-ch3&section=examples`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('.hub-question').count(), 73, 'Ch 3 should list 73 worked examples');
    await noOverflow(page, 'g10-ch3 examples list 390px');
    if (screenshotDir) {
      await page.screenshot({ path: path.join(screenshotDir, 'eureka_g10_ch3_list_en_390.png'), fullPage: false });
    }

    // Click Example 3.1
    await page.locator('.hub-question').first().click();
    await page.locator('#lessonCard').waitFor({ state: 'visible' });
    assert.match(await page.locator('#questionHead').innerText(), /Example 3\.1/);
    assert.equal(await page.locator('#questionEmblem svg').count(), 1, 'Chapter-specific math icon must render');
    assert.equal(await page.locator('#difficultyIndicator').isVisible(), true, 'Difficulty badge must be visible');
    assert.ok((await page.locator('#stepsList .katex').count()) > 0, 'KaTeX glyphs must render');
    assert.equal(await page.locator('#lessonCard .math-fallback').count(), 0, 'Zero KaTeX fallbacks allowed');
    const stepTexts = await page.locator('#stepsList').innerText();
    assert.match(stepTexts, /Quick Solution Plan:/);
    assert.match(stepTexts, /Understand Deeply/);
    await noOverflow(page, 'Example 3.1 EN 390px');

    // Test Next & Previous navigation across examples
    await page.locator('#next').click();
    assert.match(await page.locator('#questionHead').innerText(), /Example 3\.2/);
    await page.locator('#previous').click();
    assert.match(await page.locator('#questionHead').innerText(), /Example 3\.1/);

    // Test matrix example (Example 3.67) + Tamil toggle
    await page.goto(`${base}/index.html?class=10&question=c10-3-example-3-67`, { waitUntil: 'networkidle' });
    assert.ok((await page.locator('#stepsList .katex').count()) > 0, 'Matrix KaTeX must render');
    assert.equal(await page.locator('#lessonCard .math-fallback').count(), 0, 'Matrix zero fallbacks');
    await noOverflow(page, 'Example 3.67 EN 390px');
    if (screenshotDir) {
      await page.screenshot({ path: path.join(screenshotDir, 'eureka_g10_ex3_67_en_390.png'), fullPage: false });
    }

    // Switch to Tamil and verify Tamil UI + Tamil Worked Examples
    await page.locator('#langTa').click();
    assert.match(await page.locator('#questionHead').innerText(), /எடுத்துக்காட்டு 3\.67/);
    const taSteps = await page.locator('#stepsList').innerText();
    assert.match(taSteps, /விரைவுத் தீர்வு:/);
    assert.match(taSteps, /ஆழமாகப் புரிந்துகொள்ளுங்கள்/);
    await noOverflow(page, 'Example 3.67 TA 390px');
    if (screenshotDir) {
      await page.screenshot({ path: path.join(screenshotDir, 'eureka_g10_ex3_67_ta_390.png'), fullPage: false });
    }

    // Return to chapter overview in Tamil & check Worked Examples card
    await page.goto(`${base}/index.html?class=10&chapter=g10-ch8&lang=ta`, { waitUntil: 'networkidle' });
    assert.match(await page.locator('.hub-section-card[data-hub-section="examples"]').innerText(), /தீர்க்கப்பட்ட எடுத்துக்காட்டுகள்/);
    await noOverflow(page, 'g10-ch8 TA overview 390px');
    if (screenshotDir) {
      await page.screenshot({ path: path.join(screenshotDir, 'eureka_g10_ch8_hub_ta_390.png'), fullPage: false });
    }

    // Verify Home button works cleanly
    await page.locator('#homeBtn').click();
    await page.locator('#discoveryView').waitFor({ state: 'visible' });

    // 3. Test 320px and 412px mobile widths + desktop 1280px
    for (const width of [320, 412, 1280]) {
      const c = await browser.newContext({ viewport: { width, height: 844 } });
      const p = await c.newPage();
      p.on('pageerror', err => pageErrors.push(err.message));
      await p.goto(`${base}/index.html?class=10&question=c10-6-example-6-22`, { waitUntil: 'networkidle' });
      assert.ok((await p.locator('#stepsList .katex').count()) > 0, `KaTeX at ${width}px`);
      assert.equal(await p.locator('#lessonCard .math-fallback').count(), 0, `No fallback at ${width}px`);
      await noOverflow(p, `Example 6.22 at ${width}px`);
      await c.close();
    }

    // 4. Verify Grade 9 remains completely untouched (zero Worked Examples cards)
    await page.goto(`${base}/index.html?class=9&chapter=g9-ch1&lang=en`, { waitUntil: 'networkidle' });
    assert.equal(await page.locator('[data-hub-section="examples"]').count(), 0, 'Grade 9 must remain untouched');

    assert.equal(pageErrors.length, 0, 'Unexpected page errors: ' + pageErrors.join('; '));
    await ctx390.close();
    console.log('PASS Project EUREKA V1.0 browser suite: all 8 Grade 10 chapters, Concepts->Worked Examples->Exercises->Practice sequence, 320/390/412/1280px, EN/TA, KaTeX, navigation, Grade 9 untouched.');
  } finally {
    await browser.close();
    server.close();
  }
}

main().catch(err => { console.error(err); process.exit(1); });
