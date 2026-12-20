'use strict';
const {viewportHeight} = require('../../tools/mobile-viewports.cjs');

const assert = require('node:assert/strict');
const { chromium, webkit } = require('playwright');
const { server, launchOptions } = require('./dashboard_test_support.cjs');
const { readVisuals } = require('./test_g10_socrates_visuals.cjs');
const { readSocrates } = require('./test_g10_socrates.cjs');

const pilot = [
  'c10-1-example-1-18', 'c10-1-1-4-q2', 'c10-2-example-2-7', 'c10-3-ex3-16-q1-i',
  'c10-4-ex4-2-q12', 'c10-4-ex4-4-q8', 'c10-5-ex5-4-q8', 'c10-6-ex6-5-q13',
  'c10-7-unit-q4', 'c10-8-ex8-3-q2', 'c10-1-example-1-5', 'c10-1-example-1-1', 'c10-4-ex4-2-q8-i'
];
const route = (base,id) => `${base}/index.html?class=10&question=${id}`;

async function inspect(page, row, data, width, checkModal, svgAssets) {
  return page.evaluate(async ({row,data,width,checkModal}) => {
    const wait = () => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    const doc = document;
    const list = doc.querySelector('#stepsList');
    const result = { errors:[], assets:[] };
    const check = (truth,message) => { if(!truth) result.errors.push(message); };
    const firstPrompt = doc.querySelector('#questionText').innerHTML;
    check(new URL(location.href).searchParams.get('question')===row.id,'route identity');
    check(!!doc.querySelector('#lessonCard:not([hidden])'),'active lesson');
    if (!data) {
      // Unmarked source diagnostics use the same mode control, with no
      // suggested allocation, extra figures or fabricated stages.
      check(doc.querySelectorAll('.vp-toggle button').length===2,'unmarked mode controls');
      check(doc.querySelectorAll('.vp-total:not([hidden]),.vp-mark,.g10-solution-figure').length===0,'unmarked source diagnostic');
      const source=window.TRIGGLE_CLASSES[10].items.find(item=>item.id===row.id);
      check(list.querySelectorAll('[data-source-step]').length===source.steps.length,'all unmarked source steps');
      return result;
    }
    for (const lang of ['en','ta']) {
      const langButton=doc.querySelector(lang==='ta'?'#langTa':'#langEn');
      langButton.click();
      check(doc.documentElement.lang===lang,'language '+lang);
      const choices=[...doc.querySelectorAll('.triggle-mcq-btn')];
      if (choices.length) {
        const item=window.TRIGGLE_CLASSES[10].items.find(item=>item.id===row.id);
        choices[item.correctIndex].click();
        check(!!doc.querySelector('.triggle-mcq-feedback.is-correct'),'correct MCQ choice remains active');
      }
      const prompt = doc.querySelector('#questionText').innerHTML;
      if (row.classification==='V1') check(!!doc.querySelector('#inlineFigure:not([hidden]) :is(svg,img)'),lang+' existing question figure');
      const answerContent = element => element && [element.textContent,
        [...element.querySelectorAll('math')].map(math=>math.outerHTML)];
      const answer = answerContent(doc.querySelector('#answerText'));
      for(const mode of ['exam','detailed']){
        const label = lang+' '+mode+' '+width+'px ';
        const button = doc.querySelector(`.vp-toggle button[data-mode="${mode}"]`);
        if(!button){check(false,label+'mode control missing');continue;}
        button.click();
        const placement = row[mode];
        const figures = [...list.querySelectorAll('.g10-solution-figure')];
        check(button.getAttribute('aria-pressed')==='true',label+'active mode');
        check(figures.length===Number(!!placement),label+'figure count '+figures.length);
        check(list.querySelectorAll('.vp-stage[data-solution-step]').length===data.stages.length,label+'same solution stages');
        if (mode==='exam') {
          check(JSON.stringify([...list.querySelectorAll('.vp-mark')].map(el=>+el.dataset.marks))===
            JSON.stringify(data.stages.map(stage=>stage.marks)),label+'unchanged marks');
        } else check(list.querySelectorAll('.vp-mark').length===0,label+'marks absent in Detailed Mode');
        check(doc.querySelector('#questionText').innerHTML===prompt,label+'unchanged question');
        check(JSON.stringify(answerContent(list.querySelector('.final-answer-value')))===JSON.stringify(answer),
          label+'unchanged final answer');
        if (!placement||figures.length!==1)continue;
        const figure=figures[0];
        const stage=figure.closest('.vp-stage');
        check(typeof placement==='number'?+stage.dataset.solutionStep===placement:stage.dataset.solutionStage===placement,label+'stage placement');
        check(figure.dataset.figureRef===row.asset.key,label+'figure identity');
        check(!figure.hidden&&!figure.dataset.figureError,label+'figure visible');
        const graphic=figure.querySelector('.g10-solution-graphic');
        const caption=figure.querySelector('figcaption span').textContent;
        check(lang==='ta'?/\p{Script=Tamil}/u.test(caption):/[A-Za-z]{3}/.test(caption),label+'localized caption');
        const pictures=[...graphic.querySelectorAll('svg:not(a svg),img,canvas')];
        check(pictures.length>0,label+'rendered figure content');
        if(row.asset.views)check(pictures.length===row.asset.views.length&&pictures.every((picture,index)=>
          decodeURIComponent(new URL(picture.src).hash)==='#svgView(viewBox('+row.asset.views[index].join(',')+'))'),label+'all six tree branches');
        await doc.fonts.ready;
        for (const picture of pictures.filter(picture=>picture.tagName==='IMG')) {
          try{await picture.decode();}catch{check(false,label+'load failed '+picture.src);}
        }
        await wait();
        for (const picture of pictures) {
          const box=picture.getBoundingClientRect();
          check(box.left>=-1&&box.right<=innerWidth+1&&box.width>0&&box.height>0,label+'figure fits the viewport');
          if (picture.tagName==='IMG') {
            check(!!picture.alt,label+'image alternative text');
            const file = new URL(picture.src);
            file.hash='';
            if(file.pathname.endsWith('.svg')) result.assets.push(file.href);
          } else if (picture.localName==='svg') {
            const view=picture.viewBox.baseVal;
            check(view.width>0&&view.height>0&&!/\b(?:NaN|Infinity|undefined)\b/.test(picture.outerHTML),label+'finite SVG');
            check(!!(picture.getAttribute('aria-label')||picture.querySelector('title')?.textContent||
              picture.closest('[aria-label]')?.getAttribute('aria-label')),label+'SVG description');
            if(picture.matches('.diagramguard-coordinate')){
              check(picture.hasAttribute('data-dg-ready'),label+'coordinate plot rendered');
              const {issues}=window.TriggleDiagramGuard.audit(picture,{discover:true});
              check(!issues.length,label+'coordinate labels and plot geometry '+JSON.stringify(issues));
            }
            const texts=[...picture.querySelectorAll('text')].filter(text=>text.getBoundingClientRect().width>0);
            for(const t of texts){
              const b=t.getBoundingClientRect();
              check(b.left>=box.left-2&&b.right<=box.right+2&&b.top>=box.top-2&&b.bottom<=box.bottom+2,
                label+'clipped label '+t.textContent);
            }
            if(row.asset.type==='new'){
              for(let i=0;i<texts.length;i++)for(let j=i+1;j<texts.length;j++){
                const a=texts[i].getBoundingClientRect(),b=texts[j].getBoundingClientRect();
                check(Math.min(a.right,b.right)-Math.max(a.left,b.left)<=1 ||
                  Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top)<=1,label+'overlapping labels '+texts[i].textContent+' / '+texts[j].textContent);
              }
            }
          }
        }
        check(doc.documentElement.scrollWidth<=innerWidth+1,label+'page overflow');
        if (checkModal) {
          const expand=figure.querySelector('button');
          expand.focus();
          expand.click();
          const dialog=doc.querySelector('#figureDialog');
          check(dialog.open&&!!dialog.querySelector('#diagramContent :is(img,svg,canvas)'),label+'fullscreen visual');
          const expectedImages=[...new Set([...graphic.querySelectorAll('img')].map(img=>img.src.split('#')[0]))];
          const expandedImages=[...dialog.querySelectorAll('#diagramContent img')].map(img=>img.src);
          check(JSON.stringify(expandedImages)===JSON.stringify(expectedImages),label+'fullscreen shows the same asset');
          dialog.querySelector('#closeDiagram').click();
          await new Promise(resolve=>setTimeout(resolve,0));
          check(!dialog.open&&doc.activeElement===expand,label+'fullscreen focus returns');
        }
      }
    }
    check(!!firstPrompt,'question available');
    return result;
  },{row,data,width,checkModal}).then(result=>{
    for(const asset of result.assets) svgAssets.add(asset);
    return result.errors;
  });
}

