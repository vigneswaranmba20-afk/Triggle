'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const rows=require('../../docs/socrates/coverage.json');
const root=process.env.SITE||'http://localhost:3215/site/';
function route(id,params=''){
 const row=rows.find(x=>x.id===id);
 return row.grade===12?root+'g12-preview/?lang=en'+params+row.route:root+row.route+'&lang=en'+params;
}
(async()=>{
 const b=await chromium.launch();
 try{
  const p=await b.newPage({serviceWorkers:'block',viewport:{width:360,height:802}});
  const errors=[];
  p.on('pageerror',e=>errors.push(e.message));
  p.setDefaultTimeout(10000);
  const obs=p.locator('.study-model .study-observation');
  const tabs=p.locator('.study-tabs button');
  await p.goto(route('types','&explore=singleton'));
  await obs.waitFor();
  assert.match(await obs.innerText(),/Singleton/);
  const act=text=>p.locator('.study-model').getByRole('button',{name:text,exact:true}).click();
  await act('+ 0');assert.match(await obs.innerText(),/repeated/);
  await act('+ 5');assert.match(await obs.innerText(),/More than one/);
  await tabs.first().click();
  await p.click('#idea-empty button');await obs.waitFor();
  assert.match(await obs.innerText(),/Empty/);
  await tabs.first().click();
  await p.click('#idea-singleton button');await obs.waitFor();
  assert.match(await obs.innerText(),/More than one/);
  await act('Reset');assert.match(await obs.innerText(),/Singleton/);
  await tabs.first().click();
  const apply=p.locator('.study-apply'),input=apply.locator('input');
  await input.fill('');await apply.locator('form button').click();assert.equal(await apply.locator('[aria-live="polite"][aria-atomic="true"]').textContent(),'');
  await input.fill('0');await apply.locator('form button').click();assert.match(await apply.innerText(),/digit 5 is present/);
  await tabs.last().click();await tabs.first().click();
  assert.equal(await input.inputValue(),'0');
  const slider=p.locator('.study-model input[type=range]');
  let count=0;
  for(const r of rows.filter(x=>x.grade===12&&[2,3].includes(x.chapter))){
    await p.goto(route(r.id,'&explore='+r.id));
    await p.locator('.study-tools[data-topic="'+r.id+'"]').waitFor();
    await obs.waitFor();
    const total=await slider.count();assert(total>0);
    for(const which of ['min','max','zero']){
      await slider.evaluateAll((nodes,key)=>nodes.forEach(n=>{
        n.value=key==='zero'?0:n[key];n.dispatchEvent(new Event('input',{bubbles:true}));
      }),which);
      const text=await obs.innerText();
      assert(!/NaN|Infinity/.test(text),r.id);
      if(which==='zero'&&r.id==='complex-lab-6')assert.match(text,/undefined/);
      if(which==='zero'&&r.id==='complex-lab-3')assert.match(text,/Division by zero/);
      assert.equal(await obs.locator('svg[aria-label]').count(),1,r.id);
      assert(await obs.locator('circle').evaluateAll(dots=>dots.every(n=>+n.getAttribute('cx')>=6&&+n.getAttribute('cx')<=274&&+n.getAttribute('cy')>=6&&+n.getAttribute('cy')<=246)));
      assert.equal(await p.locator('.katex-error').count(),0);
      count++;
    }
    await slider.first().press('End');
    const value=await slider.first().inputValue();
    await tabs.first().click();await tabs.last().click();await obs.waitFor();
    assert.equal(await slider.first().inputValue(),value);
  }
  await p.goto(route('g12-ch6-cross-and-triple-products'));
  await p.click('.study-lead a[href*="idea=jacobi"]');
  assert.equal(new URL(p.url()).hash,'#concept/g12-ch6-cross-and-triple-products');
  await p.reload();await p.waitForSelector('#idea-jacobi');
  assert(await p.locator('#idea-jacobi').evaluate(n=>n.getBoundingClientRect().top<innerHeight));
  await p.route('**/revision/explore.mjs',route=>route.abort());
  await p.goto(route('types'));
  await tabs.last().click();
  await p.getByText('The lab could not load.').waitFor();
  await tabs.first().click();
  assert(await p.locator('#idea-singleton').isVisible());
  assert.deepEqual(errors,[]);
  console.log('PASS set states, required input, answer restoration,',count,'plot states, hash links and lazy-load failure recovery');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
