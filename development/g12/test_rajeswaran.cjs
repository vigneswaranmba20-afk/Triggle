/** Run against the local curriculum-check build, never an uploaded QA tree. */
'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium, webkit } = require('playwright');
const katex = require('katex');

const [url, evidence, engine = 'chromium'] = process.argv.slice(2);
const ids = [
  'ex2.6-q2', ...['i','ii','iii','iv'].map(i=>'ex2.6-q3-'+i),
  ...['i','ii','iii'].map(i=>'ex2.6-q4-'+i), 'ex2.6-q5-i','ex2.6-q5-ii',
  'ex2.7-q1-iv','ex2.7-q2-ii','ex2.7-q3-i','ex2.7-q3-ii',
  'ex2.7-q4','ex2.7-q5-i','ex2.7-q5-ii','ex2.7-q6',
  ...[18,19,20,21,23,24,25,26,27].map(n=>'example-2.'+n)
].map(k=>'g12-ch2-'+k);

async function inspect({id, mode, method}) {
  const main = document.querySelector('main');
  const held = !!main.querySelector('.assessment-hold');
  if (held) {
    document.querySelector('#deep').open = mode==='detailed';
  } else {
    main.querySelector('.vp-toggle [data-mode="'+mode+'"]').click();
    if (method) main.querySelector('#method-1').click();
  }
  await document.fonts.ready;
  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
  const errors = [];
  const check = (ok, msg)=>{if (!ok) errors.push(msg);};
  check(main.dataset.route===id, 'route');
  check(held===id.endsWith('7-q3-ii'), 'hold');
  check(document.documentElement.scrollWidth<=innerWidth+1, 'page overflow');
  check(!main.querySelector('.katex-error,.math-fallback'), 'KaTeX error');
  const part = document.getElementById('part-'+id);
  const work = part || main.querySelector(held ? mode==='exam'?'.quick':'#deep' : '.vp-panel');
  const tex = [...work.querySelectorAll('annotation')].map(n=>n.textContent);
  check(tex.length>0,'no rendered steps');
  if (mode==='detailed') {
    const answer = work.querySelector('.answer');
    const next = answer?.nextElementSibling;
    check(answer?.offsetHeight>0 && work.querySelectorAll('.answer').length===1, 'answer');
    check((held?next:next?.querySelector('h3'))?.textContent===T('How it works','இது எவ்வாறு செயல்படுகிறது?'), 'rationale');
    check(!work.querySelector('.vp-mark'),'detailed marks');
  } else {
    check(main.querySelector('.answer')?.offsetHeight>0,'exam answer');
    if (!held) check(work.querySelector('.vp-mark'),'missing marks');
  }
  if (id.endsWith('7-q4')) {
    check(main.querySelectorAll('.guru-tabs button').length===2,'tabs');
    check(tex.some(t=>method?t.includes('1+z=(1-z)e'):t.includes('1+\\dfrac{1+z}')), 'method');
  }
  for(const f of main.querySelectorAll('.formula,.formula-inline')){
    if(!f.offsetHeight) continue;
    const source=f.querySelector('annotation')?.textContent;
    const glyphs=f.querySelector('.katex-html');
    check(glyphs && f.querySelector('math') && parseFloat(getComputedStyle(glyphs).fontSize)>=13, 'glyphs '+source);
    if(f.clientWidth && f.scrollWidth>f.clientWidth+1) check(f.tabIndex===0 && f.ariaLabel && getComputedStyle(f).overflowX==='auto','clipped '+source);
    if(f.matches('.formula')) check(f.scrollHeight<=f.clientHeight+1,'vertical '+source);
  }
  return {errors,tex};
}

async function openRoute(page, id) {
  await page.evaluate(id=>location.hash=id,id);
  await page.waitForSelector('main[data-route="'+id+'"]');
}

