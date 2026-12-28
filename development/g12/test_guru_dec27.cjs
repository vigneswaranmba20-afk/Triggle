// Pass the production student URL for both solutions and library to test anonymous access.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const [solutions, student, out, engine='chromium'] = process.argv.slice(2);
const pw = require('playwright')[engine];
fs.mkdirSync(out,{recursive:true});
async function run(){
  const browser = await pw.launch({executablePath: pw.executablePath()});
  const errors=[];
  const revisions=Object.keys(require('./edition2025/guru_dec27_review.json'));
  assert.equal(revisions.length,13);
  let checked=0;
  try{
    for(const width of [360,390,412,430,1280]){
      const page=await browser.newPage({viewport:{width,height:width===360?802:900},hasTouch:true,
        isMobile:width<500,serviceWorkers:'block',reducedMotion:'reduce'});
      page.on('pageerror',e=>errors.push(e.message));
      // WebKit can spend more than 15 seconds laying out both proofs on a busy runner.
      page.setDefaultTimeout(75000);
      async function audit(id) {
        const result=await page.evaluate(async()=>{
          await document.fonts.ready;
          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
          const errors=[];
          if(document.documentElement.scrollWidth>innerWidth+1)errors.push('overflow');
          if(document.querySelector('.katex-error,.math-fallback'))errors.push('KaTeX fallback');
          const math=[...document.querySelectorAll('main .formula')].filter(n=>n.offsetWidth);
          if(!math.length)errors.push('missing maths');
          for(const n of math){
            if(!n.querySelector('math annotation')||!n.querySelector('.katex-html')) errors.push('missing MathML');
            if(n.scrollHeight>n.clientHeight+1 || (n.scrollWidth>n.clientWidth+1&&
                !(n.tabIndex===0 && n.ariaLabel && getComputedStyle(n).overflowX==='auto')))
              errors.push(n.querySelector('annotation')?.textContent);
          }
          return errors;
        });
        if(result.length) errors.push([id,width,result]);
        checked++;
      }
      for(const lang of ['en','ta']){
        await page.goto(solutions+'?lang='+lang+'#chapter-2');
        await page.waitForSelector('main[data-route="chapter-2"]');
        for(const id of revisions){
          const n=Number(id.split('example-2.')[1]);
          await page.evaluate(id=>location.hash=id,id);
          await page.waitForSelector('main[data-route="'+id+'"] .vp-toggle');
          for(const mode of ['exam','detailed']){
            await page.locator('.vp-toggle [data-mode='+mode+']').click();
            await page.locator('.vp-panel[data-mode='+mode+']').waitFor({state:'visible'});
            assert.equal(await page.locator('main .answer:visible').count(),1,id+' '+mode);
            await audit(id+' '+mode);
          }
          const tabs=page.locator('.guru-tabs button');
          if([32,33,36].includes(n)){
            assert.equal(await tabs.count(),2);
            await tabs.nth(1).click();
            assert.equal(await tabs.nth(1).getAttribute('aria-selected'),'true');
            await audit(id+' alternate');
            await tabs.first().click();
          }
          if(width===360 && [34,36].includes(n)){
            const node=page.locator(n===36?'figure img':'.guru-stage').filter(n===36?{}:{hasText:'k=0'}).first();
            if(await node.isVisible())await node.screenshot({path:out+'/'+n+'-'+lang+'.png'});
          }
        }
        await page.goto(student+'?lang='+lang+'#chapter-2');
        await page.waitForSelector('main[data-route="chapter-2"]');
        for(const key of ['triangle-inequality','polar-property-1','polar-property-2','polar-property-3']){
          const id='library-2/theorems/'+key;
          await page.evaluate(id=>location.hash=id,id);
          const proof=page.locator('main[data-route="'+id+'"] .glee-proof-section');
          await proof.locator('summary').first().click();
          for(const mode of ['exam','detailed']){
            await proof.locator('[data-proof-mode='+mode+']').click();
            await proof.locator('[data-proof-panel='+mode+']').waitFor({state:'visible'});
            assert.equal(await proof.locator('[data-proof-mode='+mode+']').getAttribute('aria-pressed'),'true');
            await audit(key+' '+mode);
          }
          const figs=proof.locator('figure');
          assert.equal(await figs.count(),key==='triangle-inequality'?2:1);
          if(width===360&&lang==='en')for(let j=0;j<await figs.count();j++)
            await figs.nth(j).screenshot({path:out+'/'+key+j+'.png'});
        }
      }
      await page.close();
      console.log(engine,width,checked,'views',errors.length,'errors');
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
