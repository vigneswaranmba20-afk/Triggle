// Run against the unsealed local Teacher View. No passwords or live storage.
import {createRequire} from 'node:module';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {join} from 'node:path';
const require=createRequire(import.meta.url);
const [dir,engine='chromium',evidence,...sizes]=process.argv.slice(2);
const {server}=require('../../site/tools/dashboard_test_support.cjs');
const rows=JSON.parse(readFileSync(join(dir,'questions.json')));
const reviewed=rows.filter(q=>q.chapter===3&&q.guruMethods&&q.exercise!=='3.1');
const controls=['g12-ch1-ex1.1-q1-i','g12-ch2-ex2.6-q1','g12-ch3-ex3.1-q4',
  'g12-ch3-example-3.1','g12-ch3-example-3.2','g12-ch3-example-3.6'];
const targets=[...controls.map(id=>rows.find(q=>q.id===id)),...reviewed];
assert.equal(reviewed.filter(q=>['3.2','3.3','3.4'].includes(q.exercise)).length,16);
const browser=await require('playwright')[engine].launch();
const host=await server(dir);
const failures=[];
try{
  for(const width of (sizes.length?sizes.map(Number):[360,390,412,1280])){
    const page=await browser.newPage({viewport:{width,height:({360:802,390:844,412:915})[width]||900},hasTouch:true});
    page.setDefaultTimeout(12000);
    page.on('pageerror',e=>failures.push(e.message));
    page.on('response',r=>{if(r.status()>=400)failures.push(r.url());});
    page.on('console',m=>{if(m.type()==='error')failures.push(m.text());});
    for(const lang of ['en','ta']){
      await page.goto(host.base+'/?lang='+lang+'#'+targets[0].id);
      await page.waitForSelector('.prompt');
      for(const q of targets){
        await page.evaluate(id=>location.hash=id,q.id);
        await page.waitForFunction(id=>document.querySelector('main').dataset.route===id,q.id);
        const heading=await page.locator('.question-heading').innerText();
        const example=q.kind==='textbook-example';
        const expected=(example?(lang==='en'?'Example ':'எடுத்துக்காட்டு '):(lang==='en'?'Exercise ':'பயிற்சி '))+(example?q.key:q.exercise);
        assert(heading.includes(expected),q.id+' '+heading);
        if(!example)assert(heading.includes(q.key.replace(/-(.+)$/, '($1)')),heading);
        const panel=page.locator('.vp-panel');
        for(const mode of ['exam','detailed']){
          await page.locator('.vp-toggle [data-mode="'+mode+'"]').evaluate(b=>b.click());
          assert.equal(await panel.getAttribute('data-mode'),mode);
          const methods=mode==='detailed'?q.guruMethods||[null]:[null];
          if(methods.length>1)assert.equal(await page.locator('.guru-tabs button').count(),methods.length,q.id);
          for(const [i,m] of methods.entries()){
            if(i)await page.locator('#method-'+i).click();
            const result=await page.evaluate(async()=>{
              await document.fonts.ready;
              await new Promise(requestAnimationFrame);
              const view=document.querySelector('.vp-panel');
              const visible=n=>n.offsetWidth>0&&n.getBoundingClientRect().right<=innerWidth+1;
              return {
                answers:[...document.querySelectorAll('.answer')].filter(visible).length,
                errors:document.querySelectorAll('.math-fallback,.katex-error').length,
                scrolls:[...view.querySelectorAll('.formula')].some(n=>n.offsetWidth&&n.scrollWidth>n.clientWidth+1),
                overflow:document.documentElement.scrollWidth>innerWidth+1,
                clipped:[...document.querySelectorAll('.formula, .synthetic, .sign-chart')].filter(n=>n.offsetWidth&&
                  (!visible(n)||(n.scrollWidth>n.clientWidth+2&&(getComputedStyle(n).overflowX!=='auto'||n.tabIndex!==0))))
                  .map(n=>n.querySelector('annotation')?.textContent||n.className),
                tables:[...view.querySelectorAll('.synthetic')].filter(visible).map(t=>[t.querySelector('th annotation').textContent,
                  ...[...t.rows].map(row=>[...row.cells].slice(1).map(c=>c.textContent.replace('−','-')))]),
                signs:[...view.querySelectorAll('.sign-chart tbody tr')].map(r=>[...r.cells].slice(1,4).map(c=>c.textContent).join('')),
                math:[...view.querySelectorAll('annotation')].map(n=>n.textContent).join('|'),
                stages:view.querySelectorAll('[data-solution-step]').length
              };
            });
            const key=[width,lang,q.id,mode,i].join(' ');
            if(result.errors||result.overflow||result.clipped.length||result.answers!==1)failures.push([key,{...result,math:undefined}]);
            if(example&&['3.1','3.2','3.6'].includes(q.key)&&mode==='exam'){
              assert(result.math.includes('\\sum\\nolimits_'),key);
              assert(!result.scrolls,key);
            }
            if(!m)continue;
            assert.equal(result.stages,m.steps.length,key);
            assert.deepEqual(result.tables,m.steps.filter(s=>s.division).map(({division:[c,a,p,r]})=>
              [String(c),a.map(String),['',...p.map(String)],r.map(String)]),key);
            if(m.steps.some(s=>s.chart))assert.deepEqual(result.signs,['−−+','0−0','+−−','+00','+++'],key);
            if(q.id.endsWith('3.3-q4')&&!i)assert(result.math.includes('R=k-2'),key);
            if(q.id.endsWith('3.3-q3')&&!i)assert(result.math.includes('(2)')&&result.math.includes('\\sum\\nolimits_1'),key);
            if(q.exercise==='3.4'||['3.23','3.24'].includes(q.key)){
              const math=m.steps.flatMap(s=>s.math);
              assert(math.findIndex(t=>t.startsWith('y='))>4&&math.filter(t=>t.startsWith('y=')).length>=3,key);
              assert(!result.math.includes('x-12'),key);
            }
            if(evidence!=='-'&&width===360&&i===0&&['ex3.2-q1','ex3.3-q4','ex3.4-q2','example-3.24'].includes(q.id.slice(8))){
              const node=page.locator('.sign-chart,.synthetic').first();
              if(await node.count())await node.evaluate(n=>n.scrollIntoView({block:'center'}));
              else await page.evaluate(()=>scrollTo(0,0));
              await page.screenshot({path:join(evidence,engine+'-'+lang+'-'+q.id+'.png')});
            }
          }
        }
      }
      console.log('Checked',targets.length,'routes',lang,width,engine,'failures',failures.length);
    }
    await page.close();
  }
  assert.deepEqual(failures,[]);
}finally{await browser.close();await host.close();}
