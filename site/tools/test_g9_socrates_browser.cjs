'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');
const { chromium, webkit } = require('playwright');
const { server, launchOptions } = require('./dashboard_test_support.cjs');
const { build } = require('./build_g9_socrates.cjs');
const { buildStudentRelease } = require('./build_student_release.cjs');
const zenPresentation = require('./g9_ch1_zen_checks.cjs');

const site = path.resolve(__dirname,'..');
const {chapters,rows} = build();
const inventory = new Map(rows.map(row=>[row.id,row]));
const context = vm.createContext({window:{}});
vm.runInContext(fs.readFileSync(path.join(site,'data/g9-independent-practice.js'),'utf8'),context);
const pairs = Object.values(context.window.TriggleG9IndependentPractice);
const widths = [320,360,390,412];
const representative = [
  'g9-ch1-ex1.7-q1','c9-1-example-1-22','c9-2-example-2-3','c9-3-example-3-47','g9-ch4-ex4.6-q2','c9-5-example-5-3',
];
const tamil = /\p{Script=Tamil}/u;
const engine = process.argv.includes('--webkit') ? 'webkit' : 'chromium';
const flag = name => process.argv.find(arg=>arg.startsWith('--'+name+'='))?.split('=').slice(1).join('=');
const staged = flag('staged');
const live = flag('live');
const quick = process.argv.includes('--pilot');
const baseRoute = (base,id,lang='en',source) => {
  const url=new URL('index.html',base);
  url.search=new URLSearchParams({class:'9',question:id,lang});
  if(source) url.searchParams.set('practiceFrom',source);
  return url.href;
};

function verifyManifest() {
  const pages = source => Object.fromEntries(['en','ta'].map(lang =>
    [lang,(Array.isArray(source.pages[lang])?source.pages[lang]:[source.pages[lang]]).map(page=>page.pdf)]));
  assert(pairs.length>0&&pairs.length<=12);
  assert.equal(new Set(pairs.map(pair=>pair.chapter)).size,3);
  assert.equal(new Set(pairs.map(pair=>pair.target)).size,pairs.length);
  for(const pair of pairs) {
    assert.notEqual(pair.source,pair.target);
    assert.ok(pair.skill&&pair.fit&&['mcq','self'].includes(pair.response));
    assert(pair.hints.length>=1&&pair.hints.length<=3&&pair.hints.every(hint=>hint.en&&tamil.test(hint.ta)));
    for(const key of ['source','target']) {
      const row=inventory.get(pair[key]);
      assert.equal(row?.chapter,pair.chapter,pair[key]);
      assert.equal(row.status,'candidate',pair[key]);
      for(const lang of ['en','ta']) assert(pages(row.source)[lang].includes(pair.review[key][lang]),pair[key]+' '+lang);
    }
    assert.equal(inventory.get(pair.target).type==='mcq',pair.response==='mcq');
  }
}

