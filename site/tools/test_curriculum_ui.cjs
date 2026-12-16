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
    const ctx = await browser.newContext({ viewport: { width, height: 900 }, serviceWorkers, reducedMotion: 'reduce' });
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
    await check('Retired Grade 11/12 URLs return to the active 9–10 home',async()=>{
      const page=await visit(await context(390));
      for(const route of [
        '/index.html?class=11','/index.html?class=12&chapter=g12-ch1',
        '/index.html?class=9&chapter=g11-ch2','/index.html?question=c12-4-4-1-2',
        '/matrix-pilot.html','/grades-legacy.html?class=11','/grades.html?class=12'
      ]){
        await gotoWithControls(page,url+route);
        await page.waitForFunction(()=>!new URL(location.href).searchParams.has('class')&&!new URL(location.href).searchParams.has('chapter')&&!new URL(location.href).searchParams.has('question'));
        assert.equal(await page.locator('.discover-grade-grid [data-grade]').count(),2,route);
        assert.equal(await page.locator('#lessonCard').isVisible(),false,route);
      }
      await page.evaluate(()=>{history.pushState(null,'','?class=12&chapter=g12-ch1');dispatchEvent(new PopStateEvent('popstate'))});
      assert.equal(new URL(page.url()).searchParams.has('class'),false,'Browser history cannot re-open Grade 12');
    });
    // Adaptive reader: Previous/Next remain reachable while the whole page scrolls.
    for(const width of [320,390]){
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
      const page=await visit(await context(390),'/index.html?class=9&question=c9-exercise-6-1-q2');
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
      const mobile=await visit(await context(390),'/index.html?class=9&chapter=g9-ch1');
      assert.equal(await mobile.locator('#questionNavDock').isVisible(),false);
      assert.equal(await mobile.locator('#focusNavToggle').isVisible(),false);
      const desktop=await visit(await context(1280),'/index.html?class=9&question=c9-exercise-6-1-q1');
      assert.equal(await desktop.locator('body').evaluate(el=>el.classList.contains('textbook-reader')),true);
      assert.equal(await desktop.locator('#focusNavToggle').isVisible(),false);
      assert.notEqual(await desktop.locator('#questionNavDock').evaluate(el=>getComputedStyle(el).position),'fixed');
      assert.ok((await desktop.locator('#questionNavDock button:visible').evaluateAll(nodes=>nodes.map(x=>parseFloat(getComputedStyle(x).fontSize)))).every(x=>Math.abs(x-.84*16)<.01));
    });
    for(const width of [320,390,1280]){
      await check('Home, class directory, chapter jump, browser Back and Tamil at '+width+'px', async()=>{
        const page=await visit(await context(width),'/index.html');
        await page.locator('#discoveryView').waitFor({state:'visible'});
        assert.equal(await page.locator('#lessonCard').isVisible(),false,'Home must not open an unrelated question');
        assert.equal(await page.locator('#homeBtn').getAttribute('aria-label'),'Samacheer Maths · Home');
        const logo=page.locator('#homeBtn img');
        await logo.waitFor({state:'visible'});
        assert.ok(await logo.evaluate(async img=>{await img.decode();return img.naturalWidth>0;}),'Brand image loads');
        await page.getByText('© 2026 VER labs',{exact:true}).waitFor({state:'visible'});
         assert.deepEqual(await page.locator('#sideClasses button b').allTextContents(),['9','10'],'Sidebar contains only active grades');
         assert.deepEqual(await page.locator('#classDock button strong').allTextContents(),['9','10'],'Grade dock contains only active grades');
        assert.deepEqual(await page.locator('.discover-grade-grid [data-grade]').evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.grade))),[9,10]);
        assert.equal(await page.locator('a[href="./playground.html"]').count(),0,'Retire all Trigonometry Basics shortcuts');
        await checkMinimalHome(page);
        assert.match(await page.locator('#discover-classes-title').innerText(),/Choose your class/);
        assert.deepEqual(await page.locator('.discover-grade-grid [data-grade]').evaluateAll(nodes=>nodes.map(n=>Number(n.dataset.grade))),[9,10]);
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
      assert.equal(new URL(page.url()).searchParams.get('class'),'9');
      assert.equal(await menu.isVisible(),true,'Desktop grade directory has its persistent sidebar');
      assert.equal(await menu.evaluate(el=>el.inert),false);
      assert.equal(await menu.getAttribute('role'),null);
      await page.goBack();
      assert.equal(await menu.evaluate(el=>el.inert),true,'Returning home collapses the drawer');
      await openSidebar(page);
      await page.locator('#exerciseList [data-chapter-id="g9-ch2"]').click();
      assert.equal(new URL(page.url()).searchParams.get('chapter'),'g9-ch2');
      assert.equal(await page.locator('.workspace').evaluate(el=>el.inert),false);
      await page.setViewportSize({width:390,height:900});
      await page.waitForFunction(()=>document.getElementById('sidebar').inert);
      await openSidebar(page);
      await page.setViewportSize({width:1280,height:900});
      await page.waitForFunction(()=>!document.body.classList.contains('drawer-open'));
      assert.equal(await menu.evaluate(el=>el.inert),false);
    });
    for(const width of [320,390,1280]){
      await check('Minimal bilingual home hides saved history and preserves learned progress at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html');
        // Use real bundled IDs so the test does not depend on textbook counts.
        const ids=await page.evaluate(()=>({
          g10:window.TRIGGLE_CLASSES[10].items[0].id,
          g9:window.TRIGGLE_CLASSES[9].items[0].id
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
        const grade9=url+'/index.html?class=9&question='+encodeURIComponent(ids.g9);
        await gotoWithControls(page,grade9);
        await page.locator('#markDone').evaluate(el=>el.click());
        await page.locator('#homeBtn').click();
        await checkMinimalHome(page);
        await page.locator('#langTa').click();
        await page.reload();
        assert.equal(await page.locator('html').getAttribute('lang'),'ta');
        await checkMinimalHome(page);
        assert.deepEqual(await history(),{
          latest:{grade:9,questionId:ids.g9},byGrade:{9:ids.g9,10:ids.g10},learned:[ids.g9]
        });
        await noOverflow(page,'minimal Tamil home '+width+'px');
        await gotoWithControls(page,grade9);
        assert.equal(await page.locator('#markDone').getAttribute('aria-pressed'),'true');
      });
    }
    for(const width of [320,390,768,1280]){
      await check('Chapter-first directory has no welcome panel or obscuring dock at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=9&browse=chapters');
        const title=page.locator('.discover-class-header h1');
        await title.waitFor({state:'visible'});
        assert.match(await title.innerText(),/Class 9 Mathematics/,'One concise heading');
        assert.match(await page.locator('.discover-class-count').innerText(),/^9 chapters$/);
        for(const selector of ['.discover-directory-head','.discover-directory-summary','.discover-directory-list h2','.discover-tip']){
          assert.equal(await page.locator(selector).count(),0,'Remove duplicate introduction: '+selector);
        }
        assert.doesNotMatch(await page.locator('#discoveryView').innerText(),/Pick a chapter and start with what is available today|Curriculum mapped, full lessons being developed|All chapters in this class/);
        assert.equal(await page.locator('.discover-class-options').isVisible(),false,'Class choices start collapsed');
        assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),9);
        assert.match(await page.locator('.discover-chapter-grid [data-chapter]').first().innerText(),/Chapter 1.*Set Language/s);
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
        assert.equal(await page.locator('.discover-class-options [data-grade]').count(),2);
        assert.equal(await page.locator('.discover-class-options [data-grade="9"]').getAttribute('aria-pressed'),'true');
        await page.locator('.discover-class-options [data-grade="9"]').click();
        await page.locator('.discover-chapter-grid [data-chapter="g9-ch1"]').click();
        assert.equal(await page.locator('#crumb button:visible').count(),0,'Dashboard uses the compact chapter breadcrumb');
        await page.locator('.hub-back-class').click();
        await page.locator('.discover-class-switch').click();
        await page.locator('.discover-class-options [data-grade="10"]').click();
        assert.equal(new URL(page.url()).searchParams.get('class'),'10');
        assert.equal(new URL(page.url()).searchParams.get('browse'),'chapters');
        assert.match(await page.locator('.discover-class-header h1').innerText(),/Class 10 Mathematics/);
        assert.match(await page.locator('.discover-chapter-grid [data-chapter]').first().innerText(),/Chapter 1/);
        await page.locator('.discover-class-switch').click();
        await page.locator('.discover-class-options [data-grade="9"]').click();
        assert.equal(new URL(page.url()).searchParams.get('class'),'9');
        assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),9);
        await page.locator('.discover-chapter-grid [data-chapter="g9-ch1"]').click();
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g9-ch1');
        assert.equal(await page.locator('.hub-section-card').count(),3);
      });
    }
    // Contract: chapter hub offers Concepts, Worked Examples, and Quizzes alongside Exercises.
    for(const width of [320,390,1280]){
      await check('Chapter-to-exercise flow and chapter dropdown at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=9&browse=chapters');
        await page.locator('.discover-chapter-grid [data-chapter="g9-ch1"]').click();
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g9-ch1');
        assert.deepEqual(await page.locator('.hub-section-card').evaluateAll(nodes=>nodes.map(n=>n.dataset.hubSection)),
          ['concepts','examples','quizzes']);
        assert.equal(await page.locator('[data-hub-section="examples"]').count(),1);
        await page.locator('.hub-exercise-link').first().click();
        assert.match(await page.locator('#questionLabel').innerText(),/Exercise/);
        assert.equal(await page.locator('#stepsList .final-answer-step').count(),1);
        await page.locator('#crumb .crumb-link').nth(1).click();
        assert.equal(await page.locator('#pathDialog').evaluate(el=>el.open),true);
        assert.equal(await page.locator('#pathOptions .path-option').count(),9);
        await page.locator('#pathClose').click();
        await page.goBack();
        assert.equal(new URL(page.url()).searchParams.has('section'),false);
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g9-ch1');
        await page.locator('.hub-activity-link').click();
        assert.equal(await page.locator('.textbook-extra').count(),18);
        await page.locator('#langTa').click();
        await page.locator('.hub-back-menu').click();
        assert.equal(await page.locator('.hub-section-card').count(),3);
        assert.equal(await page.locator('[data-hub-section="examples"]').count(),1);
        await noOverflow(page,'Student navigation at '+width+'px');
      });
    }
    await check('Chapter-first class directory translates and offers accessible keyboard navigation',async()=>{
      const page=await visit(await context(390),'/index.html?class=9&browse=chapters');
      assert.match(await page.locator('.discover-class-header h1').innerText(),/Class 9 Mathematics/);
      assert.match(await page.locator('.discover-class-count').innerText(),/9 chapters/);
      await page.locator('#langTa').click();
      assert.match(await page.locator('.discover-class-header h1').innerText(),/வகுப்பு 9 கணிதம்/);
      assert.match(await page.locator('.discover-class-count').innerText(),/9 அத்தியாயங்கள்/);
      assert.equal(await page.locator('.discover-directory-summary').count(),0);
      await page.locator('.discover-class-switch').focus();
      await page.keyboard.press('Enter');
      assert.equal(await page.locator('.discover-class-switch').getAttribute('aria-expanded'),'true');
      assert.equal(await page.locator('.discover-class-options').isVisible(),true);
      await page.keyboard.press('Escape');
      assert.equal(await page.locator('.discover-class-options').isVisible(),false);
      assert.equal(await page.locator('.discover-class-switch').getAttribute('aria-expanded'),'false');
      await page.locator('.discover-class-switch').click();
      await page.locator('.discover-class-options [data-grade="10"]').click();
      assert.match(await page.locator('.discover-class-header h1').innerText(),/வகுப்பு 10 கணிதம்/);
      await noOverflow(page,'Tamil class directory and switcher');
    });
    await check('The fallback chapter jump retains a name and opens the chosen question',async()=>{
      const page=await (await context(390)).newPage();
      await page.route('**/assets/chapter-hub.js*',route=>route.fulfill({contentType:'application/javascript',body:''}));
      await gotoWithControls(page,url+'/index.html?class=9&chapter=g9-ch1');
      const jump=page.getByRole('combobox',{name:'Go directly to a concept, exercise or question'});
      await jump.waitFor();
      assert.equal(await page.locator('.chapter-fastnav > :not(select)').count(),0);
      const option=jump.locator('option[value^="question:"]').first();
      const target=await option.getAttribute('value');
      await jump.selectOption(target);
      await page.waitForURL(url=>url.searchParams.get('question')===target.slice(9));
    });
    await check('Chapter menus show only real quiz destinations and report their counts',async()=>{
      const page=await visit(await context(390),'/index.html?class=9&chapter=g9-ch3');
      const quiz=page.locator('.hub-section-card[data-hub-section="quizzes"]');
      assert.equal(await quiz.locator('.hub-section-count').innerText(),'27 questions');
      await page.keyboard.press('/');
      assert.equal(await page.locator('.sidebar-chapter-sections [data-section="quizzes"]').count(),1);
      await page.keyboard.press('Escape');
      for(const [chapter,count] of [[2,15],[3,14],[4,12],[5,12],[6,10],[7,9]]){
        await gotoWithControls(page,url+'/index.html?class=10&chapter=g10-ch'+chapter);
        assert.match(await quiz.innerText(),new RegExp(count+' quick checks'));
        await quiz.click();
        assert.equal(await page.locator('.hub-quiz-question').count(),count);
      }
    });
    await check('Grade 9 chapter directory accurately advertises interactive lessons in both languages',async()=>{
      const page=await visit(await context(390),'/index.html?class=9&browse=chapters');
      const chapter1=page.locator('.discover-chapter-grid [data-chapter="g9-ch1"] .discover-chapter-meta');
      const chapter2=page.locator('.discover-chapter-grid [data-chapter="g9-ch2"] .discover-chapter-meta');
      const chapter3=page.locator('.discover-chapter-grid [data-chapter="g9-ch3"] .discover-chapter-meta');
      assert.match(await chapter1.innerText(),/7 concepts/i);
      assert.match(await chapter2.innerText(),/8 concepts/i);
      assert.doesNotMatch(await chapter2.innerText(),/Concepts coming soon/i);
      assert.match(await chapter3.innerText(),/10 concepts/i);
      assert.match(await page.locator('#exerciseList [data-chapter-id="g9-ch2"] small').textContent(),/8 concepts/);
      await page.locator('#langTa').click();
      assert.match(await chapter2.innerText(),/8 கருத்துகள்/);
      assert.match(await page.locator('#exerciseList [data-chapter-id="g9-ch2"] small').textContent(),/8 கருத்துகள்/);
      await page.locator('.discover-chapter-grid [data-chapter="g9-ch2"]').click();
      assert.equal(await page.locator('#chapterOverview').isVisible(),true,'Real Numbers chapter has section menu');
      await page.locator('.hub-section-card[data-hub-section="concepts"]').click();
      assert.equal(await page.locator('.rnlab [data-nav] .sp2-nav-button').count(),8);
      await noOverflow(page,'Tamil Real Numbers concepts from chapter directory');
    });
    await check('Chapter dashboard offers real study paths, exercises and Thinking Corner & Activities',async()=>{
      const page=await visit(await context(390),'/index.html?class=9&chapter=g9-ch1');
      assert.equal(await page.locator('.hub-section-card').count(),3);
      assert.equal(await page.locator('.hub-activity-link').count(),1);
      assert.equal(await page.locator('.sp2-journey').count(),0,'Concepts should wait for a deliberate choice');
      await page.locator('.hub-section-card[data-hub-section="quizzes"]').click();
      assert.equal(new URL(page.url()).searchParams.get('section'),'quizzes');
      assert.equal(await page.locator('.hub-quiz-question').count(),7);
      // The mobile quiz view has no lesson context above it: both questions
      // must print every set needed to solve them.
      for(const [index,definitions] of [
        [3,['A={1,2,3,5}','B={3,4,5,6}']],
        [5,['U={1,2,3,4,5,6}','A={1,2,3}','B={3,4}']]
      ]){
        const heading=await page.locator('.hub-quiz-question h4').nth(index).innerText();
        for(const definition of definitions)
          assert(heading.includes(definition),'Quiz question '+(index+1)+' must display '+definition+' on mobile');
      }
      assert.equal(await page.locator('.hub-section-card').count(),0,'Quiz screen should not show large menu cards');
      assert.equal(await page.locator('#chapterOverviewTitle').innerText(),'MCQ Practice');
      await page.locator('.hub-quiz-question').first().locator('button').nth(1).click();
      assert.ok((await page.locator('.hub-quiz-progress').innerText()).includes('1 / 7'));
      await page.locator('.hub-back-menu').click();
      await page.locator('.hub-activity-link').click();
      assert.equal(new URL(page.url()).searchParams.get('section'),'activities');
      assert.equal(await page.locator('.textbook-extra').count(),18,'One complete chapter activity list');
      await page.locator('.hub-back-menu').click();
      await page.locator('.hub-section-card[data-hub-section="concepts"]').click();
      assert.equal(await page.locator('.textbook-extra').count(),0,'No repeated activity list beneath concepts');
      await page.locator('.sp2-journey').waitFor({state:'visible'});
      await selectSetIdea(page.locator('.sp2-journey'),5);
      assert.ok((await page.locator('.sp2-panel h4').innerText()).includes('De Morgan'));
      await page.locator('[data-back-index]').click();
      await page.locator('.hub-back-menu').click();
      await page.locator('.hub-exercise-link[data-exercise="1.1"]').click();
      assert.equal(new URL(page.url()).searchParams.get('question'),'g9-ch1-ex1.1-q1-i',
        'Choosing Exercise 1.1 opens its first textbook question');
      assert.equal(await page.locator('#lessonCard').isVisible(),true);
      assert.equal(await page.locator('.hub-question').count(),0,
        'No All questions filter or Original practice cards before Q1');
      assert.equal(await page.evaluate(()=>window.TRIGGLE_CLASSES[9].items.some(q=>q.id==='c9-1-1-practice-1')),true,
        'Previously stored practice must not be deleted from the data');
      assert.equal(await page.locator('#questionReturn').isVisible(),false,'No redundant question return row');
      await page.goBack();
      assert.equal(await page.locator('.hub-exercise-index').isVisible(),true,'Back returns to the dashboard exercise grid');
      assert.equal(new URL(page.url()).searchParams.get('chapter'),'g9-ch1');
      assert.equal(new URL(page.url()).searchParams.has('section'),false);
      await page.locator('#homeBtn').click();
      assert.equal(await page.locator('#discover-search').count(),0,'Home must not have an extra search panel');
      await page.locator('.discover-grade-grid [data-grade="9"]').click();
      await page.locator('#langTa').click();
      assert.equal(await page.locator('#discoveryView input[type="search"]').count(),0,'Tamil directory has no search field');
      assert.equal(await page.locator('.discover-chapter-grid [data-chapter]:visible').count(),9);
      await page.locator('.discover-chapter-grid [data-chapter="g9-ch1"]').click();
      assert.equal(new URL(page.url()).searchParams.get('chapter'),'g9-ch1');
      assert.equal(await page.locator('.hub-section-card').count(),3);
      await noOverflow(page,'chapter-first menu at 390px');
    });
    // Chapter hub: remove duplicate chapter headings and avoid a floating class bar
    // covering the first learning cards, while keeping a visible class switcher.
    for(const width of [320,390,768,1280]){
      await check('Clean chapter navigation without overlapping study cards at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=9&chapter=g9-ch1');
        await page.locator('.hub-section-card').first().waitFor({state:'visible'});
        assert.equal((await page.locator('#chapterOverviewTitle').innerText()).trim(),'Set Language');
        assert.equal((await page.locator('.hub-top-actions [aria-current="page"]').innerText()).trim(),'Chapter 1');
        assert.equal(await page.locator('.hub-intro').count(),0,'No repeated introduction before the options');
        assert.equal(await page.locator('.crumb-link:visible').count(),0,'The separate class switcher is hidden');
        assert.equal(await page.locator('.hub-back-class').innerText(),'Class 9 chapters');
        assert.equal(await page.getByRole('navigation',{name:'Chapter sections'}).filter({has:page.locator('.hub-section-grid')}).count(),1);
        assert.equal(await page.locator('.hub-section-card').count(),3);
        assert.equal(await page.locator('.hub-section-menu h3,.hub-question-breakdown,.hub-section-description').count(),0);
        assert.deepEqual(await page.locator('.hub-section-count').allTextContents(),['7 concepts','35 examples','19 questions']);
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
          assert.equal(layout.dock,'none','Floating Class 9–12 bar must not cover chapter content');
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
        assert.match(await page.locator('.hub-eyebrow').innerText(),/Class 9 · Chapter 1/);
        assert.equal(await page.locator('#crumb button:visible').count(),0);
        assert.equal(await page.locator('#chapterOverviewTitle').innerText(),'Concepts');
        await page.locator('.hub-back-menu').click();
        assert.equal(new URL(page.url()).searchParams.has('section'),false);
        await page.locator('.hub-back-class').click();
        assert.equal(new URL(page.url()).searchParams.get('browse'),'chapters');
        await noOverflow(page,'Chapter screen at '+width+'px');
      });
    }
    await check('Concise Tamil hub and clean Real Numbers chapter navigation',async()=>{
      const page=await visit(await context(390),'/index.html?class=9&chapter=g9-ch1');
      await page.locator('#langTa').click();
      assert.match(await page.locator('#chapterOverviewTitle').innerText(),/கண மொழி/);
      assert.match(await page.locator('.hub-top-actions [aria-current="page"]').innerText(),/அத்தியாயம் 1/);
      assert.match(await page.locator('.hub-back-class').innerText(),/9 ஆம் வகுப்பு/);
      assert.equal(await page.locator('.crumb-link:visible').count(),0);
      assert.equal(await page.locator('.hub-intro').count(),0);
      assert.equal(await page.getByRole('navigation',{name:'அத்தியாயப் பகுதிகள்'}).filter({has:page.locator('.hub-section-grid')}).count(),1);
      assert.deepEqual(await page.locator('.hub-section-count').allTextContents(),['7 கருத்துகள்','35 எடுத்துக்காட்டுகள்','19 வினாக்கள்']);
      assert.equal(await page.locator('.class-dock').isVisible(),false);
      await page.locator('.hub-exercise-link[data-exercise="1.1"]').click();
      assert.equal(new URL(page.url()).searchParams.get('question'),'g9-ch1-ex1.1-q1-i',
        'Tamil exercise-number index opens the first textbook question');
      assert.equal(await sourceText(page.locator('#questionText')),'1. (i) இந்தத் தொகுப்பு ஒரு கணமா? 1 முதல் 100 வரை உள்ள பகா எண்கள்.');
      await page.locator('#pilotOriginalQuestion summary').click();
      assert.match(await sourceText(page.locator('#pilotOriginalQuestion>div')),/1\. பின்வருவனவற்றில்/);
      await page.goBack();
      assert.equal(new URL(page.url()).searchParams.has('section'),false);
      assert.equal(new URL(page.url()).searchParams.get('chapter'),'g9-ch1',
        'Back from an exercise must return to the chapter choices');
      await gotoWithControls(page,url+'/index.html?class=9&chapter=g9-ch2');
      await page.locator('#chapterOverviewTitle').waitFor({state:'visible'});
      assert.equal((await page.locator('.hub-top-actions [aria-current="page"]').innerText()).trim(),'அத்தியாயம் 2');
      assert.equal(await page.locator('.crumb-link:visible').count(),0);
      assert.equal(await page.locator('.class-dock').isVisible(),false);
      await noOverflow(page,'Tamil Real Numbers chapter menu');
    });
    for(const width of [320,390,768]){
    }
     await check('Worked Examples restored and exercises retain complete solutions',async()=>{
       const page=await visit(await context(390),'/index.html?class=9&chapter=g9-ch6');
       assert.equal(await page.locator('.hub-section-card').count(),3);
       assert.equal(await page.locator('[data-hub-section="examples"]').count(),1);
       await page.locator('.hub-exercise-link').first().click();
       assert.equal(new URL(page.url()).searchParams.has('question'),true);
       assert.match(await page.locator('#questionLabel').innerText(),/Exercise 6\.1/);
       assert.ok((await page.locator('#stepsList li').count())>0,'Full exercise working remains');
       await page.goBack();
       assert.equal(new URL(page.url()).searchParams.has('section'),false);
       assert.equal(new URL(page.url()).searchParams.get('chapter'),'g9-ch6');
       assert.equal(await page.locator('.hub-section-card').count(),3);
       await page.locator('.hub-back-class').click();
       assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),9);
     });
    for(const width of [320,390,1280]){
      await check('Direct section first, Trigonometry concepts, single Home and correct Back at '+width+'px', async()=>{
        const page=await visit(await context(width),'/index.html?class=9&chapter=g9-ch6');
        assert.equal(await page.locator('.hub-section-card').count(),3);
        assert.equal(await page.locator('#homeBtn').count(),1);
        assert.equal(await page.locator('.hub-back-home').count(),0,'No duplicate Home inside chapter');
        assert.equal(await page.locator('.sidebar-foot a[href]').count(),0,'No second Home in sidebar footer');
        assert.equal(await page.locator('.hub-section-card[data-hub-section="quizzes"] .hub-section-count').innerText(),'8 questions',
          'Only single-answer textbook items are counted. Concept checks remain inside Concepts.');
        await page.locator('.hub-section-card[data-hub-section="concepts"]').click();
        assert.equal(await page.locator('.hub-section-card').count(),0);
        assert.equal(await page.locator('#chapterOverviewTitle').innerText(),'Concepts');
        assert.equal(await page.locator('.sp2-nav-button').count(),4);
        await page.locator('.sp2-nav-button').first().click();
        assert.equal(await page.locator('.g9-investigation-check').isVisible(),true);
        await noOverflow(page,'Trigonometry concept at '+width+'px');
        await page.locator('[data-back-index]').click();
        assert.equal(await page.locator('.hub-next-section').count(),0);
        await page.locator('.hub-back-menu').click();
        assert.equal(await page.locator('.hub-section-card[data-hub-section="examples"]').count(),1);
        assert.equal(await page.locator('.hub-section-card').count(),3);
        await page.locator('.hub-back-class').click();
        assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),9);
        assert.equal(await page.locator('.discover-change').count(),0,'No duplicate Change class navigation');
        assert.equal(await page.locator('.discover-directory-head').count(),0,'No oversized class introduction card');
        await page.locator('.discover-class-switch').click();
        assert.equal(await page.locator('.discover-class-options [data-grade]').count(),2,'Two-grade compact class switcher');
        assert.equal(await page.locator('.discover-class-switch').getAttribute('aria-expanded'),'true');
        await page.locator('.discover-class-options [data-grade="9"]').click();
        await page.locator('.discover-chapter-grid [data-chapter="g9-ch1"]').click();
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g9-ch1');
        await page.locator('#langTa').click();
        await page.locator('.hub-section-card[data-hub-section="quizzes"]').click();
        assert.match(await page.locator('#chapterOverviewTitle').innerText(),/பலவுள் தெரிவுப் பயிற்சி/);
        assert.equal(await page.locator('.hub-section-card').count(),0);
        await page.locator('.hub-back-menu').click();
        assert.equal(await page.locator('.hub-section-card').count(),3);
        await noOverflow(page,'Tamil direct sections at '+width+'px');
      });
    }
    await check('Deep links and browser Back open only the requested section',async()=>{
      const page=await visit(await context(390),'/index.html?class=9&chapter=g9-ch1&section=quizzes');
      assert.equal(await page.locator('.hub-quiz-question').count(),7);
      assert.equal(await page.locator('.hub-section-card').count(),0);
      await page.locator('.hub-back-menu').click();
      assert.equal(await page.locator('.hub-section-card').count(),3);
      await page.goBack();
      assert.equal(new URL(page.url()).searchParams.get('section'),'quizzes');
      assert.equal(await page.locator('.hub-section-card').count(),0);
      await page.reload();
      assert.equal(await page.locator('.hub-quiz-question').count(),7);
      assert.equal(await page.locator('.hub-section-card').count(),0);
    });
     await check('Find a Topic keeps chapter and section navigation',async()=>{
       const page=await visit(await context(320),'/index.html?class=9&chapter=g9-ch1');
       await page.locator('#browseBtn').click();
       assert.equal(await page.locator('#exerciseList [data-chapter-id]').count(),9);
       assert.equal(await page.locator('#exerciseList [data-section]').count(),5);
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
    for(const width of [320,390,1280]){
    }
    for(const width of [320,390,1280]){
    }
    await check('Real Numbers full exercises, concepts and quizzes show correct counts',async()=>{
      const page=await visit(await context(390),'/index.html?class=9&chapter=g9-ch2&section=exercises');
      assert.equal(await page.locator('.hub-question').count(),0,'Exercise index shows only exercise groups');
      assert.ok(await page.locator('.hub-exercise-link').count()>0,'Numbered exercises are listed');
      const sourceCount=await page.evaluate(()=>{const ch=window.TRIGGLE_CURRICULUM.grades.find(g=>g.grade===9).chapters.find(c=>c.id==='g9-ch2');const ids=new Set([...(ch.legacyQuestionIds||[]),...(ch.textbookQuestionIds||[])]);return window.TriggleChapterHub.textbookExercises(window.TRIGGLE_CLASSES[9].items.filter(q=>ids.has(q.id))).length});
      assert.equal(sourceCount,120,'Original 120 available textbook parts retained in source');
      assert.equal(await page.locator('.hub-question-group h4').filter({hasText:'Original practice'}).count(),0,
        'Original practice is never mixed into textbook Exercises');
      await page.locator('.hub-back-menu').click();
      await page.locator('.hub-section-card[data-hub-section="concepts"]').click();
      assert.equal(await page.locator('.rnlab [data-nav] .sp2-nav-button').count(),8,'eight interactive Real Numbers concepts');
      const lab=page.locator('.rnlab');
      assert.equal(await lab.locator('[data-index-view]').isVisible(),true,'Concepts opens at the idea index');
       assert.equal(await lab.locator('[data-detail-view]').isVisible(),false,'No premature lesson');
       await lab.locator('[data-nav] [data-index="0"]').click();
       assert.equal(await lab.locator('input[type="range"]').count(),1,'movable rational number line');
      await lab.locator('input[type="range"]').evaluate(input=>{input.value='10';input.dispatchEvent(new Event('input',{bubbles:true}));});
      const rationalFractions=await lab.locator('[data-demo-output] mfrac').evaluateAll(nodes=>nodes.map(n=>[n.children[0].textContent,n.children[1].textContent]));
      assert(rationalFractions.some(([n,d])=>n==='7'&&d==='12'),'The selected 7/12 is a semantic stacked fraction');
      assert.equal(await lab.locator('[data-demo-output] .triggle-tex').getAttribute('data-math-fallback'),'1/2 < 70/120 < 2/3  =  7/12','Keep the original numerical source fallback');
      await lab.locator('[data-answers] button').nth(0).click();
      await lab.locator('[data-answers] button').nth(1).click();
      assert.equal(await lab.locator('.sp2-progress:visible').count(),0,'No visible 1/8 counter');
       assert.equal(await lab.locator('[data-nav] .sp2-done').count(),1,'A subtle index checkmark is enough');
      await lab.locator('[data-back-index]').click();await lab.locator('[data-nav] [data-index="1"]').click();
      await lab.locator('[data-demo-mode="repeat"]').click();
      assert.match(await sourceText(lab.locator('[data-demo-output]')),/Repeating/);
      await lab.locator('[data-back-index]').click();await lab.locator('[data-nav] [data-index="4"]').click();
      // Grade 9 surd options: a baseline coefficient must be visibly separated
      // from the radical; a fifth-root index uses <mroot> instead.
      const rootOption=lab.locator('[data-answers] button').first();
      assert.equal(await rootOption.locator('math mn').first().textContent(),'5');
      assert.equal(await rootOption.locator('math msqrt').count(),1,'5√3 is a coefficient times a square root');
      assert.equal(await rootOption.locator('math mtext').first().textContent(),'\u2009','KaTeX preserves a semantic thin space between coefficient and radical');
      const gap=await rootOption.locator('.katex-html .mspace').first().evaluate(el=>Math.max(el.getBoundingClientRect().width,parseFloat(getComputedStyle(el).marginRight)||0));
      assert.ok(gap>=1.5,'Coefficient and radical need a visible gap on a 390px mobile screen');
      assert.equal(await lab.locator('[data-answers] button').nth(1).locator('math msqrt').count(),1,
        'A standalone √39 remains a standalone square root');

      // The surds concept now starts with a full worked example and uses tap choices,
      // not a factor slider. Preserve true radical notation and the original quiz.
      assert.equal(await lab.locator('input[type="range"]').count(),0,'No unexplained slider in surds');
      assert.equal(await lab.locator('.rnlab-surd-tile').count(),4,'√8 begins with a 2×2 perfect square');
      assert.equal(await lab.locator('.rnlab-surd-equation').count(),3,'The algebra explains each step');
      await lab.locator('[data-demo-mode="thirtytwo"]').click();
      assert.equal(await lab.locator('.rnlab-surd-tile').count(),16,'√32 shows its 4×4 square factor');
      assert.equal(await lab.locator('.rnlab-surd-result math msqrt').count(),2,'√32 and √2 retain genuine radical symbols');
      assert.equal(await lab.locator('.rnlab-surd-result .triggle-tex').getAttribute('data-math-fallback'),'√32 = 4√2','The simplified result remains accessible');
      assert.match(await lab.locator('.rnlab-surd-conclusion').innerText(),/comes outside the root/i,'Tell the beginner why the factor moves outside');
      await lab.locator('[data-back-index]').click();await lab.locator('[data-nav] [data-index="5"]').click();
      assert.equal(await lab.locator('[data-demo-controls] math mfrac').count(),2,
        'Both rationalisation choices must use real stacked fraction bars');
      assert.equal(await lab.locator('.rnlab-rational-step').count(),4,
        'The full rationalisation must be shown as four readable steps without expansion');
      assert.equal(await lab.locator('.rnlab-chatgpt-math').count(),1,
        'The clean display-math lesson should be enabled for rationalisation only');
      assert.equal(await lab.locator('.rnlab-step-equation math[display="block"]').count(),6,
        'All four steps should use large display maths, including two responsive split equations');
      assert.equal(await lab.locator('.rnlab-equation-flow').count(),2,
        'Multiplication and cancellation should wrap without compressing whole fractions');
      const equationGeometry=await lab.locator('.rnlab-step-equation').first().evaluate(el=>{
        const eq=el.querySelector('math'), container=el.getBoundingClientRect(), rect=eq.getBoundingClientRect();
        return {fontSize:parseFloat(getComputedStyle(eq).fontSize), height:rect.height,
          centreGap:Math.abs((container.left+container.right)/2-(rect.left+rect.right)/2)};
      });
      assert.ok(equationGeometry.fontSize>=22 && equationGeometry.height>=38,
        'The equation must be comfortably sized on a phone: '+JSON.stringify(equationGeometry));
      assert.ok(equationGeometry.centreGap<=2,
        'Display mathematics must be visually centred, like the example: '+JSON.stringify(equationGeometry));
      assert.match(await lab.locator('.rnlab-rational-goal').innerText(),/remove the square root from (?:the denominator|the bottom of the fraction)/i);
      assert.equal((await lab.locator('.rnlab-rational-result math msqrt').textContent()).trim(),'5',
        'For 1/(√5+2), the result must be √5−2');
      await lab.locator('[data-demo-mode="seven"]').click();
      assert.equal((await lab.locator('.rnlab-rational-result math msqrt').textContent()).trim(),'7',
        'For 3/(√7+2), the result must be √7−2');
      assert.equal((await lab.locator('.rnlab-rational-step').nth(2).locator('math mfrac').count()),1,
        'The cancellation step must contain a genuine MathML fraction');
      assert.match(await lab.locator('.rnlab-rational-step').nth(2).innerText(),/7.*4.*3/s,
        'The second example denominator simplifies from 7−4 to 3');
      await noOverflow(page,'Rationalisation four steps at 390px');
      await lab.locator('[data-back-index]').click();await lab.locator('[data-nav] [data-index="6"]').click();
      await lab.locator('input[type="range"]').evaluate(input=>{input.value='-3';input.dispatchEvent(new Event('input',{bubbles:true}));});
      assert.match(await sourceText(lab.locator('[data-demo-output]')),/0\.0032/);
      await lab.locator('[data-back-index]').click();await lab.locator('[data-nav] [data-index="7"]').click();
      const squaredButton=lab.locator('[data-demo-mode="equation"]');
      assert.equal(await squaredButton.locator('math msup').count(),1,
        'The x²=25 button must render a true raised exponent');
      assert.equal(await squaredButton.locator('math msup').evaluate(node=>node.namespaceURI),'http://www.w3.org/1998/Math/MathML');
      const vertical=await squaredButton.locator('.katex-html').evaluate(node=>{
        const base=[...node.querySelectorAll('.mathnormal')].find(el=>el.textContent==='x');
        const power=[...node.querySelectorAll('.msupsub .mord')].find(el=>el.textContent==='2');
        return {base:base.getBoundingClientRect().bottom,power:power.getBoundingClientRect().bottom};
      });
      assert.ok(vertical.power<=vertical.base-1,
        'The 2 in x²=25 must sit above the x, not beside it: '+JSON.stringify(vertical));
      assert.equal(await squaredButton.locator('.rnlab-math-choice').count(),1,
        'The complete equation must be an atomic expression inside its flex-based button');
      await squaredButton.click();
      assert.match(await sourceText(lab.locator('[data-demo-output]')),/25/);
      await noOverflow(page,'Exponent button and root comparison at 390px');
      await page.locator('#langTa').click();
      assert.match(await page.locator('.rnlab .sp2-concept-heading h4').innerText(),/[\u0B80-\u0BFF]/,'Tamil opens the actual idea, not a marketing heading');
      await lab.locator('[data-back-index]').click();await lab.locator('[data-nav] [data-index="7"]').click();
      assert.equal(await lab.locator('[data-demo-mode="equation"] math msup').count(),1,
        'Tamil lesson must preserve the exact same squared-x typography');
      await lab.locator('[data-back-index]').click();await lab.locator('[data-nav] [data-index="5"]').click();
      assert.equal(await lab.locator('.rnlab-rational-step').count(),4);
      assert.match(await lab.locator('.rnlab-rational-step').first().innerText(),/தொடக்க/);
      assert.equal(await lab.locator('[data-demo-controls] math mfrac').count(),2,
        'Tamil fraction choices must also have proper fraction bars');
      await noOverflow(page,'Tamil Real Numbers interactive lab at 390px');
      
      await lab.locator('[data-back-index]').click();
       await page.locator('.hub-back-menu').click();
      await page.locator('.hub-section-card[data-hub-section="quizzes"]').click();
      assert.equal(await page.locator('.hub-quiz-question').count(),8,'eight concept quizzes');
      await page.locator('#langTa').click();
      assert.match(await page.locator('#chapterOverviewTitle').innerText(),/பலவுள் தெரிவுப் பயிற்சி/);
    });
    await check('Rationalisation equations remain fully visible on a 320px phone',async()=>{
      const page=await visit(await context(320),'/index.html?class=9&chapter=g9-ch2&section=concepts&concept=5');
      const lab=page.locator('.rnlab');
      await lab.locator('[data-demo-mode="seven"]').click();
      assert.equal(await lab.locator('.rnlab-rational-step').count(),4);
      const bounds=await lab.locator('.rnlab-equation-flow').first().evaluate(el=>{
        const box=el.getBoundingClientRect();
        return {parentWidth:box.width,maxItemWidth:Math.max(...Array.from(el.children,child=>child.getBoundingClientRect().width)),
          exceeds:el.scrollWidth>el.clientWidth+2};
      });
      assert.ok(!bounds.exceeds && bounds.maxItemWidth<=bounds.parentWidth+2,
        'Both fractions must fit the small screen, wrapping if needed: '+JSON.stringify(bounds));
      await noOverflow(page,'Large rationalisation equations at 320px');
    });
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
      await page.locator('.discover-grade-grid [data-grade="9"]').click();
      assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),9);
      await ctx.setOffline(false);
    });
    await check('Only 17 active chapters are reachable through student grade navigation', async () => {
      const page = await visit(await context(1280));
      const expected = {9:9, 10:8};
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
      assert.equal(total, 17);
      assert.equal(await page.evaluate(() => window.TRIGGLE_CURRICULUM.grades.flatMap(g => g.chapters).filter(c => c.status === 'published').length), 0);
    });
    for(const width of [320,390,1280]){
      await check('Active grade chapter navigation and Tamil at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=9&chapter=g9-ch1');
        await page.locator('#chapterOverview').waitFor({state:'visible'});
        await page.locator('#langTa').click();
        assert.equal(await page.locator('html').getAttribute('lang'),'ta');
        assert.equal(await page.locator('#chapterOverview').isVisible(),true);
        await noOverflow(page,'Active Grade 9 Tamil chapter');
        await page.locator('.hub-back-class').click();
        assert.equal(new URL(page.url()).searchParams.get('browse'),'chapters');
        assert.equal(await page.locator('.discover-chapter-grid [data-chapter]').count(),9);
        await page.goBack();
        assert.equal(new URL(page.url()).searchParams.get('chapter'),'g9-ch1');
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
        const grade = file.match(/^data\/class-(9|10|11|12)\.js$/)?.[1];
        return grade ? entry.ids.map(id => ({grade,id})) : [];
      });
      const links = await page.evaluate(expected => expected.map(link => ({...link,
        present: window.TRIGGLE_CLASSES[link.grade]?.items.some(item => item.id === link.id)
      })), expected);
      assert.equal(links.length, 105);
      const archivedExamples=links.filter(link=>/(?:^|[-_])examples?(?:[-_]|$)/i.test(link.id));
      const available=links.filter(link=>Number(link.grade)<=10&&!archivedExamples.includes(link));
      assert.ok(archivedExamples.length>0&&archivedExamples.every(link=>!link.present),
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
    await check('Worked Examples restored in Grade 9 and Grade 10 (EN/TA)',async()=>{
      const page=await visit(await context(390),'/index.html?class=9&chapter=g9-ch1');
      for(const language of ['en','ta']){
        await page.locator(language==='en'?'#langEn':'#langTa').click();
        assert.equal(await page.locator('[data-hub-section="examples"]').count(),1);
        assert.equal(await page.locator('#exerciseList [data-section="examples"]').count(),1);
      }
      const g9Examples=await page.evaluate(()=>window.TRIGGLE_CLASSES[9].items.filter(item=>item.kind==='textbook-example').length);
      assert.equal(g9Examples,213,'All 213 Grade 9 worked examples loaded');
      await gotoWithControls(page,url+'/index.html?class=10&chapter=g10-ch1');
      for(const language of ['en','ta']){
        await page.locator(language==='en'?'#langEn':'#langTa').click();
        assert.equal(await page.locator('[data-hub-section="examples"]').count(),1);
      }
      const g10Examples=await page.evaluate(()=>window.TRIGGLE_CLASSES[10].items.filter(item=>item.kind==='textbook-example').length);
      assert.equal(g10Examples,321,'All 321 Grade 10 worked examples loaded');
      await gotoWithControls(page,url+'/index.html?class=9&chapter=g9-ch2&section=examples');
      assert.equal(new URL(page.url()).searchParams.get('section'),'examples','Grade 9 examples section link opens Worked Examples');
      await gotoWithControls(page,url+'/index.html?class=9&question=c9-example-6-1');
      assert.notEqual(new URL(page.url()).searchParams.get('question'),'c9-example-6-1');
      assert.match(await page.locator('#questionLabel').innerText(),/(?:Exercise|பயிற்சி)/);
      assert.equal(await page.locator('#stepsList .final-answer-step').count(),1);
    });
    await check('legacy progress, diagrams and standard solutions survive chapter navigation', async () => {
      const page = await visit(await context(1280), '/index.html?class=9&question=c9-exercise-6-1-q2');
      const question = await sourceText(page.locator('#questionText'));
      assert.equal(await page.locator('#markDone').isVisible(),false,'Progress control removed from question view');
      await page.locator('#markDone').evaluate(el=>el.click());
      assert.equal(await page.locator('#markDone').getAttribute('aria-pressed'), 'true');
      await page.reload();
      assert.equal(await page.locator('#markDone').getAttribute('aria-pressed'), 'true');
      await page.locator('#inlineFigureOpen:visible, #figureBtn:visible').click();
      assert.equal(await page.locator('#figureDialog').evaluate(el => el.open), true);
      assert.ok(await page.locator('#diagramContent svg').count() > 0);
      await page.locator('#closeDiagram').click();
      assert.equal(await page.locator('#tabGuided,#guidedDialog').count(),0);
      assert.ok((await page.locator('#stepsList').innerText()).trim());
      assert.equal(await sourceText(page.locator('#questionText')), question);
      const prior = page.url();
      await selectChapter(page, 'g9-ch1');
      await page.goBack();
      await page.waitForURL(prior);
      assert.equal(await page.locator('#lessonCard').isVisible(), true);
      assert.equal(await page.locator('#markDone').getAttribute('aria-pressed'), 'true');
      await noOverflow(page, 'legacy question after history navigation');
    });
    await check('search retains existing questions and returns to full chapter navigation', async () => {
      const page = await visit(await context(1280), '/index.html?class=9&question=c9-exercise-6-1-q1');
      await openSidebar(page);
      await page.locator('#search').fill('6.1');
      assert.ok(await page.locator('#exerciseList .exercise-question').count() > 0);
      const button = page.locator('#exerciseList .exercise-question').first();
      await button.click();
      assert.ok(new URL(page.url()).searchParams.get('question'));
      assert.equal(await page.locator('#lessonCard').isVisible(), true);
      await openSidebar(page);
      await page.locator('#search').fill('');
      assert.equal(await page.locator('#exerciseList [data-chapter-id]').count(), 9);
    });
    await check('Inline five-operation Venn and preserved reference quiz work in English and Tamil', async () => {
      const page = await visit(await context(320), '/index.html?conceptView=reference&class=9&chapter=g9-ch1');
      await page.locator('.hub-section-card[data-hub-section="concepts"]').click();
      await selectSetIdea(page.locator('.sp2-journey'), 3);
      const lesson = page.locator('.sp2-journey');
      await lesson.locator('[data-demo]').waitFor({state:'visible'});
      const diagram = lesson.locator('.sp2-venn-svg');
      await diagram.waitFor({state:'visible'});
      assert.equal(await diagram.getAttribute('role'),'img','Inline diagram is accessible');
      assert.equal(await diagram.locator('desc').count(),1,'Region descriptions survive for screen readers');
      assert.equal(await lesson.locator('.sp2-venn-controls button').count(),5,'Five operations are on the same lesson');
      const cases = [
        ['union', '{1,2,3,4,5,6}', ['a','both','b']],
        ['intersection','{3,5}',['both']],
        ['difference','{1,2}',['a']],
        ['complement','{4,6,7}',['b','outside']],
        ['symmetric','{1,2,4,6}',['a','b']]
      ];
      for(const [key,expected,active] of cases){
        await lesson.locator('[data-demo-mode="'+key+'"]').click();
        const output=(await lesson.locator('[data-demo-output]').innerText()).replace(/\\s+/g,'');
        assert.ok(output.includes(expected),key+' has exact numeric members: '+output);
        const fills=await diagram.locator('[data-venn-region]').evaluateAll(nodes=>
          Object.fromEntries(nodes.map(el=>[el.dataset.vennRegion,el.getAttribute('fill')])));
        for(const [region,fill] of Object.entries(fills))
          assert.equal(fill,active.includes(region)?'#c4ecd9':(region==='outside'?'#fbf9ff':'#fff'),key+' region '+region);
      }
      assert.equal(await page.locator('#chapterOverview .p2-lab').count(),0,'No duplicate standalone Venn lab');
      if(await lesson.locator('[data-folio-practice]').getAttribute('aria-expanded')!=='true') await lesson.locator('[data-folio-practice]').click();
      const quiz = lesson.locator('.sp2-panel > .sp2-recall');
      await quiz.locator('[data-choice="1"]').click();
      assert.ok((await quiz.locator('[data-feedback]').innerText()).includes('Not yet'));
      await quiz.locator('[data-hint]').click();
      assert.ok((await quiz.locator('[data-feedback]').innerText()).includes('Intersection'));
      await quiz.locator('[data-choice="0"]').click();
      assert.ok((await quiz.locator('[data-feedback]').innerText()).includes('You got it'));
      await page.locator('#langTa').click();
      await lesson.locator('[data-demo]').waitFor({state:'visible'});
      await diagram.waitFor({state:'visible'});
      await lesson.locator('[data-demo-mode="complement"]').click();
      const tamilAnswer=(await lesson.locator('[data-demo-output]').innerText()).replace(/\\s+/g,'');
      assert.ok(tamilAnswer.includes('{4,6,7}'),'Tamil complement is correct');
      assert.ok((await lesson.locator('[data-venn-explain]').innerText()).includes('நிரப்புக்'),'Tamil explanation is visible');
      await noOverflow(page,'Tamil inline Venn at 320px');
    });
    await check('Grouped square-bracket exponents are visibly attached to their closing bracket', async () => {
      const page = await visit(await context(390), '/index.html?class=9&chapter=g9-ch1');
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
    await check('Preserved Grade 9 reference journey supports seven ideas and live demonstrations at 320px', async () => {
      const page=await visit(await context(320),'/index.html?conceptView=reference&class=9&chapter=g9-ch1');
      await page.locator('.hub-section-card[data-hub-section="concepts"]').click();
      const journey=page.locator('.sp2-journey');
      await journey.waitFor({state:'visible'});
      assert.equal(await journey.locator('[data-nav] .sp2-nav-button').count(),7);
      assert.ok((await journey.locator('[data-progress]').innerText()).includes('0 / 7'));
      assert.equal(await journey.locator('[data-index-view]').isVisible(),true);
      await selectSetIdea(journey,0);
      await journey.locator('[data-demo]').waitFor({state:'visible'});
      // Membership: choose a number not belonging to the set.
      await journey.locator('[data-demo-mode="3"]').click();
      assert.ok((await sourceText(journey.locator('[data-demo-output]'))).includes('∉ A'));
      assert((await journey.locator('[data-demo-output] math mo').allTextContents()).includes('∉'),'Non-membership renders as semantic MathML');
      if(await journey.locator('[data-folio-practice]').getAttribute('aria-expanded')!=='true') await journey.locator('[data-folio-practice]').click();
      // Correct independent check persists only in localStorage.
      await journey.locator('[data-answers] [data-choice="0"]').click();
      assert.ok((await journey.locator('[data-feedback]').innerText()).includes('Not yet'));
      await journey.locator('[data-hint]').click();
      assert.ok((await journey.locator('[data-feedback]').innerText()).includes('same rule'));
      await journey.locator('[data-answers] [data-choice="1"]').click();
      assert.ok((await journey.locator('[data-progress]').innerText()).includes('1 / 7'));
      await selectSetIdea(journey,1);
      await journey.locator('[data-demo]').waitFor({state:'visible'});
      await journey.locator('[data-demo-mode="builder"]').click();
      assert.ok((await sourceText(journey.locator('[data-demo-output]'))).includes('x < 10'));
      await selectSetIdea(journey,2);
      await journey.locator('[data-demo]').waitFor({state:'visible'});
      await journey.locator('[data-demo-mode="subset"]').click();
      assert.ok((await sourceText(journey.locator('[data-demo-output]'))).includes('⊂'));
      await selectSetIdea(journey,4);
      await journey.locator('[data-demo]').waitFor({state:'visible'});
      await journey.locator('[data-demo-mode="distributive"]').click();
      assert.ok((await sourceText(journey.locator('[data-demo-output]'))).includes('{2}'));
      await selectSetIdea(journey,5);
      await journey.locator('[data-demo]').waitFor({state:'visible'});
      await journey.locator('[data-demo-mode="intersection"]').click();
      assert.ok((await sourceText(journey.locator('[data-demo-output]'))).includes('{1, 2, 4, 5, 6}'));
      await selectSetIdea(journey,6);
      await journey.locator('[data-demo]').waitFor({state:'visible'});
      await journey.locator('input[type="range"]').evaluate(el=>{
        el.value='9';el.dispatchEvent(new Event('input',{bubbles:true}));
      });
      assert.ok((await sourceText(journey.locator('[data-demo-output]'))).includes('16'));
      if(await journey.locator('[data-folio-practice]').getAttribute('aria-expanded')!=='true') await journey.locator('[data-folio-practice]').click();
      await journey.locator('.sp2-extra summary').click();
      assert.ok((await sourceText(journey.locator('.sp2-extra'))).includes('In a class of 50'));
      await journey.locator('[data-extra-answers] [data-extra-choice="0"]').click();
      assert.ok((await journey.locator('[data-extra-feedback]').innerText()).includes('Not yet'));
      await journey.locator('[data-extra-hint]').click();
      assert.ok((await journey.locator('[data-extra-feedback]').innerText()).includes('inclusion'));
      await journey.locator('[data-extra-answers] [data-extra-choice="1"]').click();
      assert.ok((await journey.locator('[data-extra-feedback]').innerText()).includes('You got it'));
      await journey.locator('.sp2-hard summary').click();
      for(let i=0;i<6;i++)await journey.locator('[data-hard-next]').click();
      assert.equal(await journey.locator('[data-hard-steps] li').count(),6);
      assert.ok((await sourceText(journey.locator('[data-hard-steps]'))).includes('21 people'));
      await page.locator('#langTa').click();
      assert.match(await journey.locator('.sp2-concept-heading h4').innerText(),/[\u0B80-\u0BFF]/,'Tamil concept heading remains readable');
      await selectSetIdea(journey,5);
      assert.ok((await journey.locator('.sp2-stage-reference').innerText()).includes('தமிழ் பக்கம் 26'));
      if(await journey.locator('[data-folio-practice]').getAttribute('aria-expanded')!=='true') await journey.locator('[data-folio-practice]').click();
      await journey.locator('[data-answers] [data-choice="1"]').click();
      assert.ok((await journey.locator('[data-progress]').innerText()).includes('2 / 7'));
      await noOverflow(page,'Tamil learning path at 320px');
      await page.reload();
      await journey.waitFor({state:'visible'});
      assert.ok((await journey.locator('[data-progress]').innerText()).includes('2 / 7'));
    });
    await check('Phase 2 lesson is available during an offline mobile reload', async () => {
      const ctx = await context(390,'allow');
      const page = await visit(ctx,'/index.html?class=9&chapter=g9-ch1');
      await page.evaluate(async () => {await navigator.serviceWorker.ready;});
      await page.reload();
      await page.waitForFunction(() => !!navigator.serviceWorker.controller);
      await ctx.setOffline(true);
      await page.reload();
      await page.locator('.hub-section-card[data-hub-section="concepts"]').click();
      const journey=page.locator('.sp2-journey');
      await journey.waitFor({state:'visible'});
      assert.equal(await journey.locator('.p2-lab').count(),0,'No redundant full-size Venn lab is mounted offline');
      await selectSetIdea(journey,3);
      await journey.locator('[data-demo]').waitFor({state:'visible'});
      const venn=journey.locator('.sp2-venn-svg');
      await venn.waitFor({state:'visible'});
      assert.equal(await journey.locator('.sp2-venn-controls button').count(),5,'All five operations work offline');
      await journey.locator('[data-demo-mode="complement"]').click();
      assert.ok((await journey.locator('[data-demo-output]').innerText()).replace(/\\s+/g,'').includes('{4,6,7}'),
        'Complement lists exactly the members outside A, even offline');
      assert.equal(await venn.locator('[data-venn-region="outside"]').getAttribute('fill'),'#c4ecd9',
        'Outside region shades correctly without network');
      await journey.locator('[data-demo-mode="symmetric"]').click();
      assert.ok((await journey.locator('[data-demo-output]').innerText()).replace(/\\s+/g,'').includes('{1,2,4,6}'),
        'Symmetric difference also works offline');
      await selectSetIdea(journey,6);
      await journey.locator('.folio-formula').waitFor({state:'visible'});
      assert.ok(await journey.locator('.sp2-formula').isVisible());
      assert.ok((await sourceText(journey.locator('.sp2-formula'))).includes('n(A ∪ B)'));
      await ctx.setOffline(false);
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
    for(const width of [320,390]){
      await check('Grade 9 Exercise 1.1 bilingual textbook questions work at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=9&chapter=g9-ch1&section=exercises');
        const cards=page.locator('#chapterOverview .hub-exercise-link[data-exercise="1.1"]');
        assert.equal(await cards.count(),1,'Exercise 1.1 appears once in the index');
        const available=await page.evaluate(()=>window.TRIGGLE_CLASSES[9].items.filter(q=>q.exercise==='1.1'&&q.kind!=='practice'&&q.id.startsWith('g9-ch1-')).length);
        assert.equal(available,30,'All 30 textbook subparts remain in data');
        await cards.click();
        assert.match(await checkZenQuestion(page),/1\. Which of the following are sets\?\s*\(i\) The collection of prime numbers upto 100\./,'Display the original 2025 English textbook question, including its unmodified spelling');
        assert.equal(await page.locator('#stepsList .worked-step').count(),4);
        assert.match(await sourceText(page.locator('#answerText')),/set/i);
        await page.locator('#langTa').click();
        assert.match(await checkZenQuestion(page),/1\. பின்வருவனவற்றில் எவை கணங்களாகும்\?\s*\(i\) ஒன்று முதல் 100 வரையுள்ள பகா எண்களின் தொகுப்பு\./,'Preserve textbook-exact Tamil source wording');
        assert.match(await sourceText(page.locator('#answerText')),/கணம்/);
        await noOverflow(page,'Grade 9 Q1 Tamil at '+width+'px');
        await gotoWithControls(page,url+'/index.html?class=9&question=g9-ch1-ex1.1-q2-iv');
        await page.locator('#stepsList li').first().waitFor({state:'visible'});
        assert.match(await sourceText(page.locator('#answerText')),/C, Z, E, H, O, S, L, V, A, K, I/);
        assert.equal(await page.locator('#stepsList .worked-step').count(),4);
        await noOverflow(page,'Grade 9 Q2 mobile at '+width+'px');
        await gotoWithControls(page,url+'/index.html?class=9&question=g9-ch1-ex1.1-q3-a-i');
        await page.locator('#stepsList .final-answer-step').waitFor({state:'visible'});
        await page.locator('#langEn').click(); // Language persists from the preceding Tamil navigation test.
        assert.match(await checkZenQuestion(page),/State whether True or False:\s*\(i\) 18 ∈ C/,'Keep Q3 original source wording and membership glyph');
        assert.match(await sourceText(page.locator('#answerText')),/True/);
        assert.ok((await page.locator('#stepsList li').count())>0,'Q3(a) must include explanation steps');
        await page.locator('#langTa').click();
        assert.match(await checkZenQuestion(page),/சரியா,\s*தவறா/,'Keep original Tamil textbook punctuation');
        await noOverflow(page,'Grade 9 Q3(a) Tamil at '+width+'px');
        await gotoWithControls(page,url+'/index.html?class=9&question=g9-ch1-ex1.1-q3-b-i');
        await page.locator('#stepsList .final-answer-step').waitFor({state:'visible'});
        assert.match(await checkZenQuestion(page),/3 ∈/);
        assert.equal((await sourceText(page.locator('#answerText'))).trim(),'A');
        await noOverflow(page,'Grade 9 Q3(b) mobile at '+width+'px');
        await gotoWithControls(page,url+'/index.html?class=9&question=g9-ch1-ex1.1-q5-ii');
        await page.locator('#stepsList .final-answer-step').waitFor({state:'visible'});
        await page.locator('#langEn').click(); // The preceding Q3(b) check leaves the language in Tamil.
        await page.locator('#langTa').click();
        assert.match(await checkZenQuestion(page),/பின்வரும் கணங்களைக் கணக் கட்டமைப்பு முறையில் எழுதுக/,'Q5 Tamil textbook wording');
        await page.locator('#langEn').click();
        assert.match(await checkZenQuestion(page),/Represent the following sets in set builder form/,'Q5 English textbook wording');
        assert.ok((await page.locator('#stepsList li').count())>=3,'Q5 requires three reasoning steps');
        await noOverflow(page,'Grade 9 Q5 fraction problem at '+width+'px');
        await gotoWithControls(page,url+'/index.html?class=9&question=g9-ch1-ex1.1-q6-iv');
        await page.locator('#stepsList .final-answer-step').waitFor({state:'visible'});
        assert.match(await checkZenQuestion(page),/consonant in English alphabet/);
        assert.match(await sourceText(page.locator('#answerText')),/English consonants/);
        await noOverflow(page,'Grade 9 Q6 descriptive problem at '+width+'px');
      });
    }
    // Source-verified textbook exercise routing and mobile reflow.
    for(const width of [320,390,768,1280]){
      await check('Textbook two-action reader and chapter route at '+width+'px',async()=>{
        const page=await visit(await context(width),'/index.html?class=9&question=g9-ch1-ex1.1-q5-ii');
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
        assert.equal(new URL(page.url()).searchParams.get('question'),'g9-ch1-ex1.1-q5-iii');
        await page.locator('#previous').click();
        assert.equal(new URL(page.url()).searchParams.get('question'),'g9-ch1-ex1.1-q5-ii');
        await page.locator('#crumb .crumb-link').nth(1).click();
        assert.equal(await page.locator('#pathDialog').evaluate(el=>el.open),true,'Chapter picker is retained');
        await page.locator('#pathClose').click();
        await noOverflow(page,'adaptive textbook at '+width+'px');
      });
    }
    await check('Grade 9 textbook exercises load offline in the chapter reader',async()=>{
      const ctx=await context(390,'allow');
      const page=await visit(ctx,'/index.html?class=9&chapter=g9-ch1&section=exercises');
      await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
      await page.reload();
      await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
      await ctx.setOffline(true);
      await gotoWithControls(page,url+'/index.html?class=9&question=g9-ch1-ex1.1-q2-i');
      await page.locator('#stepsList .final-answer-step').waitFor({state:'visible'});
      assert.match(await sourceText(page.locator('#answerText')),/I, N, D, A/);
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
