'use strict';
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const {chromium} = require('playwright');
const {buildStudentRelease} = require('./build_student_release.cjs');
const {launchOptions} = require('./dashboard_test_support.cjs');

const repo = path.resolve(__dirname, '../..');
const site = path.resolve(__dirname, '..');

function checkStaticArtifacts(ghDir, cfDir) {
  // 1. robots.txt exists at root and blocks G11/12 + legacy/internal pages while declaring sitemaps
  const robots = fs.readFileSync(path.join(cfDir, 'robots.txt'), 'utf8');
  assert(robots.includes('User-agent: *'), 'robots.txt missing User-agent');
  assert(robots.includes('Allow: /'), 'robots.txt missing Allow: /');
  for (const rule of [
    'Disallow: /dashboard/',
    'Disallow: /site/matrix-pilot',
    'Disallow: /site/grades-legacy',
    'Disallow: /site/class9-classic',
    'Disallow: /site/playground',
    'Disallow: /*class=11',
    'Disallow: /*class=12',
    'Disallow: /*chapter=g11-',
    'Disallow: /*chapter=g12-',
    'Sitemap: https://samacheermaths.in/sitemap.xml',
    'Sitemap: https://samacheermaths.in/site/sitemap.xml',
  ]) assert(robots.includes(rule), 'robots.txt missing rule: ' + rule);

  // 2. Both root /sitemap.xml and /site/sitemap.xml match and include 40 canonical URLs + 120 hreflang alternates
  const rootSitemap = fs.readFileSync(path.join(cfDir, 'sitemap.xml'), 'utf8');
  const siteSitemap = fs.readFileSync(path.join(cfDir, 'site/sitemap.xml'), 'utf8');
  assert.equal(rootSitemap, siteSitemap, 'Root and site sitemaps must match');
  const locs = [...rootSitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1].replace(/&amp;/g, '&'));
  assert.equal(locs.length, 40, 'Expected 40 sitemap URLs');
  assert.equal(new Set(locs).size, 40, 'Sitemap URLs must be unique');
  assert(locs.every(u => u.startsWith('https://samacheermaths.in/site/')), 'All sitemap URLs must target samacheermaths.in/site/');
  assert(!locs.some(u => /class=1[12]|g1[12]-|github\.io|pages\.dev/.test(u)), 'Sitemap must never expose G11/G12 or mirror hosts');
  for (let i = 1; i <= 9; i++) {
    assert(locs.includes(`https://samacheermaths.in/site/?class=9&chapter=g9-ch${i}`), `Missing EN g9-ch${i}`);
    assert(locs.includes(`https://samacheermaths.in/site/?class=9&chapter=g9-ch${i}&lang=ta`), `Missing TA g9-ch${i}`);
  }
  for (let i = 1; i <= 8; i++) {
    assert(locs.includes(`https://samacheermaths.in/site/?class=10&chapter=g10-ch${i}`), `Missing EN g10-ch${i}`);
    assert(locs.includes(`https://samacheermaths.in/site/?class=10&chapter=g10-ch${i}&lang=ta`), `Missing TA g10-ch${i}`);
  }
  const alternates = [...rootSitemap.matchAll(/<xhtml:link rel="alternate" hreflang="(en|ta|x-default)" href="([^"]+)"\/>/g)];
  assert.equal(alternates.length, 120, 'Expected 3 hreflang links per 40 URLs');

  // 3. Duplicate indexing guard: GitHub Pages has mirror noindex; Cloudflare production strips it; _headers blocks pages.dev
  const ghHtml = fs.readFileSync(path.join(ghDir, 'site/index.html'), 'utf8');
  assert(ghHtml.includes('<meta name="robots" content="noindex,follow" data-github-pages-mirror>'), 'GH Pages build must carry mirror noindex');
  assert(ghHtml.includes('<link rel="canonical" href="https://samacheermaths.in/site/">'), 'GH Pages build must canonicalize to samacheermaths.in');
  const cfHtml = fs.readFileSync(path.join(cfDir, 'site/index.html'), 'utf8');
  const cfHead = cfHtml.split('</head>')[0];
  assert(!cfHead.includes('data-github-pages-mirror') && !cfHead.includes('<meta name="robots"'), 'Cloudflare production head must remain indexable');
  assert(cfHead.includes('<link rel="canonical" href="https://samacheermaths.in/site/">'), 'Cloudflare canonical must point to samacheermaths.in/site/');
  const cfRoot = fs.readFileSync(path.join(cfDir, 'index.html'), 'utf8');
  assert(cfRoot.includes('<link rel="canonical" href="https://samacheermaths.in/site/">'), 'Root index.html must use absolute canonical');
  const headers = fs.readFileSync(path.join(cfDir, '_headers'), 'utf8');
  assert(headers.includes('https://triggle-direct.pages.dev/*\n  X-Robots-Tag: noindex, nofollow'), '_headers must noindex triggle-direct.pages.dev');
  assert(headers.includes('https://*.triggle-direct.pages.dev/*\n  X-Robots-Tag: noindex, nofollow'), '_headers must noindex preview pages.dev subdomains');

  // 4. Staged unfinished Grade 11/12 and legacy archive HTML pages carry noindex
  for (const legacy of ['matrix-pilot.html', 'grades-legacy.html', 'class9-classic.html', 'playground.html', 'grades.html', 'teacher-review.html']) {
    const content = fs.readFileSync(path.join(cfDir, 'site', legacy), 'utf8');
    assert(/<meta name="robots" content="noindex/i.test(content), `${legacy} must contain meta robots noindex`);
  }
  console.log('PASS Lighthouse static SEO: robots.txt, 40-URL bilingual hreflang sitemap, cross-host duplicate protection, and legacy/G11-12 noindex');
}