async function checkRoute(page,id,data,width) {
  const lists = await page.evaluate(async ({data,width,id})=>{
    const read = key=>document.getElementById(key);
    const prompt=read('questionText');
    const list=read('stepsList');
    const mode=name=>document.querySelector('.vp-toggle [data-mode='+name+']');
    const results=[];
    for(const lang of ['en','ta']) {
      read(lang==='en'?'langEn':'langTa').click();
      const question = prompt.textContent;
      let answer;
      for(const name of ['exam','detailed']) {
        mode(name)?.click();
        if (data.visual[name]) await new Promise(requestAnimationFrame);
        const final = list.querySelector('.final-answer-value')?.textContent.trim();
        const art = list.querySelector('.g10-solution-figure');
        const graphic = art?.querySelector('svg,img,canvas,table');
        const expected = Boolean(data.visual[name]);
        results.push({
          lang,name,answer:final,
          mode:mode(name)?.getAttribute('aria-pressed')==='true',
          sameQuestion:question===prompt.textContent,
          sameAnswer:name==='exam'||answer===final,
          marks:[...list.querySelectorAll('.vp-mark')].map(mark=>Number(mark.dataset.marks)),
          total:list.dataset.total===undefined?null:Number(list.dataset.total),
          expected,figure:!!graphic&&graphic.getBoundingClientRect().width>0&&
            (!(graphic instanceof HTMLImageElement)||!graphic.complete||graphic.naturalWidth>0),
          fallbacks:list.querySelectorAll('.katex-error,.math-fallback').length,
          englishFallback:lang==='ta'&&!!list.querySelector('.step-reason[lang=en]'),
          overflow:document.documentElement.scrollWidth>width+1,
          solutionFigure:art?.closest('[data-solution-step],[data-solution-stage]')!=null,
          checkedConstruction:!id.startsWith('g9-ch4-ex4.6-')||!!graphic?.querySelector('circle[stroke="#256987"]'),
        });
        answer = final;
      }
    }
    return results;
  },{data,id,width});
  for(const check of lists) {
    const label = id+' '+width+' '+check.lang+' '+check.name;
    assert.ok(check.mode&&check.sameQuestion&&check.sameAnswer&&check.answer,label);
    const marks=data.stages.map(stage=>stage.marks).filter(Boolean);
    assert.deepEqual(check.marks,check.name==='exam'?marks:[],label);
    assert.equal(check.total,marks.length?marks.reduce((sum,n)=>sum+n,0):null,label);
    assert.equal(check.fallbacks,0,label+' formula rendering');
    assert.equal(check.englishFallback,false,label+' English working fallback');
    assert.equal(check.overflow,false,label+' page overflow');
    assert.equal(check.figure,check.expected,label+' inline figure');
    if(check.expected) {
      assert(check.solutionFigure,label+' placement');
      assert(check.checkedConstruction,label+' completed construction');
    }
  }
}

