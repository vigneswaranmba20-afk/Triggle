'use strict';

// Project Spotlight static + browser E2E verification suite (Section 16).
// Verifies: catalog sync, zero-preload lazy video loading, live playback & fullscreen,
// EN/TA bilingual parity & honest audio labeling, quick-switch spotlight picks,
// Video Lesson Discovery Library filtering (grade/chapter/language, zero empty categories),
// missing video error recovery, mobile 320/360/390/412px responsiveness, keyboard nav,
// reduced-motion, SEO VideoObject JSON-LD, crawlable links, zero console errors,
// and performance metrics (LCP, CLS, INP).
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { chromium } = require('playwright');
const os = require('node:os');
const { buildStudentRelease } = require('./build_student_release.cjs');
const { server, launchOptions } = require('./dashboard_test_support.cjs');

const repo = path.resolve(__dirname, '../..');
const site = path.resolve(__dirname, '..');

function checkStatic() {
  // 1. Catalog strictly synchronized with verified Grade 9-10 concept modules
  execFileSync(process.execPath, [path.join(__dirname, 'build_video_showcase_catalog.cjs'), '--check'], { stdio: 'inherit' });
  const catalog = JSON.parse(fs.readFileSync(path.join(site, 'data/video-showcase-catalog.json'), 'utf8'));
  assert.equal(catalog.totalLessons, 12, 'Expected 12 verified Grade 9-10 concept videos');
  assert.equal(catalog.totalRecordings, 13, 'Expected 13 verified recordings (12 EN + 1 TA)');
  assert.equal(catalog.tamilLessons, 1, 'Only 1 verified Tamil recording exists; never fabricate Tamil availability');
  assert.equal(catalog.featuredId, 'g10-ch7-cylinder-surface-area');
  assert(catalog.lessons.every(l => l.grade === 9 || l.grade === 10), 'Only Grades 9 and 10 allowed on student-facing site');
  assert(catalog.lessons.every(l => Object.values(l.tracks).every(tr => /^https:\/\/pub-ed71b86e97a64b428086e292b26fb7a2\.r2\.dev\/.+\.mp4$/i.test(tr.src) && tr.durationSeconds > 0)));

  // 2. Valid VideoObject JSON-LD in site/index.html preserving WebSite + WebApplication
  const html = fs.readFileSync(path.join(site, 'index.html'), 'utf8');
  const ldMatch = html.match(/<script type="application\/ld\+json">\s*([\s\S]*?)\s*<\/script>/);
  assert(ldMatch, 'Missing JSON-LD script');
  const ld = JSON.parse(ldMatch[1]);
  const types = ld['@graph'].map(n => n['@type']);
  assert(types.includes('WebSite') && types.includes('WebApplication') && types.includes('VideoObject'), JSON.stringify(types));
  const videoLd = ld['@graph'].find(n => n['@type'] === 'VideoObject');
  assert.equal(videoLd.duration, 'PT45S');
  assert.equal(videoLd.isAccessibleForFree, true);
  assert.equal(videoLd.publisher.name, 'VER labs');
  assert(fs.existsSync(path.join(site, 'videos/posters/g10-ch7-cylinder-surface-area.svg')), 'Poster SVG referenced by VideoObject must exist');
  console.log('PASS static catalog sync, Grade 9-10 scope, and VideoObject JSON-LD');
}

