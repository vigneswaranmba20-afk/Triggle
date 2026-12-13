// Run against a staged student release. Check every rendered stable ID, then
// exercise the selector and keyboard recall at the last entry of each chapter.
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const chapters = require('../../docs/socrates/revision-audit.json');
const root = process.env.SITE || 'http://localhost:3211/site/';
async function verify(page, chapter, lang) {
  const {grade,chapter:n,entries} = chapter;
  const last = entries.at(-1);
  const prefix = grade === 12 ? 'g12-preview/' : '';
  const route = prefix+'revision/index.html?grade='+grade+'&chapter='+n+'&lang='+lang+'#'+last.id;
  await page.goto(new URL(route,root).href);
  await page.waitForSelector('article');
  await page.evaluate(()=>document.fonts.ready);
  await page.click('.find');
  const results = await page.evaluate(({entries,lang})=>{
    const issues=[];
    const options=new Set([...document.querySelectorAll('[data-target]')].map(o=>o.dataset.target));
    const ids=[...document.querySelectorAll('[id]')].map(x=>x.id);
    if(new Set(ids).size!==ids.length)issues.push('duplicate ID');
    if(document.documentElement.lang!==lang)issues.push('language');
    for(const {topic,id,record} of entries){
      const el=document.getElementById(id);
      const idea=record.startsWith('ideas/');
      const block=idea?el?.nextElementSibling:el;
      if(!el?.clientHeight||el.closest('article')?.id!==topic)issues.push('missing '+id);
      if(!options.has(idea?id:topic))issues.push('selector '+id);
      if(idea&&lang==='ta'&&!/\p{Script=Tamil}/u.test(el.querySelector('strong').textContent))issues.push('title '+id);
      if(record.startsWith('rules/')&&!block?.querySelector('.katex'))issues.push('math '+id);
      if(block?.matches('.math')&&block.scrollWidth>block.clientWidth+1&&block.tabIndex!==0)issues.push('scroll '+id);
    }
    return issues;
  },{entries,lang});
  assert.deepEqual(results,[],route+' '+results.join(', '));
  const select=id=>page.locator('[data-target="'+id+'"]').press('Enter');
  const id=last.record.startsWith('ideas/')?last.id:last.topic;
  await select(id);
  assert.equal(await page.evaluate(()=>document.activeElement.id),id);
  await page.locator('.modes button').nth(1).press('Enter');
  await page.click('.find');
  await select(id);
  assert.equal(await page.evaluate(()=>document.activeElement.closest('article').id),last.topic);
  const reveal=page.locator('article[id="'+last.topic+'"] button[aria-expanded]');
  assert.equal(await reveal.getAttribute('aria-expanded'),'false');
  await reveal.press('Enter');
  const end=page.locator('[id="'+last.id+'"]');
  assert(await end.isVisible());
  await page.locator('.modes button').last().press('Enter');
  assert(await end.isHidden());
  console.log('PASS',grade,n,lang,entries.length);
}
(async()=>{
  const browser=await chromium.launch({args:['--no-sandbox']});
  try{
    for(const lang of ['en','ta']){
      const page=await browser.newPage({viewport:{width:320,height:568}});
      for(const chapter of chapters)await verify(page,chapter,lang);
      await page.close();
    }
  }finally{await browser.close();}
})().catch(err=>{console.error(err);process.exitCode=1;});
