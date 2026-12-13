const {chromium}=require('playwright'),fs=require('node:fs'),assert=require('node:assert/strict');
const dir=process.env.EVIDENCE,base=process.env.SITE||'http://127.0.0.1:3462/site/';
fs.mkdirSync(dir,{recursive:true});
(async()=>{
 const browser=await chromium.launch(),results=[];
 try{
 for(const dpr of [1,2,3]){
 const p=await browser.newPage({deviceScaleFactor:dpr,viewport:{width:820,height:900}});
 await p.goto(base+'g12-preview/#home');
 await p.waitForSelector('.chapter-hub-card');
 const set=await p.evaluate(()=>{
 const byName=new Map();
 for(const [grade,count] of [[9,9],[10,8],[12,12]])for(let i=1;i<=count;i++){
 const key='g'+grade+'-ch'+i,svg=TriggleGlyph.chapter(key);
 const name=svg.match(/data-mark="([^"]+)"/)[1];
 if(!byName.has(name))byName.set(name,{name,svg,routes:[]});
 byName.get(name).routes.push(key);
 }
 for(const name of ['determinant','concept','explore','hint','insight','exercises','home','next','previous','figure','papers','search','download','explain','solution','check'])byName.set(name,{name,svg:TriggleGlyph.icon(name),inline:name!=='determinant'});
 return [...byName.values()];
 });
 await p.goto(base+'g12-preview/revision/?grade=12&chapter=2&lang=en');
 const extra=new Map();
 async function collect(){
   for(const [name,svg] of await p.locator('.glyph svg').evaluateAll(nodes=>nodes.map(n=>[n.dataset.mark,n.outerHTML]))){
     if(!set.some(row=>row.name===name))extra.set(name,svg);
   }
 }
 await p.waitForSelector('.paper');await collect();
 await p.click('.find');await collect();await p.keyboard.press('Escape');
 await p.click('.modes button:last-child');await p.click('[data-deck=all]');
 await collect();await p.click('.reveal');await collect();
 for(const name of ['bookmark','brain','hidden','question','reset','close','down'])assert(extra.has(name),name);
 for(const [name,svg] of extra)set.push({name,svg,inline:true});
 await p.setContent('<style>body{font:14px system-ui;background:#f7f6f2;margin:10px}section{display:grid;grid-template-columns:190px repeat(6,90px);align-items:center;min-height:74px;border-bottom:1px solid #d7d4cc}svg{display:block;background:#181b20;color:#e0be84;border-radius:22%}</style>');
 const rows=await p.evaluate(async set=>{
 const out=[];
 for(const {name,svg,routes,inline} of set){
 const section=document.createElement('section');document.body.append(section);
 section.textContent=name;
 const parsed=new DOMParser().parseFromString(svg,'image/svg+xml');
 if(parsed.querySelector('parsererror, text, image, [href], [id]')||parsed.documentElement.getAttribute('viewBox')!=='0 0 24 24'||!svg.includes('xMidYMid meet'))throw Error(name);
 for(const size of [24,32,48,64,inline?18:40,inline?20:52]){
 const tile=document.createElement('div');tile.innerHTML=svg;section.append(tile);
 const node=tile.firstChild;node.style.width=node.style.height=size+'px';
 if(inline){node.style.color='#181b20';node.style.background='#fff'}
 async function paint(n){
 const img=new Image();img.src='data:image/svg+xml,'+encodeURIComponent(svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" ').replace('width="24" height="24"','width="'+n+'" height="'+n+'"'));
 await img.decode();
 const canvas=document.createElement('canvas');canvas.width=canvas.height=n;
 const ctx=canvas.getContext('2d');ctx.drawImage(img,0,0);
 const data=ctx.getImageData(0,0,n,n).data;
 let l=n,r=n,t=n,b=n;
 for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(data[4*(y*n+x)+3]>5){l=Math.min(l,x);r=Math.min(r,n-x-1);t=Math.min(t,y);b=Math.min(b,n-y-1)}
 return {edges:[l,t,r,b],fit:1-Math.min(l+r,t+b)/n};
 }
 const dpr=devicePixelRatio;
 out.push({name,routes,inline,size,dpr,...await paint(size*dpr),precision:await paint(480)});
 }
 }
 return out;
 },set);
 await p.screenshot({path:dir+'/contact-'+dpr+'.png',fullPage:true});results.push(...rows);await p.close();
 }
 fs.writeFileSync(dir+'/bounds.json',JSON.stringify(results));
 const bad=results.filter(r=>Math.min(...r.edges)<1||!r.inline&&(Math.min(...r.precision.edges)<.07*480||r.precision.fit<.82||r.precision.fit>.85));
 assert(!bad.length,JSON.stringify(bad.slice(0,2)));
 console.log(results.length,'paint checks');
 }finally{await browser.close()}
})();
