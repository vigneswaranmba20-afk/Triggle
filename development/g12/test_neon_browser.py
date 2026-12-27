"""Exercise every Chapter 2 detailed solution, including the six unscored disclosures."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import json
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import sync_playwright


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# Derived from the problems, independent of the reader's correct arrays.
KEY = [1,1,1,2,3,1,4,1,1,1,2,2,4,2,2,3,1,3,4,4,2,3,4,1,1]

CHECK = r"""async ({id, expected, formulas, alternate, figure, held})=>{
  const errors=[];
  const check=(ok,reason)=>{if(!ok)errors.push(reason)};
  const frame=()=>new Promise(resolve=>requestAnimationFrame(resolve));
  if (location.hash!=='#'+id) {
    const changed=new Promise(resolve=>window.addEventListener('hashchange',resolve,{once:true}));
    location.hash=id;
    await changed;
  }
  const main=document.querySelector('main');
  check(main.dataset.route===id,'route');
  const detail=main.querySelector('.vp-toggle [data-mode=detailed]');
  check(Boolean(detail)!==held,'mode');
  if(detail) detail.click();
  else main.querySelector('#deep').open=true;
  const section=main.querySelector('.vp-panel,#deep');
  if(expected!==null) {
    const choices=main.querySelectorAll('.options button');
    check(choices.length===4,'option count');
    choices.forEach((button,i)=>{
      check(button.disabled===(expected===0),'hold');
      button.click();
      check(expected===0 ? !button.matches('.bad,.good') :
        button.matches(i+1===expected?'.good':'.bad'),'score '+(i+1));
    });
  }
  if(figure){
    const image=main.querySelector('figure img');
    if(image) {
      const disclosure=image.closest('details');
      if(disclosure)disclosure.open=true;
      await image.decode();
      check(image.alt && image.naturalWidth>0 && image.clientWidth>0,'diagram');
    } else errors.push('missing image');
  }
  await document.fonts.ready;
  await frame();
  await frame();
  const rendered=[...section.querySelectorAll('annotation')].map(e=>e.textContent);
  for(const tex of formulas)check(rendered.includes(localizeTex(tex)),'missing '+tex);
  check(!main.querySelector('.katex-error,.math-fallback'),'fallback');
  check(main.querySelector('.answer')?.clientHeight>0,'answer');
  const rasipuram=/^g12-ch2-example-2\.(1|3|4|5|7|9|13|14|16|18|23|24|25|26|32|33|34|35|36)$/.test(id);
  if(rasipuram) {
    const answer=section.querySelector('.answer');
    const why=answer?.nextElementSibling?.querySelector('h3')?.textContent;
    check(section.querySelectorAll('.answer').length===1,'Rasipuram single final answer');
    check(why===(questions.some(q=>q.id===id&&(q.sharedWorking||q.walkthroughs&&q.detailWhy))?T('How it works','இது எவ்வாறு செயல்படுகிறது?'):T('Why this works','இம்முறை ஏன் பொருந்தும்?')),'Rasipuram answer immediately above rationale');
  }
  check(document.documentElement.scrollWidth<=innerWidth+1,'overflow');
  for(const element of main.querySelectorAll('.formula')){
    if(!element.clientWidth)continue;
    check(element.querySelector('.katex-html') && element.querySelector('math'),'KaTeX');
    check(element.scrollHeight<=element.clientHeight,
          'vertical equation scrollbar '+element.querySelector('annotation')?.textContent);
    const tex=element.querySelector('annotation')?.textContent;
    const identity=/^g12-ch2-ex2\.8-q4-(?:i|ii|iii|iv)$/.test(id) &&
      tex?.startsWith('\\begin{aligned}') && tex.includes('\\cos') && tex.includes('\\sin');
    if(identity){
      const ops=[...element.querySelectorAll('.katex-html .mop')].filter(e=>/^(cos|sin)$/.test(e.textContent));
      for(let i=0;i+1<ops.length;i+=2){
        check(Math.abs(ops[i].getBoundingClientRect().top-ops[i+1].getBoundingClientRect().top)<1,
              'split real and imaginary terms '+tex);
      }
    }
    if(element.scrollWidth>element.clientWidth+1){
      check(identity && element.tabIndex===0 && element.ariaLabel && getComputedStyle(element).overflowX==='auto',
            'inaccessible wide equation '+tex);
    }
  }
  const expectedPairs = {'g12-ch2-ex2.7-q1-i':1,'g12-ch2-ex2.7-q1-ii':1,
    'g12-ch2-ex2.7-q1-iii':1,'g12-ch2-ex2.7-q1-iv':7,'g12-ch2-ex2.7-q2-i':2}[id];
  if(expectedPairs){
    for(const mode of ['exam','detailed']){
      main.querySelector('.vp-toggle [data-mode='+mode+']').click();
      await document.fonts.ready;
      await frame();
      const pairs=[...main.querySelectorAll('.polar-pair')];
      check(pairs.length===expectedPairs,mode+' polar pair count');
      for(const formula of pairs){
        const ops=[...formula.querySelectorAll('.katex-html .mop')].filter(e=>['cos','sin'].includes(e.textContent));
        check(ops.length===2 && Math.abs(ops[0].getBoundingClientRect().top-ops[1].getBoundingClientRect().top)<1,
              mode+' polar terms on one line');
        check(formula.scrollWidth<=formula.clientWidth+1 && formula.scrollHeight<=formula.clientHeight,
              mode+' polar formula overflow');
      }
    }
  }
  if(alternate.length){
    main.querySelector('#method-1').click();
    await frame();
    const other=[...section.querySelectorAll('annotation')].map(e=>e.textContent);
    for(const tex of alternate)check(other.includes(localizeTex(tex)),'missing alternate '+tex);
    check(document.documentElement.scrollWidth<=innerWidth+1,'alternate overflow');
    main.querySelector('#method-0').click();
  }
  return {errors:[...new Set(errors)],count:rendered.length};
}"""


def run(build, evidence):
    rows = [r for r in json.loads((build/'questions.json').read_text()) if r['chapter']==2]
    assert len(rows)==148
    rows.sort(key=lambda r: (not r.get('assessmentHold'),not r.get('options'),r['id']))
    evidence.mkdir(parents=True, exist_ok=True)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(build)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    errors=[]
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or None)
            for width in (360,390,412):
                page=browser.new_page(viewport={'width':width,'height':{360:802,390:844,412:915}[width]},is_mobile=True,
                                      has_touch=True,service_workers='block',reduced_motion='reduce')
                page.set_default_timeout(90000)
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.goto(f'http://127.0.0.1:{server.server_port}/?lang=en')
                page.locator('.chapter-hub-card').first.wait_for()
                for lang in ('en','ta'):
                    if lang=='ta':
                        page.locator('#language').click()
                    assert page.locator('html').get_attribute('lang')==lang
                    results={}
                    for r in rows:
                        rid=r['id']
                        expected=None
                        if r.get('options'):
                            q=int(r['key'])
                            expected={3:0,8:3}.get(q,KEY[q-1]) if lang=='ta' else KEY[q-1]
                        # A walkthrough replaces the legacy step overlay in showSolution.
                        groups = r.get('walkthroughs', list(r['derivations'].values()))
                        formulas = [m for note in groups[0] for m in note['math']] if r.get('walkthroughs') else [
                            m for group in groups for note in group for m in note['math']]
                        result=page.evaluate(CHECK,dict(id=rid,expected=expected,formulas=formulas,
                                             alternate=[m for group in r.get("walkthroughs", [])[1:] for b in group for m in b["math"]],
                                             figure=bool(r.get('figure')),held=bool(r.get('assessmentHold'))))
                        results[rid]=result
                        if result['errors']:
                            print(width,lang,rid,result['errors'][:3],flush=True)
                            errors.append(rid)
                        if rid in ('g12-ch2-ex2.8-q4-iii','g12-ch2-ex2.9-q8','g12-ch2-ex2.9-q23','g12-ch2-example-2.10'):
                            page.locator('#deep,.vp-panel').first.screenshot(path=evidence/f'{rid}-{width}-{lang}.png')
                    (evidence/f'{lang}-{width}.json').write_text(json.dumps(results,indent=2))
                    print(width,lang,len(results),len(errors),'cumulative errors',flush=True)
                page.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not errors,errors


if __name__=='__main__':
    run(Path(sys.argv[1]),Path(sys.argv[2]))