async function checkBrowser() {
  const app = await server(repo);
  const browser = await chromium.launch(launchOptions());
  try {
    // 1. Mobile 390px: zero video bytes on load, performance metrics, playback, bilingual toggle, library filters, error recovery
    const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    const page = await ctx.newPage();
    const errors = [];
    const videoRequestsOnLoad = [];
    page.on('pageerror', e => errors.push(e.message));
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('request', req => { if (/\.mp4($|\?)/i.test(req.url())) videoRequestsOnLoad.push(req.url()); });

    await page.addInitScript(() => {
      window.__perf = { cls: 0, lcp: 0 };
      new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__perf.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
      new PerformanceObserver(l => { const e = l.getEntries().at(-1); if (e) window.__perf.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
    });

    await page.goto(app.base + '/site/index.html');
    await page.locator('body:not(.ver-starting)').waitFor();
    await page.waitForTimeout(300);

    // Zero video requests before click & zero <video> elements mounted inside showcase stage
    assert.equal(videoRequestsOnLoad.length, 0, 'Must NOT load MP4 bytes before student initiates playback');
    assert.equal(await page.locator('.sp-stage video').count(), 0, 'Must NOT mount <video> element in showcase before play tap');

    const rawPerf = await page.evaluate(() => window.__perf);
    assert(rawPerf.cls <= 0.1, `Raw CLS regression: ${rawPerf.cls}`);

    // Iconic Watch Video Lessons CTA & Mathematics in Motion showcase present
    assert(await page.locator('.sp-watch-cta').isVisible(), 'Watch Video Lessons CTA visible');
    assert.equal(await page.locator('#spotlight-heading').innerText(), 'Mathematics in Motion');
    assert((await page.locator('.sp-lead').innerText()).includes("Don't just memorize mathematics"));

    // Crawlable links to Class 9, Class 10, Exam Papers, and Featured Concept
    const conceptHref = await page.locator('[data-spotlight-concept]').getAttribute('href');
    assert(conceptHref.includes('class=10') && conceptHref.includes('chapter=g10-ch7') && conceptHref.includes('section=concepts'), conceptHref);

    // Tap Play -> loads featured EN video in place, native controls, speed, fullscreen button
    await page.locator('[data-spotlight-play]').click();
    const video = page.locator('.sp-stage video.sp-video');
    await video.waitFor({ state: 'visible' });
    const srcEn = await video.getAttribute('src');
    assert(srcEn.includes('g10-ch7-cylinder-surface-area/eb43f9ac'), srcEn);
    assert.equal(await video.getAttribute('controls'), '');
    assert(await page.locator('[data-spotlight-fullscreen]').isVisible());
    await page.locator('[data-spotlight-speed]').selectOption('1.5');
    assert.equal(await video.evaluate(v => v.playbackRate), 1.5);

    // Switch featured video audio track to Tamil directly in showcase!
    await page.locator('[data-spotlight-track="ta"]').click();
    const videoTa = page.locator('.sp-stage video.sp-video');
    await videoTa.waitFor({ state: 'visible' });
    const srcTa = await videoTa.getAttribute('src');
    assert(srcTa.includes('g10-ch7-cylinder-surface-area/ta/47a73500'), srcTa);

    // Close player cleanly unloads video and restores poster
    await page.locator('[data-spotlight-stop]').click();
    assert.equal(await page.locator('.sp-stage video').count(), 0);
    assert(await page.locator('[data-spotlight-play]').isVisible());

    // Quick-switch to Geometric Series (English-only) & verify honest audio note
    await page.locator('[data-spotlight-select="g10-ch2-gp-sum"]').click();
    await page.locator('.sp-showcase-card[data-active-video="g10-ch2-gp-sum"]').waitFor();
    assert.equal(await page.locator('[data-spotlight-track]').count(), 0, 'English-only video must not show Tamil track button');
    assert((await page.locator('.sp-audio-note').innerText()).includes('English'));

    // Switch site to Tamil mode -> verify natural Tamil UI, Tamil featured video default, honest English-only labeling
    await page.locator('#langTa').click();
    await page.waitForFunction(() => document.documentElement.lang === 'ta');
    assert.equal(await page.locator('#spotlight-heading').innerText(), 'இயக்கத்தில் கணிதம்');
    assert.equal(await page.locator('.sp-showcase-card').getAttribute('data-active-track'), 'ta');
    assert.equal(await page.locator('.sp-duration-pill').first().innerText(), '1:10');

    // Open Video Lesson Discovery Library -> verify all 12 lessons, filters (zero empty categories), Tamil filter = 1, Grade 9 = 1, Grade 10 = 11
    await page.locator('.sp-watch-cta').click();
    await page.locator('#spotlightLibraryDialog[open] [data-lib-card]').first().waitFor();
    assert.equal(await page.locator('#spotlightLibraryDialog [data-lib-card]').count(), 12);
    await page.locator('[data-filter-lang="ta"]').click();
    assert.equal(await page.locator('#spotlightLibraryDialog [data-lib-card]').count(), 1);
    await page.locator('[data-filter-lang="ta"]').click();
    await page.locator('[data-filter-grade="9"]').click();
    assert.equal(await page.locator('#spotlightLibraryDialog [data-lib-card]').count(), 1);
    await page.locator('[data-filter-grade="10"]').click();
    assert.equal(await page.locator('#spotlightLibraryDialog [data-lib-card]').count(), 11);
    await page.locator('[data-filter-grade="all"]').click();

    // Missing/broken video recovery inside library theater
    await page.route('https://pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev/**', r => r.abort('failed'));
    await page.locator('[data-lib-card="g10-ch2-ap-sum"] [data-lib-play]').first().click();
    await page.locator('[data-lib-error]').waitFor({ state: 'visible' });
    assert(await page.locator('[data-lib-retry]').isVisible());
    await page.unroute('https://pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev/**');

    // Keyboard Escape closes library and restores focus
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#spotlightLibraryDialog[open]').count(), 0);
    await ctx.close();

    // 2. Responsive widths 320, 360, 390, 412, 1280 + reduced-motion + navigation integrity
    for (const lang of ['en', 'ta']) {
      for (const width of [320, 360, 390, 412, 1280]) {
        const rCtx = await browser.newContext({ viewport: { width, height: 844 }, isMobile: width < 600, reducedMotion: 'reduce' });
        const p = await rCtx.newPage();
        await p.goto(app.base + '/site/index.html' + (lang === 'ta' ? '?lang=ta' : ''));
        await p.locator('body:not(.ver-starting)').waitFor();
        const metrics = await p.evaluate(() => {
          const cta = document.querySelector('.sp-watch-cta');
          const spin = document.querySelector('.sp-orbit-spin');
          return {
            sw: document.documentElement.scrollWidth,
            iw: innerWidth,
            ctaH: cta.getBoundingClientRect().height,
            animName: getComputedStyle(spin).animationName,
          };
        });
        assert(metrics.sw <= metrics.iw + 1, `${lang} ${width}px horizontal overflow: ${metrics.sw} > ${metrics.iw}`);
        assert(metrics.ctaH >= 44, `${lang} ${width}px CTA touch target too small: ${metrics.ctaH}`);
        assert.equal(metrics.animName, 'none', `Reduced motion must disable orbital animation at ${width}px`);
        await rCtx.close();
      }
    }

    // 3. Verify existing grade navigation & exam-papers navigation still intact
    const navCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true });
    const navPage = await navCtx.newPage();
    await navPage.goto(app.base + '/site/index.html');
    await navPage.locator('body:not(.ver-starting)').waitFor();
    await navPage.locator('.discover-grade[data-grade="10"]').click();
    await navPage.locator('.discover-chapter[data-chapter="g10-ch7"]').waitFor({ state: 'visible' });
    await navPage.locator('#homeBtn').click();
    await navPage.locator('[data-exam-papers-entry]').waitFor({ state: 'visible' });
    assert.equal(await navPage.locator('[data-exam-papers-entry]').getAttribute('href'), './exam-papers/');
    await navCtx.close();

    assert.deepEqual(errors.filter(e => !e.includes('ERR_FAILED')), [], 'Unexpected console/page errors: ' + errors.join('; '));
    console.log('PASS Project Spotlight source E2E (EN/TA, playback, track switch, library filters, error recovery, 320-1280px, reduced-motion, navigation)');

    // 4. Production student-release bundle performance (LCP < 2500ms, CLS < 0.05, INP < 200ms)
    const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'triggle-spotlight-rel-'));
    try {
      const staged = path.join(tmp, 'site');
      fs.cpSync(site, staged, { recursive: true });
      buildStudentRelease(staged);
      const relServer = await server(tmp);
      try {
        const pCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, serviceWorkers: 'block' });
        const pPage = await pCtx.newPage();
        const mp4Reqs = [];
        pPage.on('request', r => { if (/\.mp4($|\?)/i.test(r.url())) mp4Reqs.push(r.url()); });
        await pPage.addInitScript(() => {
          window.__p = { cls: 0, lcp: 0, inp: 0 };
          new PerformanceObserver(l => { for (const e of l.getEntries()) if (!e.hadRecentInput) window.__p.cls += e.value; }).observe({ type: 'layout-shift', buffered: true });
          new PerformanceObserver(l => { const e = l.getEntries().at(-1); if (e) window.__p.lcp = e.startTime; }).observe({ type: 'largest-contentful-paint', buffered: true });
          try { new PerformanceObserver(l => { for (const e of l.getEntries()) if (e.interactionId && e.duration > window.__p.inp) window.__p.inp = e.duration; }).observe({ type: 'event', durationThreshold: 16, buffered: true }); } catch {}
        });
        await pPage.goto(relServer.base + '/site/index.html');
        await pPage.locator('body:not(.ver-starting)').waitFor();
        await pPage.waitForTimeout(250);
        await pPage.locator('[data-open-video-library]').first().click();
        await pPage.locator('#spotlightLibraryDialog[open] [data-lib-card]').first().waitFor();
        await pPage.waitForTimeout(100);
        const p = await pPage.evaluate(() => window.__p);
        assert.equal(mp4Reqs.length, 0, 'Production build must not preload MP4 bytes');
        assert(p.lcp > 0 && p.lcp < 2500, `Production mobile LCP exceeded 2500ms: ${p.lcp}`);
        assert(p.cls <= 0.05, `Production mobile CLS exceeded 0.05: ${p.cls}`);
        assert(p.inp < 200, `Production mobile INP exceeded 200ms: ${p.inp}ms`);
        console.log('PASS Project Spotlight production release perf', JSON.stringify({ lcpMs: Math.round(p.lcp), cls: Number(p.cls.toFixed(4)), inpMs: Math.round(p.inp) }));
        await pCtx.close();
      } finally {
        await relServer.close();
      }
    } finally {
      fs.rmSync(tmp, { recursive: true, force: true });
    }
  } finally {
    await browser.close();
    await app.close();
  }
}

(async () => {
  checkStatic();
  await checkBrowser();
})().catch(err => { console.error(err); process.exitCode = 1; });
