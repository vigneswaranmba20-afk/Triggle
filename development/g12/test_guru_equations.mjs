import assert from 'node:assert/strict';
import {pathToFileURL} from 'node:url';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);

const methods={'1':1,'2-i':2,'2-ii':2,'2-iii':2,'3-i':2,'3-ii':2,'3-iii':2,'4':2,'5':1,'6':3,'7':1,'8':1,'9':3,'10':2};
export async function checkEquations(page,base,lang){
  const width=page.viewportSize().width;
  const check=async key=>{
    await page.evaluate(async()=>{await document.fonts.ready;await new Promise(requestAnimationFrame);});
    const result=await page.evaluate(()=>({
      overflow:document.documentElement.scrollWidth>innerWidth+1,
      errors:document.querySelectorAll('.katex-error,.math-fallback').length,
      clipped:[...document.querySelectorAll('.formula')].filter(n=>n.offsetWidth&&n.scrollWidth>n.clientWidth+2&&
        (getComputedStyle(n).overflowX!=='auto'||n.tabIndex!==0)).length
    }));
    assert.deepEqual(result,{overflow:false,errors:0,clipped:0},JSON.stringify({lang,width,key,result}));
  };
  await page.goto(base+'?lang='+lang+'#home');
  await page.locator('a[href="#chapter-3"]').first().click();
  await page.locator('a[href="#ex-3.1"]').first().click();
  await page.locator('[data-note="number"]').waitFor();
  for(const [note,expected] of Object.entries({radicals:'T=4',number:'109x',vieta:'\\sum\\nolimits_4',multiplicity:'P(r)',structure:'P(-1)',rational:'\\mid'})){
    const d=page.locator('[data-note="'+note+'"]');
    await d.locator('summary').click();
    await d.locator('annotation').first().waitFor({state:'attached'});
    assert((await d.locator('annotation').allTextContents()).join('|').includes(expected),note);
    await check(note);
    await d.locator('summary').click();
  }
  const routes=await page.locator('.exercise-grid a').evaluateAll(links=>links.map(a=>a.hash));
  assert.equal(routes.length,14);
  for(const route of routes){
    const key=route.split('-q')[1];
    await page.locator('.exercise-grid a[href="'+route+'"]').click();
    await page.locator('.vp-toggle [data-mode="detailed"]').click();
    const panel=page.locator('.vp-panel[data-mode="detailed"]');
    await panel.waitFor();
    assert.equal(await page.locator('.guru-tabs button').count(),methods[key]>1?methods[key]:0,key);
    for(let i=0;i<methods[key];i++){
      if(i)await page.locator('#method-'+i).click();
      assert.equal(await panel.locator('.answer:visible').count(),1,key);
      const tex=(await panel.locator('annotation').allTextContents()).join('|');
      assert(tex.length&&!/S_[1-4]/.test(tex),key);
      if(i===1&&['4','6'].includes(key)){
        const cells=await panel.locator('tr:last-child td').allTextContents();
        assert.deepEqual(cells,key==='4'?['3','−10','3','0']:['1','−10','24','0']);
      }
      if(key==='6'&&i===2)assert(tex.includes('\\sum\\nolimits_3=-24')&&tex.includes('6:4=3:2'));
      if(key==='1'||key==='10'){
        const label=await panel.locator('.guru-model svg').first().getAttribute('aria-label');
        assert(label.includes(key==='1'?'x + 3':i?'12 − y':'12 − x'));
      }
      await check(key+'-'+i);
      if(key==='6'&&i===2){
        const selected=page.locator('#method-2[aria-selected="true"]');
        await selected.press('Home');
        await page.locator('#method-0[aria-selected="true"]').press('ArrowLeft');
        await selected.waitFor();
        await page.locator('#language').click();
        await selected.waitFor();
        await page.locator('#language').click();
        await selected.waitFor();
      }
    }
    await page.locator('.vp-toggle [data-mode="exam"]').click();
    await page.locator('.vp-panel[data-mode="exam"] .vp-mark').first().waitFor();
    await page.locator('.breadcrumb a[href="#ex-3.1"]').click();
  }
  // This same check runs inside the authorised live Teacher View session.
  for(const [route,expected] of [
    ['ex3.2-q1','\\Delta=k(k-8)'],
    ['ex3.3-q4','R=k-2'],
    ['ex3.3-q6-ii','8+(-7)=1'],
    ['ex3.4-q2','(4,4)=4(1,1)'],
    ['ex3.5-q6','t^2-12t+32=0'],
    ['ex3.5-q7','Q(x)=2x^2+5x+2'],
    ['ex3.6-q1','p=4-2n'],
    ['ex3.6-q2','\\Delta=-39'],
    ['example-3.7','\\Delta=16(p-2)(p+1)'],
    ['example-3.24','(6x-1)(x-2)=6x^2-13x+2']
  ]){
    const id='g12-ch3-'+route;
    await page.evaluate(key=>location.hash=key,id);
    const main=page.locator('main[data-route="'+id+'"]');
    await main.locator('.vp-toggle [data-mode="detailed"]').click();
    const panel=main.locator('.vp-panel[data-mode="detailed"]');
    await panel.waitFor();
    assert((await panel.locator('annotation').allTextContents()).includes(expected),route);
    if(route.startsWith('ex3.')){
      assert.equal(await main.locator('.exercise-identity').innerText(),(lang==='en'?'Exercise ':'பயிற்சி ')+route.slice(2,5));
    }else assert.equal(await main.locator('.exercise-identity').count(),0);
    if(route==='ex3.2-q1')assert.equal(await panel.locator('.sign-chart tbody tr:visible').count(),5);
    if(route==='ex3.5-q6'){
      const rows=panel.locator('.working-pair');
      assert.equal(await rows.count(),3);
      assert(await rows.evaluateAll(items=>items.every(row=>{
        const [main,note]=row.children;
        return parseInt(getComputedStyle(note).borderInlineStartWidth)>0 &&
          note.getBoundingClientRect().left>=main.getBoundingClientRect().right-1;
      })));
    }
    if(route==='ex3.5-q7')assert.equal(await panel.locator('.synthetic:visible').count(),2);
    if(route==='ex3.6-q1')assert.deepEqual(await panel.locator('.sign-run').evaluateAll(runs=>
      runs.map(row=>row.querySelectorAll('.changed-sign').length)),[4,3]);
    if(route==='ex3.6-q2')await panel.locator('.question-figure img').waitFor();
    if(route==='example-3.7')assert.equal(await panel.locator('.critical-point:not(.included)').count(),2);
    if(route==='ex3.3-q4'){
      assert.equal(await panel.locator('.synthetic tr:last-child td:last-child').innerText(),'k−2');
      await main.locator('#method-1').click();
      assert((await panel.locator('annotation').allTextContents()).includes('\\beta\\gamma=-\\dfrac12'));
    }
    if(route==='ex3.3-q6-ii')assert((await main.locator('.question-heading h1').innerText()).includes('6(ii)'));
    await check(route);
    await main.locator('.vp-toggle [data-mode="exam"]').click();
  }
  console.log('PASS Exercise 3.2–3.4 and Example 3.24',lang,width,new URL(base).hostname);
  console.log('PASS Exercise 3.1, 14 routes, all methods and review supplements',lang,width,new URL(base).hostname);
}

