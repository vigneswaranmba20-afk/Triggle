// Validate source-specific corrections in both the figure thumbnail and enlarged diagram.
'use strict';
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const {server,launchOptions}=require('../../../../site/tools/dashboard_test_support.cjs');
const groups=[
  ['ex6-2-q1',['30','10√3']],['ex6-2-q2',['4√3','30°']],
  ['ex6-2-q5-i',['அரைக்கோள','7 மீ','5 மீ','45°','30°']],['ex6-2-q5-ii',['அரைக்கோள','45°','30°']],
  ['ex6-2-q6',['மின்கம்ப','15 மீ','60°','30°']],['ex6-3-q1',['50√3','30°']],['ex6-3-q2',['70 மீ','120 மீ','45°']],
  ['ex6-4-q2',['கப்பல்','40 மீ','60°','30°']],['ex6-4-q6-i',['8 கி.மீ','12 கி.மீ','20°','30°']],
  ['ex6-4-q6-ii',['8 கி.மீ','12 கி.மீ','20°','30°']],
  ...['i','ii','iii','iv'].map(p=>['unit-q7-'+p,['பறவை','35°','48°','30 கி.மீ','32 கி.மீ']]),
  ['unit-q8',['கப்பல்','60°','45°']],['unit-q9',['35 மீ','சிலை','24°','34°']]
];
(async()=>{
  const local=process.env.G10_AUDIT_URL?null:await server(),base=process.env.G10_AUDIT_URL||local.base+'/index.html';
  const browser=await chromium.launch(launchOptions());
  try {
    const page=await browser.newPage({viewport:{width:360,height:800},serviceWorkers:'block'});
    const url=id=>base+'?class=10&question='+id;
    for(const [suffix,facts] of groups){
      const id='c10-6-'+suffix;
      await page.goto(url(id));
      await page.locator('#langTa').click();
      const image=page.locator('#inlineFigureVisual img');
      await image.waitFor({state:'visible'});
      await image.evaluate(img=>img.decode());
      const alt=await image.getAttribute('alt');
      for(const fact of facts)assert(alt.includes(fact),id+' '+fact);
      await page.locator('#inlineFigureOpen').click();
      const modal=page.locator('#figureDialog');
      await modal.waitFor({state:'visible'});
      assert.equal(await modal.locator('img').getAttribute('alt'),alt,id);
      await page.locator('#closeDiagram').click();
      assert(await page.locator('#inlineFigureOpen').evaluate(e=>document.activeElement===e));
    }
    for(const [oldId,sourceId] of [['c10-6-6-1-2','c10-6-ex6-1-q1-ii'],['c10-6-6-4-12','c10-6-ex6-4-q4']]){
      for(const lang of ['en','ta']){
        await page.goto(url(sourceId)); await page.locator(lang==='ta'?'#langTa':'#langEn').click();
        const prompt=await page.locator('#questionText').textContent(),answer=await page.locator('.final-answer-value').textContent();
        await page.goto(url(oldId));await page.waitForSelector('#questionText');
        assert.equal(await page.locator('#questionText').textContent(),prompt);
        assert.equal(await page.locator('.final-answer-value').textContent(),answer);
        assert(page.url().includes(oldId));
      }
    }
    for(const lang of ['en','ta']){
      await page.goto(url('c10-6-unit-q3'));await page.locator(lang==='ta'?'#langTa':'#langEn').click();
      const reasons=await page.locator('#stepsList .step-reason').allTextContents();
      assert.equal(reasons.length,3);assert.match(reasons[2],lang==='ta'?/கட்டுப்பாடு/:/no restriction/);
      assert.match(reasons[1],lang==='ta'?/பூச்சியமற்றவை/:/nonzero/);
      assert.equal(await page.locator('#stepsList .katex-error').count(),0);
      for(const part of ['i','ii']){
        await page.goto(url('c10-6-unit-q7-'+part));
        await page.locator(lang==='ta'?'#langTa':'#langEn').click();
        const bearing=await page.locator('.step-reason').allTextContents();
        assert.match(bearing[1],lang==='ta'?/வினா குறிப்பிடவில்லை/:/omits the reference axis/);
        assert.match(bearing[1],/17.21/);
        assert.match(bearing[1],/24.58/);
      }
    }
    console.log('PASS 16 Grade 10 Tamil inline/expanded figure descriptions and focus return, two bilingual saved routes, and both versions of the Unit 6 Q3 and Q7 conditional reasoning.');
  } finally {await browser.close();await local?.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
