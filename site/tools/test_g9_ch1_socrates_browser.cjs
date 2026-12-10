#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const sourceEvidence = require('../data/textbook-fidelity/g9-ch1-worked-examples-2025.json');

const SITE_DIR = path.resolve(__dirname, '..');
const VIEWPORTS = [
  { width: 320, height: 740 },
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 412, height: 915 },
];
const MODAL_VIEWPORT = VIEWPORTS.find(({ width }) => width === 390);
const DIAGRAM_NUMS = new Set([6, 8, 10, 11, 12, 14, 15, 16, 17, 18, 22, 23, 25, 27, 28, 29, 30, 31, 32, 33, 34, 35]);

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

async function auditCurrentView(page, expectDiagram) {
  return page.evaluate((hasDiagram) => {
    const katexCount = document.querySelectorAll('.katex').length;
    const katexErrors = document.querySelectorAll('.katex-error').length;
    const mathFallbacks = document.querySelectorAll('.math-fallback').length;
    const pageOverflow = document.documentElement.scrollWidth - window.innerWidth;
    const qEl = document.getElementById('questionText');
    const prompt = qEl.cloneNode(true);
    // The worked example can display a separate teaching table after the stem.
    prompt.querySelector('.triggle-table-wrap')?.remove();
    for (const el of prompt.querySelectorAll('[data-math-fallback]')) {
      el.replaceWith(el.dataset.mathFallback);
    }
    const qText = prompt.textContent.trim();
    const qRightOverflow = qEl ? (qEl.getBoundingClientRect().right - window.innerWidth) : 0;

    // Check scrollable formulas for keyboard focusability
    const unfocusableScroll = [];
    const scrollingTex = [];
    for (const el of document.querySelectorAll('.triggle-tex')) {
      const dx = el.scrollWidth - el.clientWidth;
      if (dx > 2) {
        scrollingTex.push({ text: el.dataset.mathFallback, dx: Math.round(dx) });
        if (el.tabIndex !== 0) {
          unfocusableScroll.push({ text: (el.textContent || '').slice(0, 40), dx: Math.round(dx), tabIndex: el.tabIndex });
        }
      }
    }

    // Check Understand Deeply
    const deepOpen = document.getElementById('workedExampleDeep')?.hasAttribute('open');
    const deepSteps = document.querySelectorAll('#workedExampleDeepSteps .worked-step').length;

    // Check inline SOCRATES SVG bounds + text collision
    let svgInfo = null;
    if (hasDiagram) {
      const svg = document.querySelector('#inlineFigureVisual svg.socrates-g9-venn');
      if (!svg) {
        svgInfo = { missing: true };
      } else {
        const sr = svg.getBoundingClientRect();
        const texts = Array.from(svg.querySelectorAll('text'));
        const boxes = texts.map((t) => {
          const r = t.getBoundingClientRect();
          return {
            text: (t.textContent || '').trim(),
            left: r.left, right: r.right, top: r.top, bottom: r.bottom,
            w: r.width, h: r.height,
          };
        }).filter((b) => b.w > 0 && b.h > 0);

        const clipped = [];
        for (const b of boxes) {
          if (b.left < sr.left - 2.5 || b.right > sr.right + 2.5 || b.top < sr.top - 2.5 || b.bottom > sr.bottom + 2.5) {
            clipped.push({
              text: b.text,
              dl: +(b.left - sr.left).toFixed(1),
              dr: +(sr.right - b.right).toFixed(1),
              dt: +(b.top - sr.top).toFixed(1),
              db: +(sr.bottom - b.bottom).toFixed(1),
            });
          }
        }

        const overlaps = [];
        for (let i = 0; i < boxes.length; i++) {
          for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i], b = boxes[j];
            const ox = Math.min(a.right, b.right) - Math.max(a.left, b.left);
            const oy = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
            // Allow tiny glyph-line-box kissing (<= 2.5px) from tight multi-line stacks, flag real overlap
            if (ox > 2.5 && oy > 2.5) {
              overlaps.push({ a: a.text, b: b.text, ox: +ox.toFixed(1), oy: +oy.toFixed(1) });
            }
          }
        }
        svgInfo = {
          missing: false,
          width: Math.round(sr.width),
          height: Math.round(sr.height),
          textCount: boxes.length,
          clipped,
          overlaps,
        };
      }
    }

    return {
      katexCount,
      katexErrors,
      mathFallbacks,
      pageOverflow,
      qText,
      qRightOverflow: Math.round(qRightOverflow),
      unfocusableScroll,
      scrollingTex,
      deepOpen,
      deepSteps,
      svgInfo,
    };
  }, expectDiagram);
}

