const {viewportHeight} = require('../mobile-viewports.cjs');
const {chromium}=require('playwright');
const fs=require('node:fs'),assert=require('node:assert/strict');
const base=process.env.SITE||'http://127.0.0.1:3462/site/';
const dir=process.env.EVIDENCE;
fs.mkdirSync(dir,{recursive:true});
const roles={
 heading:['#questionHead','.question-heading h1'],question:['#questionText','.prompt .prose'],
 difficulty:['.g12-difficulty','.g12-difficulty'],count:['#itemPosition','.question-position'],
 next:['#questionTopNext','.nav-top .next'],mode:['.vp-toggle button'],solution:['.vp-exam-heading h2'],
 step:['.vp-stage h3'],marks:['.vp-mark'],explanation:['.vp-stage .worked-step .step-reason','.vp-stage .prose'],
 logo:['.brand-mobile img','header .brand img'],tile:['#questionEmblem','.g12-question-icon']
};
(async()=>{
 const browser=await chromium.launch(),rows=[];
 try{
 for(const id of ['g12-ch2-ex2.1-q4','g12-ch2-example-2.3','c9-1-example-1-1','g9-ch1-ex1.7-q1','c10-1-example-1-1','c10-1-ex1-1-q1-i']){
 const grade=Number(id.match(/\d+/)[0]);
 for(const lang of ['en','ta']){
 const p=await browser.newPage({serviceWorkers:'block',reducedMotion:'reduce'});
 await p.goto(base+(grade===12?'g12-preview/?lang='+lang+'#'+id:'?lang='+lang+'&class='+grade+'&question='+id));
 for(const width of [360,390,412,768,1280]){
 await p.setViewportSize({width,height:viewportHeight(width, 844)});
 for(const mode of ['exam','detailed']){
 await p.locator('.vp-toggle button[data-mode='+mode+']').click({timeout:8000});
 await p.evaluate(async()=>{await document.fonts.ready;scrollTo(0,0);document.activeElement.blur();await new Promise(requestAnimationFrame)});
 const data=await p.evaluate(({roles,j})=>{
 const data={};
 for(const [key,pair] of Object.entries(roles)){
 const e=document.querySelector(pair[j]||pair[0]);if(!e||!e.getClientRects().length)continue;
 const s=getComputedStyle(e),{x,y,width,height}=e.getBoundingClientRect();
 data[key]={font:[s.fontSize,s.fontWeight,s.lineHeight],ink:s.color,bg:s.backgroundColor,box:[x,y,width,height]};
 }
 return {data,overflow:document.documentElement.scrollWidth-innerWidth};
 },{roles,j:+(grade===12)});
 assert(data.data.heading&&data.data.mode&&data.data.tile);assert(data.overflow<=1);
 rows.push({id,lang,width,mode,...data});
 if(grade===12||width===390)await p.screenshot({path:dir+'/'+[id,lang,width,mode].join('-')+'.png',fullPage:true,animations:'disabled'});
 }
 }
 await p.close();
 }
}
 }finally{fs.writeFileSync(dir+'/readers.json',JSON.stringify(rows));await browser.close()}
})();
