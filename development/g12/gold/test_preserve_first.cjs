// Usage: node development/g12/gold/test_preserve_first.cjs STAGE_OR_HTTPS_ORIGIN
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { server, launchOptions } = require('../../../site/tools/dashboard_test_support.cjs');

async function check(browser, origin, lang) {
  const page = await browser.newPage({
    viewport: {width: 360, height: 802}, isMobile: true, hasTouch: true,
    serviceWorkers: 'block', reducedMotion: 'reduce'
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  const visit = async id => {
    await page.goto(origin + '/site/g12-preview/?lang=' + lang + '#g12-ch' + id);
    await page.locator('main[data-route="g12-ch' + id + '"]').waitFor();
  };
  const toggle = () => page.locator('#language').click();
  const detailed = () => page.locator('[data-mode=detailed]').first().click();
  await visit('4-ex4.6-q16');
  assert((await page.locator('.vp-stage h3 annotation').allTextContents()).includes(String.raw`A=\tan^{-1}x`));
  const option = page.locator('.options button').first();
  await option.click();
  const feedback = await page.locator('.options + [role=status]').innerText();
  await toggle();
  assert.equal(await option.getAttribute('aria-pressed'), 'true');
  assert.notEqual(await page.locator('.options + [role=status]').innerText(), feedback);
  await toggle();
  assert.equal(await page.locator('.options + [role=status]').innerText(), feedback);
  await visit('5-ex5.6-q15');
  if (lang === 'en') { await option.click(); await toggle(); }
  assert.equal(await page.locator('.options button:disabled').count(), 4);
  await visit('5-example-5.11');
  await detailed();
  const open = page.locator('.example-figure-open').first();
  await open.click();
  const alt = await page.locator('dialog[open] img').getAttribute('alt');
  assert(alt.includes('CP') && (lang === 'ta' ? alt.includes('செங்குத்து') : alt.includes('perpendicular')));
  await page.keyboard.press('Escape');
  await page.locator('dialog[open]').waitFor({state:'detached'});
  assert(await open.evaluate(n => document.activeElement === n));
  await visit('6-ex6.10-q19');
  const prompt = await page.locator('main').innerText();
  assert(prompt.includes(lang === 'en' ? 'Distance from the origin to the plane' : 'ஆதிப்புள்ளியிலிருந்து'));
  await visit('6-ex6.10-q12');
  for (const name of ['P_1', 'P_2']) {
    const tags = await page.locator('.prompt annotation').allTextContents();
    assert.equal(tags.filter(t => t === name).length, 2);
  }
  await page.setViewportSize({width:412, height:915});
  await visit('6-ex6.10-q17');
  await page.evaluate(() => document.fonts.ready);
  assert(await page.locator('.prompt .formula').evaluate(n => n.scrollWidth <= n.clientWidth + 1));
  await page.setViewportSize({width:360, height:802});
  await visit('6-ex6.1-q9');
  await detailed();
  await page.locator('[data-angle=alpha]').press('End');
  await page.locator('[data-angle=beta]').press('Home');
  await toggle();
  assert.deepEqual(await page.locator('input[data-angle]').evaluateAll(ns => ns.map(n=>+n.value)), [80,10]);
  const result = await page.locator('.vp-check').evaluate(n => +n.dataset.lhs);
  assert(Math.abs(result - Math.cos(70*Math.PI/180)) < 1e-10);
  assert.deepEqual(errors, []);
  console.log('PASS', lang, 'Exam, choice feedback, hold, localized figure, printed prompt and live angles');
  await page.close();
}

(async()=>{
  const target = process.argv[2];
  const host = target.startsWith('https://') ? null : await server(target);
  const browser = await chromium.launch(launchOptions());
  try {
    for (const lang of ['en','ta']) await check(browser, host?.base || target, lang);
  } finally {
    await browser.close();
    await host?.close();
  }
})().catch(e => {console.error(e); process.exitCode=1;});