(async () => {
  const { server, baseUrl } = await startServer();
  const defaultExe = chromium.executablePath();
  const fallbackExe = '/opt/ms-playwright/chromium-1255/chrome-linux64/chrome';
  const executablePath = process.env.CHROMIUM_PATH ||
    (fs.existsSync(defaultExe) ? defaultExe : (fs.existsSync(fallbackExe) ? fallbackExe : undefined));
  const browser = await chromium.launch({ headless: true, executablePath });
  const errors = [];
  const findings = [];
  let viewportChecks = 0;
  let diagramGeometryChecks = 0;

  try {
    const context = await browser.newContext({ viewport: VIEWPORTS[0], serviceWorkers: 'block' });
    const page = await context.newPage();
    page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
    page.on('console', (msg) => {
      if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
    });

    // 1. Exhaustive audit of all 35 worked examples at each mobile width in EN and TA
    for (let n = 1; n <= 35; n++) {
      const id = `c9-1-example-1-${n}`;
      const expectDiagram = DIAGRAM_NUMS.has(n);

      await page.setViewportSize(VIEWPORTS[0]);
      await page.goto(`${baseUrl}/index.html?class=9&question=${id}`, { waitUntil: 'domcontentloaded' });
      await page.locator('#answerBox').waitFor({ state: 'visible' });

      // Ensure English start and expand Understand Deeply
      await page.locator('#langEn').click();
      const deepOpenInit = await page.locator('#workedExampleDeep').getAttribute('open');
      if (deepOpenInit === null) {
        await page.locator('#workedExampleDeepLabel').click();
      }

      for (const lang of ['en', 'ta']) {
        await page.locator(lang === 'en' ? '#langEn' : '#langTa').click();
        await page.evaluate(() => document.fonts.ready);
        // Ensure Understand Deeply stays expanded after language toggle
        if ((await page.locator('#workedExampleDeep').getAttribute('open')) === null) {
          await page.locator('#workedExampleDeepLabel').click();
        }
        for (const vp of VIEWPORTS) {
          await page.setViewportSize(vp);
          // Trigger resize handler so prepareLessonMath refreshes tabIndex on scrollable formulas
          await page.evaluate(() => window.dispatchEvent(new Event('resize')));
          const res = await auditCurrentView(page, expectDiagram);
          viewportChecks += 1;

          assert.ok(res.katexCount > 0, `${id} [${lang} ${vp.width}px] expected KaTeX glyphs`);
          assert.equal(res.katexErrors, 0, `${id} [${lang} ${vp.width}px] katex errors`);
          assert.equal(res.mathFallbacks, 0, `${id} [${lang} ${vp.width}px] math fallback rendered`);
          assert.ok(res.pageOverflow <= 1, `${id} [${lang} ${vp.width}px] horizontal page overflow: +${res.pageOverflow}px`);
          assert.equal(res.qText, sourceEvidence.items[n - 1].textbookPrompt[lang], `${id} [${lang}] textbook prompt`);
          assert.ok(res.qRightOverflow <= 2, `${id} [${lang} ${vp.width}px] #questionText overflow: +${res.qRightOverflow}px`);
          assert.equal(res.unfocusableScroll.length, 0, `${id} [${lang} ${vp.width}px] unfocusable scrollable formulas: ${JSON.stringify(res.unfocusableScroll)}`);
          assert.deepEqual(res.scrollingTex, [], `${id} [${lang} ${vp.width}px] horizontally scrolling formulas`);
          assert.ok(res.deepOpen && res.deepSteps >= 1, `${id} [${lang} ${vp.width}px] Understand Deeply missing/collapsed`);

          if (expectDiagram) {
            diagramGeometryChecks += 1;
            assert.ok(res.svgInfo && !res.svgInfo.missing, `${id} [${lang} ${vp.width}px] SOCRATES SVG missing`);
            assert.ok(res.svgInfo.width >= 200 && res.svgInfo.height >= 100, `${id} [${lang} ${vp.width}px] SVG dimensions too small: ${res.svgInfo.width}x${res.svgInfo.height}`);
            if (res.svgInfo.clipped.length > 0 || res.svgInfo.overlaps.length > 0) {
              findings.push({
                id, lang, width: vp.width,
                clipped: res.svgInfo.clipped,
                overlaps: res.svgInfo.overlaps,
              });
            }
          }
        }
      }
    }

    assert.equal(
      findings.length,
      0,
      `SVG text clipping/overlap findings (${findings.length}):\n${JSON.stringify(findings.slice(0, 10), null, 2)}`
    );

    // 2. Fullscreen diagram dialog (#figureDialog) check on representative complex SVGs
    await page.setViewportSize(MODAL_VIEWPORT);
    for (const n of [16, 18, 22, 23, 25, 35]) {
      const id = `c9-1-example-1-${n}`;
      await page.goto(`${baseUrl}/index.html?class=9&question=${id}`, { waitUntil: 'domcontentloaded' });
      await page.locator('#inlineFigureOpen').waitFor({ state: 'visible' });
      await page.locator('#inlineFigureOpen').click();
      await page.locator('#figureDialog').waitFor({ state: 'visible' });

      const modalAudit = await page.evaluate(() => {
        const dialog = document.getElementById('figureDialog');
        const inlineSvg = document.querySelector('#inlineFigureVisual svg.socrates-g9-venn');
        const modalSvg = document.querySelector('#diagramContent svg.socrates-g9-venn');
        const allIds = Array.from(document.querySelectorAll('[id^="s9v-"]')).map((el) => el.id);
        const dupIds = allIds.filter((x, i) => allIds.indexOf(x) !== i);
        return {
          open: Boolean(dialog && dialog.open),
          hasInline: Boolean(inlineSvg),
          hasModal: Boolean(modalSvg),
          modalWidth: modalSvg ? Math.round(modalSvg.getBoundingClientRect().width) : 0,
          dupIds,
        };
      });
      assert.equal(modalAudit.open, true, `${id} figureDialog did not open`);
      assert.equal(modalAudit.hasModal, true, `${id} modal SVG missing`);
      assert.ok(modalAudit.modalWidth >= 240, `${id} modal SVG too narrow: ${modalAudit.modalWidth}`);
      assert.deepEqual(modalAudit.dupIds, [], `${id} duplicate s9v-* SVG IDs between inline and modal`);

      await page.keyboard.press('Escape');
      const stillOpen = await page.evaluate(() => document.getElementById('figureDialog').open);
      assert.equal(stillOpen, false, `${id} figureDialog did not close on Escape`);
    }

    // 3. Chapter 1 Hub, Next/Previous navigation, and Student Progress persistence
    await page.goto(`${baseUrl}/index.html?class=9&chapter=g9-ch1&section=examples`, { waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('#chapterOverview .hub-question').count(), 35, 'Ch 1 hub must list all 35 worked examples');

    await page.goto(`${baseUrl}/index.html?class=9&question=c9-1-example-1-1`, { waitUntil: 'domcontentloaded' });
    await page.locator('#questionTopNext').click();
    await page.waitForFunction(() => location.search.includes('c9-1-example-1-2'));
    const savedLast = await page.evaluate(() => JSON.parse(localStorage.getItem('triggle.lastByGrade.v119') || '{}'));
    assert.equal(savedLast['9'], 'c9-1-example-1-2', 'lastByGrade persists active worked example');

    await page.locator('#previous').click();
    await page.waitForFunction(() => location.search.includes('c9-1-example-1-1'));
    await page.locator('#exerciseIndexLink').click();
    await page.waitForURL((u) => u.searchParams.get('section') === 'examples');
    assert.equal(await page.locator('#chapterOverview .hub-question').count(), 35, 'Back to examples hub lists all 35');

    // Verify student progress storage contract (triggle.learned.v119) survives reload intact
    await page.goto(`${baseUrl}/index.html?class=9&question=c9-1-example-1-1`, { waitUntil: 'domcontentloaded' });
    await page.locator('#answerBox').waitFor({ state: 'visible' });
    await page.locator('#markDone').evaluate((el) => el.click());
    assert.equal(await page.locator('#markDone').getAttribute('aria-pressed'), 'true', 'markDone toggles learned state');
    await page.reload({ waitUntil: 'domcontentloaded' });
    assert.equal(await page.locator('#markDone').getAttribute('aria-pressed'), 'true', 'learned state persists across reload');
    const learnedIds = await page.evaluate(() => JSON.parse(localStorage.getItem('triggle.learned.v119') || '[]'));
    assert.ok(learnedIds.includes('c9-1-example-1-1'), 'triggle.learned.v119 records canonical worked example ID');
    await context.close();

    // 4. Offline compatibility via Service Worker in a dedicated context
    const swContext = await browser.newContext({ viewport: MODAL_VIEWPORT });
    const swPage = await swContext.newPage();
    swPage.on('pageerror', (err) => errors.push(`offline-pageerror: ${err.message}`));
    await swPage.goto(`${baseUrl}/index.html?class=9&question=c9-1-example-1-22`, { waitUntil: 'domcontentloaded' });
    await swPage.locator('#answerBox').waitFor({ state: 'visible' });
    await swPage.waitForFunction(() => Boolean(navigator.serviceWorker && navigator.serviceWorker.controller), null, { timeout: 25000 });
    await swPage.waitForFunction(async () => (await caches.keys()).length > 0, null, { timeout: 15000 });
    await swPage.reload({ waitUntil: 'domcontentloaded' });
    await swPage.locator('#answerBox').waitFor({ state: 'visible' });
    await swContext.setOffline(true);
    await swPage.goto(`${baseUrl}/index.html?class=9&question=c9-1-example-1-35`, { waitUntil: 'domcontentloaded' });
    await swPage.locator('#answerBox').waitFor({ state: 'visible' });
    const offlineOk = await swPage.evaluate(() => ({
      katex: document.querySelectorAll('.katex').length,
      svg: Boolean(document.querySelector('#inlineFigureVisual svg.socrates-g9-venn')),
      errors: document.querySelectorAll('.katex-error').length,
    }));
    assert.ok(offlineOk.katex > 0 && offlineOk.svg && offlineOk.errors === 0, `Offline reload failed: ${JSON.stringify(offlineOk)}`);
    await swContext.setOffline(false);
    await swContext.close();

    assert.deepEqual(errors, [], `Runtime console/page errors: ${errors.join('; ')}`);
    console.log(
      `PASS Grade 9 Ch 1 SOCRATES browser suite: 35/35 examples × 4 viewports (320/360/390/412px) × 2 languages = ${viewportChecks} viewport checks, ${diagramGeometryChecks} SVG bounding/collision checks (0 overlaps, 0 clips), 6 fullscreen modal checks, navigation/progress persistence & offline SW verified.`
    );
  } finally {
    await browser.close();
    server.closeAllConnections?.();
    server.close();
  }
})().catch((err) => {
  console.error(err);
  process.exit(1);
});
