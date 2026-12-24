const {chromium}=require("playwright-core");
const origins={live:"https://samacheermaths.in",current:"https://1fa3e739.triggle-direct.pages.dev",old:"https://f7b18daf.triggle-direct.pages.dev"};
async function trial(browser,variant,round,order){
 const context=await browser.newContext({viewport:{width:360,height:802},isMobile:true,hasTouch:true,serviceWorkers:"block"});
 try{
 const page=await context.newPage();
 const cdp=await context.newCDPSession(page);
 await cdp.send("Network.enable");
 await cdp.send("Network.setCacheDisabled",{cacheDisabled:true});
 const requests=new Map();
 cdp.on("Network.requestWillBeSent",e=>{if(e.request.url.includes('eureka-platinum-'))requests.set(e.requestId,{ep:e.request.url.split('-').pop(),range:e.request.headers.Range,bytes:0})});
 cdp.on("Network.responseReceived",e=>{let r=requests.get(e.requestId);if(r)Object.assign(r,{status:e.response.status,ttfb:Math.round(e.response.timing?.receiveHeadersEnd),size:e.response.headers['content-length']})});
 cdp.on("Network.dataReceived",e=>{let r=requests.get(e.requestId);if(r)r.bytes+=e.dataLength});
 await page.goto(origins.live+'/site/g12-preview/#chapter-2',{waitUntil:'domcontentloaded',timeout:60000});
 const panel=page.locator('.eureka-lessons');
 await panel.waitFor({timeout:25000});
 if(variant==='warm')await page.evaluate(()=>{
  const holder=document.querySelector('.eureka-lessons');
  const buttons=Array.from(holder.querySelectorAll('button'));
  const pool=new Map();
  holder.addEventListener('toggle',()=>{
    if(!holder.open){for(const v of pool.values()){v.removeAttribute('src');v.load()}pool.clear();return}
    buttons.forEach((b,i)=>{const v=document.createElement('video');v.preload='metadata';v.src='eureka-platinum-0'+(i+2)+'.mp4';pool.set(b,v)});
  });
  holder.addEventListener('pointerdown',e=>{
   const b=e.target.closest('button'),v=pool.get(b);if(!v)return;
   e.stopImmediatePropagation();pool.delete(b);
   b.onclick=()=>{const target=holder.querySelector('div');target.replaceChildren(v);v.playsInline=true;v.controls=true;v.play();v.scrollIntoView({block:'center'})};
  },true)
 });
 await page.evaluate(()=>{
   window.samples={};
   document.addEventListener('pointerdown',e=>{if(e.target.closest('.eureka-lessons button'))window.samples={start:performance.now()}},true);
   document.addEventListener('click',e=>{
    if(!e.target.closest('.eureka-lessons button'))return;
    const v=document.querySelector('.eureka-lessons video'),s=window.samples;
    s.click=performance.now()-s.start;
    v.requestVideoFrameCallback(()=>s.frame=Math.round(performance.now()-s.start));
    v.addEventListener('playing',()=>s.playing??=Math.round(performance.now()-s.start));
    v.addEventListener('waiting',()=>{if(s.playing)s.stalls=(s.stalls||0)+1});
   });
 });
 await cdp.send("Network.emulateNetworkConditions",{offline:false,latency:120,downloadThroughput:500000,uploadThroughput:125000,connectionType:'cellular4g'});
 for(const ep of order){
 requests.clear();
 await panel.locator('summary').tap();
 await page.waitForTimeout(1800);
 let before=[...requests.values()].reduce((n,r)=>n+r.bytes,0);
 const btn=panel.locator('button').nth(ep-2);
 await btn.scrollIntoViewIfNeeded();
 const box=await btn.boundingBox();
 const touchPoints=[{x:box.x+box.width/2,y:box.y+box.height/2}];
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints});
 await page.waitForTimeout(75);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await page.waitForFunction(()=>window.samples.frame&&window.samples.playing&&document.querySelector('video').currentTime>1.5,null,{timeout:48000});
 const s=await page.evaluate(()=>{const v=document.querySelector('video');return {...samples,src:v.src.split('/').pop(),width:v.videoWidth,height:v.videoHeight,duration:v.duration}});
 if(!s.src.endsWith('0'+ep+'.mp4')||s.width!==1080||s.height!==1920)throw Error(JSON.stringify(s));
 console.log('SAMPLE '+JSON.stringify({variant,round,ep,before,...s,requests:[...requests.values()]}));
 await panel.locator('summary').tap();
 await panel.locator("video").waitFor({state:"detached"});
 }
 }finally{await context.close()}
}
(async()=>{
 const b=await chromium.launch({channel:'chrome',headless:true});
 console.log('CHROME',b.version());
 try{
 for(let i=0;i<1;i++)for(const v of ['warm']){
 try{await trial(b,v,i,[2,3,4,5].map(k=>2+(k+i-2)%4))}catch(e){console.log("TRIAL ERROR",v,e.message.slice(0,350));process.exitCode=1}
 }
 }finally{await b.close()}
})();
