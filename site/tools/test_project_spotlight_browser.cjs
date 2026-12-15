'use strict';

// The homepage has no media dependencies. Lessons and the library share the
// published language policy while keeping written content in both languages.
const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const { chromium } = require('playwright');
const { buildStudentRelease } = require('./build_student_release.cjs');
const { server, launchOptions } = require('./dashboard_test_support.cjs');

const site = path.resolve(__dirname, '..');
const cylinder = 'g10-ch7-cylinder-surface-area';
const englishStream = /\/g10-ch7-cylinder-surface-area\/eb43f9ac[a-f0-9]{56}\.mp4$/;
const media = /\.(?:mp4|webm|wav|mp3|aac)(?:$|\?)/i;
const showcase = '[data-spotlight-showcase], .home-video-showcase, [data-video-library-link]';
const sections = ['discover-home-classes', 'home-copyright'];

async function run() {
  execFileSync(process.execPath, [path.join(__dirname, 'build_video_showcase_catalog.cjs'), '--check'], {stdio: 'inherit'});
  const stage = await fs.mkdtemp(path.join(os.tmpdir(), 'triggle-media-qa-'));
  let srv;
  let browser;
  try {
    await fs.cp(site, stage, {recursive: true});
    process.env.G12_ACCESS_MODE = 'PUBLIC';
    process.env.TRIGGLE_G12_HOME_CARD = '1';
    buildStudentRelease(stage);
    srv = await server(stage);
    browser = await chromium.launch({channel: 'chromium', ...launchOptions()});
    const page = await browser.newPage({viewport: {width: 390, height: 844}, reducedMotion: 'reduce', serviceWorkers: 'block'});
    for(const lang of ['en','ta']){
      await page.goto(srv.base+'/?class=10&chapter=g10-ch7&section=concepts&concept=1&lang='+lang);
      await page.locator('.g10ch4-studio').waitFor();
      const enabled=await page.evaluate(()=>window.TriggleFeatureFlags.learnThroughVisuals);
      assert.equal(typeof enabled,'boolean');
      if(!enabled){
        assert.equal(await page.locator('.sp2-concept-video-button, .sp2-concept-video-dialog').count(),0);
        await page.goto(srv.base+'/video-lessons/?lang='+lang+'&play='+cylinder);
        await page.waitForURL(url=>url.pathname.endsWith('/index.html')&&url.searchParams.get('lang')===lang);
        assert.equal(await page.locator('[data-video-card]').count(),0);
      }
    }
    // Exercise the original library and player contracts in a test-only enabled browser.
    await page.addInitScript("(() => { let flags; Object.defineProperty(window, 'TriggleFeatureFlags', {configurable:true,get(){return flags;},set(value){flags=Object.freeze({...value,learnThroughVisuals:true});}}); })()");
    const requests = [];
    const errors = [];
    page.on('request', request => requests.push(request.url()));
    page.on('pageerror', error => errors.push(error.message));
    const order = root => [...root.querySelector('.discover-home-minimal').children].map(node => node.className);

    for (const lang of ['en', 'ta']) {
      requests.length = 0;
      await page.goto(srv.base + '/?lang=' + lang);
      await page.locator('body:not(.ver-starting)').waitFor();
      assert.deepEqual(await page.locator('#startup-' + lang).evaluate(node =>
        [...node.content.querySelector('.discover-home-minimal').children].map(item => item.className)), sections);
      assert.deepEqual(await page.locator('#discoveryView').evaluate(order), sections);
      assert.equal(await page.locator(showcase).count(), 0);
      assert.equal(requests.some(url => media.test(url) || /video-showcase|video-posters/.test(url)), false);
      assert.equal(await page.locator('#startup-' + lang).evaluate(node =>
        node.content.querySelectorAll('a[href*="video-lessons"]').length), 0);
      assert.equal(await page.locator('#discoveryView a[href*="video-lessons"]').count(), 0);
      await page.goto(srv.base + '/video-lessons/?lang=' + lang);
      await page.locator('#vlHeading').waitFor();
      assert.equal(await page.locator('html').getAttribute('lang'), lang);
      await page.goBack();
      await page.locator('body:not(.ver-starting)').waitFor();
      assert.equal(await page.locator('.home-exam-section, [data-exam-papers-entry]').count(), 0);
      for (const grade of [10, 12]) {
        const query = new URLSearchParams({lang, ...(grade === 12 && {class: '12', mode: 'public'})});
        await page.goto(srv.base + '/exam-papers/?' + query);
        await page.locator('.ep-card').first().waitFor();
        assert.equal(await page.locator('html').getAttribute('lang'), lang);
        assert(await page.locator('.ep-card a[data-answer-key]').count() > 0);
      }

      requests.length = 0;
      await page.goto(srv.base + '/?class=10&chapter=g10-ch7&section=concepts&concept=1&lang=' + lang);
      const button = page.locator('.sp2-concept-video-button');
      await button.waitFor();
      if (lang === 'ta') assert.match(await button.innerText(), /ஆங்கிலக் குரல்/);
      await button.click();
      const video = page.locator('.sp2-concept-video-dialog video');
      assert.match(await video.getAttribute('src'), englishStream);
      assert(await video.evaluate(v => v.controls && v.playsInline && v.paused && !v.autoplay));
      assert.equal(requests.some(url => media.test(url)), false, 'Opening a lesson player does not start streaming');
      await page.keyboard.press('Escape');
      assert.equal(await video.count(), 0);
    }

    await page.goto(srv.base + '/video-lessons/?lang=en');
    assert.equal(await page.locator('[data-video-card]').count(), 12);
    await page.locator('[data-filter-grade="9"]').click();
    assert.equal(await page.locator('[data-video-card]').count(), 1);
    await page.locator('[data-filter-grade="all"]').click();
    await page.locator('#vlLangTa').click();
    assert.equal(await page.locator('#vlHeading').innerText(), 'இயக்கத்தில் கணிதம்');
    assert.equal(await page.locator('[data-filter-audio], .is-bilingual').count(), 0);
    const filtered = await page.evaluate(() => {
      const allowed = window.TRIGGLE_VIDEO_CATALOG.videos.every(item =>
        Object.keys(item.streams).join() === 'en' && window.TriggleVideoShowcase.resolveStream(item));
      const taOnly = {language: 'ta', src: 'https://pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev/ta.mp4'};
      return [
        allowed,
        window.TriggleVideoShowcase.resolveStream({streams: {ta: taOnly}}),
        window.TriggleVideoShowcase.resolveStream({streams: {en: taOnly}}),
        Boolean(window.TriggleMediaLanguage.lessonVideo({localizedVideos: {ta: taOnly}})),
      ];
    });
    assert.deepEqual(filtered, [true, null, null, false]);

    const watch = page.locator(`[data-open-video="${cylinder}"]`).first();
    await watch.click();
    const video = page.locator('#vlModalVideo');
    assert.match(await video.getAttribute('src'), englishStream);
    assert.match(await page.locator('#vlModalAudioBox').innerText(), /ஆங்கிலக் குரல்/);
    assert(await video.evaluate(v => v.paused && v.controls && v.playsInline && !v.autoplay));
    await video.evaluate(v => v.play());
    await page.waitForFunction(() => document.querySelector('#vlModalVideo').currentTime > 0);
    await video.evaluate(v => { v.pause(); v.currentTime = 4; });
    await page.waitForFunction(() => {
      const player = document.querySelector('#vlModalVideo');
      return !player.seeking && Math.abs(player.currentTime - 4) < .5;
    });
    await page.locator('#vlModalSpeed').selectOption('1.25');
    assert.equal(await video.evaluate(v => v.playbackRate), 1.25);
    await page.locator('#vlModalFullscreen').click();
    await page.waitForFunction(() => document.fullscreenElement instanceof HTMLVideoElement);
    await page.evaluate(() => document.exitFullscreen());
    await video.evaluate(v => { v.currentTime = 0; return v.play(); });
    await page.keyboard.press('Escape');
    assert(await watch.evaluate(button => button === document.activeElement));

    await page.route('**/*.mp4', route => route.fulfill({status: 404}));
    await watch.click();
    await video.evaluate(v => v.play().catch(() => {}));
    await page.locator('#vlModalError').waitFor();
    await page.locator('#vlModalRetry').click();
    await page.unroute('**/*.mp4');
    await page.keyboard.press('Escape');
    assert(requests.filter(url => media.test(url)).every(url => !/\/ta\//.test(url)));
    assert.deepEqual(errors, []);

    console.log('PASS bilingual public home and exam links, English-only lesson and library playback, seek, replay, fullscreen, retry and focus');
  } finally {
    await browser?.close();
    await srv?.close();
    await fs.rm(stage, {recursive: true, force: true});
  }
}

run().catch(error => { console.error(error); process.exitCode = 1; });
