import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const { launchOptions } = require('../../site/tools/dashboard_test_support.cjs');
const base = '/site/grade-12/';

export async function verifyPublicSite(origin, site, {primary = true, local = false} = {}) {
  const index = path.join(site, 'grade-12/index.html');
  const hasRelease = await fs.access(index).then(() => true, () => false);
  const options = launchOptions();
  const browser = await chromium.launch(options.executablePath ? options : { ...options, channel: 'chromium' });
  try {
    if (!hasRelease) {
      const page = await browser.newPage();
      const response = await page.goto(origin + base);
      assert.equal(response.status(), 404, origin);
      assert.match(await page.locator('h1').innerText(), /Coming soon/);
      assert.equal((await page.request.get(origin + base + 'questions.json')).status(), 404);
      assert.equal((await page.request.get(origin + '/site/g12-preview/questions.json')).status(), 401);
      console.log(`PASS empty public release denies Grade 12 content on ${origin}`);
      return;
    }
    const publicData = JSON.parse(await fs.readFile(path.join(site, 'grade-12/questions.json'), 'utf8'));
    const publicSitemap = (await fs.readFile(path.join(site, 'sitemap.xml'), 'utf8'))
      .match(/<loc>https:\/\/samacheermaths\.in\/site\/grade-12\/[^<]*<\/loc>/g)
      .map(entry => new URL(entry.slice(5, -6)).pathname);
    const firstSolution = publicData[0];
    const firstConcept = publicSitemap.find(url => /\/(?:complex-lab-0|lab-0|workshop-0)\/$/.test(url));
    const studentRoute = firstSolution ? `ex-${firstSolution.exercise}` : null;

    for (const width of [320, 390, 412]) {
      const context = await browser.newContext({ viewport: {width, height: 844}, isMobile: true, hasTouch: true });
      try {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        for (const lang of ['en', 'ta']) {
          const ta = lang === 'ta';
          await page.goto(origin + '/site/' + (ta ? '?lang=ta' : ''));
          const entry = page.locator('#discoveryView .g12-card-public');
          await entry.waitFor();
          assert.equal(await entry.getAttribute('href'), 'https://samacheermaths.in' + base + (ta ? 'ta-home/' : ''));
          assert(await page.locator('#discoveryView .g12-card-locked').count() === 0);
          const home = ta ? base + 'ta-home/' : base;
          const response = await page.goto(origin + home);
          assert.equal(response.status(), 200);
          assert.equal(response.headers()['set-cookie'], undefined);
          if (!local) assert.equal(/noindex/i.test(response.headers()['x-robots-tag'] || ''), !primary);
          await page.locator('main[data-route="home"]').waitFor();
          assert.equal(await page.locator('html').getAttribute('lang'), lang);
          assert.equal(await page.locator('#unlockForm, #preview-note, #lock-preview').count(), 0);
          assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://samacheermaths.in' + home);
          assert(publicSitemap.includes(home));
          assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));

          if (studentRoute) {
            const ch = firstSolution.chapter;
            await page.locator(`.chapter-hub-grid a[href="${base}${ta ? 'ta-' : ''}chapter-${ch}/"]`).click();
            await page.locator(`.chapter-grid a[href="${base}${ta ? 'ta-' : ''}${studentRoute}/"]`).click();
            await page.locator(`.exercise-grid a[href="${base}${ta ? 'ta-' : ''}${firstSolution.id}/"]`).click();
            await page.locator('main .answer').waitFor();
            for (const selector of ['.prompt', '.quick', '.answer']) {
              assert((await page.locator(selector).innerText()).trim());
            }
            assert.equal(await page.locator('main .katex-error').count(), 0);
            assert.equal(new URL(page.url()).pathname, base + (ta ? 'ta-' : '') + firstSolution.id + '/');
            assert(publicSitemap.includes(new URL(page.url()).pathname));
            assert.equal((await page.reload()).status(), 200);
            await page.locator('main .answer').waitFor();
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
            await page.locator('#language').click();
            await page.locator('main .answer').waitFor();
            assert.equal(await page.locator('html').getAttribute('lang'), ta ? 'en' : 'ta');
          }
          if (firstConcept) {
            const conceptPath = ta ? firstConcept.replace(base, base + 'ta-') : firstConcept;
            const response = await page.goto(origin + conceptPath);
            assert.equal(response.status(), 200);
            await page.locator('main[data-route] .katex').first().waitFor();
            assert.equal(await page.locator('html').getAttribute('lang'), lang);
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1));
          }
        }
        const held = await context.request.get(origin + base + 'ta-unavailable-lesson/');
        assert.equal(held.status(), 404);
        assert.match(await held.text(), /விரைவில் அறிமுகமாகும்/);
        assert.equal((await context.request.get(origin + base + 'exam-papers/')).status(), 404);
        assert.equal((await context.request.get(origin + '/site/g12-preview/questions.json')).status(), 401);
        const grade11 = await page.goto(origin + '/site/?class=11&chapter=g11-ch1');
        assert.equal(grade11.status(), 200);
        await page.locator('body:not(.ver-starting)').waitFor();
        assert.equal(await page.evaluate(() => window.TriggleStudentRelease.chapter), null);
        assert.equal(await page.locator('#discoveryView [data-grade="11"]').count(), 0);
        assert.deepEqual(errors, []);
      } finally {
        await context.close();
      }
    }
    console.log(`PASS unauthenticated English and Tamil Grade 12 navigation, lessons, SEO, held routes and mobile layout on ${origin}`);
  } finally {
    await browser.close();
  }
}

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const site = path.join(path.resolve(process.argv[2]), 'site');
  await verifyPublicSite('https://samacheermaths.in', site);
  await verifyPublicSite('https://triggle-direct.pages.dev', site, {primary:false});
}
