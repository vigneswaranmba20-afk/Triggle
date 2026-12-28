import { DatabaseSync } from 'node:sqlite';
import { randomBytes } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';

export function database(schema) {
  const sql=new DatabaseSync(':memory:');
  sql.exec(schema);
  return {
    prepare(query){
      const statement=sql.prepare(query);
      return {bind:(...args)=>({first:()=>statement.get(...args),run:()=>statement.run(...args)})};
    },
    batch: statements=>statements.map(s=>s.run())
  };
}
export async function verifyReview({worker,root,serve,browser,shots,secret,study}) {
  const schema=await readFile(new URL('review.sql',import.meta.url),'utf8');
  const code='0'+randomBytes(8).toString('hex');
  const env={G12_ACCESS_MODE:'PUBLIC',GRADE12_REVIEW_PASSWORD:code,
    G12_SESSION_SECRET:secret, G12_REVIEW_DB:database(schema)};
  const host=await serve(root,worker,()=>env);
  const base=host.origin+'/site/g12-preview/';
  const protectedFiles=['','questions.json','socrates-ch6-data.js','infinity-content.js','prism-fusion-lessons.js',
    'labs.js','revision/g12-ch2.json','ch2_glossary.json','ex2-11-argand.svg'];
  try{
    for(const file of protectedFiles){
      const response=await fetch(base+'teacher/'+file);
      assert.equal(response.status,401,file);
      assert.match(response.headers.get('cache-control'),/no-store/);
    }
    const rows=await (await fetch(base+'questions.json')).json();
    assert.equal(rows.length,279);
    assert(rows.every(q=>q.chapter===1 || q.chapter===2));
    assert.equal(new Set(rows.map(q=>q.id)).size,279);
    const release=JSON.parse((await (await fetch(base+'release.js')).text()).slice('window.G12Release='.length,-1));
    assert.deepEqual(release.public,[1,2]);
    assert.deepEqual(release.reviewed,rows.map(q=>q.id).sort());
    assert.deepEqual(release.ownerReleased,[]);
    assert.equal(rows.filter(q=>q.chapter===1).length,131);
    assert.equal(rows.filter(q=>q.chapter===2).length,148);
    assert.equal((await fetch(base+'revision/g12-ch2.json')).status,200);
    for(const src of new Set(rows.filter(q=>q.figure).map(q=>q.figure.src))){
      assert.equal((await fetch(base+src)).status,200,src);
    }
    for(let n=3;n<=12;n++)assert.equal((await fetch(base+'revision/g12-ch'+n+'.json')).status,404);
    const sw=await (await fetch(base+'sw.js')).text();
    assert(!sw.includes('./teacher/'));
    assert.doesNotMatch(sw, /eureka-|gold-data|gold-figures|\.vtt|\.mp4/);
    assert.equal(release.eurekaVideos, false);
    for (const asset of ['gold-data.js','gold.js','gold-figures.js']) {
      assert.equal((await fetch(base+asset)).status,404,asset);
    }
    const login=value=>new Request(base+'__auth/unlock',{method:'POST',body:JSON.stringify({code:value}),
      headers:{Origin:host.origin,'X-Requested-With':'samacheer-g12-gate','Content-Type':'application/json','CF-Connecting-IP':'192.0.2.9'}});
    assert.equal((await worker.handleRequest(login(code),{...env,GRADE12_REVIEW_PASSWORD:undefined})).status,503);
    for(let i=0;i<4;i++)assert.equal((await worker.handleRequest(login(code.slice(1)),env)).status,401);
    assert.equal((await worker.handleRequest(login(code),env)).status,200);
    for(let i=0;i<5;i++)await worker.handleRequest(login('wrong'),env);
    assert.equal((await worker.handleRequest(login(code),env)).status,429);
    const context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,hasTouch:true,
      userAgent:'Mozilla/5.0 (Linux; Android 13; Pixel 7) AppleWebKit/537.36 Chrome/130.0.0.0 Mobile Safari/537.36'});
    const page=await context.newPage();
    const errors=[];
    page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)});
    page.setDefaultTimeout(8000);
    const capture=async name=>{if(shots)await page.screenshot({path:shots+'/'+name+'.png'})};
    const blocked = [];
    page.on('request', req=>{
      if (req.resourceType()==='media' || /eureka-|youtube|youtu\.be|\.(mp4|vtt|webm)(?:[?#]|$)/i.test(req.url()))
        blocked.push(req.url());
    });
    await page.goto(host.origin+'/site/');
    await page.evaluate(async()=>{
      await (await caches.open('samacheer-g12-preview-legacy')).put('/site/g12-preview/questions.json',new Response('old'));
      await (await caches.open('junior-sentinel')).put('/sentinel',new Response('keep'));
    });
    await page.goto(base);
    await page.locator('.chapter-hub-card').first().waitFor();
    assert.equal(await page.locator('.chapter-hub-card .g12-locked').count(),10);
    async function assertNoReview() {
      assert.equal(await page.locator('.g12-reviewed').count(),0);
      assert.doesNotMatch(await page.locator('body').innerText(),/Teacher reviewed|ஆசிரியர் சரிபார்த்தது/i);
      assert.equal(await page.locator('[title="Teacher reviewed" i], [aria-label="ஆசிரியர் சரிபார்த்தது"]').count(),0);
    }
    await assertNoReview();
    await capture('chapters');
    for(const lang of ['en','ta']){
      await page.goto(base+'?lang='+lang+'#chapter-1');
      await page.locator('.chapter-block').waitFor();
      for(const id of [...new Set(rows.map(q=>q.kind==='textbook-example'?'examples-'+q.chapter:'ex-'+q.exercise))]){
        await page.goto(base+'#'+id);
        await page.locator('main[data-route="'+id+'"] .jade-grid .jade-label').first().waitFor();
        await assertNoReview();
        if(id.startsWith('examples-')){
          const grid=page.locator('.jade-grid');
          const cards=grid.locator('a:visible');
          const examples=rows.filter(q=>q.kind==='textbook-example' && id==='examples-'+q.chapter);
          const expected=examples.map(q=>'#'+q.id);
          const links=()=>cards.evaluateAll(els=>els.map(a=>a.getAttribute('href')));
          const seen=[];
          for(let i=0;i<expected.length;i+=12){
            seen.push(...await links());
            const next=page.locator('.jade-pages button').last();
            if(i+12<expected.length)await next.click();
            else assert(await next.isDisabled());
          }
          assert.deepEqual(seen,expected,'pagination keeps the full ordered example set');
          const search=page.locator('.jade-search input');
          await search.fill('no-match');
          assert.equal(await cards.count(),0);
          assert(await page.locator('.jade-status').isVisible());
          await search.fill(examples.at(-1).key);
          assert((await links()).includes(expected.at(-1)));
          await page.locator('.jade-clear').click();
          assert.equal(await search.inputValue(),'');
          const filters=page.locator('.jade-filters');
          const toggle=page.locator('.jade-toggle');
          const buttons=filters.locator('button[data-level]');
          assert.equal(await buttons.count(),3);
          for(const chip of await buttons.all()){
            const level=await chip.getAttribute('data-level');
            await chip.click();
            assert.equal(await chip.getAttribute('aria-pressed'),'true');
            const matching=await grid.locator('a').evaluateAll((els,value)=>els.filter(el=>
              el.querySelector('[data-level]')?.dataset.level===value).map(el=>el.getAttribute('href')),level);
            assert(matching.length);
            assert((await chip.innerText()).endsWith('('+matching.length+')'));
            assert.deepEqual(await links(),matching.slice(0,12));
          }
          await toggle.click();
          assert(await filters.isHidden());
          assert.equal(await toggle.getAttribute('aria-expanded'),'false');
          await toggle.click();
          assert(await filters.isVisible());
          assert.equal(await filters.locator('button').first().getAttribute('aria-pressed'),'true');
          assert.deepEqual(await links(),expected.slice(0,12));
        }
      }
      for(const q of rows){
        await page.evaluate(id=>location.hash=id,q.id);
        await page.locator('main[data-route="'+q.id+'"] .question-heading').waitFor();
        await assertNoReview();
        const nav=await page.locator('.nav a').evaluateAll(links=>links.map(a=>a.hash.slice(1)));
        assert(nav.every(id=>id.startsWith('g12-ch'+q.chapter+'-') && release.reviewed.includes(id)),q.id);
        assert.equal(await page.locator('.katex-error').count(),0,q.id);
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),q.id);
      }
      await page.goto(base+'#g12-ch1-ex1.1-q1-i');
      await page.locator('.answer .katex').first().waitFor();
      await page.locator('.vp-toggle [data-mode="detailed"]').click();
      await assertNoReview();
      await capture('detailed-'+lang);
      await page.locator('.vp-toggle [data-mode="exam"]').click();
      for(const width of [320,390,412]){
        await page.setViewportSize({width,height:844});
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));
        await capture('question-'+lang+'-'+width);
      }
      await page.goto(base+'?lang='+lang+'#chapter-2');
      await page.locator('.study-paths a[href="#practice/2"]').click();
      await page.locator('main[data-route="practice/2"] .study-start').waitFor();
      for(const chapter of [1,2]){
        await page.goto(base+'revision/?grade=12&chapter='+chapter+'&lang='+lang);
        await page.locator('.paper').first().waitFor();
        assert.doesNotMatch(await page.locator('body').innerText(),/Memory Test|நினைவுச் சோதனை|Recall/);
        await capture('revision-'+chapter+'-'+lang);
      }
    }
    await page.goto(base+'?lang=en#library-2/definitions/roots-of-unity');
    await page.locator('.glee-paper').waitFor();
    assert.equal(await page.locator('a[href^="#library-3/"]').count(),0);
    assert.equal(await page.evaluate(()=>ReferenceStudy.panels('library-3/theorems/complete').length),0);
    for(const path of ['#examples-3','#library-4/theorems','#ex-5.1','#practice/6',
                      '#g12-ch3-example-3.1','#g12-ch6-ex6.1-q9','revision/?grade=12&chapter=4&lang=en']){
      await page.goto(base+path);
      await page.locator('#review-key').waitFor();
      assert.equal(await page.locator('main .answer,main .study-paths,.glee-paper,.paper').count(),0,path);
      await page.locator('#review-dialog footer button[type=button]').click();
      await page.locator('.chapter-hub-card').first().waitFor();
    }
    assert.deepEqual(blocked,[]);
    console.log('PASS public content');
    const reviewLink=base+'?review=321&lang=en#g12-ch2-example-2.27';
    await page.goto(reviewLink);
    await page.locator('#review-key').waitFor();
    await page.goto(base+'?lang=en#concepts-1');
    await page.locator('#review-key').waitFor();
    await capture('dialog');
    await page.fill('#review-key',code.slice(1));await page.click('#review-dialog [type=submit]');
    await page.getByText('Incorrect password').waitFor();
    await page.fill('#review-key',code);await page.click('#review-dialog [type=submit]');
    await page.waitForURL(base+'teacher/**');
    await page.locator('main[data-route="concepts-1"] a').first().waitFor();
    await page.locator('a[href="#workshop"]').click();
    await page.locator('main[data-route="workshop"] [data-scene]').first().waitFor();
    assert.equal(await page.locator('main[data-route="workshop"] [data-scene]').count(),9);
    await page.goBack();
    await page.locator('main[data-route="concepts-1"]').waitFor();
    const cookie=(await context.cookies()).find(c=>c.name==='samacheer_g12_session');
    assert(cookie.httpOnly);
    const request=new Request(base+'teacher/questions.json',{headers:{Cookie:cookie.name+'='+cookie.value}});
    assert.equal((await worker.handleRequest(request,env,{nowSeconds:Math.ceil(cookie.expires)+1})).status,401);
    for(const file of protectedFiles){
      const r=await page.request.get(base+'teacher/'+file);
      assert.equal(r.status(),200,file);
      assert.match(r.headers()['cache-control'],/no-store/);
    }
    await page.goto(reviewLink);
    await page.waitForURL(url=>url.href===base+'teacher/?lang=en#g12-ch2-example-2.27');
    await page.locator('main[data-route="g12-ch2-example-2.27"] .vp-toggle').waitFor();
    const full = await (await page.request.get(base+'teacher/questions.json')).json();
    assert.deepEqual([3,4,5,6].map(n=>full.filter(q=>q.chapter===n).length),[86,110,134,158]);
    assert.deepEqual(full.filter(q=>q.chapter<=2),rows);
    console.log('PASS login and protected content');
    await study(page,host.origin,true);
    console.log('PASS teacher study');
    await page.click('.review-exit');
    await page.waitForURL(base+'#home');
    assert.equal((await fetch(request)).status,401);
    console.log('PASS cookie revocation');
    await page.goBack();
    assert.equal(await page.locator('.review-exit:visible').count(),0);
    await page.goto(base+'#chapter-1');
    await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    assert(await page.evaluate(async()=> (await caches.keys()).filter(k=>k.startsWith('samacheer-g12-preview-')).length===1));
    assert(await page.evaluate(async()=>{
      const names=await caches.keys();
      const cache=await caches.open(names.find(n=>n.startsWith('samacheer-g12-preview-')));
      const rows=await (await cache.match('/site/g12-preview/questions.json')).json();
      return !names.includes('samacheer-g12-preview-legacy') && names.includes('junior-sentinel') &&
        rows.length===279 && rows.filter(q=>q.chapter===1).length===131 &&
        rows.filter(q=>q.chapter===2).length===148 &&
        !(await cache.keys()).some(r=>/\/teacher\/|gold-data|eureka-|\.(mp4|vtt)/.test(r.url));
    }));
    await context.setOffline(true);
    await page.reload();
    await page.locator('.chapter-block').waitFor();
    await page.goto(base+'#chapter-2');
    await page.reload();
    await page.locator('main[data-route="chapter-2"] .chapter-block').waitFor();
    await page.goto(base+'#g12-ch3-ex3.1-q1');
    await page.locator('#review-key').waitFor();
    assert.equal(await page.locator('main .answer').count(),0);
    assert.deepEqual(errors,[]);
    console.log('PASS bilingual teacher review, offline, session revocation, protected assets and '+rows.length+' public records');
    await context.close();
  }finally{await host.close()}
}
