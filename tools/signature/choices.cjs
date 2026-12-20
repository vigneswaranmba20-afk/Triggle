'use strict';
const {viewportHeight} = require('../mobile-viewports.cjs');
const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const base=process.env.SITE||'http://127.0.0.1:3211/site/';
const dir=process.env.EVIDENCE||'screenshots/signature-choices',samples=[],fail=[];
const cases=[
 [9,'&question=g9-ch2-ex9-q20','.triggle-mcq-btn'],
 [9,'&chapter=g9-ch1&section=quizzes','.hub-quiz-answers button'],
 [10,'&question=c10-3-ex3-20-q20','.triggle-mcq-btn'],
 [10,'&chapter=g10-ch2&section=quizzes','.hub-quiz-answers button'],
 [12,'#g12-ch1-ex1.8-q22','.options button'],
 [12,'#practice/4','.infinity-option']
];
(async()=>{
const b=await chromium.launch({ignoreDefaultArgs:['--hide-scrollbars'],args:['--disable-features=OverlayScrollbar']});
fs.mkdirSync(dir,{recursive:true});
try{
// A completed exam is restored across language changes. Start each
// independent first-attempt scenario with a fresh learner profile.
for(const [grade,route,sel] of cases)for(const lang of ['en','ta']){
const p=await b.newPage({hasTouch:true,viewport:{width:360,height:802},serviceWorkers:'block',reducedMotion:'reduce'});
p.setDefaultTimeout(30000);
p.on('pageerror',e=>fail.push([p.url(),e.message]));
try{
const exam=route==='#practice/4';
await p.goto(base+(grade===12?'g12-preview/?':'?class='+grade+'&')+'lang='+lang+route);
if(exam){
 await p.locator('form input').first().waitFor({state:'attached'});
 const combo=p.locator('.study-matrix input[value="exam:5"]');
 if(await combo.isVisible())await combo.check();else{
  await p.locator('input[value="exam"]').check();await p.locator('input[value="5"]').check();
 }
 await p.locator('form button[type="submit"]').click();
}
const first=p.locator(sel).first();
await first.waitFor();
for(const state of ['neutral','attempt']){
 if(state==='attempt'){
  if(exam)await p.locator('.practice-question input').first().check();
  else await first.click();
 }
 for(const width of [360,390,412,768,1280]){
  await p.setViewportSize({width,height:viewportHeight(width, 820)});
  for(const zoom of [100,125]){
   const info=await p.evaluate(async({sel,zoom})=>{
    document.documentElement.style.fontSize=zoom+'%';await document.fonts.ready;
    for(let t=0;t<3;t++)await new Promise(requestAnimationFrame);
    const bad=[],measured=[];
    for(const button of document.querySelectorAll(sel)){
      if(!button.getClientRects().length)continue;
      for(const n of [button,...button.querySelectorAll('.formula,.katex-display,.katex-display>.katex,.katex-display>.katex>.katex-html,.triggle-tex-display,.option-content')]){
        if(!n.clientWidth)continue;
        const s=getComputedStyle(n),x=n.scrollWidth-n.clientWidth,y=n.scrollHeight-n.clientHeight;
        const item=[n.className,x,y,s.overflowX,s.overflowY,n.clientWidth,n.clientHeight];
        measured.push(item);
        if(x>1||y>1)bad.push(item);
      }
    }
    if(document.documentElement.scrollWidth>innerWidth+1)bad.push('page '+(document.documentElement.scrollWidth-innerWidth));
    if(document.querySelector('.katex-error'))bad.push('math');
    return {bad,measured};
   },{sel,zoom});
   samples.push({route,lang,state,width,zoom,...info});
   if(info.bad.length)fail.push([route,lang,state,width,zoom,info.bad.slice(0,2)]);
   if(width===360&&zoom===100){
    await first.scrollIntoViewIfNeeded();
    await p.screenshot({path:dir+'/mcq-'+grade+'-'+cases.findIndex(row=>row[1]===route)+'-'+lang+'-'+state+'.png'});
   }
  }
 }
}
if(exam){
 assert.equal(await p.locator('.practice-hint,.infinity-result,.option-state').count(),0);
 await p.locator('.study-practice-top button').click();await p.keyboard.press('Escape');
 assert.equal(await p.locator('.infinity-summary').count(),0);
 await p.locator('.study-practice-top button').click();await p.locator('.practice-confirmation .infinity-actions button').last().click();
 await p.locator('.infinity-summary').waitFor();
}
console.log(route,lang,samples.length,fail.length);
}catch(e){fail.push([route,lang,e.message.slice(0,180)]);console.log(e.message.slice(0,130))}finally{await p.close()}
}
}finally{await b.close();fs.writeFileSync(dir+'/mcq.json',JSON.stringify({samples,fail}));console.log('states',samples.length,'failures',fail.length,JSON.stringify(fail.slice(0,3)));if(fail.length)process.exitCode=1}
})();
