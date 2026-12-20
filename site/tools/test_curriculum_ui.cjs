const {viewportHeight} = require('../../tools/mobile-viewports.cjs');
// Run with Playwright installed: node site/tools/test_curriculum_ui.cjs
// Uses the system Chromium when CHROMIUM_PATH is set; otherwise Playwright's browser.
const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const root = path.resolve(__dirname, '..');
async function selectSetIdea(journey,index){
  if(await journey.locator('[data-detail-view]').isVisible())
    await journey.locator('[data-back-index]').click();
  await journey.locator('[data-nav] [data-index="'+index+'"]').click();
}
// Fidelity assertions read the preserved authored text, while the dedicated
// typography suites check the visible glyphs and semantic fraction structure.
const sourceText=locator=>locator.evaluate(node=>{
 const clone=node.cloneNode(true);
 clone.querySelectorAll('.triggle-tex').forEach(el=>el.replaceWith(document.createTextNode(el.dataset.mathFallback)));
 clone.querySelectorAll('math.triggle-math[aria-label]').forEach(el=>el.replaceWith(document.createTextNode(el.getAttribute('aria-label'))));
 return clone.textContent;
});


async function checkZenQuestion(page) {
  const expected=await page.evaluate(()=>{
    const id=new URL(location.href).searchParams.get('question');
    const parts=window.TriggleG9Ch1ZenPresentation.items[id].question[document.documentElement.lang];
    return parts.map(part=>typeof part==='string'?part:part.fallback).join('');
  });
  assert.equal(await sourceText(page.locator('#questionText')),expected,'Default authored wording');
  await page.locator('#pilotOriginalQuestion summary').click();
  const original=page.locator('#pilotOriginalQuestion>div');
  assert(await original.isVisible(),'Original question opens');
  return sourceText(original);
}

