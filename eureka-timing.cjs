const {chromium}=require("playwright-core");
const fs=require('fs');
const server=require('http').createServer((req,res)=>{
 const [_,variant,name]=req.url.split('/');
 const dir=variant==='old'?'prior/development/g12/web/':'development/g12/web/';
 if(name==='index.html'){
  const src=fs.readFileSync(dir+'reader.js','utf8');
  res.writeHead(200,{'Content-Type':'text/html'});
  return res.end('<!doctype html><meta charset=utf-8><meta name="viewport" content="width=device-width,initial-scale=1"><style>button,summary{display:block;width:100%;padding:12px}video{width:210px}</style><body><script>function el(t,v,c){const n=document.createElement(t);n.textContent=v||"";n.className=c||"";return n}const T=a=>a;'+src.slice(src.indexOf('function eurekaLessons()'),src.indexOf('function chapterView('))+'document.body.append(eurekaLessons())</script>');
 }
 if(!/^eureka-platinum-0[2-5]\.mp4$/.test(name)){res.writeHead(404);return res.end()}
 const size=fs.statSync(dir+name).size;
 const start=Number(req.headers.range?.match(/bytes=(\d+)-/)?.[1]||0);
 res.writeHead(206,{'Content-Type':'video/mp4','Accept-Ranges':'bytes','Cache-Control':'private,no-store','Content-Length':size-start,'Content-Range':'bytes '+start+'-'+(size-1)+'/'+size});
 const stream=fs.createReadStream(dir+name,{start});res.on('close',()=>stream.destroy());stream.pipe(res);
});
server.listen(8042,'127.0.0.1');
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
 await page.goto('http://127.0.0.1:8042/'+variant+'/index.html',{waitUntil:'domcontentloaded',timeout:60000});
 const panel=page.locator('.eureka-lessons');
 await panel.waitFor({timeout:25000});
 if(variant==='press')await page.evaluate(()=>{
  // Isolate the start time change. Keep actual pointerdown, click and close listeners.
  document.addEventListener('toggle',e=>{
   if(e.target.matches('.eureka-lessons')&&e.target.open)e.stopImmediatePropagation()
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
 await page.waitForTimeout(250);
 let before=[...requests.values()].reduce((n,r)=>n+r.bytes,0);
 const btn=panel.locator('button').nth(ep-2);
 await btn.scrollIntoViewIfNeeded();
 const box=await btn.boundingBox();
 const touchPoints=[{x:box.x+box.width/2,y:box.y+box.height/2}];
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints});
 await page.waitForTimeout(75);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});
 await page.waitForFunction(()=>window.samples.frame&&window.samples.playing&&document.querySelector('video').currentTime>1.2,null,{timeout:48000});
 const s=await page.evaluate(()=>{const v=document.querySelector('video');return {...samples,net:navigator.connection?.effectiveType,src:v.src.split('/').pop(),width:v.videoWidth,height:v.videoHeight,duration:v.duration}});
 if(!s.src.endsWith('0'+ep+'.mp4')||s.width!==1080||s.height!==1920)throw Error(JSON.stringify(s));
 if(variant==='press'&&before)throw Error('Unexpected preloading in control');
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
 for(let i=0;i<3;i++)for(const v of (i%2?['old','current']:['current','old'])){
 try{await trial(b,v,i,[2,3,4,5].map(k=>2+(k+i+2)%4))}catch(e){console.log("TRIAL ERROR",v,e.message.slice(0,350));process.exitCode=1}
 }
 }finally{await b.close();server.close()}
})();