async function auditAssets(page, urls) {
  return page.evaluate(async files => {
    const failures=[];
    for(const file of files){
      const response=await fetch(file);
      if(!response.ok){failures.push(file+' HTTP '+response.status);continue;}
      const svg=new DOMParser().parseFromString(await response.text(),'image/svg+xml').documentElement;
      if(svg.localName!=='svg'||!svg.getAttribute('viewBox')||/\b(?:NaN|Infinity|undefined)\b/.test(svg.outerHTML)){
        failures.push(file+' malformed viewBox or coordinates');
      }
    }
    return failures;
  },[...urls]);
}

async function sweep(browser,target,base,visuals,overlays,{full,chapter,models,live}) {
  const failures=[];
  const urls=new Set();
  const widths=full||live?[390]:[360,390,412];
  for(const width of widths){
    const rows=(full||models)?[...visuals.values()].filter(row=>(row.chapter===chapter||!chapter)&&row.detailed&&
      (!models||row.asset.type==='new')):pilot.map(id=>visuals.get(id));
    for(let start=0;start<rows.length;start+=40){
      const context=await browser.newContext({viewport:{width,height:viewportHeight(width)},isMobile:true,hasTouch:true,serviceWorkers:'block'});
      const page=await context.newPage();
      page.on('pageerror',e=>failures.push(e.message));
      try {
        await page.goto(route(base,rows[start].id),{waitUntil:'domcontentloaded'});
        await page.locator('#lessonCard:not([hidden])').waitFor();
        for(const row of rows.slice(start,start+40)){
          if(live) {
            await page.goto(route(base,row.id),{waitUntil:'domcontentloaded'});
            await page.locator('#lessonCard:not([hidden])').waitFor();
          } else {
            await page.evaluate(id=>{
              history.replaceState(null,'','?class=10&question='+id);
              dispatchEvent(new PopStateEvent('popstate'));
            },row.id);
          }
          const errors=await inspect(page,row,overlays.get(row.id),width,!full,urls);
          if (errors.length){
            for(const error of errors) {
              const finding=row.id+' '+error;
              failures.push(finding);
              console.error(finding);
            }
          }
        }
        if(start+40>=rows.length) failures.push(...await auditAssets(page,urls));
        if(full) console.log(`Checked ${Math.min(start+40,rows.length)} of ${rows.length} inline visual routes.`);
      } finally { await context.close(); }
    }
    console.log(`Checked ${target.name()} ${width}px: ${rows.length} routes in both languages and applicable modes.`);
  }
  assert.deepEqual(failures,[]);
}