async function checkPairs(openPage,base) {
  for(const pair of pairs) for(const lang of ['en','ta']) {
    const label=pair.target+' '+lang;
    const page=await openPage();
    try {
      await page.goto(baseRoute(base,pair.target,lang),{waitUntil:'domcontentloaded'});
      await page.locator('.vp-toggle').waitFor();
      const prompt=await page.locator('#questionText').innerHTML();
      const answer=await page.locator('.final-answer-value').textContent();
      await page.goto(baseRoute(base,pair.source,lang),{waitUntil:'domcontentloaded'});
      await page.locator('.vp-toggle').waitFor();
      const launch=page.locator('#g10PracticeOpen');
      if(pair.chapter===1){
        assert.equal(await launch.isVisible(),false,label+' Zen pilot hides the similar-question launch');
        const href=await launch.getAttribute('href');
        assert(href,label+' preserved practice route');
        const route=new URL(href,page.url());
        assert.equal(route.searchParams.get('question'),pair.target,label);
        assert.equal(route.searchParams.get('practiceFrom'),pair.source,label);
        await page.goto(route.href,{waitUntil:'domcontentloaded'});
      }else{
        assert.equal(await launch.isVisible(),true,label+' non-pilot practice remains available');
        await launch.click();
      }
      await page.locator('#g10PracticePanel').waitFor();
      assert.equal(new URL(page.url()).searchParams.get('practiceFrom'),pair.source,label);
      if(pair.chapter===1) {
        // The pilot simplifies the normal reader. A preserved practice route
        // must still show the actual canonical stem and unchanged choices.
        const canonical=await page.evaluate(({id,lang})=>{
          const item=window.TRIGGLE_CLASSES[9].items.find(row=>row.id===id);
          const presentation=item.notationSource==='authored'?null:window.TriggleG9Math?.get(item);
          const questionMath=presentation?.questionMath||item.questionMath||
            window.TriggleChapter1Math?.getQuestion?.(item,lang);
          const render=value=>{
            const element=document.createElement('div');
            element.innerHTML=window.TriggleNotation.render(value);
            return element;
          };
          const stableHtml=element=>{
            const copy=element.cloneNode(true);
            // Responsive glyph reflow keeps the complete semantic MathML.
            // Compare that and its source TeX, independent of viewport layout.
            copy.querySelectorAll('.triggle-tex').forEach(formula=>{
              for(const attr of ['data-reflow','tabindex','role','aria-label'])formula.removeAttribute(attr);
              formula.querySelector('.katex-html')?.remove();
            });
            return copy.innerHTML;
          };
          const actual=document.getElementById('questionText').cloneNode(true);
          actual.querySelectorAll('.triggle-mcq-choices,.triggle-mcq-feedback').forEach(node=>node.remove());
          const expected=render(questionMath?.[lang]||item.q?.[lang]||questionMath?.en||item.q?.en);
          const choices=[...document.querySelectorAll('#questionText .triggle-mcq-btn')].map((button,index)=>{
            const value=item.choices[index]?.[lang]||item.choices[index]?.en||'';
            return {label:button.querySelector('b')?.textContent,
              actual:stableHtml(button.querySelector('span')),
              expected:stableHtml(render(window.TriggleStudy?.choiceBody?.(value,index)??value))};
          });
          return {actual:stableHtml(actual),expected:stableHtml(expected),choices,
            expectedChoices:item.choices?.length||0,
            formulaErrors:document.querySelectorAll('#questionText .katex-error,#questionText .math-fallback').length};
        },{id:pair.target,lang});
        assert.equal(canonical.actual,canonical.expected,label+' canonical practice stem');
        assert.equal(canonical.formulaErrors,0,label+' readable practice mathematics');
        assert.equal(canonical.choices.length,canonical.expectedChoices,label+' preserved choice count');
        canonical.choices.forEach((choice,index)=>{
          assert.equal(choice.label,'('+(index+1)+')',label+' choice order');
          assert.equal(choice.actual,choice.expected,label+' canonical choice '+(index+1));
        });
        assert.equal(await page.locator('#pilotOriginalQuestion').count(),0,label+' practice uses canonical presentation');
      } else assert.equal(await page.locator('#questionText').innerHTML(),prompt,label);
      assert(!await page.locator('#stepsRegion').isVisible(),label);
      assert.equal(await page.locator('#g10PracticeHints li').count(),0,label);
      assert.equal(await page.locator('#inlineFigure').isVisible(),Boolean(pair.givenFigure),label);
      if(pair.givenFigure) {
        await page.locator('#inlineFigureOpen').click();
        assert(!await page.locator('#diagramCompare').isVisible(),label);
        await page.keyboard.press('Escape');
        await page.waitForFunction(()=>document.activeElement?.id==='inlineFigureOpen');
      }
      for(const [index,hint] of pair.hints.entries()) {
        await page.locator('#g10PracticeHint').click();
        assert.equal(await page.locator('#g10PracticeHints li').nth(index).textContent(),hint[lang],label);
      }
      if(pair.response==='mcq') {
        const choices=page.locator('.triggle-mcq-btn');
        assert.equal(await choices.count(),4,label);
        assert.equal(await page.locator('.triggle-mcq-feedback').textContent(),'',label);
        await choices.nth(0).click();
        await page.locator('.triggle-mcq-feedback.is-wrong').waitFor();
        await choices.nth(1).click();
        await page.locator('.triggle-mcq-feedback.is-correct').waitFor();
      } else {
        assert.equal(await page.locator('#g10PracticeStatus').textContent(),'',label);
      }
      await page.locator('#quickSolutionAction').click();
      assert.equal(await page.locator('.final-answer-value').textContent(),answer,label);
      await page.locator(lang==='en'?'#langTa':'#langEn').click();
      assert.equal(await page.locator('#g10PracticeHints li').count(),pair.hints.length,label);
      assert(await page.locator('#stepsRegion').isVisible(),label);
      if(pair.response==='mcq') assert.equal(await page.locator('.triggle-mcq-btn').nth(1).getAttribute('aria-pressed'),'true',label);
      await page.reload({waitUntil:'domcontentloaded'});
      await page.locator('#g10PracticePanel').waitFor();
      assert(!await page.locator('#stepsRegion').isVisible(),label);
      assert.equal(await page.locator('#g10PracticeHints li').count(),0,label);
      await page.locator('#g10PracticeReturn').click();
      await page.waitForURL(url=>url.searchParams.get('question')===pair.source&&!url.searchParams.has('practiceFrom'));
      await page.goBack();
      await page.locator('#g10PracticePanel').waitFor();
    } catch(error) {
      throw new Error(label+': '+error.message,{cause:error});
    } finally { await page.close(); }
  }
}