if(process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href){
  const {server}=require('../../site/tools/dashboard_test_support.cjs');
  const host=await server(process.argv[2]);
  const browser=await require('playwright')[process.argv[3]||'chromium'].launch();
  const errors=[];
  try{
    const page=await browser.newPage({hasTouch:true});
    page.setDefaultTimeout(7000);
    page.on('pageerror',e=>{console.error(e.message);errors.push(e.message);});
    page.on('response',r=>{if(r.status()>=400)errors.push(r.url());});
    await page.goto(host.base+'/?lang=en#home');
    await page.locator('.chapter-hub-card').first().waitFor();
    const cases=[
      ['a=b=c','\\begin{gathered}a=b\\\\=c\\end{gathered}'],
      ['X\\sim B(n,p),\\qquad f(x)=q','\\begin{gathered}X\\sim B(n,p),\\qquad\\\\ f(x)=q\\end{gathered}'],
      ['\\boxed{A=B=2}','\\boxed{\\begin{gathered}A=B\\\\=2\\end{gathered}}'],
      ['x=1\\text{ or }x=2','\\begin{gathered}x=1\\text{ or }\\\\x=2\\end{gathered}'],
      ['x=1\\text{ அல்லது }x=2','\\begin{gathered}x=1\\text{ அல்லது }\\\\x=2\\end{gathered}'],
      ['P(X=1)=1/2'],['(x=1,y=2)'],['\\begin{matrix}x=1&y=2\\end{matrix}'],
      ['\\sum_{i=1}^n i=n(n+1)/2'],['\\text{a=b}=c']
    ];
    for(const [input,expected=input] of cases){
      const layout=await page.evaluate(tex=>workingRows(workingRows(tex)),input);
      assert.equal(layout,expected);
    }
    for(const width of process.argv.slice(4).map(Number)){
      await page.setViewportSize({width,height:802});
      for(const lang of ['en','ta'])await checkEquations(page,host.base+'/',lang);
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close();await host.close();}
}
