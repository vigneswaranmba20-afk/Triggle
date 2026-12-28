// Local: node development/g12/gold/test_browser.cjs STAGE [CAPTURES]
// Live:  node development/g12/gold/test_browser.cjs https://samacheermaths.in
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { server, launchOptions } = require('../../../site/tools/dashboard_test_support.cjs');
const path = require('node:path');

async function check(browser, origin, live) {
  const errors = [], base=origin+'/site/g12-preview/';
  for(const lang of ['en','ta']) {
    const context=await browser.newContext({viewport:{width:390,height:844},serviceWorkers:'block',reducedMotion:'reduce'});
    const page=await context.newPage();
    page.setDefaultTimeout(12000);
    page.on('pageerror',e=>{ console.error(e); errors.push(e.message); });
    page.on('request',r=>{if(r.url().includes('.mp4')) errors.push(r.url())});
    const goto=async route=>{
      await page.goto(base+'?lang='+lang+'#'+route);
      await page.locator('main[data-route="'+route+'"]').waitFor();
    };
    await goto('home');
    assert.equal(await page.locator('.g12-locked').count(),6);
    assert.equal(await page.locator('html').getAttribute('lang'),lang);
    for(const n of [3,4,5,6]) {
      const prefix='library-'+n+'/';
      const routes=['definitions','formulas','theorems'].map(g=>prefix+g).concat(['examples-'+n,prefix+'exercises','practice/'+n]);
      await goto('chapter-'+n);
      const tiles=page.locator('.study-paths a');
      assert.deepEqual(await tiles.evaluateAll(list=>list.map(a=>a.hash.slice(1))),routes);
      const held=require('./release.json').chapters[n].holds;
      assert.deepEqual(await page.evaluate(n=>InfinityContent.textbookHolds.filter(id=>id.startsWith('g12-ch'+n+'-')).sort(),n),held);
      assert.equal(Number(await tiles.last().locator('small').innerText()),[3,19,22,22][n-3]);
      if(process.argv[3])await page.screenshot({path:path.join(process.argv[3],lang+n+'.png'),fullPage:true});
      for(const [i,route] of routes.entries()) {
        await page.locator('.study-paths a[href="#'+route+'"]').click();
        const main=page.locator('main[data-route="'+route+'"]');
        await main.waitFor();
        if(i<3) {
          await main.locator('.glee-row').first().click();
          await page.locator('.book-paper math').first().waitFor();
          if(i===2){
            // All four restored chapters start with the theorem proof collapsed.
            const proof=page.locator('details.glee-proof-section');
            assert.equal(await proof.evaluate(d=>d.open),false);
            await proof.locator('summary').click();
            await page.locator('[data-proof-mode="detailed"]').click();
            await page.locator('[data-proof-panel="detailed"]').waitFor();
            await page.locator('[data-proof-mode="exam"]').click();
          }else assert.equal(await page.locator('[data-proof-mode]').count(),0);
        } else if(i===5) await main.locator('.study-start').waitFor();
        else {
          if(i===4)await main.locator('a[href="#ex-'+n+'.1"]').click();
          await page.locator('.jade-grid a:visible').first().click();
          await page.locator('.question-heading').waitFor();
          await page.locator('.vp-toggle [data-mode="detailed"]').click();
          await page.locator('.vp-panel[data-mode="detailed"]').waitFor();
          assert.equal(await page.locator('[data-proof-mode]').count(),0);
        }
        assert.equal(await page.locator('#review-key,.katex-error,video,.g12-reviewed').count(),0);
        await goto('chapter-'+n);
      }
      console.log('PASS',lang,n,'all six destinations, proof modes, Detailed solutions');
    }
    assert.equal((await context.cookies()).some(c=>c.name==='samacheer_g12_session'),false);
    if(!live) {
      await page.evaluate(()=>document.fonts.ready);
      for(const [width,zoom] of [[360,100],[390,100],[412,100],[430,100],[360,150],[1280,100]]) {
        await page.setViewportSize({width,height:850});
        const result=await page.evaluate(async ([zoom])=>{
          document.documentElement.style.fontSize=zoom+'%';
          const problems=[];
          let checked=0, scrolls=0;
          const frame=()=>new Promise(requestAnimationFrame);
          function inspect(route) {
            if(document.documentElement.scrollWidth>innerWidth+1)problems.push([route,'page overflow']);
            if(document.querySelector('.katex-error,video,#review-key'))problems.push([route,'fallback, video or lock']);
            for(const f of root.querySelectorAll('.formula')) {
              if(!f.querySelector('math, .katex-mathml'))problems.push([route,'MathML']);
              if(f.clientWidth && f.scrollWidth>f.clientWidth+1){
                scrolls++;
                if(f.tabIndex!==0)problems.push([route,'keyboard access',f.textContent.slice(0,40)]);
              }
            }
            for(const curve of root.querySelectorAll('.glee-svg polyline')) {
              const b=curve.getBBox();
              if(b.x<0||b.y<0||b.x+b.width>300||b.y+b.height>212) problems.push([route,'curve outside viewBox']);
            }
            for(const svg of root.querySelectorAll('svg.glee-svg')) {
              const lines=[];
              for(const g of svg.querySelectorAll('polyline,ellipse,circle[stroke]')){
                const length=g.getTotalLength();
                for(let i=0;i<=length;i++)lines.push(g.getPointAtLength(i));
              }
              for(const label of svg.querySelectorAll('text')){
                const {x,y,width,height}=label.getBBox();
                if(lines.some(p=>p.x>=x-1&&p.x<=x+width+1&&p.y>=y&&p.y<=y+height))
                  problems.push([route,'label touches line',label.textContent]);
              }
            }
            const boxes=Array.from(root.querySelectorAll('svg.glee-svg text'),el=>el.getBoundingClientRect());
            const svg=root.querySelector('svg.glee-svg')?.getBoundingClientRect();
            boxes.forEach((a,i)=>{
              if(a.x<svg.x-1||a.right>svg.right+1||a.y<svg.y-1||a.bottom>svg.bottom+1)problems.push([route,'cut label',i]);
              for (const b of boxes.slice(i+1)) if(a.left<b.right && b.left<a.right && a.top<b.bottom && b.top<a.bottom)problems.push([route,'labels overlap',i]);
            });
            checked++;
          }
          for(const n of [3,4,5,6]){
            const renderRoute=route=>{
              root.replaceChildren();
              root.dataset.route=route;
              if(route==='chapter-'+n)chapterView(n);
              else GoldLibrary.render(route);
              queueFormulaLayout();
            };
            renderRoute('chapter-'+n);
            await frame(); inspect('chapter-'+n);
            for(const item of GoldBooks[n]) {
              for(const group of Object.keys(item.groups)) {
                const route='library-'+n+'/'+group+'/'+item.id;
                renderRoute(route);
                for(const d of root.querySelectorAll('details')) d.open=true;
                if(group==='theorems') root.querySelector('[data-proof-mode=detailed]').click();
                await frame(); inspect(route);
              }
            }
          }
          return {problems,checked,scrolls};
        },[zoom]);
        console.log(lang,width,zoom,result.checked,'views',result.scrolls,'local scroll regions',result.problems.slice(0,5));
        errors.push(...result.problems);
      }
    }
    for (const n of [7,8,9,10,11,12]) {
      await goto('chapter-'+n);
      await page.locator('#review-key').waitFor();
      await page.locator('#review-dialog footer button[type=button]').click();
      await page.locator('.chapter-hub-card').first().waitFor();
    }
    if(live)assert.equal((await page.request.get(base+'teacher/questions.json')).status(),401);
    await context.close();
  }
  assert.deepEqual(errors,[]);
}
(async()=>{
  const live=process.argv[2].startsWith('https://');
  const host=live?null:await server(process.argv[2]);
  const browser=await chromium.launch(launchOptions());
  try { await check(browser,host?.base||process.argv[2],live); }
  finally {await browser.close(); await host?.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
