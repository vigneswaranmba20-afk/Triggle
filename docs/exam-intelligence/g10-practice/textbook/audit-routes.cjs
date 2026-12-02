// Rebuild with node docs/exam-intelligence/g10-practice/textbook/audit-routes.cjs
// Use G10_AUDIT_URL for an already deployed site and G10_AUDIT_DIR for a separate output directory.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const {server, launchOptions} = require('../../../../site/tools/dashboard_test_support.cjs');
const source = require('../../../curriculum/grade-10/trace/g10-2025-complete-inventory.json');
const output = process.env.G10_AUDIT_DIR || __dirname;
fs.mkdirSync(output, {recursive: true});
const write = (name, rows) => fs.writeFileSync(path.join(output, name), rows.map(r => JSON.stringify(r)).join('\n')+'\n');

async function main() {
  const app = process.env.G10_AUDIT_URL ? null : await server();
  const browser = await chromium.launch(launchOptions());
  try {
    const page = await browser.newPage({viewport:{width:390,height:844},serviceWorkers:'block'});
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    await page.addInitScript(() => window.addEventListener('triggle:lessonchange', e => {window.auditLesson = e.detail;}));
    const url = process.env.G10_AUDIT_URL || app.base+'/index.html';
    const rows = new Map(), concepts = [], assets = new Set();
    for (let chapter = 1; chapter <= 8; chapter++) {
      const chapterId = 'g10-ch'+chapter;
      await page.goto(url+'?class=10&chapter='+chapterId+'&section=exercises');
      await page.waitForFunction(id=>window.auditLesson?.chapter?.id===id,chapterId);
      const packNames = await page.evaluate(() => performance.getEntriesByType('resource')
        .map(entry => new URL(entry.name).pathname.split('/').pop())
        .filter(name => /^student-g10(-ch[1-8])?\.[0-9a-f]+\.js$/.test(name)));
      packNames.forEach(name => assets.add(name));
      const ids = new Set(source.exercises.filter(e=>e.chapter===chapter).flatMap(e=>e.questions.flatMap(q=>q.tasks.flatMap(t=>t.studentRecordIds))));
      const publicIds = await page.evaluate(ch=>window.TRIGGLE_CLASSES[10].items.filter(x =>
        Number(x.chapter)===ch && x.kind==='textbook' && /^(?:exercise|unit exercise)\b/i.test(x.label?.en||'')).map(x=>x.id), chapter);
      for (const id of publicIds) ids.add(id);
      for (const lang of ['en','ta']) {
        await page.locator(lang === 'en' ? '#langEn' : '#langTa').click();
        for(const id of ids) {
          const data = await page.evaluate(({id,lang})=>{
            history.replaceState(null,'','?class=10&question='+encodeURIComponent(id));
            dispatchEvent(new PopStateEvent('popstate'));
            const lesson=window.auditLesson, root=document.querySelector('#lessonCard');
            const prompt = root.querySelector('#questionText'), answer = root.querySelector('.final-answer-value');
            const steps=[...root.querySelectorAll('.step-reason')];
            const same = lesson?.item?.id===id && lesson?.lang===lang && !root.hidden;
            const inLanguage = el => Boolean(el?.textContent.trim()) && (lang==='en' || /\p{Script=Tamil}/u.test(el.textContent));
            // Common numerical/symbolic answers need no translation; reject untranslated prose, including units spelled out in English.
            const answerText=answer?.cloneNode(true);
            for(const math of answerText?.querySelectorAll('[data-math-fallback]')||[]) {
              math.replaceWith(document.createTextNode(math.dataset.mathFallback));
            }
            for(const el of answerText?.querySelectorAll('annotation,.katex-mathml')||[]) el.remove();
            const a=answerText?.textContent||'';
            const englishWords=a.match(/[A-Za-z]{3,}/g)||[];
            const mathWord=w=>/^[A-Z]+$/.test(w)||/^(?:[ivx]+|sin|cos|tan|cot|sec|csc|cosec|log|gcd|lcm|mod|min|mins|cm|km)$/i.test(w);
            const image=root.querySelector('#inlineFigureVisual img'), drawing=root.querySelector('#inlineFigureVisual svg');
            const renderedFigure=!root.querySelector('#inlineFigure')?.hidden && !!(image||drawing);
            return {route:same,question:same&&inLanguage(prompt),steps:same&&steps.length>0&&steps.every(inLanguage),
              answer:same&&Boolean(a.trim())&&(lang==='en'||/\p{Script=Tamil}/u.test(a)||englishWords.every(mathWord)),
              mathError:!!root.querySelector('.katex-error,[data-math-error="true"]'),table:!!prompt?.querySelector('table'),
              figure:renderedFigure, stepCount:steps.length};
          },{id,lang});
          if (!rows.has(id)) rows.set(id,{id});
          rows.get(id)[lang]=data;
        }
        const stages = await page.evaluate(ch=>(ch===1?window.TRIGGLE_RELATIONS_LESSONS:window['TRIGGLE_G10_CH'+ch+'_PATH']?.stages||[]).map((s,k)=>({chapter:ch,index:k,id:s.id||'g10-ch1-stage-'+(k+1),title:s.title,links:[s.exercise,s.practiceId,s.secondaryPracticeId,s.tertiaryPracticeId].filter(x=>typeof x==='string' && x.startsWith('c10'))})),chapter);
        for(const {chapter,index,id,title,links} of stages) {
          const result=await page.evaluate(({chapter,index,title,lang,links})=>{
            history.replaceState(null,'','?class=10&chapter=g10-ch'+chapter+'&section=concepts&concept='+index);
            dispatchEvent(new PopStateEvent('popstate'));
            const panel=document.querySelector('#chapterOverview');
            const headings=[...panel.querySelectorAll('h3,h4,h5')].filter(h=>h.getClientRects().length).map(h=>h.textContent.trim());
            const heading=typeof title==='string'?title:title?.[lang];
            const ids=new Set(window.TRIGGLE_CLASSES[10].items.map(x=>x.id));
            return {title:heading,route:!!heading&&headings.some(h=>h.includes(heading)),missingTargets:links.filter(id=>!ids.has(id))};
          },{chapter,index,title,lang,links});
          concepts.push({chapter,index,id,lang,...result});
        }
      }
    }
    write('rendered-routes.jsonl',[...rows.values()]);
    write('concept-routes.jsonl',concepts);
    const metadata={completedUtc:new Date().toISOString(),url,assets:[...assets].sort()};
    if(process.env.G10_AUDIT_REVISION)metadata.revision=process.env.G10_AUDIT_REVISION;
    fs.writeFileSync(path.join(output,'browser-evidence.json'),JSON.stringify(metadata,null,2)+'\n');
    require('./reconcile.cjs').report(output,[...rows.values()],concepts,[...new Set(errors)],process.env.G10_AUDIT_LABEL || (app?'local-source':'served-release'));
  } finally {await browser.close(); await app?.close();}
}
main().catch(error=>{console.error(error);process.exitCode=1;});