async function serve() {
  const server = http.createServer(async (req, res) => {
    try {
      const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      const file = path.resolve(root, '.' + (pathname.endsWith('/') ? pathname + 'index.html' : pathname));
      if (!file.startsWith(root + path.sep)) throw Error('Outside site');
      const body = await fs.readFile(file);
      const types = { '.js': 'application/javascript', '.html': 'text/html', '.css': 'text/css', '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webm': 'video/webm' };
      res.writeHead(200, { 'content-type': types[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store' });
      res.end(body);
    } catch { res.writeHead(404); res.end(); }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  return { server, url: `http://127.0.0.1:${server.address().port}` };
}
// Older interaction tests exercise the expanded state deliberately.
// A separate quiet-reader test verifies that real students start with Q+A only.
async function gotoWithControls(page,...args){
  const navigate=page.goto.bind(page);
  const response=await navigate(...args);
  if(await page.evaluate(()=>Boolean(window.TriggleQuietReader?.isActive())))
    await page.keyboard.press('Tab'); // accessible first-gesture reveal
  return response;
}

async function main() {
  const { server, url } = await serve();
  let browser;
  try {
    browser = await chromium.launch({ headless: true, ...(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}), args: ['--no-sandbox'] });
  } catch (error) {
    await new Promise(resolve => server.close(resolve));
    throw error;
  }
  const errors = [], failedRequests = [];
  let count = 0;
  const contexts = [];
  async function context(width, serviceWorkers = 'block') {
    const ctx = await browser.newContext({ viewport: { width, height: viewportHeight(width, 900) }, serviceWorkers, reducedMotion: 'reduce' });
    contexts.push(ctx);
    await ctx.addInitScript(() => {
      // Existing interaction suites intentionally check the expanded view.
      // On every question rerender (including language changes), emulate the
      // keyboard gesture which reveals controls. The quiet default is checked
      // independently in test_quiet_reader_browser.cjs.
      // Attach AFTER the app and quiet-reader handlers so each route change
      // reveals controls synchronously before the next assertion runs.
      window.addEventListener('load',()=>{
        const revealForLegacyChecks=()=>{
          if(window.TriggleQuietReader?.isActive())
            document.body.dispatchEvent(new KeyboardEvent('keydown',{key:'Tab',bubbles:true}));
        };
        window.addEventListener('triggle:lessonchange',revealForLegacyChecks);
        revealForLegacyChecks();
      });
      // Keep an optional seasonal greeting from changing test focus or layout.
      try { localStorage.setItem('triggle:diwali:last-shown', new Date(Date.now() + 19800000).toISOString().slice(0, 10)); } catch {}
    });
    ctx.on('page', page => {
      page.on('pageerror', error => errors.push(error.message));
      page.on('response', response => { if (response.url().startsWith(url) && response.status() >= 400 && !response.url().endsWith('/favicon.ico')) failedRequests.push(response.url() + ': ' + response.status()); });
    });
    return ctx;
  }
  async function visit(ctx, suffix = '/index.html') {
    const page = await ctx.newPage();
    await gotoWithControls(page,url + suffix);
    await page.waitForFunction(() => window.TRIGGLE_CURRICULUM && document.getElementById('exerciseList').children.length > 0);
    return page;
  }
  async function check(name, run) { await run(); count++; console.log('PASS:', name); }
  async function noOverflow(page, label) {
    const size = await page.evaluate(() => ({ width: innerWidth, scroll: document.documentElement.scrollWidth }));
    assert.ok(size.scroll <= size.width + 1, `${label}: document width ${size.scroll} exceeds viewport ${size.width}`);
  }
  async function checkMinimalHome(page) {
    const home = page.locator('.discover-home-minimal');
    assert.deepEqual(await home.locator(':scope > *').evaluateAll(nodes=>nodes.map(node=>node.className)),
      ['discover-home-classes','home-copyright']);
    assert.equal(await home.locator('.discover-home-recent,#discover-recent-title,.discover-resume-card,.discover-no-recent,.home-video-showcase').count(),0);
    assert.equal(await home.locator('a[href*="video-lessons"]').count(), 0,
      'The home page does not include a video lessons link');
    assert.equal(await home.locator('footer [data-triggle-about]').count(),1);
    assert.equal(await home.locator('.home-about,#home-about-title').count(),0);
    assert.equal(await home.locator('.discover-grade .home-atlas-number').count(),
      await home.locator('.discover-grade').count());
    assert.equal(await home.locator('.home-exam-section, a[href*="exam-papers"]').count(), 0);
  }
  async function openSidebar(page) {
    if (await page.locator('#sidebar').evaluate(el => el.inert)) {
      if (await page.locator('body.zen-reader').count()) await page.locator('#questionPicker').click();
      await page.locator('#browseBtn').click();
    }
  }
  async function selectChapter(page, id) {
    // Direct chapter taps now intentionally begin Exercise N.1.
    // This helper tests the explicit chapter-management deep link instead.
    const grade = Number(id.slice(1, id.indexOf('-')));
    await gotoWithControls(page,url + '/index.html?class=' + grade + '&chapter=' + id);
    await page.locator('#chapterOverview').waitFor({ state: 'visible' });
  }
  try {
    await check('Retired Grade 9/11/12 URLs return to the active Grade 10 home',async()=>{
      const page=await visit(await context(390));
      for(const route of [
        '/index.html?class=11','/index.html?class=12&chapter=g12-ch1',
        '/index.html?class=9&chapter=g11-ch2','/index.html?question=c12-4-4-1-2',
        '/matrix-pilot.html','/grades-legacy.html?class=11','/grades.html?class=12'
      ]){
        await gotoWithControls(page,url+route);
        await page.waitForFunction(()=>!new URL(location.href).searchParams.has('class')&&!new URL(location.href).searchParams.has('chapter')&&!new URL(location.href).searchParams.has('question'));
        assert.equal(await page.locator('.discover-grade-grid [data-grade]').count(),1,route);
        assert.equal(await page.locator('#lessonCard').isVisible(),false,route);
      }
      await page.evaluate(()=>{history.pushState(null,'','?class=12&chapter=g12-ch1');dispatchEvent(new PopStateEvent('popstate'))});
      assert.equal(new URL(page.url()).searchParams.has('class'),false,'Browser history cannot re-open Grade 12');
    });
    // Adaptive reader: Previous/Next remain reachable while the whole page scrolls.
    for(const width of [360,390,412]){
      await check('Adaptive bilingual question navigation at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=10&question=c10-1-1-2-q5');
        const nav=page.locator('#questionNavDock');
        await nav.waitFor({state:'visible'});
        assert.equal(await page.locator('#allChaptersButton').isVisible(),false,'Chapter return is no longer duplicated in footer');
        assert.equal(await nav.locator('button:visible').count(),2,'Only Previous and Next remain');
        assert.equal(await nav.evaluate(el=>getComputedStyle(el).position),'static','Bottom navigation follows the solution');
        assert.equal(await page.locator('.class-dock').isVisible(),false,'No redundant floating grade switcher');
        const prior=await page.evaluate(()=>document.documentElement.scrollHeight);
        assert.ok(prior>900,'Long question needs document scroll');
        const overflow=await page.locator('#stepsRegion').evaluate(el=>getComputedStyle(el).overflowY);
        assert.equal(overflow,'visible','How It Works never scrolls inside its own small pane');
        await page.evaluate(()=>{document.querySelector('#stepsList').style.paddingBottom='1000px';window.scrollTo(0,900);});
        await page.waitForTimeout(60);
        const past=await page.evaluate(()=>document.querySelector('#questionText').getBoundingClientRect().bottom<
          document.querySelector('.appbar').getBoundingClientRect().bottom+8);
        const showing=await page.locator('#questionJump').isVisible();
        assert.equal(showing,past,'Question return link only appears once the question is above its context');
        if(showing){
          await page.locator('#questionJump').click();
          assert.ok((await page.locator('#questionText').boundingBox()).y<175,'Question anchor returns to the source');
        }
        await page.evaluate(()=>{document.querySelector('#stepsList').style.paddingBottom='';});
        // Q5 is the final question of its exercise: Next must not enter 1.3.
        assert.equal(await page.locator('#next').isDisabled(),true,
          'Exercise-bounded Next stops at Q5');
        await page.locator('#previous').click();
        assert.notEqual(new URL(page.url()).searchParams.get('question'),'c10-1-1-2-q5');
        await page.locator('#next').click();
        assert.equal(new URL(page.url()).searchParams.get('question'),'c10-1-1-2-q5');
        await page.locator('#langTa').click();
        assert.equal(await page.locator('html').getAttribute('lang'),'ta');
        await noOverflow(page,'adaptive navigation at '+width+'px');
        await page.locator('#homeBtn').click();
        assert.equal(await nav.isVisible(),false,'Question footer hidden after opening Home');
      });
    }
    await check('Navigation remains keyboard accessible with one solution',async()=>{
      const page=await visit(await context(390),'/index.html?class=10&question=c10-1-1-2-q1');
      const nav=page.locator('#questionNavDock');
      await nav.waitFor({state:'visible'});
      await page.locator('#next').focus();
      assert.equal(await page.evaluate(()=>document.activeElement?.id),'next');
      assert.equal(await nav.evaluate(el=>el.inert),false);
      assert.equal(await page.locator('#tabGuided,#guidedDialog').count(),0);
      assert.ok(await page.locator('#stepsList li:visible').count()>0);
      assert.equal(await nav.isVisible(),true);
      await noOverflow(page,'lesson dialog with stable navigation');
    });
    await check('Reader controls do not appear on chapter menus or float on desktop',async()=>{
      const mobile=await visit(await context(390),'/index.html?class=10&chapter=g10-ch1');
      assert.equal(await mobile.locator('#questionNavDock').isVisible(),false);
      assert.equal(await mobile.locator('#focusNavToggle').isVisible(),false);
      const desktop=await visit(await context(1280),'/index.html?class=10&question=c10-1-1-2-q1');
      assert.equal(await desktop.locator('body').evaluate(el=>el.classList.contains('textbook-reader')),true);
      assert.equal(await desktop.locator('#focusNavToggle').isVisible(),false);
      assert.notEqual(await desktop.locator('#questionNavDock').evaluate(el=>getComputedStyle(el).position),'fixed');
      assert.ok((await desktop.locator('#questionNavDock button:visible').evaluateAll(nodes=>nodes.map(x=>parseFloat(getComputedStyle(x).fontSize)))).every(x=>Math.abs(x-.84*16)<.01));
    });
    for(const width of [360,390,412,1280]){
      await check('Home, class directory, chapter jump, browser Back and Tamil at '+width+'px', async()=>{
        const page=await visit(await context(width),'/index.html');
        await page.locator('#discoveryView').waitFor({state:'visible'});
        assert.equal(await page.locator('#lessonCard').isVisible(),false,'Home must not open an unrelated question');
        assert.equal(await page.locator('#homeBtn').getAttribute('aria-label'),'Samacheer Maths · Home');
        const logo=page.locator('#homeBtn img');
        await logo.waitFor({state:'visible'});
        assert.ok(await logo.evaluate(async img=>{await img.decode();return img.naturalWidth>0;}),'Brand image loads');
        await page.getByText('© 2026 VER labs',{exact:true}).waitFor({state:'visible'});
         assert.deepEqual(await page.locator('#sideClasses button b').allTextContents(),['10'],'Sidebar contains only active grades');
         assert.deepEqual(await page.locator('#classDock button strong').allTextContents(),['10'],'Grade dock contains only active grades');
        assert.deepEqual(await page.locator('.discover-grade-grid [data-grade]').evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.grade))),[10]);
        assert.equal(await page.locator('a[href="./playground.html"]').count(),0,'Retire all Trigonometry Basics shortcuts');
        await checkMinimalHome(page);
        assert.match(await page.locator('#discover-classes-title').innerText(),/Choose your class/);
        assert.deepEqual(await page.locator('.discover-grade-grid [data-grade]').evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.grade))),[10]);
        assert.equal(await page.locator('.discover-hero,.discover-access,.discover-feature,.discover-method,.discover-find,.discover-actions').count(),0,
          'Remove marketing, large welcome, search and extra blocks from home');
        await noOverflow(page,'Home '+width+'px');

        // Class buttons should open a CHAPTER DIRECTORY, not a random saved question.
        await page.locator('.discover-grade-grid [data-grade="10"]').click();
        assert.equal(new URL(page.url()).searchParams.get('class'),'10');
        assert.equal(new URL(page.url()).searchParams.get('browse'),'chapters');
        assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),8);
        assert.equal(await page.locator('#lessonCard').isVisible(),false);
        assert.equal(await page.locator('#discoveryView input[type="search"]').count(),0,'Directory needs no extra search');
        assert.equal(await page.locator('#discover-jump').count(),0,'Chapter cards provide direct navigation');
        await page.locator('[data-switch-class]').focus();
        await page.keyboard.press('Tab');
        const cards=page.locator('.discover-chapter-grid [data-chapter]');
        assert.ok(await cards.first().evaluate(el=>el===document.activeElement&&el.matches(':focus-visible')),
          'Keyboard focus reaches the first chapter card after the class heading');
        const algebra=cards.locator('small').nth(2);
        assert.match(await algebra.innerText(),/^\d+ concepts$/);
        await page.keyboard.press('Tab');
        await page.keyboard.press('Tab');
        assert.equal(await page.locator('[data-chapter="g10-ch3"]').evaluate(el=>el===document.activeElement),true);
        await page.keyboard.press('Enter');
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g10-ch3');
        assert.equal(await page.locator('#chapterOverviewTitle').innerText(),'Algebra');
        assert.equal(await page.locator('.hub-section-card').count(),3);
        assert.deepEqual(await page.locator('.hub-section-card').evaluateAll(nodes=>nodes.map(n=>n.dataset.hubSection)),['concepts','examples','quizzes']);
        await page.locator('.hub-resource-link').click();
        assert.equal(new URL(page.url()).searchParams.get('section'),'sources');
        assert.equal(await page.locator('.hub-source').count()>0,true);
        await page.locator('#homeBtn').click();
        assert.equal(new URL(page.url()).searchParams.has('class'),false);
        assert.equal(await page.locator('#discoveryView').isVisible(),true);
        await page.goBack();
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g10-ch3');
        await page.locator('#homeBtn').click();
        await page.locator('#langTa').click();
        assert.equal(await page.locator('html').getAttribute('lang'),'ta');
        assert.match(await page.locator('#discover-classes-title').innerText(),/வகுப்பை/);
        await checkMinimalHome(page);
        await noOverflow(page,'Tamil Home '+width+'px');
      });
    }
    await check('Desktop home chapter drawer supports keyboard, history and grade navigation',async()=>{
      const page=await visit(await context(1280));
      const menu=page.locator('#sidebar'),trigger=page.locator('#browseBtn');
      assert.equal(await menu.isVisible(),false);
      assert.equal(await menu.evaluate(el=>el.inert),true);
      await trigger.focus();
      await page.keyboard.press('Enter');
      assert.equal(await trigger.getAttribute('aria-expanded'),'true');
      assert.equal(await menu.getAttribute('aria-modal'),'true');
      assert.equal(await menu.isVisible(),true);
      assert.equal(await page.locator('.workspace').evaluate(el=>el.inert),true);
      await page.locator('#search').focus();
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('#exerciseList [data-chapter-id]').first().evaluate(el=>el===document.activeElement),true,
        'Tab moves from search into the chapter list');
      await page.locator('#sidebar [data-triggle-about]').focus();
      await page.keyboard.press('Tab');
      assert.equal(await page.locator('#sidebar .side-brand').evaluate(el=>el===document.activeElement),true);
      await page.keyboard.press('Escape');
      assert.equal(await trigger.getAttribute('aria-expanded'),'false');
      assert.equal(await trigger.evaluate(el=>el===document.activeElement),true);
      await openSidebar(page);
      await page.locator('#backdrop').click();
      assert.equal(await menu.evaluate(el=>el.inert),true);
      await page.keyboard.press('/');
      assert.equal(await page.locator('#search').evaluate(el=>el===document.activeElement),true);
      await page.locator('#sideClasses button').first().click();
      assert.equal(new URL(page.url()).searchParams.get('class'),'10');
      assert.equal(await menu.isVisible(),true,'Desktop grade directory has its persistent sidebar');
      assert.equal(await menu.evaluate(el=>el.inert),false);
      assert.equal(await menu.getAttribute('role'),null);
      await page.goBack();
      assert.equal(await menu.evaluate(el=>el.inert),true,'Returning home collapses the drawer');
      await openSidebar(page);
      await page.locator('#exerciseList [data-chapter-id="g10-ch2"]').click();
      assert.equal(new URL(page.url()).searchParams.get('chapter'),'g10-ch2');
      assert.equal(await page.locator('.workspace').evaluate(el=>el.inert),false);
      await page.setViewportSize({width:390,height:844});
      await page.waitForFunction(()=>document.getElementById('sidebar').inert);
      await openSidebar(page);
      await page.setViewportSize({width:1280,height:900});
      await page.waitForFunction(()=>!document.body.classList.contains('drawer-open'));
      assert.equal(await menu.evaluate(el=>el.inert),false);
    });
    for(const width of [360,390,412,1280]){
      await check('Minimal bilingual home hides saved history and preserves learned progress at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html');
        // Use real bundled IDs so the test does not depend on textbook counts.
        const ids=await page.evaluate(()=>({
          g10:window.TRIGGLE_CLASSES[10].items[0].id,
          g10_2:window.TRIGGLE_CLASSES[10].items[1].id
        }));
        const history=()=>page.evaluate(()=>({
          latest:JSON.parse(localStorage.getItem('triggle.lastOpened.v1')),
          byGrade:JSON.parse(localStorage.getItem('triggle.lastByGrade.v119')),
          learned:JSON.parse(localStorage.getItem('triggle.learned.v119'))
        }));
        await gotoWithControls(page,url+'/index.html?class=10&question='+encodeURIComponent(ids.g10));
        await page.locator('#lessonCard').waitFor({state:'visible'});
        await page.locator('#homeBtn').click();
        await checkMinimalHome(page);
        assert.deepEqual((await history()).latest,{grade:10,questionId:ids.g10});
        await page.goBack();
        assert.equal(new URL(page.url()).searchParams.get('question'),ids.g10);
        const q2=url+'/index.html?class=10&question='+encodeURIComponent(ids.g10_2);
        await gotoWithControls(page,q2);
        await page.locator('#markDone').evaluate(el=>el.click());
        await page.locator('#homeBtn').click();
        await checkMinimalHome(page);
        await page.locator('#langTa').click();
        await page.reload();
        assert.equal(await page.locator('html').getAttribute('lang'),'ta');
        await checkMinimalHome(page);
        assert.deepEqual(await history(),{
          latest:{grade:10,questionId:ids.g10_2},byGrade:{10:ids.g10_2},learned:[ids.g10_2]
        });
        await noOverflow(page,'minimal Tamil home '+width+'px');
        await gotoWithControls(page,q2);
        assert.equal(await page.locator('#markDone').getAttribute('aria-pressed'),'true');
      });
    }
    for(const width of [360,390,412,768,1280]){
      await check('Chapter-first directory has no welcome panel or obscuring dock at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=10&browse=chapters');
        const title=page.locator('.discover-class-header h1');
        await title.waitFor({state:'visible'});
        assert.match(await title.innerText(),/Class 10 Mathematics/,'One concise heading');
        assert.match(await page.locator('.discover-class-count').innerText(),/^8 chapters$/);
        for(const selector of ['.discover-directory-head','.discover-directory-summary','.discover-directory-list h2','.discover-tip']){
          assert.equal(await page.locator(selector).count(),0,'Remove duplicate introduction: '+selector);
        }
        assert.doesNotMatch(await page.locator('#discoveryView').innerText(),/Pick a chapter and start with what is available today|Curriculum mapped, full lessons being developed|All chapters in this class/);
        assert.equal(await page.locator('.discover-class-options').isVisible(),false,'Class choices start collapsed');
        assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),8);
        assert.match(await page.locator('.discover-chapter-grid [data-chapter]').first().innerText(),/Chapter 1.*Relations and Functions/s);
        const geom=await page.evaluate(()=>{
          const header=document.querySelector('.discover-class-header').getBoundingClientRect();
          const grid=document.querySelector('.discover-chapter-grid');
          const first=document.querySelector('.discover-chapter-grid [data-chapter]').getBoundingClientRect();
          const dock=document.querySelector('.class-dock');
          return {headBottom:header.bottom,firstTop:first.top,firstLeft:first.left,firstRight:first.right,
            columns:getComputedStyle(grid).gridTemplateColumns.split(' ').length,
            screen:innerHeight,width:innerWidth,dockDisplay:getComputedStyle(dock).display};
        });
        assert.ok(geom.firstTop<geom.screen*.55,'Chapter 1 must be on-screen immediately: '+JSON.stringify(geom));
        assert.equal(geom.columns,2,'The directory uses two columns at student viewport widths');
        assert.ok(geom.firstTop>=geom.headBottom&&geom.firstTop-geom.headBottom<=20,'Chapter cards follow the heading directly');
        assert.ok(geom.firstLeft>=-1&&geom.firstRight<=geom.width+1,'Chapter cards fit available width');
        if(width<=800){
          assert.equal(geom.dockDisplay,'none','Floating class bar must not obscure chapters');
          const first=page.locator('.discover-chapter-grid [data-chapter]').first();
          const reachable=await first.evaluate(el=>{
            const r=el.getBoundingClientRect(),at=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
            return at===el||el.contains(at);
          });
          assert.ok(reachable,'Chapter 1 card must be tappable, without an overlay');
          const last=page.locator('.discover-chapter-grid [data-chapter]').last();
          await last.scrollIntoViewIfNeeded();
          assert.equal(await last.isVisible(),true,'All chapters remain scroll-reachable');
        }
        await noOverflow(page,'chapter-first directory at '+width+'px');
        await page.locator('.discover-class-switch').click();
        assert.equal(await page.locator('.discover-class-switch').getAttribute('aria-expanded'),'true');
        assert.equal(await page.locator('.discover-class-options [data-grade]').count(),1);
        assert.equal(await page.locator('.discover-class-options [data-grade="10"]').getAttribute('aria-pressed'),'true');
        await page.locator('.discover-class-options [data-grade="10"]').click();
        await page.locator('.discover-chapter-grid [data-chapter="g10-ch2"]').click();
        assert.equal(await page.locator('#crumb button:visible').count(),0,'Dashboard uses the compact chapter breadcrumb');
        await page.locator('.hub-back-class').click();
        assert.equal(new URL(page.url()).searchParams.get('class'),'10');
        assert.equal(new URL(page.url()).searchParams.get('browse'),'chapters');
        assert.match(await page.locator('.discover-class-header h1').innerText(),/Class 10 Mathematics/);
        assert.match(await page.locator('.discover-chapter-grid [data-chapter]').first().innerText(),/Chapter 1/);
        assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),8);
        await page.locator('.discover-chapter-grid [data-chapter="g10-ch2"]').click();
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g10-ch2');
        assert.equal(await page.locator('.hub-section-card').count(),3);
      });
    }
    // Contract: chapter hub offers Concepts, Worked Examples, and Quizzes alongside Exercises.
    for(const width of [360,390,412,1280]){
      await check('Chapter-to-exercise flow and chapter dropdown at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=10&browse=chapters');
        await page.locator('.discover-chapter-grid [data-chapter="g10-ch2"]').click();
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g10-ch2');
        assert.deepEqual(await page.locator('.hub-section-card').evaluateAll(nodes=>nodes.map(n=>n.dataset.hubSection)),
          ['concepts','examples','quizzes']);
        assert.equal(await page.locator('[data-hub-section="examples"]').count(),1);
        await page.locator('.hub-exercise-link').first().click();
        assert.match(await page.locator('#questionLabel').innerText(),/Exercise/);
        assert.equal(await page.locator('#stepsList .final-answer-step').count(),1);
        await page.locator('#crumb .crumb-link').nth(1).click();
        assert.equal(await page.locator('#pathDialog').evaluate(el=>el.open),true);
        assert.equal(await page.locator('#pathOptions .path-option').count(),8);
        await page.locator('#pathClose').click();
        await page.goBack();
        assert.equal(new URL(page.url()).searchParams.has('section'),false);
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g10-ch2');
        await page.locator('#langTa').click();
        assert.equal(await page.locator('.hub-section-card').count(),3);
        assert.equal(await page.locator('[data-hub-section="examples"]').count(),1);
        await noOverflow(page,'Student navigation at '+width+'px');
      });
    }
    await check('Chapter-first class directory translates and offers accessible keyboard navigation',async()=>{
      const page=await visit(await context(390),'/index.html?class=10&browse=chapters');
      assert.match(await page.locator('.discover-class-header h1').innerText(),/Class 10 Mathematics/);
      assert.match(await page.locator('.discover-class-count').innerText(),/8 chapters/);
      await page.locator('#langTa').click();
      assert.match(await page.locator('.discover-class-header h1').innerText(),/வகுப்பு 10 கணிதம்/);
      assert.match(await page.locator('.discover-class-count').innerText(),/8 அத்தியாயங்கள்/);
      assert.equal(await page.locator('.discover-directory-summary').count(),0);
      await page.locator('.discover-class-switch').focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('.discover-class-switch').getAttribute('aria-expanded'),'true');
      assert.equal(await page.locator('.discover-class-options').isVisible(),true);
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('.discover-class-options').isVisible(),false);
      assert.equal(await page.locator('.discover-class-switch').getAttribute('aria-expanded'),'false');
      await noOverflow(page,'Tamil class directory and switcher');
    });
    await check('The fallback chapter jump retains a name and opens the chosen question',async()=>{
      const page=await (await context(390)).newPage();
      await page.route('**/assets/chapter-hub.js*',route=>route.fulfill({contentType:'application/javascript',body:''}));
      await gotoWithControls(page,url+'/index.html?class=10&chapter=g10-ch1');
      const jump=page.getByRole('combobox',{name:'Go directly to a concept, exercise or question'});
      await jump.waitFor();
      assert.equal(await page.locator('.chapter-fastnav > :not(select)').count(),0);
      const option=jump.locator('option[value^="question:"]').first();
      const target=await option.getAttribute('value');
      await jump.selectOption(target);
      await page.waitForURL(url=>url.searchParams.get('question')===target.slice(9));
    });
    await check('Chapter menus show only real quiz destinations and report their counts',async()=>{
      const page=await visit(await context(390),'/index.html?class=10&chapter=g10-ch2');
      const quiz=page.locator('.hub-section-card[data-hub-section="quizzes"]');
      for(const [chapter,count] of [[2,15],[3,14],[4,12],[5,12],[6,10],[7,9]]){
        await gotoWithControls(page,url+'/index.html?class=10&chapter=g10-ch'+chapter);
        assert.match(await quiz.innerText(),new RegExp(count+' quick checks'));
        await quiz.click();
        assert.equal(await page.locator('.hub-quiz-question').count(),count);
      }
    });
    // Chapter hub: remove duplicate chapter headings and avoid a floating class bar
    // covering the first learning cards, while keeping a visible class switcher.
    for(const width of [360,390,412,768,1280]){
      await check('Clean chapter navigation without overlapping study cards at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=10&chapter=g10-ch2');
        await page.locator('.hub-section-card').first().waitFor({state:'visible'});
        assert.equal((await page.locator('#chapterOverviewTitle').innerText()).trim(),'Numbers and Sequences');
        assert.equal((await page.locator('.hub-top-actions [aria-current="page"]').innerText()).trim(),'Chapter 2');
        assert.equal(await page.locator('.hub-intro').count(),0,'No repeated introduction before the options');
        assert.equal(await page.locator('.crumb-link:visible').count(),0,'The separate class switcher is hidden');
        assert.equal(await page.locator('.hub-back-class').innerText(),'Class 10 chapters');
        assert.equal(await page.getByRole('navigation',{name:'Chapter sections'}).filter({has:page.locator('.hub-section-grid')}).count(),1);
        assert.equal(await page.locator('.hub-section-card').count(),3);
        assert.equal(await page.locator('.hub-section-menu h3,.hub-question-breakdown,.hub-section-description').count(),0);
        assert.equal(await page.locator('.hub-section-count').count(),3);
        const layout=await page.evaluate(()=>{
          const card=document.querySelector('.hub-section-card').getBoundingClientRect();
          const nav=document.querySelector('.class-dock');
          const intro=document.querySelector('.hub-header').getBoundingClientRect();
          return {cardTop:card.top,cardLeft:card.left,cardRight:card.right,
            cardWidth:card.width,headerBottom:intro.bottom,
            dock:getComputedStyle(nav).display,screen:innerHeight,viewport:innerWidth};
        });
        assert.ok(layout.cardTop<layout.screen-90,'Learning choices must be visible above the fold: '+JSON.stringify(layout));
        assert.ok(layout.cardLeft>=-1&&layout.cardRight<=layout.viewport+1,'Cards must fit narrow phones');
        if(width<=800){
          assert.equal(layout.dock,'none','Floating Class 10–12 bar must not cover chapter content');
          const first=page.locator('.hub-section-card').first();
          await first.scrollIntoViewIfNeeded();
          const clear=await first.evaluate(el=>{
            const r=el.getBoundingClientRect();
            const x=r.left+r.width/2,y=r.top+r.height/2;
            return el===document.elementFromPoint(x,y)||el.contains(document.elementFromPoint(x,y));
          });
          assert.equal(clear,true,'Student must be able to tap a card with no overlay');
          await page.evaluate(()=>{document.querySelector('.lesson-container').scrollTop=100000;});
          const finalCard=page.locator('.hub-section-card').last();
          await finalCard.scrollIntoViewIfNeeded();
          assert.equal(await finalCard.isVisible(),true,'Last learning option remains reachable by scrolling');
        }
        await page.locator('.hub-section-card[data-hub-section="concepts"]').click();
        assert.equal(new URL(page.url()).searchParams.get('section'),'concepts');
        assert.match(await page.locator('.hub-eyebrow').innerText(),/Class 10 · Chapter 2/);
        assert.equal(await page.locator('#crumb button:visible').count(),0);
        assert.equal(await page.locator('#chapterOverviewTitle').innerText(),'Concepts');
        await page.locator('.hub-back-menu').click();
        assert.equal(new URL(page.url()).searchParams.has('section'),false);
        await page.locator('.hub-back-class').click();
        assert.equal(new URL(page.url()).searchParams.get('browse'),'chapters');
        await noOverflow(page,'Chapter screen at '+width+'px');
      });
    }
    await check('Deep links and browser Back open only the requested section',async()=>{
      const page=await visit(await context(390),'/index.html?class=10&chapter=g10-ch2&section=quizzes');
      assert.equal(await page.locator('.hub-quiz-question').count(),15);
      assert.equal(await page.locator('.hub-section-card').count(),0);
      await page.locator('.hub-back-menu').click();
      assert.equal(await page.locator('.hub-section-card').count(),3);
      await page.goBack();
      assert.equal(new URL(page.url()).searchParams.get('section'),'quizzes');
      assert.equal(await page.locator('.hub-section-card').count(),0);
      await page.reload();
      assert.equal(await page.locator('.hub-quiz-question').count(),15);
      assert.equal(await page.locator('.hub-section-card').count(),0);
    });
     await check('Find a Topic keeps chapter and section navigation',async()=>{
       const page=await visit(await context(360),'/index.html?class=10&chapter=g10-ch2');
       await page.locator('#browseBtn').click();
       assert.equal(await page.locator('#exerciseList [data-chapter-id]').count(),8);
       assert.equal(await page.locator('#exerciseList [data-section]').count(),4);
       assert.equal(await page.locator('#exerciseList [data-section="examples"]').count(),1);
       const order=await page.evaluate(()=>{
         const list=document.querySelector('#exerciseList'),search=document.querySelector('.sidebar-search');
         return !!(search.compareDocumentPosition(list)&Node.DOCUMENT_POSITION_FOLLOWING);
       });
       assert.ok(order,'Search precedes chapter navigation');
       await page.locator('#exerciseList [data-section="exercises"]').click();
      assert.equal(new URL(page.url()).searchParams.get('section'),'exercises');
      await page.locator('.hub-exercise-link').first().click();
       assert.match(await page.locator('#questionLabel').innerText(),/Exercise/);
       assert.equal(await page.locator('#stepsList .final-answer-step').count(),1);
       await noOverflow(page,'mobile chapter-first drawer');
     });
    for(const width of [360,390,412,1280]){
    }
    for(const width of [360,390,412,1280]){
    }
    await check('Offline initial Home reload and class directory work without remote scripts', async()=>{
      const ctx=await context(390,'allow');
      const page=await visit(ctx,'/index.html');
      await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
      await page.reload();
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
      const cached=await page.evaluate(async()=>{const keys=await caches.keys();const all=await Promise.all(keys.map(async k=>(await (await caches.open(k)).keys()).map(r=>r.url)));return all.flat();});
      assert(cached.some(u=>u.endsWith('/assets/discovery.js')),'New Home logic must be precached');
      assert(cached.some(u=>u.endsWith('/assets/discovery.css')),'New Home styles must be precached');
      assert(cached.some(u=>new URL(u).pathname.endsWith('/assets/home-studio.webp')),'Home artwork must be available offline');
      await ctx.setOffline(true);
      await page.reload();
      await page.locator('.discover-home-minimal').waitFor({state:'visible'});
      await checkMinimalHome(page);
      await page.locator('.discover-grade-grid [data-grade="10"]').click();
      assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),8);
      await ctx.setOffline(false);
    });
    await check('Only 8 active chapters are reachable through student grade navigation', async () => {
      const page = await visit(await context(1280));
      const expected = {10:8};
      let total = 0;
      for (const [grade, amount] of Object.entries(expected)) {
        await openSidebar(page);
        await page.locator('#sideClasses button').filter({ has: page.locator('b', { hasText: grade }) }).click();
        assert.equal(await page.locator('#exerciseList [data-chapter-id]').count(), amount, `Grade ${grade} chapter count`);
        const chapters = await page.evaluate(g => window.TRIGGLE_CURRICULUM.grades.find(row => row.grade === Number(g)).chapters.map(ch => ({ id:ch.id, title:ch.title.en })), grade);
        for (const chapter of chapters) {
          await selectChapter(page, chapter.id);
          assert.equal(new URL(page.url()).searchParams.get('chapter'), chapter.id);
          const title=page.locator('#chapterOverviewTitle');
          await title.waitFor({state:'visible'});
          assert.equal(await title.innerText(), chapter.title);
        }
        total += amount;
      }
      assert.equal(total, 8);
      assert.equal(await page.evaluate(() => window.TRIGGLE_CURRICULUM.grades.flatMap(g => g.chapters).filter(c => c.status === 'published').length), 0);
    });
    for(const width of [360,390,412,1280]){
      await check('Active grade chapter navigation and Tamil at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=10&chapter=g10-ch1');
        await page.locator('#chapterOverview').waitFor({state:'visible'});
        await page.locator('#langTa').click();
        assert.equal(await page.locator('html').getAttribute('lang'),'ta');
        assert.equal(await page.locator('#chapterOverview').isVisible(),true);
        await noOverflow(page,'Active Grade 10 Tamil chapter');
        await page.locator('.hub-back-class').click();
        assert.equal(new URL(page.url()).searchParams.get('browse'),'chapters');
        assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),8);
        await page.goBack();
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g10-ch1');
        assert.equal(await page.locator('#chapterOverview').isVisible(),true);
      });
    }
    await check('Active-grade legacy deep links retain questions and working solutions', async () => {
      const ctx = await context(1280);
      const page = await visit(ctx);
      // The immutable baseline identifies legacy questions exactly. New bulk
      // records must not change this test's population or hide a missing old ID.
      const baseline = JSON.parse(await fs.readFile(path.join(root,'data/legacy-content-baseline.json'),'utf8'));
      const expected = Object.entries(baseline.files).flatMap(([file,entry]) => {
        const grade = file.match(/^data\/class-(10|11|12)\.js$/)?.[1];
        return grade ? entry.ids.map(id => ({grade,id})) : [];
      });
      const links = await page.evaluate(expected => expected.map(link => ({...link,
        present: window.TRIGGLE_CLASSES[link.grade]?.items.some(item => item.id === link.id)
      })), expected);
      assert.ok(links.length > 0);
      const archivedExamples=links.filter(link=>/(?:^|[-_])examples?(?:[-_]|$)/i.test(link.id));
      const available=links.filter(link=>Number(link.grade)<=10&&!archivedExamples.includes(link));
      assert.ok(archivedExamples.every(link=>!link.present),
        'Archived worked-example IDs are absent from the student reader');
      assert.ok(available.every(link=>link.present),'Legacy exercises remain in the reader');
      for (const {grade,id} of available) {
        await gotoWithControls(page,url + `/index.html?class=${grade}&question=${id}`);
        await page.waitForFunction(id => new URL(location.href).searchParams.get('question') === id && document.querySelector('#stepsList li'), id);
        assert.equal(new URL(page.url()).searchParams.get('question'), id);
        assert.equal(await page.locator('#lessonCard').isVisible(), true, id);
        assert.equal(await page.locator('#chapterOverview').isVisible(), false, id);
        assert.ok(await page.locator('#stepsList li').count() > 0, id);
        assert.ok((await sourceText(page.locator('#answerText'))).trim(), id);
      }
      await page.close();
    });
    await check('Worked Examples in Grade 10 (EN/TA)',async()=>{
      const page=await visit(await context(390),'/index.html?class=10&chapter=g10-ch1');
      for(const language of ['en','ta']){
        await page.locator(language==='en'?'#langEn':'#langTa').click();
        assert.equal(await page.locator('[data-hub-section="examples"]').count(),1);
      }
      const g10Examples=await page.evaluate(()=>window.TRIGGLE_CLASSES[10].items.filter(item=>item.kind==='textbook-example').length);
      assert.equal(g10Examples,321,'All 321 Grade 10 worked examples loaded');
    });
    await check('legacy progress, diagrams and standard solutions survive chapter navigation', async () => {
      const page = await visit(await context(1280), '/index.html?class=10&question=c10-4-ex4-1-q1-i');
      const question = await sourceText(page.locator('#questionText'));
      assert.equal(await page.locator('#markDone').isVisible(),false,'Progress control removed from question view');
      await page.locator('#markDone').evaluate(el=>el.click());
      assert.equal(await page.locator('#markDone').getAttribute('aria-pressed'), 'true');
      await page.reload();
      assert.equal(await page.locator('#markDone').getAttribute('aria-pressed'), 'true');
      await page.locator('#inlineFigureOpen:visible, #figureBtn:visible').click();
      assert.equal(await page.locator('#figureDialog').evaluate(el => el.open), true);
      assert.ok(await page.locator('#diagramContent svg, #diagramContent img').count() > 0);
      await page.locator('#closeDiagram').click();
      assert.equal(await page.locator('#tabGuided,#guidedDialog').count(),0);
      assert.ok((await page.locator('#stepsList').innerText()).trim());
      assert.equal(await sourceText(page.locator('#questionText')), question);
      const prior = page.url();
      await selectChapter(page, 'g10-ch1');
      await page.goBack();
      await page.waitForURL(prior);
      assert.equal(await page.locator('#lessonCard').isVisible(), true);
      assert.equal(await page.locator('#markDone').getAttribute('aria-pressed'), 'true');
      await noOverflow(page, 'legacy question after history navigation');
    });
    await check('search retains existing questions and returns to full chapter navigation', async () => {
      const page = await visit(await context(1280), '/index.html?class=10&question=c10-4-ex4-1-q1-i');
      await openSidebar(page);
      await page.locator('#search').fill('4.1');
      assert.ok(await page.locator('#exerciseList .exercise-question').count() > 0);
      const button = page.locator('#exerciseList .exercise-question').first();
      await button.click();
      assert.ok(new URL(page.url()).searchParams.get('question'));
      assert.equal(await page.locator('#lessonCard').isVisible(), true);
      await openSidebar(page);
      await page.locator('#search').fill('');
      assert.equal(await page.locator('#exerciseList [data-chapter-id]').count(), 8);
    });
    await check('Grouped square-bracket exponents are visibly attached to their closing bracket', async () => {
      const page = await visit(await context(390), '/index.html?class=10&chapter=g10-ch1');
      const geometry = await page.evaluate(() => {
        const probe=document.createElement('div');
        probe.style.cssText='position:fixed;left:0;top:0;background:white;z-index:10000;font-size:24px';
        probe.innerHTML=window.TriggleNotation.render('[x+1]²')+' '+window.TriggleNotation.render('( [[1|2]] )²');
        document.body.append(probe);
        const powers=Array.from(probe.querySelectorAll('.math-group-power')).map(group => ({
          bracket:group.querySelectorAll('.math-bracket')[1].getBoundingClientRect().top,
          exponent:group.querySelector(':scope > sup').getBoundingClientRect().top,
          text:group.textContent
        }));
        probe.remove();
        return powers;
      });
      assert.equal(geometry.length,2);
      for(const item of geometry) {
        assert.ok(item.exponent < item.bracket + 3,'Exponent must sit above the closing bracket '+JSON.stringify(item));
        assert.ok(item.text.includes('2'),'The exponent must not disappear');
      }
    });
    await check('service worker caches curriculum and supports an offline chapter reload', async () => {
      const ctx = await context(390, 'allow');
      const page = await visit(ctx, '/index.html?class=10&chapter=g10-ch8');
      await page.evaluate(async () => { await navigator.serviceWorker.ready; });
      await page.reload();
      await page.waitForFunction(() => !!navigator.serviceWorker.controller);
      const cacheUrls = await page.evaluate(async () => (await Promise.all((await caches.keys()).map(async key => (await (await caches.open(key)).keys()).map(r => r.url)))).flat());
      assert.ok(cacheUrls.some(u => new URL(u).pathname.endsWith('/data/curriculum.js')), 'Curriculum data included in offline cache');
      assert.ok(cacheUrls.some(u => new URL(u).pathname.endsWith('/assets/chapter-hub.js')), 'Chapter selection logic must be cached');
      assert.ok(cacheUrls.some(u => new URL(u).pathname.endsWith('/assets/chapter-hub.css')), 'Chapter selection layout must be cached');
      assert.ok(cacheUrls.some(u => new URL(u).pathname.endsWith('/assets/focus-navigation.js')), 'Immersive navigation JS must be cached');
      assert.ok(cacheUrls.some(u => new URL(u).pathname.endsWith('/assets/focus-navigation.css')), 'Immersive navigation CSS must be cached');
      await ctx.setOffline(true);
      await page.reload();
      await page.locator('#chapterOverview').waitFor({ state:'visible' });
      assert.equal(new URL(page.url()).searchParams.get('chapter'), 'g10-ch8');
      await noOverflow(page, 'offline mobile chapter');
      await ctx.setOffline(false);
    });
    // Source-verified textbook exercise routing and mobile reflow.
    for(const width of [360,390,412,768,1280]){
      await check('Textbook two-action reader and chapter route at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=10&question=c10-4-ex4-1-q1-i');
        await page.locator('#stepsList .final-answer-step').waitFor({state:'visible'});
        const nav=page.locator('#questionNavDock');
        assert.equal(await nav.isVisible(),true);
        assert.equal(await nav.locator('button:visible').count(),2,'Only Previous/Next in question footer');
        assert.equal(await page.locator('#allChaptersButton').isVisible(),false);
        assert.equal(await page.locator('#crumb .crumb-link').count(),3,'Class/chapter/exercise routes preserved');
        const props=await page.evaluate(()=>{
          const n=document.querySelector('#questionNavDock');
          return {pos:getComputedStyle(n).position,columns:getComputedStyle(n).gridTemplateColumns,
            steps:getComputedStyle(document.querySelector('#stepsRegion')).overflowY,
            width:document.documentElement.scrollWidth,screen:innerWidth};
        });
        assert.ok(props.width<=props.screen+1);
        if(width<=800){
          assert.equal(props.pos,'static','Compact mobile navigation stays in document flow');
          assert.equal(props.steps,'visible','Solution is part of the page flow');
          assert.equal(await page.locator('#crumb .crumb-link:visible').count(),3,'Class, chapter and exercise are visible on phones');
        }
        await page.locator('#next').click();
        assert.equal(new URL(page.url()).searchParams.get('question'),'c10-4-ex4-1-q1-ii');
        await page.locator('#previous').click();
        assert.equal(new URL(page.url()).searchParams.get('question'),'c10-4-ex4-1-q1-i');
        await page.locator('#crumb .crumb-link').nth(1).click();
        assert.equal(await page.locator('#pathDialog').evaluate(el=>el.open),true,'Chapter picker is retained');
        await page.locator('#pathClose').click();
        await noOverflow(page,'adaptive textbook at '+width+'px');
      });
    }
    await check('Grade 10 textbook exercises load offline in the chapter reader',async()=>{
      const ctx=await context(390,'allow');
      const page=await visit(ctx,'/index.html?class=10&chapter=g10-ch1&section=exercises');
      await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
      await page.reload();
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await ctx.setOffline(true);
      await gotoWithControls(page,url+'/index.html?class=10&question=c10-1-1-2-q1');
      await page.locator('#stepsList .final-answer-step').waitFor({state:'visible'});
      assert.ok((await sourceText(page.locator('#answerText'))).length>0);
      await ctx.setOffline(false);
    });
    assert.deepEqual(errors, [], 'No uncaught browser errors');
    assert.deepEqual(failedRequests, [], 'No broken local page assets');
    console.log(`PASS: ${count} curriculum browser scenarios; no uncaught errors or broken assets.`);
  } finally {
    for (const ctx of contexts) await ctx.close();
    await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
