/**
 * PROJECT EXAMPREP V3.2 — Browser regression suite for Grade 12 Chapter 1
 * marks-wise bilingual Exam Questions and repaired public exam occurrence tags.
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

  // 1. Verify Chapter 1 entry tile, disabled visual hold flag, and protected route locks.
  await page.goto(`${base}?lang=en#chapter-1`);
  await page.locator('a[href="#exam-questions-1"]').waitFor();
  const visualFlag = await page.evaluate(() => window.TriggleFeatureFlags?.learnThroughVisuals);
  assert.equal(visualFlag, false, 'learnThroughVisuals hold must remain disabled');
  const tileText = await page.locator('a[href="#exam-questions-1"]').innerText();
  assert.match(tileText, /Exam Questions/);
  assert.match(tileText, /28 questions/);

  // Chapters 2-12 exam-questions routes must remain behind the review password gate.
  await page.goto(`${base}?lang=en#exam-questions-2`);
  await page.locator('#review-dialog #review-key').waitFor();
  await page.locator('#review-dialog footer button[type="button"]').click();
  await page.locator('.chapter-hub-card').first().waitFor();

  // Direct teacher endpoint stays unauthorized.
  assert.equal((await page.request.get(`${base}teacher/questions.json`)).status(), 401);

  // 2. Navigate Chapter 1 -> Exam Questions landing -> 5 Marks -> Back -> Back.
  await page.goto(`${base}?lang=en#chapter-1`);
  await page.locator('a[href="#exam-questions-1"]').click();
  await page.locator('.examprep-marks-grid').waitFor();
  await assertNoReviewOrOverflow('landing-en-390');
  await capture('examprep-landing-en-390');

  const markTiles = await page.locator('.examprep-mark-tile').evaluateAll(els =>
    els.map(a => ({
      marks: Number(a.dataset.marksCategory),
      href: a.getAttribute('href'),
      text: a.innerText.replace(/\s+/g, ' ').trim(),
    }))
  );
  assert.deepEqual(
    markTiles.map(t => t.marks),
    [1, 2, 3, 5],
    'Dynamic sorted categories must reflect verified eligible marks only'
  );
  assert.match(markTiles[0].text, /1 Mark.*10 questions/);
  assert.match(markTiles[1].text, /2 Marks.*5 questions/);
  assert.match(markTiles[2].text, /3 Marks.*6 questions/);
  assert.match(markTiles[3].text, /5 Marks.*7 questions/);

  // 3. Open 5 Marks category: verify all 7 questions visible, collapsed by default, independent expand.
  await page.locator('.examprep-mark-tile[data-marks-category="5"]').click();
  await page.locator('.examprep-list[data-marks-category="5"]').waitFor();
  assert.equal(await page.locator('.examprep-card').count(), 7);
  assert.equal(await page.locator('.examprep-card details[open]').count(), 0, 'All solutions collapsed on entry');
  assert.equal(await page.locator('.jade-pager, dialog[open]').count(), 0, 'No pagination or modal barriers');
  await assertNoReviewOrOverflow('marks5-collapsed-en-390');
  await capture('examprep-marks5-collapsed-en-390');

  // Verify independent expansion of two questions + marking preservation + differing mark note on ex1.7-q2-ii.
  const firstSummary = page.locator('.examprep-card').first().locator('summary');
  await firstSummary.click();
  await page.locator('.examprep-card').first().locator('.examprep-answer .vp-mark').first().waitFor();
  const q17Card = page.locator('.examprep-card[data-exam-question-id="g12-ch1-ex1.7-q2-ii"]');
  await q17Card.locator('summary').click();
  await q17Card.locator('.examprep-answer .vp-key-note').waitFor();
  assert.equal(await page.locator('.examprep-card details[open]').count(), 2, 'Multiple cards open independently');
  assert.match(
    await q17Card.locator('.examprep-answer .vp-key-note').innerText(),
    /5-mark exam question.*3 marks.*not an official marking key/i
  );
  await page.locator('.examprep-card').first().scrollIntoViewIfNeeded();
  await assertNoReviewOrOverflow('marks5-expanded-en-390');
  await capture('examprep-marks5-expanded-en-390');

  // 4. Language switching EN -> TA preserves category, expanded IDs, and scroll anchor.
  const openBefore = await page.locator('.examprep-card details[open]').evaluateAll(ds =>
    ds.map(d => d.closest('[data-exam-question-id]').dataset.examQuestionId)
  );
  await page.locator('#language').click();
  await page.locator('html[lang="ta"]').waitFor();
  assert.equal(await page.evaluate(() => location.hash), '#exam-questions-1/marks-5');
  const openAfterTa = await page.locator('.examprep-card details[open]').evaluateAll(ds =>
    ds.map(d => d.closest('[data-exam-question-id]').dataset.examQuestionId)
  );
  assert.deepEqual(openAfterTa, openBefore, 'Expanded question IDs preserved across EN -> TA switch');
  assert.match(
    await page.locator('.examprep-card').first().locator('.examprep-answer').innerText(),
    /தேர்வுக்கான தீர்வு/
  );
  await assertNoReviewOrOverflow('marks5-expanded-ta-390');
  await capture('examprep-marks5-expanded-ta-390');

  // Bottom Close solution button collapses card and restores focus to <summary>.
  await page.locator('.examprep-card').first().locator('.examprep-hide-bottom').click();
  assert.equal(await page.locator('.examprep-card details[open]').count(), 1);
  const focusedTag = await page.evaluate(() => document.activeElement?.tagName);
  assert.equal(focusedTag, 'SUMMARY', 'Closing solution restores focus to summary');

  // Keyboard Enter toggles summary open again.
  await page.keyboard.press('Enter');
  assert.equal(await page.locator('.examprep-card details[open]').count(), 2);

  // Switch back to landing in Tamil and capture Tamil landing + collapsed 5-marks screenshots.
  await page.locator('.examprep-back').click();
  await page.locator('.examprep-marks-grid').waitFor();
  await assertNoReviewOrOverflow('landing-ta-390');
  await capture('examprep-landing-ta-390');

  // Back navigation integrity: marks-5 -> landing -> chapter-1.
  await page.locator('.examprep-mark-tile[data-marks-category="5"]').click();
  await page.locator('.examprep-list[data-marks-category="5"]').waitFor();
  await capture('examprep-marks5-collapsed-ta-390');
  await page.goBack();
  await page.locator('.examprep-marks-grid').waitFor();
  assert.equal(await page.evaluate(() => location.hash), '#exam-questions-1');

  // 5. Verify all repaired occurrence tags & edge cases across 1 Mark, 2 Marks, and 3 Marks.
  await page.goto(`${base}?lang=en#exam-questions-1/marks-1`);
  await page.locator('.examprep-list[data-marks-category="1"]').waitFor();
  assert.equal(await page.locator('.examprep-card').count(), 10);
  // Newly repaired July 2026 Supp Q11 -> ex1.8-q6
  assert.match(
    await page.locator('.examprep-card[data-exam-question-id="g12-ch1-ex1.8-q6"] .exam-metadata').innerText(),
    /July 2026 · Supplementary · Q11 · 1 Mark/
  );
  // Multi-occurrence ex1.8-q16 (March 2025 Q6 + newly added May 2022 Q6) -> single card, 2 lines
  assert.equal(await page.locator('.examprep-card[data-exam-question-id="g12-ch1-ex1.8-q16"]').count(), 1);
  assert.deepEqual(
    await page.locator('.examprep-card[data-exam-question-id="g12-ch1-ex1.8-q16"] .exam-metadata > div').allTextContents(),
    ['March 2025 · Public Exam · Q6 · 1 Mark', 'May 2022 · Public Exam · Q6 · 1 Mark']
  );
  // Assessment-hold fallback ex1.8-q1 does not reveal answer before opening, expands cleanly.
  const q1Card = page.locator('.examprep-card[data-exam-question-id="g12-ch1-ex1.8-q1"]');
  assert.equal(await q1Card.locator('.examprep-options li').count(), 4);
  assert.equal(await q1Card.locator('.examprep-answer').innerText(), '');
  await q1Card.locator('summary').click();
  await q1Card.locator('.examprep-answer .answer').waitFor();
  assert.match(await q1Card.locator('.examprep-answer .answer').innerText(), /n=4|n = 4|Option 2/);

  // 2 Marks: example-1.11 has 3 verified sittings on ONE unique card.
  await page.goto(`${base}?lang=en#exam-questions-1/marks-2`);
  await page.locator('.examprep-list[data-marks-category="2"]').waitFor();
  assert.equal(await page.locator('.examprep-card').count(), 5);
  assert.equal(await page.locator('.examprep-card[data-exam-question-id="g12-ch1-example-1.11"]').count(), 1);
  assert.equal(
    await page.locator('.examprep-card[data-exam-question-id="g12-ch1-example-1.11"] .exam-metadata > div').count(),
    3
  );

  // 3 Marks: newly added May 2022 Q32 -> example-1.22 with honest 3m vs canonical 2m note.
  await page.goto(`${base}?lang=en#exam-questions-1/marks-3`);
  await page.locator('.examprep-list[data-marks-category="3"]').waitFor();
  assert.equal(await page.locator('.examprep-card').count(), 6);
  const ex22Card = page.locator('.examprep-card[data-exam-question-id="g12-ch1-example-1.22"]');
  assert.match(await ex22Card.locator('.exam-metadata').innerText(), /May 2022 · Public Exam · Q32 · 3 Marks/);
  await ex22Card.locator('summary').click();
  await ex22Card.locator('.examprep-answer .vp-key-note').waitFor();
  assert.match(
    await ex22Card.locator('.examprep-answer .vp-key-note').innerText(),
    /3-mark exam question.*2 marks.*not an official marking key/i
  );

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

  // 6. Responsive matrix/KaTeX check across 320, 360, 390, 412, 768px in EN and TA!
  for (const width of [320, 360, 390, 412, 768]) {
    await page.setViewportSize({ width, height: 844 });
    for (const lang of ['en', 'ta']) {
      await page.goto(`${base}?lang=${lang}#exam-questions-1`);
      await page.locator('.examprep-marks-grid').waitFor();
      await assertNoReviewOrOverflow(`landing-${lang}-${width}`);
      await page.goto(`${base}?lang=${lang}#exam-questions-1/marks-5`);
      await page.locator('.examprep-list[data-marks-category="5"]').waitFor();
      await page.locator('.examprep-card').first().locator('summary').click();
      await page.locator('.examprep-card').first().locator('.examprep-answer .katex').first().waitFor();
      await assertNoReviewOrOverflow(`marks5-${lang}-${width}`);
    }
  }

  assert.equal(errors.length, 0, `Unexpected page errors: ${errors.join('; ')}`);
  console.log('PASS PROJECT EXAMPREP browser suite (all viewports 320/360/390/412/768px EN & TA)');
} finally {
  await browser.close();
  await host.close();
  await fs.rm(tmpDir, { recursive: true, force: true });
}
