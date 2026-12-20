const {chromium}=require('playwright'),rows=require('../../docs/socrates/coverage.json'),fs=require('node:fs');
const base=process.env.SITE||'http://127.0.0.1:3462/site/';
const rev=!process.env.LESSONS;
const tests=rev?rows.filter((r,i)=>!i||r.chapter!==rows[i-1].chapter):rows;
const out=[],fail=[];
let count=0;
(async()=>{
 const browser=await chromium.launch();
 async function worker(){
 const p=await browser.newPage({viewport:{width:360,height:802},serviceWorkers:'block',reducedMotion:'reduce'});
 p.setDefaultTimeout(15000);p.on('pageerror',e=>fail.push([p.url(),e.message]));
 for(let r;r=tests.shift();){
 if(process.env.PILOT&&!['types','complex-lab-2','complex-lab-1','g12-ch4-reciprocal-trig-inverses','g10-ch3-discriminant','lab-0'].includes(r.id))continue;
 if(process.env.IDS&&!process.env.IDS.split(',').includes(r.id))continue;
 const url=base+(r.grade===12?'g12-preview/':'');
 try{
 await p.goto(url+(rev?'revision/?grade='+r.grade+'&chapter='+r.chapter:r.grade===12?'?lang=en'+r.route:r.route+'&lang=en'));
 for(const lang of ['en','ta']){
 if(lang==='ta')await p.locator(rev||r.grade===12?'#language':'#langTa').click();
 await p.locator(rev?'article':'.revision-entry[href*="lang='+lang+'#'+r.id+'"]').last().waitFor();
 for(const zoom of (process.env.NORMAL?[100]:[100,125])){
 const data=await p.evaluate(async({zoom,rev})=>{
 document.documentElement.style.fontSize=zoom+'%';
 // Layout at the requested size must precede fonts.ready. ResizeObserver
 // runs after animation callbacks, immediately before the frame is painted.
 document.documentElement.getBoundingClientRect();
 await document.fonts.ready;
 for(let i=0;i<3;i++)await new Promise(requestAnimationFrame);
 const nodes=document.querySelectorAll(rev?'article .math,article p .katex':'.study-equation,.fusion-concept-brief .formula,.concept-rule .formula,.study-help,.study-options button,.study-tabs button,.study-lead p .katex');
 const bad=[];
 for(const n of nodes){
 if(!n.getClientRects().length)continue;
 const x=n.scrollWidth-n.clientWidth,y=n.scrollHeight-n.clientHeight;
 const text=n.querySelector('annotation')?.textContent||n.textContent.slice(0,65);
 const inline=n.matches('.katex')&&n.getBoundingClientRect().width>n.closest('p').clientWidth+1;
 if(x>1||y>1||inline)bad.push([n.closest('article')?.id||n.className,text,x,y,inline,n.querySelector('.katex-html')?.dataset.flow,n.clientWidth,n.parentElement.className]);
 }
 const page=document.documentElement.scrollWidth-innerWidth;
 if(page>1)bad.push(['page','page',page]);
 return {bad,n:nodes.length,page,mathErrors:document.querySelectorAll('.katex-error').length};
 },{zoom,rev});
 count+=data.n;out.push({id:r.id,lang,zoom,...data});
 if(data.mathErrors||data.bad.length)console.log(r.id,lang,zoom,JSON.stringify(data.bad));
 }
 }
 }catch(e){console.log(e.message);fail.push([r.id,e.message])}
 }
 await p.close();
 }
 try{await Promise.all([worker(),worker()])}
 finally{await browser.close();fs.writeFileSync(process.env.OUT,JSON.stringify({out,fail,count}));console.log(out.length,count,fail.length)}
 if(fail.length||out.some(x=>x.bad.length||x.mathErrors))process.exitCode=1;
})();
