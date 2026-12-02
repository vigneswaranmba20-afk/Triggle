'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const { server, launchOptions } = require('../../../../../site/tools/dashboard_test_support.cjs');

// First and last printed question numbers on each PDF page. Unit Q4 crosses English pages.
const sections = {
  '7.1': [[1,10,288,296]],
  '7.2': [[1,10,296,304]],
  '7.3': [[1,7,300,308]],
  '7.4': [[1,3,302,310],[4,8,303,311]],
  '7.5': [[1,6,303,311],[7,15,304,312]],
  '7.unit': [[1,4,304,312],[5,10,305,313]]
};
const sources = {
  en: {sha256:'602eb88de6fc05200199bcb4c31e7b8a02175513c6ac2594e49b479cc6aec09d', answerPdf:[347,348]},
  ta: {sha256:'6c6629e39b3ba5c7fccf43c320dc54eec56f7aed393895409eaaad1a7907b22f', answerPdf:[362,363]}
};
const rounding = {
  'c10-7-ex7-1-q10': {en:'432',ta:'432', note:'Painted area = 216π cm². Cost = 432π rupees. Using 22/7 then rounding gives ₹1357.71. The key rounded area first and gives ₹1357.72.'},
  'c10-7-ex7-2-q5': {en:'32',ta:'32',note:'Cone volumes are 128π and 96π cm³. Difference = 32π cm³. Using 22/7 gives 100.57 cm³ at the end. The key gives 100.58.'},
  'c10-7-ex7-2-q10': {en:'133.12',ta:'133.12',note:'Frustum capacity = 3328π/1000 L. At ₹40/L, price = 133.12π rupees. Using 22/7 gives ₹418.38. The key gives ₹418.36.'},
  'c10-7-ex7-3-q3': {en:'2 cm³',ta:'2.46',note:'Cylinder minus cone = 0.784π cm³. English explicitly asks for the nearest whole cm³. Tamil asks simply for volume. Both printed keys report 2.46.'},
  'c10-7-ex7-3-q5': {en:'24.75',ta:'24.75',note:'The straight section is 9 mm. Cylinder plus sphere = (20.25 + 4.5)π mm³. Using 22/7 gives 77.79 mm³. The key gives 77.78.'},
  'c10-7-unit-q2': {en:'27',ta:'27',note:'A 1.75-m hemispherical tank at 7 L/s takes about 26.74 minutes, rounded to 27; the Tamil answer names minutes.'}
};
const expectedFigures = {
  'c10-7-ex7-1-q4':'supplemental','c10-7-ex7-1-q5':'supplemental',
  'c10-7-ex7-1-q10':'source', 'c10-7-ex7-3-q4':'source', 'c10-7-ex7-3-q6':'source'
};
const rows=[];
for (const [section, ranges] of Object.entries(sections)) {
  for (const [start,end,en,ta] of ranges) {
    for (let n=start; n<=end; n++) {
      for (const part of section==='7.3' && n===7 ? ['i','ii','iii'] : ['whole']) {
        const prefix = section==='7.unit' ? 'unit' : 'ex'+section.replace('.','-');
        const id='c10-7-'+prefix+'-q'+n+(part==='whole'?'':'-'+part);
        const pdf={en:section==='7.unit'&&n===4?[304,305]:[en],ta:[ta]};
        rows.push({id,section,number:n,part,priorParts:[part],pdf,printed:{en:pdf.en.map(p=>p-6),ta:[ta-6]},
          figureType:expectedFigures[id]||'none',
          ...(section==='7.1' && n<=2 ? {requested:['radius','height']} : {}),
          ...(rounding[id] ? {note:rounding[id].note} : {})});
      }
    }
  }
}

(async () => {
  const app = process.env.G10_AUDIT_URL ? null : await server();
  const url = process.env.G10_AUDIT_URL || app.base+'/index.html';
  const browser = await chromium.launch(launchOptions());
  try {
    const page=await browser.newPage({viewport:{width:360,height:800},serviceWorkers:'block'});
    const errors=[];
    page.on('pageerror',error=>errors.push(error.message));
    await page.addInitScript(()=>window.addEventListener('triggle:lessonchange',e=>window.lesson=e.detail));
    await page.goto(url+'?class=10&chapter=g10-ch7&section=exercises');
    await page.waitForFunction(()=>window.lesson?.chapter?.id==='g10-ch7');
    for (const lang of ['en','ta']) {
      await page.locator(lang==='en'?'#langEn':'#langTa').click();
      for (const row of rows) {
        const result=await page.evaluate(({id,lang})=>{
          history.replaceState(null,'','?class=10&question='+id+'&lang='+lang);
          dispatchEvent(new PopStateEvent('popstate'));
          const root=document.querySelector('#lessonCard');
          const text=el=>{
            const copy=el.cloneNode(true);
            for (const math of copy.querySelectorAll('[data-math-fallback]')) {
              math.replaceWith(document.createTextNode(math.dataset.mathFallback));
            }
            for (const el of copy.querySelectorAll('annotation,.katex-mathml')) el.remove();
            return copy.textContent.trim();
          };
          const question=text(root.querySelector('#questionText')), answer=text(root.querySelector('.final-answer-value'));
          const reasons=[...root.querySelectorAll('.step-reason')].map(text);
          const figure=root.querySelector('#inlineFigure')?.hidden?null:root.querySelector('#inlineFigureVisual img');
          return {route:window.lesson?.item?.id===id && window.lesson?.lang===lang,question,answer,reasons,
            figure:figure?{src:figure.getAttribute('src'),description:figure.alt}:null,
            mathErrors:root.querySelectorAll('.katex-error,[data-math-error="true"]').length};
        },{id:row.id,lang});
        assert.ok(result.route && result.question && result.answer && result.reasons.length>0, row.id+' '+lang);
        assert.equal(result.mathErrors,0,row.id+' '+lang);
        if(lang==='ta') {
          for(const s of [result.question,...result.reasons]) assert.match(s,/\p{Script=Tamil}/u,row.id);
        }
        assert.equal(!!result.figure,!!expectedFigures[row.id],row.id+' '+lang+' figure');
        if(result.figure) {
          assert.ok(result.figure.description.length>=24,row.id+' '+lang+' figure description');
          if(lang==='ta')assert.match(result.figure.description,/\p{Script=Tamil}/u,row.id);
          await page.locator('#inlineFigureVisual img').evaluate(img=>img.decode());
        }
        if (rounding[row.id]) {
          assert.ok(result.answer.includes(rounding[row.id][lang]),row.id+' '+lang+' '+result.answer);
        }
        row[lang]={answer:result.answer,steps:result.reasons.length,...(result.figure?{figure:result.figure}:{})};
      }
    }
    assert.equal(rows.length,62);
    assert.deepEqual(errors,[]);
    const output=process.env.G10_CH7_REPORT || path.join(__dirname,'coverage.json');
    fs.writeFileSync(output,JSON.stringify({sources,printedNumbers:60,sourceTasks:62,locales:['en','ta'],rows},null,2)+'\n');
    console.log('PASS Chapter 7. 62 student IDs, 124 bilingual reader checks, 5 bilingual figure loads and 6 audited answer corrections.');
  } finally {
    await browser.close();
    await app?.close();
  }
})().catch(error=>{console.error(error);process.exitCode=1});
