'use strict';
const {viewportHeight} = require('../mobile-viewports.cjs');
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const rows=require('../../docs/socrates/coverage.json');
const root=process.env.SITE||'http://localhost:3211/site/';
const widths=[360,390,412,768,1280];
const viewport=width=>({width,height:viewportHeight(width, 900)});
const base=g=>root+(g===12?'g12-preview/':'');
const rev=(g,n)=>base(g)+'revision/index.html?grade='+g+(n?'&chapter='+n:'');
const evidence=process.env.EVIDENCE;
const pilot=['types','g10-ch6-trig-ratios','complex-lab-6'];
const failures=[];
async function check(page,section){
  await page.evaluate(()=>document.fonts.ready);
  const bad=await page.evaluate(()=>[
    document.documentElement.scrollWidth>innerWidth+1?'overflow '+document.documentElement.scrollWidth:'',
    document.querySelector('.katex-error,.math-fallback')?'math error':'',
    document.body.innerText.includes('English version only')?'fallback':''
  ].filter(Boolean));
  assert.deepEqual(bad,[],section+' '+bad);
}
async function screenshot(p,key){
  if(evidence)await p.screenshot({path:evidence+'/'+key+'.png'});
}
async function revision(p,g,n){
  await p.goto(rev(g,n));
  const dir=p.locator('.directory a');
  if(!n){
    await dir.first().waitFor();
    const count=g===9?9:g===10?8:12;
    assert.equal(await dir.count(),count);
    for(let i=0;i<count;i++)assert((await dir.nth(i).getAttribute('href')).endsWith('chapter='+(i+1)));
    await p.click('#language');await check(p,'directory');return;
  }
  const expected=rows.filter(r=>r.grade===g&&r.chapter===n);
  await p.locator('article').first().waitFor();
  assert.equal(await p.locator('article').count(),expected.length);
  assert.equal(await p.locator('.modes button').first().getAttribute('aria-pressed'),'true');
  assert.equal(await p.locator('article a').count(),expected.length);
  const missing=await p.evaluate(ids=>ids.filter(id=>!document.getElementById(id)),expected.flatMap(r=>r.revision));
  assert.deepEqual(missing,[]);
  const links=await p.locator('article a').evaluateAll(links=>links.map(a=>a.href));
  expected.forEach((row,i)=>assert.equal(links[i],base(g)+(g===12?'?lang=en'+row.route:row.route+'&lang=en')));
  for(const lang of ['en','ta']){
    if(lang==='ta')await p.click('#language');
    for(const width of widths){
      await p.setViewportSize(viewport(width));await check(p,lang+width);
    }
    await p.setViewportSize(viewport(360));
    if(pilot.some(id=>expected.some(r=>r.id===id)))await screenshot(p,'rev-'+g+lang);
    const last=expected.at(-1).id;
    await p.locator('.find').click();
    await p.locator('[data-target="'+last+'"]').press('Enter');
    assert.equal(new URL(p.url()).hash,'#'+last);
    const [quick,test]=await p.locator('.modes button').all();
    await test.press('Enter');
    await p.locator('[data-deck=all]').press('Enter');
    const first=p.locator('article'),reveal=first.locator('.reveal');
    assert.equal(await first.count(),1);
    assert.equal(await first.locator('.answer').evaluate(n=>n.childElementCount),0);
    await reveal.press('Space');assert(await first.locator('.answer .material').isVisible());
    await first.locator('.recall button').last().click();
    await quick.click();await test.click();
    assert.equal(await first.getAttribute('id'),expected[1].id);
    await p.locator('.controls button').first().press('Enter');
    await reveal.press('Space');
    assert.equal(await first.locator('.recall button').last().getAttribute('aria-pressed'),'true');
    await p.locator('.reset').click();
    await p.locator('dialog > button').last().click();
    assert(await first.locator('.answer').isHidden());
    assert.equal(await p.locator('.counts b').first().textContent(),'0/'+expected.length);
    await quick.click();await check(p,'reset');
    await p.evaluate(()=>{history.replaceState(null,'',location.pathname+location.search);scrollTo(0,0)});
  }
  assert(!await p.evaluate(()=>performance.getEntriesByType('resource').some(r=>/video|infinity-models|questions.json|student-ch/.test(r.name))));
}
async function concept(p,r){
  await p.setViewportSize(viewport(360));
  await p.goto(base(r.grade)+(r.grade===12?'?lang=en'+r.route:r.route+'&lang=en'));
  const tabs=p.locator('.study-tabs button');
  await p.locator('.revision-entry[href*="#'+r.id+'"]').last().waitFor();
  const has=await tabs.count()===2;
  for(const lang of ['en','ta']){
    if(lang==='ta'){
      await p.locator(r.grade===12?'#language':'#langTa').click();
      await p.locator('.revision-entry[href*="lang=ta#'+r.id+'"]').last().waitFor();
    }
    await check(p,lang);
    assert(has,'Missing Explore');
    if(process.env.SWEEP){
      for(const w of widths.slice(1)){
        await p.setViewportSize(viewport(w));await check(p,lang+' concepts '+w);
      }
      await p.setViewportSize(viewport(360));
    }
    if(r.transfer==='authored'||r.transfer==='linked'){
      const box=p.locator('.study-apply');
      assert.equal(await box.count(),1);
      const steps=await box.locator('button.study-help').all();
      assert.equal(steps.length,3);
      assert.equal(await box.locator('[aria-live="polite"][aria-atomic="true"]').count(),1);
      if(r.grade===10&&r.chapter===1){
        assert.equal(await p.locator('[data-panel] [role=status]').count(),1);
        assert.equal(await box.locator('[role=status]').count(),0);
      }
      for(const toggle of steps){
        const body=p.locator('[id="'+await toggle.getAttribute('aria-controls')+'"]');
        assert.equal(await body.count(),1);
        assert(await body.isHidden());
        await toggle.press('Enter');
        assert.equal(await toggle.getAttribute('aria-expanded'),'true');
        assert(await body.isVisible()&&(await body.innerText()).trim());
      }
      await check(p,lang+' hints');
      if(r.transfer==='authored'){
        const a=require('./applications.cjs')[r.id];
        assert(Number.isFinite(a.trap));
        for(const value of [a.trap,a.answer]){
          await box.locator('input').fill(String(value));
          await box.locator('form button').first().click();
          if(value===a.trap)assert((await box.locator('[aria-live="polite"][aria-atomic="true"]').textContent()).includes(a.feedback[lang].split('«')[0]));
          assert.equal(await box.locator('[aria-live="polite"][aria-atomic="true"] strong').textContent(),value!==a.answer?(lang==='en'?'Check your reasoning':'காரணத்தைச் சரிபார்க்கவும்'):(lang==='en'?'Correct':'சரி'));
        }
      }else{
        for(const b of await box.locator('form button').all()){
          await b.click();
          assert((await box.locator('[aria-live="polite"][aria-atomic="true"]').textContent()).trim());
        }
      }
    }
    assert.equal(await tabs.first().getAttribute('aria-selected'),'true');
    await tabs.last().click();
    await p.locator('.study-model > *').first().waitFor();
    assert((await p.locator('.study-model').innerText()).trim()||await p.locator('.study-model svg').count());
    if(r.id==='types'||(r.grade===12&&[2,3].includes(r.chapter)))assert(await p.locator('.study-model .study-observation').count());
    await check(p,lang+' explore');
    if(process.env.SWEEP){
      for(const w of widths.slice(1)){
        await p.setViewportSize(viewport(w));await check(p,lang+' explore '+w);
      }
      await p.setViewportSize(viewport(360));
    }
    if(pilot.includes(r.id)||process.env.SHOTS==='all'||rows.find(x=>x.grade===r.grade&&x.chapter===r.chapter)===r)await screenshot(p,r.id+'-'+lang);
    if(pilot.includes(r.id)){
      await p.goBack();await p.waitForSelector('.study-tabs button:first-child[aria-selected=true]');
      await p.goForward();await p.waitForSelector('.study-tabs button:last-child[aria-selected=true]');
    }
    await tabs.last().press('Home');await p.waitForSelector('.study-tabs button:first-child[aria-selected=true]');
  }

}
async function main(){
  const b=await chromium.launch();
  try{
    const tasks=[];
    if(!process.env.ONLY_LESSONS)for(const g of [9,10,12]){
      for(let n=0;n<=(g===9?9:g===10?8:12);n++)
        if(!process.env.PILOT||!n||rows.some(r=>r.grade===g&&r.chapter===n&&pilot.includes(r.id)))tasks.push(['revision '+g+' '+n,p=>revision(p,g,n)]);
    }
    if(!process.env.ONLY_REVISION)for(const r of rows)if(!process.env.PILOT||pilot.includes(r.id))tasks.push([r.id,p=>concept(p,r)]);
    if(process.env.CHAPTERS){
      const include=new Set(process.env.CHAPTERS.split(','));
      for(let i=tasks.length-1;i>=0;i--){
        const name=tasks[i][0],row=rows.find(x=>x.id===name);
        const key=row?row.grade+'-'+row.chapter:name.split(' ').slice(1).join('-');
        if(!include.has(key))tasks.splice(i,1);
      }
      assert(tasks.length);
    }
    const total=tasks.length;
    async function worker(){
      const p=await b.newPage({viewport:viewport(360),serviceWorkers:'block'});
      p.setDefaultTimeout(6500);
      p.on('pageerror',e=>{failures.push([p.url(),e.message]);console.error(p.url(),e.message)});
      while(tasks.length){
        const [name,run]=tasks.shift();
        try{await run(p);console.log('PASS',name)}catch(e){
          failures.push([name,e.message]);console.error('FAIL',name,e.message.slice(0,240));await screenshot(p,'failed-'+name);
        }
      }
    }
    await Promise.all(Array.from({length:3},worker));
    console.log(total,'tasks,',failures.length,'failures');
    if(failures.length)process.exitCode=1;
  }finally{await b.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1});
