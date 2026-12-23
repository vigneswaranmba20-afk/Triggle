'use strict';
// node development/g12/gold/test_reference_study.cjs STAGE [chromium|webkit] [screenshots]
const assert = require('node:assert/strict');
const path = require('node:path');
const {server} = require('../../../site/tools/dashboard_test_support.cjs');
const [, , stage, engine='chromium', shots] = process.argv;

async function verify(page, route) {
  await page.evaluate(r => location.hash=r,route);
  await page.locator('main[data-route="'+route+'"] .reference-panel > summary').click();
  const box = page.locator('.reference-study');
  const state = () => box.evaluate(el => [
    ...Array.from(el.querySelectorAll('input'), i=>i.value),
    ...Array.from(el.querySelectorAll('annotation'), a=>a.textContent),
    el.querySelector('.study-plot svg')?.innerHTML
  ]);
  const initial = await state();
  const count = await box.evaluate(el => {
    const kind = el.dataset.studyKind;
    const inputs = [...el.querySelectorAll('input')];
    const set = (i,n) => {
      inputs[i].value=n;
      inputs[i].dispatchEvent(new Event('input',{bubbles:true}));
    };
    let checked = 0;
    const result = () => [...el.querySelectorAll('.study-result annotation')].map(a=>a.textContent);
    const expect = ok => {
      if (!ok) throw Error([kind,inputs.map(x=>x.value),result()].join(' '));
    };
    const position = (selector,x,y,unit=17) => {
      const point = el.querySelector(selector);
      expect(point && Math.abs(+point.getAttribute('cx')-150-x*unit)<1e-6 &&
        Math.abs(+point.getAttribute('cy')-96+y*unit)<1e-6);
    };
    const ring = (...args) => position('.ring',...args);
    for(let a=+inputs[0].min;a<=+inputs[0].max;a++) {
      set(0,a);
      for(let b=inputs[1]?+inputs[1].min:0;b<=(inputs[1]?+inputs[1].max:0);b++) {
        if(inputs[1]) set(1,b);
        checked++;
        if(kind.startsWith('eq-')) {
          const buttons = [...el.querySelectorAll('[aria-pressed]')];
          for(const choice of buttons.length ? buttons : [null]) {
            choice?.click();
            const svg=el.querySelector('.study-plot svg');
            expect(svg && !/NaN|Infinity|undefined/.test(svg.innerHTML));
            expect(result().length && !el.querySelector('.katex-error'));
            if(kind==='eq-polynomial') expect(result()[1].endsWith('='+ (a?3:b?1:0)));
            if(kind==='eq-geometry') expect(svg.querySelectorAll('.point').length===
              (Math.abs(b)>a?0:Math.abs(b)===a?1:2));
            if(kind==='eq-constraints') expect(svg.querySelectorAll('.point').length===
              (Math.abs(a)>2?0:Math.abs(a)===2?1:2));
            if(kind==='eq-complete') expect(svg.querySelectorAll('.accent').length===2*a);
            if(kind==='eq-rational') expect(result()[0].endsWith('=0')===(a===-b || 2*a===3*b));
          }
        } else if(kind==='turn') {
          const x=Math.round(Math.cos(a*Math.PI/2)), y=Math.round(Math.sin(a*Math.PI/2));
          ring(x,y,64);
          expect(result()[1].split('=').pop()===(x ? String(x) : y<0?'-i':'i'));
          expect(result()[0].endsWith('+'+(a-4*Math.floor(a/4))));
        } else if(kind==='conjugate') {
          position('.point',a,b);
          ring(a,-b);
          const t=(n,x='')=>n?(n>0?'+':'-')+(x && Math.abs(n)===1?'':Math.abs(n))+x:'';
          expect(result()[1]==='P(x)=x^2'+t(-2*a,'x')+t(a*a+b*b));
        } else if(kind==='signs') {
          const D=a*a-4*b;
          const rows=[...el.querySelectorAll('.variation-row')];
          expect(rows.length===2);
          rows.forEach((row,i)=>{
            const values=[1,i?-a:a,b].filter(Boolean);
            const count=values.slice(1).filter((v,j)=>v*values[j]<0).length;
            expect(row.querySelectorAll('.change').length===count);
            expect(row.querySelectorAll('.omitted').length===3-values.length);
            expect(row.querySelector('.possible').textContent.startsWith(count+' → '));
          });
          const dots=[...el.querySelectorAll('.ring')];
          expect(dots.length===(D<0?0:D===0?1:2));
          for(const dot of dots) {
            const x=(+dot.getAttribute('cx')-150)/17;
            expect(Math.abs(x*x+a*x+b)<1e-8 && +dot.getAttribute('cy')===96);
          }
        } else if(kind==='discriminant') {
          expect(result()[0].endsWith('D='+(-4*a)));
          expect(el.querySelectorAll('.ring').length===(a>0?0:a===0?1:2));
          if(a<=0) ring(-Math.sqrt(-a),0);
          expect(result()[1].endsWith('i')===(a>0));
        } else if(['factors','coefficients','shift'].includes(kind)) {
          const [r,s]=kind==='shift'?[a-1,a+2]:[-1,a];
          position('.point',r,0);
          ring(s,0);
          // Read the actual displayed coefficients and substitute both roots.
          const terms = result()[1].match(/^=x\^2(?:([+-]\d*)x)?([+-]\d+)?$/);
          expect(terms);
          const linear = {'+':1,'-':-1}[terms[1]] ?? Number(terms[1]||0);
          expect(linear===-r-s && Number(terms[2]||0)===r*s);
          if(kind!=='shift') expect(result()[0].endsWith('^2')===(a===-1));
        } else if(kind==='equal' || kind==='circle') {
          position('.point',a,b);
          const choices = el.querySelectorAll('button[aria-pressed]');
          expect(choices.length===3);
          [[2,1],[0,0],[-2,-1]].forEach(([x,y],i)=>{
            choices[i].click();
            expect(choices[i].getAttribute('aria-pressed')==='true');
            ring(x,y);
            if(kind==='equal') {
              expect(result()[1].endsWith(a===x && b===y ? 'z=w' : 'z\\ne w'));
            } else {
              for(let r=1;r<=3;r++) {
                set(2,r);
                const d=Math.hypot(a-x,b-y);
                const exact=Number.isInteger(d)?String(d):'\\sqrt{'+Math.round(d*d)+'}';
                expect(result()[1]==='|z-z_0|='+exact+(d===r?'=':d<r?'<':'>')+r);
                const circle=el.querySelector('circle.accent');
                expect(+circle.getAttribute('r')===17*r);
                position('circle.accent',x,y);
              }
            }
            expect(!el.querySelector('.katex-error'));
          });
        } else if (['inverse','axes','scale','laws','angles'].includes(kind)) {
          const choices = [...el.querySelectorAll('button[aria-pressed]')];
          const d = a*a+b*b;
          if(kind==='inverse' || kind==='axes') position('.point',a,b);
          if(kind==='inverse') {
            if(d) ring(a/d,-b/d);
            else expect(!el.querySelector('.ring') && result().length===1);
          } else if(kind==='axes') {
            ring(a,-b);
            expect(result()[1].includes('=z')===(b===0));
            expect(result()[1].includes('=-z')===(a===0));
          } else {
            expect(choices.length===(kind==='angles'?4:2));
            choices.forEach((choice,i)=>{
              choice.click();
              expect(choice.getAttribute('aria-pressed')==='true');
              if(kind==='laws') {
                const [x,y] = i ? [a-b,a+b] : [a+1,b+1];
                position('.point',x,y);
                ring(x,-y);
              } else if(kind==='scale') {
                if(!i) ring(a-b,a+b);
                else if(d) ring((a+b)/d,(a-b)/d);
                else expect(!el.querySelector('.ring') && result().length===1);
              } else {
                const t=a*Math.PI/6;
                const angle=b*[-t,-t,t,Math.PI/2-t][i];
                ring(Math.cos(angle),Math.sin(angle),64);
              }
              expect(!el.querySelector('.katex-error'));
            });
          }
        } else if(kind==='triangle') {
          ring(2+a,b);
          expect(result()[1].includes('=')===(Math.hypot(a+2,b)===2+Math.hypot(a,b)));
        } else {
          position('.point',a,b);
          if(kind==='reflect') ring(a,-b);
          if(kind==='length') {
            const exact = result()[1].split('=').pop();
            const n = exact.match(/\\sqrt\{(\d+)\}/);
            expect(Math.abs((n?Math.sqrt(+n[1]):Number(exact))-Math.hypot(a,b))<1e-8);
          }
          if(kind==='arithmetic') {
            const targets=[[a,b+1],[a,b-1],[-b,a],[b,-a]];
            el.querySelectorAll('button[aria-pressed]').forEach((button,i)=>{
              button.click();
              ring(...targets[i]);
            });
          }
        }
        expect(!el.querySelector('.katex-error'));
      }
    }
    return checked;
  });
  const toggle = box.locator('[aria-expanded]');
  await toggle.tap();
  assert.equal(await box.locator('.study-plot svg,.study-result annotation').count(),0);
  const predicted = await state();
  await page.locator('#language').click();
  assert.deepEqual(await state(),predicted);
  await toggle.tap();
  assert.equal(await box.locator('.study-plot svg').count(),1);
  await box.locator('input').first().press('Home');
  await box.locator('.zen-integer button').nth(1).tap();
  const changed = await state();
  await page.locator('#language').click();
  assert.deepEqual(await state(),changed);
  await box.locator('button').last().tap();
  assert.deepEqual(await state(),initial);
  return count;
}

