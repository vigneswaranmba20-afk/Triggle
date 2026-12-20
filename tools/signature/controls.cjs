'use strict';
const {viewportHeight} = require('../mobile-viewports.cjs');
const assert=require('node:assert/strict'),fs=require('node:fs'),{chromium}=require('playwright');
const rows=require('../../docs/socrates/coverage.json');
const base=process.env.SITE||'http://127.0.0.1:3463/site/',dir=process.env.EVIDENCE;
const results=[],errors=[],inverse='g12-ch4-reciprocal-trig-inverses';
const target=(id,lang)=>{
  const r=rows.find(r=>r.id===id);
  return base+(r.grade===12?'g12-preview/?lang='+lang+r.route:r.route+'&lang='+lang);
};
const widths=process.env.QUICK?[360]:[360,390,412,768,1280];
async function run(b,id,lang){
  const p=await b.newPage({hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce',viewport:{width:360,height:802}});
  p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push([id,e.message]));
  const app=p.locator('.study-apply'),options=app.locator('.study-options button'),help=app.locator('button.study-help');
  const feedback=app.locator('.study-observation');
  const shot=async(name,selector)=>{if(dir)await selector.screenshot({path:dir+'/'+id+'-'+lang+'-'+name+'.png'})};
  for(const zoom of [100,125]){
    await p.goto(target(id,lang));await help.last().waitFor();
    assert.equal(await help.count(),3);
    await p.evaluate(z=>document.documentElement.style.fontSize=z+'%',zoom);
    const start=p.url();
    if(id===inverse){
      assert.deepEqual(await options.locator('annotation').allTextContents(),['-\\dfrac{\\pi}{4}','\\dfrac{\\pi}{4}','\\dfrac{\\pi}{2}','\\dfrac{3\\pi}{4}']);
      assert.equal(await app.locator('[data-result]').count(),0);
    }
    for(const width of widths){
      await p.setViewportSize({width,height:viewportHeight(width, 820)});
      async function inspect(state,active=-1){
        const info=await app.evaluate(async(n,{active,zoom})=>{
          await document.fonts.ready;
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
          const bad=[],dims=[],colours=[],top=[];
          const lum=rgb=>rgb.match(/\d+/g).slice(0,3).reduce((sum,x,i)=>{
            const c=Number(x)/255;
            return sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4);
          },0);
          if(document.documentElement.scrollWidth>innerWidth+1)bad.push('page');
          for(const e of n.querySelectorAll('button,.study-options,.study-equation,.katex-display,.katex-display>.katex,.katex-display>.katex>.katex-html,.study-help-row,.study-help-panel,.study-help-panel p')){
            if(!e.getClientRects().length)continue;
            const s=getComputedStyle(e),r=e.getBoundingClientRect();
            const dim=[e.className||e.tagName,e.clientWidth,e.scrollWidth,e.clientHeight,e.scrollHeight,s.overflowX,s.overflowY];
            dims.push(dim);
            if(e.scrollWidth>e.clientWidth+1||e.scrollHeight>e.clientHeight+1||[s.overflowX,s.overflowY].some(v=>['scroll','auto','clip','hidden'].includes(v)))bad.push(dim);
            if(e.matches('button')){
              if(r.height<44||r.width<44)bad.push(['target',r.height,r.width]);
              const a=lum(s.color),b=lum(s.backgroundColor),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05);
              colours.push([s.color,s.backgroundColor,ratio]);
              if(ratio<4.5)bad.push(['contrast',ratio]);
              for(const atom of e.querySelectorAll('.katex-html .mfrac,.katex-html .frac-line,.katex-html .mord:not(:has(*))')){
                const box=atom.getBoundingClientRect();
                if(box.left<r.left-1||box.right>r.right+1||box.top<r.top-1||box.bottom>r.bottom+1)bad.push('glyph outside button');
              }
            }
          }
          for(const [i,h] of [...n.querySelectorAll('.study-help')].entries()){
            const panel=document.getElementById(h.getAttribute('aria-controls'));
            const expanded=active===i;
            if(!panel||panel.getAttribute('aria-hidden')!==String(!expanded)||
                Boolean(panel.getClientRects().length)!==expanded||
                (getComputedStyle(panel).display==='none')===expanded||
                !panel.textContent.trim()||h.type!=='button'||h.getAttribute('aria-expanded')!==String(active===i)||!h.innerText.trim()||h.querySelector('svg:not([aria-hidden=true])'))bad.push(['help',i]);
            top.push(h.getBoundingClientRect().top);
          }
          if(zoom===100&&Math.max(...top)-Math.min(...top)>1)bad.push('toolbar split');
          return {dims,bad,colours};
        },{active,zoom});
        results.push({id,lang,width,zoom,state,...info});
        if(info.bad.length)throw Error(JSON.stringify([id,lang,width,zoom,state,info.bad]));
      }
      await inspect('closed');
      if(id===inverse){
        await options.first().focus();await p.keyboard.press('Tab');
        assert(await options.nth(1).evaluate(n=>n===document.activeElement&&getComputedStyle(n).outlineStyle!=='none'));
        await inspect('focus');
        await options.first().press('Space');assert.equal(await feedback.getAttribute('data-result'),'incorrect');
        await inspect('incorrect');
      }else{
        await app.locator('input').fill('0');await app.locator('form button').tap();
      }
      const text=await feedback.innerText();assert(text.trim());
      for(const [i,key] of ['Enter','Space','tap'].entries()){
        const h=help.nth(i);
        if(key==='tap')await h.tap();else await h.press(key);
        await inspect('open'+i,i);
        assert.equal(await feedback.innerText(),text);assert.equal(p.url(),start);
        if(id===inverse)assert.equal(await options.first().getAttribute('aria-pressed'),'true');
        if(i===0){
          await p.setViewportSize({width:width===360?390:360,height:width===360?844:802});await p.setViewportSize({width,height:viewportHeight(width, 820)});
          assert.equal(await h.getAttribute('aria-expanded'),'true');
        }
      }
      await help.last().press('Enter');await inspect('closed-again');
      if(id===inverse){
        await options.last().tap();assert.equal(await feedback.getAttribute('data-result'),'correct');
        assert.equal(await options.last().getAttribute('aria-pressed'),'true');
        assert.equal(await app.locator('form [data-result]').count(),1);
        await inspect('correct');
        if(width===360)await shot('correct-'+zoom,app);
      }
    }
  }
  if(id===inverse){
    await help.last().click();
    await p.locator('.concept-nav-top .next').click();
    await p.locator('.study-tools:not([data-topic="'+id+'"]) .study-tabs').waitFor();
    assert.equal(await app.locator('[aria-expanded=true]').count(),0);
    await p.goBack();await p.locator('.study-tools[data-topic="'+id+'"]').waitFor();
    assert.equal(await app.locator('[aria-expanded=true]').count(),0);
    await p.goto(target('complex-lab-2',lang));await p.locator('.study-tabs button').last().press('Enter');
    const inputs=p.locator('.study-factors input'),result=p.locator('.study-product annotation');
    await inputs.first().waitFor();
    const values=()=>inputs.evaluateAll(ns=>ns.map(n=>+n.value));
    assert.deepEqual(await values(),[2,3,1,-1]);
    await inputs.first().press('Home');await inputs.last().press('End');
    assert.deepEqual(await values(),[-5,3,1,5]);
    assert.equal(await result.first().textContent(),'(-5+3i)(1+5i)=-20-22i');
    await shot('changed',p.locator('.study-factors'));
    await p.locator('.study-factors button').tap();
    assert.deepEqual(await values(),[2,3,1,-1]);
    assert.equal(await result.first().textContent(),'(2+3i)(1-i)=5+i');
    await shot('reset',p.locator('.study-factors'));
  }
  if(id==='g10-ch3-discriminant'){
    for(let i=0;i<2;i++){
      const title=p.locator('.study-title .sp2-concept-heading');
      const previous=await title.innerText();
      await p.locator('[data-top-next]:visible').click();
      await p.locator('.study-title .study-section').waitFor();
      assert.equal(await p.locator('.study-title').count(),1);
      assert.equal(await p.locator('.study-position').count(),1);
      assert.notEqual(await title.innerText(),previous);
    }
  }
  await p.close();
}
(async()=>{
  const b=await chromium.launch({args:['--disable-features=OverlayScrollbar'],ignoreDefaultArgs:['--hide-scrollbars']});
  try{
    for(const id of [inverse,'types','g10-ch3-discriminant'])for(const lang of ['en','ta']){
      try{await run(b,id,lang);console.log('PASS',id,lang)}catch(e){errors.push([id,lang,e.message]);console.error(e.stack.slice(0,480))}
    }
  }finally{
    await b.close();
    if(dir)fs.writeFileSync(dir+'/controls.json',JSON.stringify({results,errors}));
    console.log(results.length,'states',errors.length,'failures');
    if(errors.length)process.exitCode=1;
  }
})();
