'use strict';
const {viewportHeight} = require('../../tools/mobile-viewports.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs/promises'),path=require('node:path');
const {chromium}=require('playwright'),{server,launchOptions}=require('./dashboard_test_support.cjs');
const {execFileSync}=require('node:child_process'),os=require('node:os');
const route='/#workshop',shots=path.resolve(__dirname,'../../screenshots');
const noOverflow=async p=>assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Page must not scroll horizontally');
async function main(){
 const build=await fs.mkdtemp(path.join(os.tmpdir(),'triggle-g12-reader-'));
 execFileSync('python3',[path.resolve(__dirname,'../../development/g12/build.py'),build]);
 const app=await server(build),publicSite=await server(),browser=await chromium.launch(launchOptions());await fs.mkdir(shots,{recursive:true});
 try{
  for(const width of [360,390,412,768,1280]){
   const ctx=await browser.newContext({viewport:{width,height:viewportHeight(width, 844)},serviceWorkers:'block',reducedMotion:'reduce'}),p=await ctx.newPage(),errors=[],missing=[];
   p.on('pageerror',e=>errors.push(e.message));p.on('response',r=>{if(r.status()===404)missing.push(r.url());});
   // Public routing stays frozen. The curriculum is exercised on another loopback origin.
   for(const grade of [11,12]){
    await p.goto(publicSite.base+'/index.html?class='+grade+'&chapter=g'+grade+'-ch1');
    await p.waitForFunction(()=>!/[?&]class=1[12](?:&|$)/.test(location.search));
    assert.equal(await p.locator('.matrix-concepts').count(),0);
   }
   await p.goto(app.base+'/#home');
   await p.locator('a[href="#chapter-1"]').waitFor();
   assert.deepEqual(
     await p.locator('.chapter-hub-card').evaluateAll(cards=>cards.map(card=>card.hash)),
     Array.from({length:12},(_,index)=>'#chapter-'+(index+1))
   );
   assert.equal(await p.locator('.chapter-block').count(),0);
   await p.locator('a[href="#chapter-1"]').click();await p.locator('a[href="#labs"]').click();
   await p.locator('a[href="#lab-9"]').waitFor();assert.equal(await p.locator('a[href^="#lab-"]').count(),10,'Ten bilingual experiments');
   await p.locator('a[href="#workshop"]').click();await p.locator('[data-index-view]').waitFor();
   const lab=p.locator('.matrix-concepts'),control=key=>lab.locator('[data-control="'+key+'"]'),pick=(key,val)=>control(key).locator('[data-option="'+val+'"]').click(),action=key=>lab.locator('[data-action="'+key+'"]'),result=()=>lab.locator('[data-result]').innerText();
   const go=async i=>{await lab.locator('[data-index-toggle]').click();await lab.locator('[data-scene="'+i+'"]').click();assert.equal(new URL(p.url()).hash,'#workshop/'+i);assert.equal(await lab.locator('select').count(),0,'Zero native select dropdowns allowed in workshop');};
   assert.equal(await lab.locator('[data-index-view]').isVisible(),true,'Matrix Concepts opens the same quiet index as every chapter');
   assert.equal(await lab.locator('[data-detail-view]').isVisible(),false,'No matrix animation before an idea is chosen');
   assert.equal((await p.locator('h1:visible').count())<=1,true,'No repeated visible chapter heading');
   await lab.locator('[data-scene="0"]').click();
   assert.equal(await lab.locator('select').count(),0,'Zero native dropdowns in Cofactor X-Ray');
   assert.equal(await lab.locator('[data-adaptive-dock]').evaluate(el=>getComputedStyle(el).position),'static','Previous/Next dock stays static below stage');
   await noOverflow(p);
   await lab.locator('[data-cell="1,0"]').click();await action('cofactor-step').click();assert.match(await result(),/M21 = 1 × 1 − 0 × 1 = 1/);
   await action('cofactor-step').click();assert.match(await result(),/C21 = −1 × \(1\) = -1/);
   await action('cofactor-step').click();assert.equal(await lab.locator('.mc-transpose').count(),1);
   assert.equal(await lab.locator('.mc-transpose td').first().evaluate(el=>getComputedStyle(el).animationName),'none','Reduced motion disables transpose animation');
   await lab.locator('[data-proof]').click();assert(await p.locator('dialog.mc-dialog').isVisible());await p.keyboard.press('Escape');await p.locator('dialog.mc-dialog').waitFor({state:'detached'});
   assert.equal(await lab.locator('[data-cell="1,0"]').getAttribute('aria-pressed'),'true','Proof returns to same visual state');
   await lab.locator('[data-check-toggle]').click();await lab.locator('[data-answer="0"]').click();assert.match(await lab.locator('[data-feedback]').innerText(),/odd.*negative/);
   await pick('size','2');await action('cofactor-step').click();assert.match(await result(),/M12 = 1/);await noOverflow(p);
   await go(1);await action('apply').click();assert.match(await result(),/AP = \(3, 1\)/);await action('undo').click();assert.match(await result(),/AA⁻¹ = I; A⁻¹A = I/);
   await pick('height','0');await action('apply').click();assert(await action('undo').isDisabled());assert.match(await result(),/both map to \(3, 0\)/);await noOverflow(p);
   await go(2);for(const expected of ['Bv = (2, 1)','A(Bv) = (3, 1)','A⁻¹(ABv) = Bv = (2, 1)','B⁻¹A⁻¹(ABv) = v = (1, 1)']){await action('order-step').click();assert((await result()).includes(expected));}
   await action('reset').click();await action('order-step').click();await action('order-step').click();await action('order-undo').click();assert((await result()).includes('A⁻¹(ABv) = Bv = (2, 1)'));
   await go(3);assert.match(await result(),/\(0, -2\)/);await pick('mode','point');assert.match(await result(),/\(0, 2\)/);
   await go(4);assert.equal(await lab.locator('.mc-cipher-card').count(),3,'Original, coded, and decoded matrices remain visible together');await action('cipher-step').click();assert.match(await result(),/First pair/);await action('cipher-step').click();assert.match(await result(),/Recovered message: HI/);await pick('message','MATH');await pick('key','two');await action('cipher-step').click();await action('cipher-step').click();assert.match(await result(),/Recovered message: MATH/);await noOverflow(p);
   await go(5);await action('row-apply').click();assert.match(await lab.locator('[data-visual] table').getAttribute('aria-label'),/1, 1, 3; 0, 1, 2; 1, 2, 5/);
   await pick('target','3');await pick('scalar','-1');await action('row-apply').click();await pick('source','2');await action('row-apply').click();assert.match(await result(),/Echelon form/);
   await pick('kind','scale');await pick('scalar','0');assert(await action('row-apply').isDisabled());assert.match(await result(),/erase an equation/);
   await action('row-undo').click();await pick('kind','swap');await pick('target','1');await pick('source','2');await action('row-apply').click();await noOverflow(p);
   await go(6);assert.match(await result(),/ρ\(A\) = 2/);await pick('case','independent');assert.match(await result(),/ρ\(A\) = 3/);await pick('mode','inverse');await action('identity-step').click();await action('identity-step').click();assert.match(await result(),/Right block = A⁻¹/);await pick('case','singular');await action('identity-step').click();assert.match(await result(),/No inverse exists/);
   await go(7);assert.match(await result(),/One intersection \(0, 1\)/);for(const method of ['inverse','cramer','gaussian']){await pick('method',method);assert.match(await result(),/One intersection \(0, 1\)/);}
   await pick('slope','1');assert.match(await result(),/infinitely many/);await pick('rhs','3');assert.match(await result(),/no solution/);await pick('method','inverse');assert.match(await result(),/does not exist/);await noOverflow(p);
   await go(8);assert.match(await result(),/1 free variable/);await pick('case','conflict');assert.match(await result(),/Inconsistent/);await pick('homogeneous','yes');assert.match(await result(),/nonzero solutions also exist/);await pick('case','unique');assert.match(await result(),/Only the trivial solution/);await pick('case','three');assert.match(await result(),/1 free variable/);await noOverflow(p);
   if(width===390){
    await go(6);await lab.locator('[data-exercises]').click();assert.equal(new URL(p.url()).hash,'#g12-ch1-ex1.2-q1-i');await p.goBack();
    await go(7);await pick('method','inverse');await lab.locator('[data-exercises]').click();assert.equal(new URL(p.url()).hash,'#g12-ch1-ex1.3-q1-i');await p.goBack();await go(8);
   }
   if([360,390,412,1280].includes(width)){
    await go(0);await p.screenshot({path:path.join(shots,'g12-cofactor-'+width+'.png'),fullPage:true});
    await go(8);await p.screenshot({path:path.join(shots,'g12-consistency-'+width+'.png'),fullPage:true});
   }
   await go(8);await pick('case','three');await p.reload();assert.match(await lab.locator('.mc-scene-heading').innerText(),/Does the right-hand side add a contradiction\?/,'Reload preserves the actual mathematical question');assert.equal(await control('case').getAttribute('data-value'),'three','Refresh keeps visual state');
   await go(2);await go(3);await p.goBack();assert.equal(await lab.locator('[data-index-view]').isVisible(),true,'Browser Back returns to the simple concept index');await lab.locator('[data-scene="2"]').click();assert.match(await lab.locator('.mc-scene-heading').innerText(),/Which action must Undo reverse first\?/,'Index reopens the correct mathematical question');
   await lab.locator('[data-index-toggle]').click();
   assert(await lab.locator('[data-index-view]').isVisible());
   await p.locator('a[href="#labs"]').click();await p.locator('.breadcrumb a[href="#chapter-1"]').click();
   await p.locator('a[href="#ex-1.8"]').waitFor();assert.equal(await p.locator('a[href^="#ex-1."]').count(),8);assert.equal(await p.locator('a[href^="#ex-2."]').count(),0);
   await p.locator('a[href="#ex-1.1"]').click();await p.locator('a[href="#g12-ch1-ex1.1-q1-i"]').click();
   await p.locator('.answer').waitFor();assert(await p.locator('.answer').isVisible());await p.locator('#language').click();
   assert.match(await p.locator('article').innerText(),/[஀-௿]/);
   await p.goto(app.base+route+'/1');await p.locator('[data-control=height]').waitFor();assert.match(await lab.locator('.mc-scene-heading').innerText(),/[஀-௿]/);
   await p.locator('#language').click();assert.match(await lab.locator('.mc-scene-heading').innerText(),/transformation/);
   await p.locator('.brand').click();await p.locator('a[href="#chapter-2"]').click();await p.locator('a[href="#ex-2.9"]').waitFor();assert.equal(await p.locator('a[href^="#ex-2."]').count(),9);assert.equal(await p.locator('a[href^="#ex-1."]').count(),0);await p.locator('.brand').click();await p.locator('a[href="#chapter-1"]').click();await p.locator('a[href="#ex-1.8"]').waitFor();assert.equal(await p.locator('a[href^="#ex-1."]').count(),8);assert.equal(await p.locator('a[href^="#ex-2."]').count(),0);
   assert.deepEqual(errors,[]);assert.deepEqual(missing,[]);await ctx.close();console.log('PASS all matrix interactions, predictions, proof, Back, refresh, exercises and EN/TA at '+width+'px');
  }
  const large=await browser.newContext({viewport:{width:360,height:802},serviceWorkers:'block'}),largePage=await large.newPage();
  await largePage.goto(app.base+route);await largePage.addStyleTag({content:'html{font-size:200%!important}'});
  for(let i=0;i<9;i++){if(i)await largePage.locator('[data-index-toggle]').click();await largePage.locator('[data-scene="'+i+'"]').click();await noOverflow(largePage);assert(await largePage.locator('.mc-stage').evaluate(el=>el.scrollWidth<=el.clientWidth+1));}
  await large.close();console.log('PASS 200% text scaling at 360 × 802 with no clipped lesson stage');
  // The lesson is static and cached with the rest of the existing offline shell.
  const ctx=await browser.newContext({viewport:{width:390,height:844}}),p=await ctx.newPage();await p.goto(app.base+route+'/1');
  await p.evaluate(async()=>{await navigator.serviceWorker.ready;await new Promise(resolve=>{if(navigator.serviceWorker.controller)resolve();else navigator.serviceWorker.addEventListener('controllerchange',resolve,{once:true});});});
  await p.waitForFunction(async()=>{const c=await caches.keys();return (await Promise.all(c.map(async k=>{const cache=await caches.open(k);return !!(await cache.match('./matrix-concepts.js',{ignoreSearch:true}));}))).some(Boolean);});
  await ctx.setOffline(true);await p.reload();await p.locator('[data-action=apply]').click();assert.match(await p.locator('[data-result]').innerText(),/AP = \(3, 1\)/);await noOverflow(p);await ctx.close();
  console.log('PASS matrix lesson offline reload with exact current math and cached assets');
 }finally{await browser.close();await app.close();await publicSite.close();await fs.rm(build,{recursive:true,force:true});}
}
main().catch(e=>{console.error(e);process.exitCode=1;});