(async()=>{
  const app=await server(stage);
  const browser=await require('playwright')[engine].launch();
  try {
    const page=await browser.newPage({viewport:{width:360,height:802},hasTouch:true,isMobile:true,serviceWorkers:'block'});
    const errors=[];
    page.setDefaultTimeout(7000);
    page.on('pageerror',err=>errors.push(err.message));
    await page.goto(app.base+'/site/g12-preview/?lang=en#chapter-2');
    await page.waitForSelector('.study-paths');
    const routes=await page.evaluate(()=>Object.keys(ReferenceStudy.routes));
    assert.equal(routes.length,48);
    let checked=0;
    for(const route of routes) checked+=await verify(page,route);
    console.log(engine,checked,'input combinations, prediction, EN/TA continuity and reset');
    for(const lang of ['en','ta']) {
      if(lang==='ta') await page.locator('#language').click();
      for(const route of routes) {
        await page.evaluate(r=>location.hash=r,route);
        const box=page.locator('main[data-route="'+route+'"] .reference-study');
        await box.waitFor();
        for(const [width,height,zoom=false] of [[360,802],[390,844],[412,915],[360,802,true]]) {
          await page.setViewportSize({width,height});
          const issues=await box.evaluate(async (el,zoom)=>{
            document.documentElement.style.fontSize=zoom?'200%':'100%';
            await document.fonts.ready;
            await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
            el.scrollIntoView({block:'center',behavior:'instant'});
            const rect=el.getBoundingClientRect();
            const bad=[];
            if(document.documentElement.scrollWidth>innerWidth+1) bad.push('width');
            if(!zoom && (rect.top<document.querySelector('body>header').offsetHeight-1 || rect.bottom>innerHeight+1)) bad.push('span');
            for(const f of el.querySelectorAll('.formula')) {
              if(f.scrollWidth>f.clientWidth+1 && (!zoom || f.tabIndex!==0)) bad.push('math');
            }
            return bad;
          },zoom);
          assert.deepEqual(issues,[],[lang,width,route,zoom,issues].join(' '));
          if(shots && !zoom) await page.screenshot({path:path.join(shots,[engine,lang,width,route.replaceAll('/','-')].join('-')+'.png')});
        }
        await page.evaluate(()=>document.documentElement.style.fontSize='100%');
      }
    }
    assert.deepEqual(errors,[]);
  } finally { await browser.close(); await app.close(); }
})().catch(e=>{console.error(e);process.exitCode=1;});
