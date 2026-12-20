'use strict';
const {viewportHeight} = require('../mobile-viewports.cjs');
const {chromium}=require('playwright'),fs=require('node:fs');
const base=process.env.SITE||'http://127.0.0.1:3463/site/',dir=process.env.EVIDENCE;
const results=[],fail=[];
const widths=process.env.QUICK?[360]:[360,390,412,768,1280];
const routes=[
  [12,'#home','.chapter-hub-card .hub-tile-icon'],
  [12,'#chapter-1','.chapter-title .matrix-mark'],
  [12,'#chapter-2','.chapter-title .complex-mark'],
  [12,'#g12-ch2-example-2.3','.g12-question-icon'],
  [12,'#lab-0','.study-determinant'],
  [9,'','.discover-chapter .ver-emblem'],
  [10,'','.discover-chapter .ver-emblem'],
  [9,'&chapter=g9-ch1','.ver-chapter-heading .ver-emblem'],
  [10,'&chapter=g10-ch3','.ver-chapter-heading .ver-emblem'],
  [9,'&question=c9-1-example-1-1','#questionEmblem'],
  [10,'&question=c10-1-example-1-1','#questionEmblem']
];
(async()=>{
 const b=await chromium.launch();
 try{
 const p=await b.newPage({serviceWorkers:'block',reducedMotion:'reduce'});
 p.on('pageerror',e=>fail.push([p.url(),e.message]));p.setDefaultTimeout(9000);
 for(const lang of process.env.QUICK?['en']:['en','ta'])for(const [grade,key,sel] of routes){
  if(process.env.BEFORE&&key==='#lab-0')continue;
  const path=base+(grade===12?'g12-preview/?':'?class='+grade+'&')+'lang='+lang+key;
  try{
   await p.goto(path);await p.locator(sel+':visible').first().waitFor();
   for(const width of widths)for(const zoom of process.env.QUICK?[100]:[100,125]){
    await p.setViewportSize({width,height:viewportHeight(width, 844)});
    const slots=await p.evaluate(async({sel,zoom})=>{
      document.documentElement.style.fontSize=zoom+'%';await document.fonts.ready;
      await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
      const slots=[];
      for(const tile of document.querySelectorAll(sel)){
        if(!tile.getClientRects().length)continue;
        const svg=tile.querySelector('svg');
        if(!svg)throw Error('No SVG '+sel);
        const a=(tile.matches('.study-determinant')?svg:tile).getBoundingClientRect(),s=svg.getBoundingClientRect();
        const ink=getComputedStyle(svg),mark=svg.dataset.mark;
        slots.push({mark,tile:a.width,height:a.height,icon:s.width,iconH:s.height,stroke:ink.strokeWidth,
          center:[s.x+s.width/2-a.x-a.width/2,s.y+s.height/2-a.y-a.height/2],
          fit:s.width/a.width*20/24,bg:getComputedStyle(tile).backgroundColor,color:ink.color,hidden:svg.getAttribute('aria-hidden')});
      }
      return slots;
    },{sel,zoom});
    if(!slots.length)throw Error('empty slot');
    results.push({grade,key,lang,width,zoom,slots});
    if(width===360&&zoom===100){
      console.log(grade,key,lang,JSON.stringify(slots[0]),slots.length);
      if(dir){
        const file=dir+'/slots-'+grade+'-'+key.replace(/[^a-z0-9-]/gi,'')+'-'+lang;
        await p.screenshot({path:file+'.png'});
        await p.locator(sel+':visible').first().screenshot({path:file+'-detail.png'});
      }
    }
    if(!process.env.BEFORE)for(const s of slots){
      if(!s.mark||s.fit<.82||s.fit>.85||Math.abs(s.icon-s.iconH)>.1||s.center.some(x=>Math.abs(x)>.6)||s.hidden!=='true')fail.push([grade,key,lang,width,zoom,s]);
    }
   }
  }catch(e){fail.push([path,e.message]);console.error(path,e.message.slice(0,130))}
 }
 }finally{
  await b.close();
  if(dir)fs.writeFileSync(dir+'/slots.json',JSON.stringify({results,fail}));
  console.log(results.length,'surfaces',fail.length,'failures');if(fail.length)process.exitCode=1;
 }
})();