async function checkGrade12SearchArtifacts(temp) {
  const stage = path.join(temp, 'grade-12-search');
  const stagedSite = path.join(stage, 'site');
  const builder = path.join(site, 'tools/build_student_release.cjs');
  const readerBuilder = path.join(repo, 'development/g12/build.py');
  const adapter = path.join(site, 'tools/adapt_cloudflare_release.py');
  const stageEnv = {...process.env, TRIGGLE_G12_HOME_CARD: '1', TRIGGLE_G12_PREVIEW: '0',
    G12_ACCESS_MODE: 'LOCKED', G12_INDEXING_RELEASE: 'RELEASED'};
  await fsp.cp(site, stagedSite, {recursive: true});
  await fsp.cp(path.join(repo, 'index.html'), path.join(stage, 'index.html'));
  await fsp.cp(path.join(repo, 'robots.txt'), path.join(stage, 'robots.txt'));
  execFileSync(process.execPath, [builder, stagedSite], {env: stageEnv});
  assert(!fs.existsSync(path.join(stagedSite, 'class-12')), 'Locked build must omit the Grade 12 search pages');
  const mirror = path.join(temp, 'grade-12-mirror');
  const mirrorSite = path.join(mirror, 'site');
  await fsp.cp(site, mirrorSite, {recursive: true});
  await fsp.cp(path.join(repo, 'index.html'), path.join(mirror, 'index.html'));
  await fsp.cp(path.join(repo, 'robots.txt'), path.join(mirror, 'robots.txt'));
  execFileSync(process.execPath, [builder, mirrorSite], {env: {...stageEnv, G12_ACCESS_MODE: 'PUBLIC'}});
  assert(!fs.existsSync(path.join(mirrorSite, 'g12-preview/questions.json')), 'Search pages must not publish the reader payload on GitHub Pages');
  const dir = path.join(mirrorSite, 'class-12');
  const routes = ['', ...Array.from({length: 12}, (_, i) => `chapter-${i+1}/`)];
  const pages = routes.map(route => route + 'index.html');
  assert.deepEqual(fs.readdirSync(dir).sort(), ['index.html', ...routes.slice(1).map(route => route.slice(0,-1))].sort());
  const sitemap = fs.readFileSync(path.join(mirrorSite, 'sitemap.xml'), 'utf8');
  assert.equal((sitemap.match(/<loc>/g) || []).length, 53);
  assert(!/<loc>[^<]*#/.test(sitemap), 'Sitemap must omit reader fragments');
  const mirrorMeta = 'data-github-pages-mirror';
  const home = fs.readFileSync(path.join(mirrorSite, 'index.html'), 'utf8');
  assert(home.includes('href="./class-12/"') && home.includes('Classes 9, 10 and 12'));
  for (let i = 0; i < pages.length; i++) {
    const html = fs.readFileSync(path.join(dir, pages[i]), 'utf8');
    const canonical = 'https://samacheermaths.in/site/class-12/' + routes[i];
    assert(html.includes(mirrorMeta) && html.includes(`rel="canonical" href="${canonical}"`));
    assert(sitemap.includes(`<loc>${canonical}</loc>`) && html.includes('lang="ta"'));
    if (i) {
      assert.equal(html.includes('Teacher password required'), i !== 1);
      assert.doesNotMatch(html, /g12-ch\d+-(?:ex|example)|questions\.json|\/teacher\//);
      for (const language of ['en', 'ta']) {
        assert(html.includes(`../../g12-preview/?lang=${language}#chapter-${i}`));
        assert(html.includes(`../../g12-preview/?lang=${language}#ex-${i}.`));
      }
    }
  }
  // The Cloudflare pipeline attaches the verified reader only after unpacking the mirror.
  execFileSync('python3', [readerBuilder, '--production', path.join(mirrorSite, 'g12-preview')]);
  execFileSync('python3', [adapter, mirror]);
  for (const file of pages) {
    assert(!fs.readFileSync(path.join(dir, file), 'utf8').includes(mirrorMeta));
  }
  const reader = fs.readFileSync(path.join(mirrorSite, 'g12-preview/index.html'), 'utf8');
  assert(reader.includes('content="noindex,nofollow"'), 'Fragment reader must retain noindex');
  console.log('PASS Lighthouse Grade 12 search publication guard, 13 bilingual static pages, canonical links, and Cloudflare mirror policy');
}

async function serveCf(root) {
  const types = {
    '.html': 'text/html; charset=utf-8', '.js': 'application/javascript', '.json': 'application/json',
    '.css': 'text/css', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
    '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json',
    '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8',
  };
  const server = http.createServer(async (req, res) => {
    const {pathname, search} = new URL(req.url, 'http://localhost');
    if (pathname === '/site/index.html') { res.writeHead(308, {Location: '/site/' + search}).end(); return; }
    const file = path.resolve(root, '.' + pathname + (pathname.endsWith('/') ? 'index.html' : ''));
    try {
      assert(file.startsWith(root + path.sep));
      const body = await fsp.readFile(file);
      res.writeHead(200, {'Content-Type': types[path.extname(file)] || 'application/octet-stream'}).end(body);
    } catch {
      res.writeHead(404).end();
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return {base: `http://127.0.0.1:${server.address().port}/site/`, close: () => new Promise(r => server.close(r))};
}

async function checkRenderedCrawlability(cfDir) {
  const host = await serveCf(cfDir);
  const browser = await chromium.launch(launchOptions());
  try {
    const context = await browser.newContext({viewport: {width: 390, height: 844}, isMobile: true, serviceWorkers: 'block'});
    const page = await context.newPage();

    // Home EN & TA: crawlable grade <a href> links + localized meta description + preserved titles
    await page.goto(host.base);
    await page.locator('body:not(.ver-starting)').waitFor();
    const homeEn = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name=description]').content,
      canon: document.querySelector('link[rel=canonical]').href,
      gradeLinks: [...document.querySelectorAll('a.discover-grade[href]')].map(a => a.getAttribute('href')),
    }));
    assert.equal(homeEn.title, 'Samacheer Maths');
    assert(homeEn.desc.includes('Samacheer Kalvi Maths'), homeEn.desc);
    assert.equal(homeEn.canon, 'https://samacheermaths.in/site/');
    assert.deepEqual(homeEn.gradeLinks, ['./?class=9', './?class=10']);

    await page.goto(host.base + '?lang=ta');
    await page.locator('body:not(.ver-starting)').waitFor();
    const homeTa = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name=description]').content,
      canon: document.querySelector('link[rel=canonical]').href,
      gradeLinks: [...document.querySelectorAll('a.discover-grade[href]')].map(a => a.getAttribute('href')),
    }));
    assert.equal(homeTa.title, 'சமச்சீர் கணிதம்');
    assert(homeTa.desc.includes('சமச்சீர் கல்வி கணிதம்') && homeTa.desc.includes('9, 10') && homeTa.desc.includes('தமிழிலும்'), homeTa.desc);
    assert.equal(homeTa.canon, 'https://samacheermaths.in/site/?lang=ta');
    assert.deepEqual(homeTa.gradeLinks, ['./?class=9&lang=ta', './?class=10&lang=ta']);

    // Class 9 & Class 10 EN & TA: all 17 chapters exposed as crawlable <a href> links + bilingual metadata
    for (const [grade, count, expectedEnTerm, expectedTaTerm] of [
      [9, 9, 'Class 9 Maths Solutions', 'ஒன்பதாம் வகுப்பு கணிதம்'],
      [10, 8, 'Class 10 Maths Solutions', 'பத்தாம் வகுப்பு கணிதம்'],
    ]) {
      await page.goto(`${host.base}?class=${grade}`);
      await page.locator('body:not(.ver-starting)').waitFor();
      const enDir = await page.evaluate(() => ({
        title: document.title,
        desc: document.querySelector('meta[name=description]').content,
        canon: document.querySelector('link[rel=canonical]').href,
        links: [...document.querySelectorAll('a.discover-chapter[href]')].map(a => a.getAttribute('href')),
      }));
      assert(enDir.title.includes(expectedEnTerm), enDir.title);
      assert.equal(enDir.canon, `https://samacheermaths.in/site/?class=${grade}`);
      assert.equal(enDir.links.length, count);
      for (let i = 1; i <= count; i++) assert(enDir.links.includes(`./?class=${grade}&chapter=g${grade}-ch${i}`), enDir.links.join(', '));

      await page.goto(`${host.base}?class=${grade}&lang=ta`);
      await page.locator('body:not(.ver-starting)').waitFor();
      const taDir = await page.evaluate(() => ({
        title: document.title,
        desc: document.querySelector('meta[name=description]').content,
        canon: document.querySelector('link[rel=canonical]').href,
        links: [...document.querySelectorAll('a.discover-chapter[href]')].map(a => a.getAttribute('href')),
      }));
      assert(taDir.title.includes(expectedTaTerm), taDir.title);
      assert(taDir.desc.includes(expectedTaTerm), taDir.desc);
      assert.equal(taDir.canon, `https://samacheermaths.in/site/?class=${grade}&lang=ta`);
      assert.equal(taDir.links.length, count);
      for (let i = 1; i <= count; i++) assert(taDir.links.includes(`./?class=${grade}&chapter=g${grade}-ch${i}&lang=ta`), taDir.links.join(', '));
    }

    // Chapter page EN & TA: unique title + description + canonical + hreflang
    await page.goto(`${host.base}?class=10&chapter=g10-ch1&lang=ta`);
    await page.locator('body:not(.ver-starting)').waitFor();
    const ch10Ta = await page.evaluate(() => ({
      title: document.title,
      desc: document.querySelector('meta[name=description]').content,
      canon: document.querySelector('link[rel=canonical]').href,
    }));
    assert(ch10Ta.title.includes('உறவுகளும் சார்புகளும்') && ch10Ta.title.includes('பத்தாம் வகுப்பு கணிதம்'), ch10Ta.title);
    assert(ch10Ta.desc.includes('உறவுகளும் சார்புகளும்') && ch10Ta.desc.includes('பத்தாம் வகுப்பு கணிதம்'), ch10Ta.desc);
    assert.equal(ch10Ta.canon, 'https://samacheermaths.in/site/?class=10&chapter=g10-ch1&lang=ta');

    // Retired Grade 11/12 redirects to home with home canonical
    for (const retired of ['?class=11', '?class=12', '?chapter=g11-ch1', '?chapter=g12-ch1']) {
      await page.goto(host.base + retired);
      await page.locator('body:not(.ver-starting)').waitFor();
      assert.equal(new URL(page.url()).search, '');
      assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'), 'https://samacheermaths.in/site/');
    }
    console.log('PASS Lighthouse rendered crawlability: crawlable <a href> links to Classes 9–10 and all 17 chapters (EN/TA), bilingual titles/descriptions, and G11/12 redirects');
  } finally {
    await browser.close();
    await host.close();
  }
}

(async () => {
  const temp = await fsp.mkdtemp(path.join(os.tmpdir(), 'triggle-lighthouse-seo-'));
  try {
    const ghDir = path.join(temp, 'gh');
    const cfDir = path.join(temp, 'cf');
    await fsp.mkdir(path.join(ghDir, 'site'), {recursive: true});
    await fsp.cp(path.join(repo, 'index.html'), path.join(ghDir, 'index.html'));
    await fsp.cp(path.join(repo, 'robots.txt'), path.join(ghDir, 'robots.txt'));
    await fsp.cp(site, path.join(ghDir, 'site'), {recursive: true});
    buildStudentRelease(path.join(ghDir, 'site'));
    await fsp.cp(ghDir, cfDir, {recursive: true});
    execFileSync('python3', [path.join(site, 'tools/adapt_cloudflare_release.py'), cfDir], {stdio: 'inherit'});
    checkStaticArtifacts(ghDir, cfDir);
    await checkRenderedCrawlability(cfDir);
    await checkGrade12SearchArtifacts(temp);
  } finally {
    await fsp.rm(temp, {recursive: true, force: true});
  }
})().catch(error => { console.error(error); process.exitCode = 1; });