async function offline(browser,base) {
  const pair=pairs.find(row=>row.givenFigure);
  const context=await browser.newContext({viewport:{width:390,height:844}});
  try {
    const page=await context.newPage();
    await page.goto(baseRoute(base,pair.target,'ta'),{waitUntil:'domcontentloaded'});
    await page.locator('html[data-offline-ready=true]').waitFor();
    await context.setOffline(true);
    await page.goto(baseRoute(base,pair.target,'ta',pair.source));
    await page.locator('#g10PracticePanel').waitFor();
    const diagram=page.locator('#inlineFigure img');
    await diagram.waitFor();
    assert(await diagram.evaluate(img=>img.complete&&img.naturalWidth>0));
    await page.locator('#quickSolutionAction').click();
    assert(await page.locator('.final-answer-value').isVisible());
    const absent=pairs.find(row=>row.chapter===4);
    await page.goto(baseRoute(base,absent.target,'ta',absent.source));
    await page.locator('#triggleUnavailable').waitFor();
  } finally { await context.close(); }
}

// The pilot acceptance checks are part of the existing audited browser task.
// Verify the new student contract in both languages without replacing any
// existing question, answer, figure, recall, or practice assertions.
async function checkZenPilot(openPage,base) {
  const page=await openPage();
  try {
    for(const width of [320,360,390,412]) {
      await page.setViewportSize({width,height:844});
      for(const lang of ['en','ta']) {
        const chapterRoute=section=>new URL('index.html?class=9&chapter=g9-ch1&lang='+lang+(section?'&section='+section:''),base).href;
        const fits=async label=>assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),label+' horizontal overflow');
        await page.goto(chapterRoute('examples'),{waitUntil:'domcontentloaded'});
        const cards=page.locator('.hub-example-grid > .hub-example-card');
        await cards.first().waitFor();
        assert.equal(await cards.count(),35,'all examples preserved');
        assert.equal(await cards.locator('.hub-example-icon svg').count(),35,'solved-problem vector icons');
        assert.equal(await cards.locator('.hub-example-difficulty').count(),35,'difficulty labels preserved');
        assert.equal(await page.locator('.hub-example-grid').evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),2,'two example columns on phones');
        assert.equal(await page.locator('.hub-example-card:visible').count(),12,'first page');
        await page.locator('.lesson-container').evaluate(node=>node.scrollTop=node.scrollHeight);
        await page.waitForFunction(()=>document.querySelector('.hub-example-card:nth-child(12)').getBoundingClientRect().bottom
          <=document.querySelector('.jade-pager').getBoundingClientRect().top);
        await page.locator('.jade-pages button').last().click();
        await page.waitForFunction(()=>document.querySelector('.lesson-container').scrollTop===0);
        assert(await cards.nth(12).isVisible(),'second page starts at example thirteen');
        assert(await page.locator('#homeBtn').isVisible(),'Home remains reachable');
        assert(await page.locator('.hub-back-menu').isVisible(),'chapter breadcrumb remains reachable');
        await fits('example index');
        await page.locator('.hub-back-menu').click();
        const conceptCard=page.locator('[data-hub-section="concepts"] strong');
        await conceptCard.waitFor();
        assert.equal(await conceptCard.textContent(),lang==='en'?'Visual Concepts':'காட்சிக் கருத்துகள்');
        assert.equal(await page.locator('.hub-revision-link .hub-section-icon svg').count(),1,'Sigma is a vector icon');
        await conceptCard.click();
        const links=page.locator('[data-nav] .sp2-nav-button');
        await links.first().waitFor();
        assert.equal(await links.count(),7);
        const title=await links.nth(1).locator('.sp2-nav-name').textContent();
        await links.nth(1).click();
        assert.equal(await page.locator('.sp2-concept-heading h4').textContent(),title,'index and concept titles agree');
        await fits('concept');
        await page.goto(baseRoute(base,'c9-1-example-1-1',lang),{waitUntil:'domcontentloaded'});
        await page.locator('#pilotOriginalQuestion summary').waitFor();
        await page.locator('#pilotOriginalQuestion summary').click();
        const original=await page.evaluate(lang=>{
          const item=window.TRIGGLE_CLASSES[9].items.find(q=>q.id==='c9-1-example-1-1');
          const presentation=item.notationSource==='authored'?null:window.TriggleG9Math?.get(item);
          const questionMath=presentation?.questionMath||item.questionMath||
            window.TriggleChapter1Math?.getQuestion?.(item,lang);
          const plain=value=>Array.isArray(value)?value.map(plain).join(''):
            value&&typeof value==='object'?value.fallback:String(value??'');
          const structured=questionMath?.[lang];
          const expected=document.createElement('div');
          expected.innerHTML=window.TriggleNotation.render(
            structured&&plain(structured)===item.q[lang]?structured:item.q[lang]);
          const actual=document.querySelector('#pilotOriginalQuestion>div');
          const stableHtml=element=>{
            const copy=element.cloneNode(true);
            copy.querySelectorAll('.triggle-tex').forEach(formula=>{
              for(const attr of ['data-reflow','tabindex','role','aria-label'])formula.removeAttribute(attr);
              formula.querySelector('.katex-html')?.remove();
            });
            return copy.innerHTML;
          };
          return {source:item.q[lang],preserved:actual.dataset.originalQuestion,
            actual:stableHtml(actual),expected:stableHtml(expected),
            readable:Boolean(actual.textContent.trim())&&!actual.querySelector('.katex-error,.math-fallback')};
        },lang);
        assert.equal(original.preserved,original.source,'original question exact source preserved');
        assert.equal(original.actual,original.expected,'original question renders canonical notation');
        assert(original.readable,'original question remains readable');
        const final=await page.locator('.final-answer-value').textContent();
        await page.locator('.vp-toggle [data-mode=detailed]').click();
        assert.equal(await page.locator('.final-answer-value').textContent(),final,'same mathematical answer in both modes');
        await page.locator('.vp-toggle [data-mode=exam]').click();
        await fits('question reader');
        await page.goto(new URL('revision/index.html?grade=9&chapter=1&lang='+lang,base).href,{waitUntil:'domcontentloaded'});
        await page.locator('article.paper').first().waitFor();
        assert.equal(await page.locator('article.paper').count(),7,'all revision topics retained');
        assert.equal(await page.locator('.modes').count(),0,'memory test removed');
        assert.equal(await page.locator('article.paper .actions').count(),0,'revision card actions removed');
        const bookmark=page.locator('article.paper .bookmark').first();
        const wasSaved=await bookmark.getAttribute('aria-pressed');
        await bookmark.click();
        assert.notEqual(await bookmark.getAttribute('aria-pressed'),wasSaved,'bookmarks remain functional');
        await bookmark.click();
        await fits('revision');
      }
    }
    await page.setViewportSize({width:390,height:844});
    await zenPresentation.checkBrowser(page,base,{width:390});
  }finally{await page.close();}
}

