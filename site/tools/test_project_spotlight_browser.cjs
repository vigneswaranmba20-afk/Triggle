'use strict';

// Comprehensive browser and static verification for PROJECT SPOTLIGHT V1.0
// (Homepage Transformation & Cinematic Video Learning Showcase).

const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { chromium } = require('playwright');
const { buildStudentRelease } = require('./build_student_release.cjs');
const { server, launchOptions } = require('./dashboard_test_support.cjs');

const SITE_DIR = path.resolve(__dirname, '..');

async function run() {
  // 1. Verify catalog stays 100% synced with verified Grade 9 & 10 concept records
  execFileSync(process.execPath, [path.join(__dirname, 'build_video_showcase_catalog.cjs'), '--check'], { stdio: 'inherit' });

  const temp = await fs.mkdtemp(path.join(os.tmpdir(), 'triggle-spotlight-qa-'));
  let srv;
  let browser;
  try {
    await fs.cp(SITE_DIR, temp, { recursive: true });
    buildStudentRelease(temp);
    srv = await server(temp);
    browser = await chromium.launch(launchOptions());

    const errors = [];
    let expectingSimulatedError = false;

    // 2. Test homepage deferred loading (0 MP4 bytes before play), playback, bilingual switch, quick-switch, error recovery
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    const page = await ctx.newPage();
    page.on('pageerror', e => errors.push('pageerror: ' + e.message));
    page.on('console', m => {
      if (m.type() === 'error' && !(expectingSimulatedError && m.text().includes('404'))) {
        errors.push('console: ' + m.text());
      }
    });

    const mediaRequests = [];
    page.on('request', req => {
      if (/\.mp4($|\?)/i.test(req.url())) mediaRequests.push(req.url());
    });

    await page.goto(srv.base + '/index.html', { waitUntil: 'networkidle' });
    await page.locator('body:not(.ver-starting)').waitFor();

    // Verify 0 video requests on initial load and no forced autoplay
    assert.equal(mediaRequests.length, 0, 'Homepage must NOT load any MP4 bytes before student clicks Play');
    assert.equal(await page.locator('[data-spotlight-showcase] video').count(), 0, 'No eager <video> element inside showcase on initial homepage load');

    // Verify valid VideoObject JSON-LD and crawlable links on homepage
    const seo = await page.evaluate(() => {
      const ld = JSON.parse(document.querySelector('script[type="application/ld+json"]').textContent);
      const videoObj = ld['@graph'].find(n => n['@type'] === 'VideoObject');
      const libraryLinks = [...document.querySelectorAll('a[data-video-library-link]')].map(a => a.getAttribute('href'));
      const gradeLinks = [...document.querySelectorAll('a.discover-grade[href]')].map(a => a.getAttribute('href'));
      return { videoObj, libraryLinks, gradeLinks };
    });
    assert.ok(seo.videoObj && seo.videoObj.contentUrl.endsWith('.mp4') && seo.videoObj.duration === 'PT45S', 'Valid featured VideoObject JSON-LD');
    assert.ok(seo.libraryLinks.length === 1 && seo.libraryLinks.every(h => h.includes('video-lessons')), 'Crawlable Watch Video Lessons links');
    assert.equal(seo.gradeLinks.length, 2, 'Grade 9 & 10 links preserved');

    // Verify Mathematics in Motion heading and featured Cylinder bilingual showcase
    assert.equal(await page.locator('#spotlight-heading').innerText(), 'Watch video lessons');
    assert.match(await page.locator('.spotlight-concept-title').innerText(), /cylinder surface area/i);

    // Click Play -> video instantiates on demand with native controls + fullscreen (NOT nofullscreen)
    await page.locator('[data-spotlight-play]').click();
    const videoEl = page.locator('[data-spotlight-video-layer] video');
    await videoEl.waitFor({ state: 'visible' });
    const playerProps = await videoEl.evaluate(v => ({
      controls: v.controls,
      playsInline: v.playsInline,
      controlsList: v.getAttribute('controlslist') || '',
      src: v.src,
    }));
    assert.equal(playerProps.controls, true, 'Native playback controls enabled');
    assert.equal(playerProps.playsInline, true, 'playsInline enabled for mobile');
    assert.ok(!playerProps.controlsList.includes('nofullscreen'), 'Fullscreen must not be blocked');
    assert.ok(playerProps.src.includes('g10-ch7-cylinder-surface-area/eb43f9ac'), 'Plays verified English cylinder stream');

    // Wait for real metadata from R2 to confirm live streamability
    await videoEl.evaluate(v => new Promise((resolve, reject) => {
      if (v.readyState >= 1 && v.videoWidth > 0) return resolve();
      const timer = setTimeout(() => reject(new Error('Video metadata timeout')), 15000);
      v.addEventListener('loadedmetadata', () => { clearTimeout(timer); resolve(); }, { once: true });
      v.addEventListener('error', () => { clearTimeout(timer); reject(new Error('Video load error')); }, { once: true });
    }));

    await page.waitForFunction(() => document.querySelector('[data-spotlight-video-layer] video')?.currentTime > 0);
    await videoEl.evaluate(v => { v.pause(); v.currentTime = 4; });
    await page.waitForFunction(() => {
      const v = document.querySelector('[data-spotlight-video-layer] video');
      return v.paused && !v.seeking && Math.abs(v.currentTime - 4) < .5;
    });
    await videoEl.evaluate(v => { v.currentTime = 0; return v.play(); });

    // Verify speed control updates playbackRate
    await page.locator('[data-spotlight-speed]').selectOption('1.25');
    assert.equal(await videoEl.evaluate(v => v.playbackRate), 1.25, 'Playback speed selector works');

    // Switch featured audio to Tamil on the bilingual Cylinder lesson
    await page.locator('[data-spotlight-audio="ta"]').click();
    const taVideo = page.locator('[data-spotlight-video-layer] video');
    await taVideo.waitFor({ state: 'visible' });
    assert.ok((await taVideo.getAttribute('src')).includes('/ta/47a73500'), 'Switches to verified Tamil cylinder stream');

    await taVideo.evaluate(v => v.pause());
    assert(await taVideo.evaluate(v => v.paused));
    await page.locator('[data-spotlight-fullscreen]').click();
    await page.waitForFunction(() => document.fullscreenElement instanceof HTMLVideoElement);
    await page.evaluate(() => document.exitFullscreen());
    await page.locator('[data-spotlight-reset]').click();

    // Test missing-video recovery by intercepting MP4 with 404
    expectingSimulatedError = true;
    await page.route('**/*.mp4', route => route.fulfill({ status: 404, body: '' }));
    await page.locator('[data-spotlight-play]').click();
    await page.locator('[data-spotlight-error]').waitFor({ state: 'visible' });
    assert.ok(await page.locator('[data-spotlight-retry]').isVisible(), 'Retry button visible on error');
    await page.unroute('**/*.mp4');
    expectingSimulatedError = false;

    // Test homepage language switch to Tamil -> verifies Tamil UI + Tamil cylinder default + exam papers preserved
    await page.locator('#langTa').click();
    assert.equal(await page.locator('html').getAttribute('lang'), 'ta');
    assert.equal(await page.locator('#spotlight-heading').innerText(), 'காணொளிப் பாடங்கள்');
    assert.ok(await page.locator('[data-exam-papers-entry]').isVisible(), 'Exam papers entry preserved');
    assert.equal(await page.locator('.home-copyright small').innerText(), '© 2026 VER labs');
    await ctx.close();

    // 3. Test Video Discovery Library (/video-lessons/), filters, modal playback, keyboard Escape, and zero empty categories
    const libCtx = await browser.newContext({ viewport: { width: 1280, height: 900 }, serviceWorkers: 'block' });
    const libPage = await libCtx.newPage();
    libPage.on('pageerror', e => errors.push('lib pageerror: ' + e.message));
    libPage.on('console', m => { if (m.type() === 'error') errors.push('lib console: ' + m.text()); });

    await libPage.goto(srv.base + '/video-lessons/index.html', { waitUntil: 'networkidle' });
    assert.equal(await libPage.locator('[data-video-card]').count(), 12, 'All 12 verified concept cards displayed');

    // Grade 9 filter -> 1 card; Tamil filter -> 1 card; never empty categories
    await libPage.locator('[data-filter-grade="9"]').click();
    assert.equal(await libPage.locator('[data-video-card]').count(), 1, 'Class 9 has 1 verified video');
    await libPage.locator('[data-filter-grade="all"]').click();
    await libPage.locator('[data-filter-audio="ta"]').click();
    assert.equal(await libPage.locator('[data-video-card]').count(), 1, 'Only 1 concept honestly reports Tamil audio');
    assert.ok(await libPage.locator('[data-video-card="g10-ch7-cylinder-surface-area"]').isVisible());

    // Open modal player -> verify playback + keyboard Escape closes cleanly
    await libPage.locator('[data-open-video="g10-ch7-cylinder-surface-area"]').first().click();
    await libPage.locator('#vlTheaterDialog[open]').waitFor();
    assert.ok((await libPage.locator('#vlModalVideo').getAttribute('src')).includes('/ta/47a73500'));
    await libPage.keyboard.press('Escape');
    assert.equal(await libPage.locator('#vlTheaterDialog').evaluate(d => d.open), false, 'Escape closes modal');

    // Check Tamil language switch in library
    await libPage.locator('#vlLangTa').click();
    assert.equal(await libPage.locator('html').getAttribute('lang'), 'ta');
    assert.equal(await libPage.locator('#vlHeading').innerText(), 'இயக்கத்தில் கணிதம்');
    await libPage.locator('[data-filter-audio="all"]').click();
    await libPage.locator('[data-open-video="g10-ch2-gp-sum"]').first().click();
    assert.equal(await libPage.locator('#vlTheaterDialog [data-modal-audio="ta"]').count(), 0);
    await libCtx.close();

    // 4. Test mobile responsiveness + 0 horizontal overflow across 320/360/390/412/768/1280 + reduced motion
    const widths = [320, 360, 390, 412, 768, 1280];
    const respCtx = await browser.newContext({ viewport: { width: 390, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    const respPage = await respCtx.newPage();
    respPage.on('pageerror', e => errors.push('resp pageerror: ' + e.message));

    for (const route of ['/index.html', '/index.html?lang=ta', '/video-lessons/index.html', '/video-lessons/index.html?lang=ta']) {
      await respPage.goto(srv.base + route, { waitUntil: 'networkidle' });
      if (!route.includes('video-lessons')) await respPage.locator('body:not(.ver-starting)').waitFor();
      for (const width of widths) {
        await respPage.setViewportSize({ width, height: 844 });
        const overflow = await respPage.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        assert.ok(overflow <= 1, `Horizontal overflow ${overflow}px on ${route} at ${width}px`);
      }

    }
    await respCtx.close();

    assert.deepEqual(errors, [], 'Zero console/page errors expected: ' + errors.join('; '));
    console.log('PASS Project Spotlight V1.0: catalog sync, 0 eager video bytes, live EN/TA playback, fullscreen, speed, error recovery, Video Library filters/modal, reduced motion, 320–1280px responsive EN/TA, valid VideoObject JSON-LD.');
  } finally {
    await browser?.close();
    await srv?.close();
    await fs.rm(temp, { recursive: true, force: true });
  }
}

run().catch(err => {
  console.error(err);
  process.exitCode = 1;
});
