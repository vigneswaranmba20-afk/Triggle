'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const rows=require('../../docs/socrates/coverage.json').filter(x=>x.grade===12);
const root=process.env.SITE||'http://localhost:3216/site/';
(async()=>{
 const b=await chromium.launch();
 try{
  const errors=[];
  for(const lang of ['en','ta']){
    const p=await b.newPage({viewport:{width:360,height:802},isMobile:true,hasTouch:true,serviceWorkers:'block'});
    p.on('pageerror',err=>errors.push(err.message));
    await p.goto(root+'g12-preview/?lang='+lang+'#home');
    await p.evaluate(()=>document.documentElement.style.fontSize='200%');
    for(const row of rows){
      await p.evaluate(hash=>location.hash=hash,row.route);
      await p.waitForSelector('.study-tools[data-topic="'+row.id+'"]');
      const width=await p.evaluate(async()=>{
        await document.fonts.ready;
        await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
        return document.documentElement.scrollWidth;
      });
      if(width>p.viewportSize().width+1){errors.push([lang,row.id,width]);console.error('Overflow',lang,row.id,width)}
    }
    await p.close();
  }
  assert.deepEqual(errors,[]);
  console.log('PASS',rows.length,'Grade 12 lessons in English and Tamil at 360 CSS pixels and 200% text');
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