async function main() {
  verifyManifest();
  require("./g9_assessment_checks.cjs").validate(chapters,rows);
  zenPresentation.validate();
  let temporary, app, browser;
  const failures=[], tested=[];
  try {
    // WebKit exercises the same chapter-loaded package that students use.
    // The authoring page eagerly loads both full curriculum banks.
    if (engine==='webkit'&&!staged&&!live) {
      temporary=fs.mkdtempSync(path.join(os.tmpdir(),'triggle-g9-webkit-'));
      fs.cpSync(site,temporary,{recursive:true});
      buildStudentRelease(temporary);
    }
    app=live?null:await server(staged||temporary||site);
    const base=live||app.base+'/';
    // Deterministic local-release test: the staged package already contains a
    // verified sync manifest. Never depend on cross-origin production requests
    // (especially WebKit CORS policy) while testing student UI locally.
    const localSyncManifest=!live&&fs.existsSync(path.join(staged||temporary||site,'sync/manifest.json'))
      ? new URL('sync/manifest.json',base).href : null;
    browser=engine==='webkit'?await webkit.launch():await chromium.launch(launchOptions());
    const options={viewport:{width:390,height:844},serviceWorkers:'block'};
    const openPage=async()=>{
      const page=await browser.newPage(options);
      page.setDefaultNavigationTimeout(60000);
      if(localSyncManifest) await page.addInitScript(manifestUrl=>{
        if(location.hostname==='127.0.0.1'||location.hostname==='localhost')
          localStorage.setItem('samacheer.sync.testManifestUrl',manifestUrl);
      },localSyncManifest);
      page.on('pageerror',error=>failures.push({error:error.message,url:page.url()}));
      return page;
    };
    const page=await openPage();
    if(!live&&!quick&&!flag("ids")) await require("./g9_assessment_checks.cjs").tests(page,base,chapters);
    const targeted=flag('ids')?.split(',');
    const selected=targeted||(quick?representative:engine==='webkit'||live?[...chapters.values()].map(group=>Object.keys(group)[0]):null);
    for(const width of (live||quick||targeted?[390]:widths)) {
      await page.setViewportSize({width,height:844});
      for(const [,group] of chapters) {
        let opened=false;
        for(const [id,data] of Object.entries(group)) {
          if(width!==390&&!representative.includes(id)) continue;
          if(width===390&&selected&&!selected.includes(id)) continue;
          if(!opened||live) {
            await page.goto(baseRoute(base,id),{waitUntil:'domcontentloaded'});
            await page.locator('.vp-toggle').waitFor();
            if(localSyncManifest) assert.equal(
              await page.evaluate(()=>window.SamacheerSync?.resolveManifestUrl()),
              localSyncManifest,'Staged curriculum sync must stay on the tested local origin');
            opened=true;
          } else {
            await page.evaluate(url=>{
              history.replaceState(null,'',url);
              window.dispatchEvent(new PopStateEvent('popstate'));
            },baseRoute(base,id));
          }
          try {
            await checkRoute(page,id,data,width);
            tested.push({id,width,engine,languages:['en','ta'],modes:['exam','detailed']});
          } catch(error) { failures.push({id,width,error:error.message}); }
        }
      }
    }
    if (!live&&!quick&&!targeted) {
      await page.setViewportSize({width:320,height:844});
      for(const id of representative) {
        await page.goto(baseRoute(base,id),{waitUntil:'domcontentloaded'});
        await page.locator('.vp-toggle').waitFor();
        await page.evaluate(()=>{document.documentElement.style.fontSize='200%';});
        try {
          await checkRoute(page,id,chapters.get(inventory.get(id).chapter)[id],320);
          tested.push({id,width:320,textScale:2,engine,languages:['en','ta'],modes:['exam','detailed']});
        } catch(error) { failures.push({id,width:320,textScale:2,error:error.message}); }
      }
    }
    await page.close();
    if (!targeted) await checkPairs(openPage,base).catch(error=>failures.push({phase:'practice',error:error.message}));
    if (!targeted&&!live&&engine==='chromium') await checkZenPilot(openPage,base).catch(error=>failures.push({phase:'zen-pilot',error:error.message}));
    if(staged&&engine==='chromium') await offline(browser,base).catch(error=>failures.push({phase:'offline',error:error.message}));
    if(flag('report')) fs.writeFileSync(flag('report'),JSON.stringify({tested,failures},null,2)+'\n');
    for(const failure of failures) console.error(JSON.stringify(failure));
    assert.equal(failures.length,0);
    console.log('Grade 9 SOCRATES',engine,tested.length,'route/viewport checks,',targeted?0:pairs.length*2,'practice flows.');
  } finally {
    await browser?.close();
    await app?.close();
    if (temporary) fs.rmSync(temporary,{recursive:true,force:true});
  }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
