/** Run against a local curriculum-check reader with its trailing slash. */
const assert = require('node:assert/strict');
const [url,engine='chromium'] = process.argv.slice(2);
const ids = [
  ...[2,8,12,13,15,16,17].map(n=>'example-2.'+n),
  'ex2.2-q3','ex2.4-q7-i','ex2.4-q7-ii',
  ...[2,4,5,6,7,'10-i','10-ii','10-iii'].map(n=>'ex2.5-q'+n)
].map(k=>'g12-ch2-'+k);

async function run(){
  const browser=await require('playwright')[engine].launch();
  const errors=[];
  try {
    for(const [width,height] of [[360,802],[360,640],[390,844],[412,915]]){
      const page=await browser.newPage({viewport:{width,height},isMobile:true,hasTouch:true,serviceWorkers:'block',reducedMotion:'reduce'});
      page.on('pageerror',e=>errors.push(e.message));
      page.setDefaultTimeout(12000);
      await page.goto(url+'?lang=en#chapter-2');
      await page.waitForSelector('main[data-route="chapter-2"]');
      const baseline=new Map();
      for(const lang of ['en','ta']){
        if(lang==='ta')await page.locator('#language').tap();
        assert.equal(await page.getAttribute('html','lang'),lang);
        for(const id of ids){
          await page.evaluate(id=>location.hash=id,id);
          await page.waitForSelector('main[data-route="'+id+'"] .vp-toggle');
          for(const mode of ['exam','detailed',...(id.endsWith('5-q7')?['second']:[])]){
            const result=await page.evaluate(async({mode,id})=>{
              const root=document.querySelector('main');
              if(root.dataset.route!==id)throw Error(id+' changed to '+root.dataset.route);
              root.querySelector(mode==='second'?'#method-1':'.vp-toggle [data-mode="'+mode+'"]').click();
              const panel=root.querySelector('.vp-panel');
              const part=document.getElementById('part-'+id)||panel;
              const failures=[];
              if(mode==='detailed'&&(id.includes('q7-')||id.includes('q10-'))){
                const jump=root.querySelector('[aria-controls="part-'+id+'"]');
                jump?.click();
                if(!jump||document.activeElement!==part)failures.push('subpart jump');
              }
              const check=(ok,msg)=>{if(!ok)failures.push(msg);};
              if(mode==='exam'){
                check(panel.querySelector('.vp-mark')&&!root.querySelector('.guru-tabs'),'exam');
              }else{
                check(!panel.querySelector('.vp-mark'),'marks');
                check(part.querySelector('.answer + section h3')?.textContent===T('How it works','இது எவ்வாறு செயல்படுகிறது?'),'answer placement');
                if(id.includes('q10-')||id.includes('q7-'))
                  check(panel.querySelectorAll('.complex-part').length===(id.includes('q10-')?3:2),'grouping');
                if(id.endsWith('2.13'))check(panel.querySelector('img,svg'),'diagram');
                if(id.endsWith('5-q7'))check(root.querySelectorAll('.guru-tabs button').length===2,'methods');
                for(const d of panel.querySelectorAll('details'))d.open=true;
              }
              await document.fonts.ready;
              await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
              check(document.documentElement.scrollWidth<=innerWidth+1,'overflow');
              check(!root.querySelector('.katex-error,.math-fallback'),'KaTeX');
              for(const f of root.querySelectorAll('.formula,.formula-inline')){
                if(!f.offsetHeight)continue;
                const glyphs=f.querySelector('.katex-html');
                check(glyphs&&f.querySelector('math')&&parseFloat(getComputedStyle(glyphs).fontSize)>=13,'glyph');
                if(f.clientWidth&&f.scrollWidth>f.clientWidth+1)
                  check(f.tabIndex===0&&f.ariaLabel&&getComputedStyle(f).overflowX==='auto','clipping '+f.querySelector('annotation')?.textContent);
                if(f.matches('.formula'))check(f.scrollHeight<=f.clientHeight+1,'vertical');
              }
              const tex=[...part.querySelectorAll('annotation')].filter(n=>!n.closest('details')).map(n=>n.textContent);
              check(tex.length,'empty');
              if(mode!=='exam'){
                if(id.includes('q10-')||id.endsWith('2.17'))check(tex.some(t=>t.includes('b}{|b|')),'sign factor');
                if(id.endsWith('5-q7'))check(tex.some(t=>t.includes(mode==='second'?'|z_3|^2z_1':'S=')),'method content');
              }
              // Inline formulas follow local grammar. Displayed equations retain their order.
              const displays=[...part.querySelectorAll('.guru-stage .formula annotation')].filter(n=>!n.closest('details')).map(n=>n.textContent);
              if(mode!=='exam')check(displays.length>0,'missing working');
              return {tex:displays,failures};
            },{id,mode});
            const key=id+mode;
            if(lang==='en')baseline.set(key,result.tex);
            else if(mode!=='exam')assert.deepEqual(result.tex,baseline.get(key),key);
            if(result.failures.length)errors.push({width,lang,id,mode,errors:result.failures});
          }
        }
      }
      console.log(engine,width,height,baseline.size*2,'states',errors.length,'errors',errors.slice(0,2));
      await page.close();
    }
    assert.deepEqual(errors,[]);
  }finally{await browser.close();}
}
run().catch(e=>{console.error(e);process.exitCode=1;});
