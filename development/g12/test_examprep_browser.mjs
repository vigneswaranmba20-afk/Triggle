import {viewportHeight} from '../../tools/mobile-viewports.cjs';
/**
 * Grade 12 Chapter 1 retirement and bilingual occurrence regression.
 * Verify retired links cannot open an exam collection.
 *
 * Usage: node development/g12/test_examprep_browser.mjs [SCREENSHOT_DIR]
 */
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { launchOptions } = require('../../site/tools/dashboard_test_support.cjs');

const REPO = path.resolve(import.meta.dirname, '../..');
const shotDir = process.argv[2] ? path.resolve(process.argv[2]) : null;

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.woff2': 'font/woff2',
  '.webmanifest': 'application/manifest+json',
  '.txt': 'text/plain; charset=utf-8',
};

function serveDir(root) {
  return new Promise(resolve => {
    const server = http.createServer(async (req, res) => {
      const url = new URL(req.url, 'http://127.0.0.1');
      let rel = decodeURIComponent(url.pathname);
      if (rel === '/site/g12-preview' || rel === '/site/g12-preview/') rel = '/site/g12-preview/index.html';
      if (!rel.startsWith('/site/g12-preview/')) {
        res.writeHead(404).end('Not Found');
        return;
      }
      const sub = rel.slice('/site/g12-preview/'.length);
      if (sub.startsWith('teacher/')) {
        res.writeHead(401, { 'Cache-Control': 'no-store' }).end('Unauthorized');
        return;
      }
      const file = path.resolve(root, sub);
      if (!file.startsWith(root + path.sep)) {
        res.writeHead(403).end('Forbidden');
        return;
      }
      try {
        const body = await fs.readFile(file);
        res.writeHead(200, {
          'Content-Type': MIME[path.extname(file)] || 'application/octet-stream',
          'X-G12-Access-Mode': 'PUBLIC',
        });
        res.end(body);
      } catch {
        res.writeHead(404).end('Not Found');
      }
    });
    server.listen(0, '127.0.0.1', () => {
      resolve({
        origin: `http://127.0.0.1:${server.address().port}`,
        close: () => new Promise(done => server.close(done)),
      });
    });
  });
}

const tmpDir = await fs.mkdtemp(path.join(os.tmpdir(), 'g12-examprep-'));
const buildOut = path.join(tmpDir, 'reader');
execFileSync('python3', [path.join(REPO, 'development/g12/build.py'), '--production', buildOut], {
  stdio: 'inherit',
});
if (shotDir) await fs.mkdir(shotDir, { recursive: true });

const host = await serveDir(buildOut);
const base = `${host.origin}/site/g12-preview/`;
const browser = await chromium.launch(launchOptions());
const errors = [];

try {
  const context = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  page.on('pageerror', err => {
    errors.push(err.message);
    console.error('PAGEERROR:', err.message);
  });
  page.setDefaultTimeout(10000);

  const capture = async name => {
    if (shotDir) await page.screenshot({ path: path.join(shotDir, `${name}.png`), fullPage: false });
  };
  const assertNoReviewOrOverflow = async label => {
    const bodyText = await page.locator('body').innerText();
    assert.doesNotMatch(bodyText, /Teacher reviewed|ஆசிரியர் சரிபார்த்தது|Design preview only|sample question/i, label);
    assert.equal(await page.locator('.katex-error').count(), 0, `KaTeX error at ${label}`);
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1);
    assert(fits, `Horizontal page overflow at ${label}`);
  };

  // Verify entry removal, storage cleanup, visual hold and review locks.
  await page.addInitScript(() => localStorage.setItem('triggle-exam-g12-progress-v1', 'stale'));
  await page.goto(`${base}?lang=en#chapter-1`);
  await page.locator('a[href="#examples-1"]').first().waitFor();
  assert.equal(await page.locator('a[href*="exam-questions"]').count(), 0);
  assert.equal(await page.evaluate(() => localStorage.getItem('triggle-exam-g12-progress-v1')), null);
  const visualFlag = await page.evaluate(() => window.TriggleFeatureFlags?.learnThroughVisuals);
  assert.equal(visualFlag, false, 'learnThroughVisuals hold must remain disabled');
  // Unknown hashes can never expose collections or bypass the review gate.
  for (const hash of ['exam-questions-1', 'exam-questions-1/marks-5']) {
    await page.goto(base + '?lang=en#' + hash);
    await page.locator('#review-dialog #review-key').waitFor();
    assert.equal(await page.locator('.examprep-card,.examprep-marks-grid').count(), 0);
    await page.locator('#review-dialog footer button[type="button"]').click();
    await page.locator('.chapter-hub-card').first().waitFor();
  }
  await page.goto(`${base}?lang=en#exam-questions-2`);
  await page.locator('#review-dialog #review-key').waitFor();
  await page.locator('#review-dialog footer button[type="button"]').click();
  await page.locator('.chapter-hub-card').first().waitFor();

  // Direct teacher endpoint stays unauthorized.
  assert.equal((await page.request.get(`${base}teacher/questions.json`)).status(), 401);

  // Also verify repaired plain-text tags on canonical question pages directly!
  await page.goto(`${base}?lang=en#g12-ch1-ex1.8-q6`);
  await page.locator('.exam-metadata').waitFor();
  assert.deepEqual(await page.locator('.exam-metadata > div').allTextContents(), [
    'July 2026 · Supplementary · Q11 · 1 Mark',
  ]);
  await page.goto(`${base}?lang=ta#g12-ch1-example-1.22`);
  await page.locator('.exam-metadata').waitFor();
  assert.deepEqual(await page.locator('.exam-metadata > div').allTextContents(), [
    'மே 2022 · பொதுத் தேர்வு · வி. 32 · 3 மதிப்பெண்கள்',
  ]);

  // 6. Responsive matrix/KaTeX check across 360, 390, 412, 768px in EN and TA!
  for (const width of [360, 390, 412, 768]) {
    await page.setViewportSize({ width, height: viewportHeight(width, 844) });
    for (const lang of ['en', 'ta']) {
      await page.goto(`${base}?lang=${lang}#chapter-1`);
      await page.locator('a[href="#examples-1"]').first().waitFor();
      assert.equal(await page.locator('[href*="exam-questions"], .examprep-card').count(), 0);
      await assertNoReviewOrOverflow('chapter-1');
      await capture('chapter-1-' + lang + '-' + width);
      await page.goto(`${base}?lang=${lang}#g12-ch1-ex1.8-q6`);
      await page.locator('.exam-metadata').waitFor();
      await assertNoReviewOrOverflow('textbook');
    }
  }

  assert.equal(errors.length, 0, `Unexpected page errors: ${errors.join('; ')}`);
  console.log('PASS PROJECT EXAMPREP browser suite (all viewports 360/390/412/768px EN & TA)');
} finally {
  await browser.close();
  await host.close();
  await fs.rm(tmpDir, { recursive: true, force: true });
}