async function checkNavigation(page, lang) {
  for (const [exercise,count] of [['2.6',5], ['2.7',6]]) {
    await openRoute(page,'ex-'+exercise);
    const links=page.locator('.exercise-grid a');
    assert.equal(await links.count(),count);
    const keys=await links.evaluateAll(nodes=>nodes.map(n=>n.hash.split('-q').pop()));
    assert.deepEqual(keys,exercise==='2.6'?['1','2','3-i','4-i','5-i']:['1-i','2-i','3-i','4','5-i','6']);
  }
  for (const [number,labels] of [[1,['i','ii','iii','iv']],[2,['i','ii']],[3,['i','ii']]]) {
    const parent='g12-ch2-ex2.7-q'+number+'-';
    await page.locator('.exercise-grid a[href="#'+parent+'i"]').tap();
    const choices=page.locator('.case-links a');
    await choices.first().waitFor();
    assert.deepEqual(await choices.evaluateAll(nodes=>nodes.map(n=>n.hash.slice(1))),labels.map(x=>parent+x));
    await choices.last().tap();
    await page.waitForSelector('main[data-route="'+parent+labels.at(-1)+'"]');
    assert.equal(await choices.last().getAttribute('aria-current'),'location');
    assert.equal(await page.locator('.question-position').textContent(),number+' / 6');
    if(number===3) assert.equal(await page.locator('.assessment-hold').count(),1);
    await openRoute(page,'ex-2.7');
  }
  await page.locator('.exercise-grid a[href="#g12-ch2-ex2.7-q4"]').tap();
  await page.locator('.vp-toggle [data-mode=detailed]').tap();
  await page.locator('#method-1').tap();
  for(const langCode of [lang==='en'?'ta':'en',lang]){
    await page.locator('#language').tap();
    assert.equal(await page.getAttribute('html','lang'),langCode);
    assert.equal(await page.getAttribute('#method-1','aria-selected'),'true');
    assert.equal(await page.locator('.vp-panel .answer').count(),1);
  }
}

async function run(){
  fs.mkdirSync(evidence,{recursive:true});
  const browser = await ({chromium,webkit})[engine].launch();
  const failures=[], results=[];
  try {
    for (const [width,height] of [[360,802],[390,844],[412,915]]) {
      const page=await browser.newPage({viewport:{width,height},hasTouch:true,isMobile:true,reducedMotion:'reduce',serviceWorkers:'block'});
      page.on('pageerror',e=>failures.push(e.message));
      await page.goto(url+'?lang=en#chapter-2');
      await page.waitForSelector('main[data-route="chapter-2"]');
      const questions=await page.evaluate(()=>questions.filter(q=>q.sharedWorking));
      assert.deepEqual(questions.map(q=>q.id).sort(), [...ids].sort());
      for (const q of questions) {
        for (const source of [q,q.alternativeMethod].filter(Boolean)) {
          for (const [i,step] of (source.examSteps||[]).entries()) {
            const detailed = source.derivations[i+1].flatMap(b=>b.math);
            assert.deepEqual(detailed.slice(-step.math.length),step.math);
            for (const t of detailed) katex.renderToString(t,{strict:'error',throwOnError:true});
          }
        }
      }
      const english = new Map();
      for (const lang of ['en','ta']) {
        if (lang==='ta') await page.click('#language');
        assert.equal(await page.getAttribute('html','lang'),lang);
        await checkNavigation(page,lang);
        for (const id of ids) {
          await openRoute(page,id);
          for (const method of id.endsWith('7-q4')?[0,1]:[0]) {
            for (const mode of ['exam','detailed']) {
              const key=[id,method,mode].join('-');
              const {errors,tex}=await page.evaluate(inspect,{id,method,mode});
              if (lang==='en') english.set(key,tex);
              else if (JSON.stringify(english.get(key))!==JSON.stringify(tex)) errors.push('equation parity');
              const label=[width,height,lang,key].join('-');
              if(errors.length) { failures.push([label,errors]); console.log(label,errors); }
              results.push({label,errors,equations:tex.length});
              if(width===360 && /7-q4$|7-q1-iv$|6-q5-i$|example-2.27$/.test(id) && mode==='detailed')
                await page.screenshot({path:path.join(evidence,engine+'-'+label+'.png'),fullPage:true});
            }
          }
        }
      }
      console.log(engine,width,height,results.length,'views',failures.length,'failures');
      await page.close();
    }
  } finally { await browser.close(); }
  fs.writeFileSync(path.join(evidence,engine+'.json'),JSON.stringify(results,null,2));
  assert.equal(failures.length,0, JSON.stringify(failures.slice(0,2)));
}
run().catch(error=>{console.error(error);process.exitCode=1;});
