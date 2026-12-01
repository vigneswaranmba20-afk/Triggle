import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { launchOptions } = require('../../site/tools/dashboard_test_support.cjs');

export async function checkFinalStudyRoutes(page, origin) {
  const preview = new URL('/site/g12-preview/', origin).href;
  const open = async id => {
    await page.goto(`${preview}?lang=en#${id}`);
    await page.locator(`main[data-route="${id}"] .answer`).waitFor();
    assert(await page.locator('.quick .katex').count(), `Missing solution math at ${id}`);
  };
  await open('g12-ch10-ex10.7-q2');
  await open('g12-ch11-ex11.6-q10');
  assert.equal(await page.locator('.options button:disabled').count(), 4);
  await open('g12-ch12-ex12.3-q7');
  const correctChoice = page.locator('.options button').nth(2);
  await correctChoice.tap();
  assert.equal(await correctChoice.getAttribute('aria-pressed'), 'true');
  assert.equal(await correctChoice.getAttribute('class'), 'good');
  await page.locator('#deep summary').tap();
  assert.notEqual(await page.locator('#deep').getAttribute('open'), null);
  await page.locator('#language').tap();
  assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
  assert.notEqual(await page.locator('#deep').getAttribute('open'), null);
  assert(await page.locator('.quick').innerText().then(content => /[\u0B80-\u0BFF]/u.test(content)));
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
  await page.locator('.nav-top .next').tap();
  await page.locator('main[data-route="g12-ch12-ex12.3-q8"] .answer').waitFor();
  await page.locator('a[href="#chapter-12"]').tap();
  await page.locator('main[data-route="chapter-12"] a[href="#ex-12.3"]').waitFor();
}

async function verifyLive() {
  const code = process.env.G12_ACCESS_CODE;
  const mode = (process.env.G12_ACCESS_MODE || 'LOCKED').trim().toUpperCase();
  delete process.env.G12_ACCESS_CODE;
  if (mode === 'PUBLIC') {
    console.log('Reviewer authentication smoke check skipped for separately authorized public mode.');
    return;
  }
  assert(code, 'Missing reviewer authorization for live browser check');
  const options = launchOptions();
  const browser = await chromium.launch(options.executablePath ? options : { ...options, channel: 'chromium' });
  try {
    for (const origin of ['https://samacheermaths.in', 'https://triggle-direct.pages.dev']) {
      const context = await browser.newContext({
        viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true,
      });
      try {
        const login = await context.request.post(origin + '/site/g12-preview/__auth/unlock', {
          data: { code },
          headers: { Origin: origin, 'X-Requested-With': 'samacheer-g12-gate' },
          timeout: 15000,
        }).catch(() => null);
        assert.equal(login?.status(), 200, 'Protected reader login request failed');
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        await checkFinalStudyRoutes(page, origin);
        await page.locator('#lock-preview').tap();
        await page.locator('#unlockForm').waitFor();
        assert.equal((await context.request.get(origin + '/site/g12-preview/questions.json')).status(), 401);
        assert.deepEqual(errors, []);
        console.log(`PASS protected mobile lesson routes, language switch, navigation and logout on ${origin}`);
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  await verifyLive();
}
