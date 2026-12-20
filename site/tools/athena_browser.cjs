const {viewportHeight} = require('../../tools/mobile-viewports.cjs');
// Serve the staged release, then pass its /site/ URL. No remote writes.
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const base=process.argv[2]||'http://localhost:3101/site/';
const counts={9:[7,8,10,7,7,4,4,6,5],10:[10,15,14,12,12,10,9,15]};
const answers={'9-2-0':'1/2','9-3-5':'28','9-5-0':'10','10-2-8':'5','10-4-0':'7','10-8-4':'3'};
(async()=>{
 const browser=await chromium.launch();
 const failures=[];
 try {
  for(const g of [9,10])for(const [ch,count] of counts[g].entries())for(const lang of ['en','ta']){
   const id=`g${g}-ch${ch+1}`;
   const page=await browser.newPage({viewport:{width:360,height:802},serviceWorkers:'block'});
   page.on('pageerror',e=>failures.push([id,lang,e.message]));
   try {
    await page.goto(`${base}?class=${g}&chapter=${id}&section=concepts&lang=${lang}`,{waitUntil:'domcontentloaded'});
    await page.waitForSelector('[data-nav] a',{timeout:12000});
    const links=page.locator('[data-nav] a');
    assert.equal(await links.count(),count);
    for(let i=0;i<count;i++){
     const link=links.nth(i);
     const route=new URL(await link.getAttribute('href')).searchParams.get('concept');
     const key=`${g}-${ch+1}-${route}`;
     await link.evaluate(a=>a.click());
     assert.equal(new URL(page.url()).searchParams.get('concept'),route);
     const check=await page.evaluate(()=>{
       const el=document.querySelector('[data-panel]');
       return [el.innerText.length,/English version only|editorial content pending/i.test(el.innerText),!!el.querySelector('.katex-error'),el.querySelectorAll('.athena').length,el.querySelectorAll('.sp2-concept-video-button').length];
     });
     if(check[0]<20||check[1]||check[2]||check[3]!==Number(!!answers[key]))failures.push([key,lang,check]);
     if(check[4])console.log('video',key,lang);
     if(answers[key]){
       await page.evaluate(answer=>{
         const box=document.querySelector('.athena');
         box.querySelector('details').open=true;
         for(const target of box.querySelectorAll('input,select,summary,button')){
           if(target.offsetHeight<44||target.offsetWidth<44)throw Error('Small touch target '+target.outerHTML.slice(0,70));
         }
         for(const slider of box.querySelectorAll('[type=range],select')){
           const ends=slider.options?[slider.options[0].value,slider.options[slider.length-1].value]:[slider.min,slider.max];
           for(const value of ends){
             slider.value=value;slider.dispatchEvent(new Event('input'));
             if(!box.querySelector('.observation .katex')||/NaN|Infinity/.test(box.innerText))throw Error('bad rendering');
           }
         }
         const form=box.querySelector('form'),result=form.querySelector('[role=status]');
         for(const value of ['1/0','99',answer]){
           form.querySelector('input').value=value;form.requestSubmit();
           if(!result.textContent||/^(Correct|சரி\.)/.test(result.textContent)!==(value===answer))throw Error(result.textContent);
         }
       },answers[key]);
     }
     for(const width of i===0||answers[key]?[360,390,412,768,1280]:[360]){
       await page.setViewportSize({width,height:viewportHeight(width, 850)});
       const errors=await page.evaluate(()=>{
         const d=document.documentElement,btn=document.querySelector('#langTa').getBoundingClientRect();
         return [d.scrollWidth-d.clientWidth,btn.right-innerWidth,document.querySelector('[data-panel]').scrollWidth-document.querySelector('[data-panel]').clientWidth];
       });
       if(errors.some(x=>x>2)) failures.push([key,lang,width,errors]);
     }
     await page.locator('[data-back-index]').evaluate(el=>el.click());
    }
    console.log(id,lang,count,failures.length);
   }catch(e){failures.push([id,lang,e.message.slice(0,220)]);}
   await page.close();
  }
 }finally{await browser.close();}
 console.log(JSON.stringify(failures));
 assert.equal(failures.length,0);
})();