async function verifyNavigation(browser,base) {
  const context=await browser.newContext({viewport:{width:390,height:844}});
  try {
    const page=await context.newPage();
    const first='c10-3-ex3-16-q1-i';
    await page.goto(route(base,first));
    const current=page.locator('#stepsList .g10-solution-figure');
    assert.equal(await current.getAttribute('data-figure-ref'),first);
    await page.locator('#next').click();
    assert.equal(await current.getAttribute('data-figure-ref'),'c10-3-ex3-16-q1-ii');
    await page.goBack();
    assert.equal(await current.getAttribute('data-figure-ref'),first);
    await page.evaluate(async()=>{await navigator.serviceWorker.ready;});
    await page.waitForFunction(()=>navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();
    await page.locator('.vp-toggle button[data-mode=detailed]').click();
    await page.locator('#langTa').click();
    assert.equal(await current.getAttribute('data-figure-ref'),first);
    assert(await current.isVisible());
    assert(await current.locator(':is(svg,img)').first().isVisible());
    await current.locator('button').click();
    assert(await page.locator('#figureDialog').isVisible());
    await page.keyboard.press('Escape');
    assert.equal(await page.locator('#figureDialog').isVisible(),false);
  } finally { await context.close(); }
}

async function main(){
  const visuals=readVisuals(), {overlays}=readSocrates();
  const full=process.argv.includes('--full');
  const models=process.argv.includes('--models');
  const live=Boolean(process.env.VISUAL_TEST_BASE);
  const chapter=Number(process.argv.find(arg=>arg.startsWith('--chapter='))?.split('=')[1]);
  const target=process.argv.includes('--webkit')?webkit:chromium;
  const app = process.env.VISUAL_TEST_BASE ? null : await server();
  const base = process.env.VISUAL_TEST_BASE || app.base;
  const browser=await target.launch(target===chromium?launchOptions():{headless:true});
  try {
    await sweep(browser,target,base,visuals,overlays,{full,chapter,models,live});
    if (!full&&!models&&target===chromium&&!process.argv.includes('--online-only')) await verifyNavigation(browser,base);
    console.log('PASS Grade 10 SOCRATES visual integration '+target.name());
  }finally{await browser.close();await app?.close();}
}

if(require.main===module) main().catch(error=>{console.error(error);process.exitCode=1;});
