const {chromium}=require('playwright'),rows=require('../../docs/socrates/coverage.json');
const fs=require('node:fs');
const dir=process.env.EVIDENCE,base=process.env.SITE||'http://127.0.0.1:3462/site/';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const browser=await chromium.launch({args:['--disable-features=OverlayScrollbar'],ignoreDefaultArgs:['--hide-scrollbars']});
 const log=[];
 try{
 for(const id of ['g12-ch4-reciprocal-trig-inverses','complex-lab-2','complex-lab-1','lab-0','types','g10-ch3-discriminant']){
 const r=rows.find(x=>x.id===id);
 for(const lang of ['en','ta']){
 const p=await browser.newPage({viewport:{width:360,height:802},serviceWorkers:'block',hasTouch:true,reducedMotion:'reduce'});
 p.setDefaultTimeout(8500);
 const url=base+(r.grade===12?'g12-preview/':'');
 const shot=async(name,part)=>{
 await p.evaluate(()=>document.fonts.ready);
 const path=dir+'/'+[id,lang,name].join('-')+'.png';
 if(part)await p.locator(part).first().screenshot({path});else await p.screenshot({path});
 };
 await p.goto(url+(r.grade===12?'?lang='+lang+r.route:r.route+'&lang='+lang));
 await p.locator('.study-tabs').waitFor();
 await shot('concept');
 const detail=p.locator('.infinity-panel details').first();
 if(await detail.count()){await detail.locator('summary').click();await shot('expanded','.infinity-panel:has(details[open])')}
 if(await p.locator('.study-rule-card').count())await shot('anatomy','.study-rule-card');
 const box=p.locator('.study-apply');
 if(await box.count()){
 const data=await box.locator('form button,form .study-equation,form .katex-display').evaluateAll(ns=>ns.map(e=>{const s=getComputedStyle(e);return [e.className,e.clientWidth,e.scrollWidth,e.clientHeight,e.scrollHeight,s.overflowX,s.overflowY,s.padding,s.lineHeight,s.scrollbarGutter]}));
 log.push({id,lang,data});
 await shot('application','.study-apply');
 const helps=await box.locator('.study-help').all();
 for(const [i,h] of helps.entries()){await h.press('Enter');await shot('open'+i,'.study-apply')}
 }
 await p.locator('.study-tabs button').last().click();
 await p.locator('.study-model > *').first().waitFor();await shot('explore');
 if(['complex-lab-2','types','g10-ch3-discriminant'].includes(id)){
 await p.goto(url+'revision/?grade='+r.grade+'&chapter='+r.chapter+'&lang='+lang);
 await p.locator('article').first().waitFor();await shot('revision');await shot('rule','article#'+id);
 await p.locator('.modes button').nth(1).click();await shot('memory');
 }
 await p.close();
 }
 }
 }finally{fs.writeFileSync(dir+'/dimensions.json',JSON.stringify(log));await browser.close()}
})();
