"""Exercise every Chapter 1 detailed solution, including the ungraded question and alternatives."""
from mobile_viewports import viewport_height
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
import json
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import sync_playwright
from test_matrix_spacing import assert_scoped_matrix_scrolling, narrow_row_sum, single_line_matrix_cases


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# Derived from the problems, independent of the reader's correct arrays.
KEY = [0,3,2,3,4,2,4,4,2,1,2,4,1,2,4,3,2,1,4,4,2,[2,4],4,4,1]

CHECK = r"""async ({id, expected, formulas, figure, held, method, scrollSource, rowSum})=>{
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
  if(method!==null){
    check(document.querySelector('#method-0')?.getAttribute('aria-selected')==='true','default');
    if(method===1) document.querySelector('#method-1').click();
  }
  if(expected!==null) {
    const choices=main.querySelectorAll('.options button');
    check(choices.length===4,'option count');
    choices.forEach((button,i)=>{
      check(button.disabled===(expected===0),'hold');
      button.click();
      check(expected===0 ? !button.matches('.bad,.good') :
        button.matches([expected].flat().includes(i+1)?'.good':'.bad'),'score '+(i+1));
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
  check(!/[«»]/.test(section.innerText),'unparsed inline math');
  const answer=main.querySelector('.answer');
  check(answer?.clientHeight>0&&main.querySelectorAll('.answer').length===1,'single answer');
  const work=section.querySelector('.sc6-work-heading'), why=answer?.nextElementSibling;
  check(Boolean(work&&work.compareDocumentPosition(answer)&Node.DOCUMENT_POSITION_FOLLOWING),'work before answer');
  const headings=[...section.querySelectorAll('h3')];
  const heading=why?.matches('h3')?why:why?.querySelector('h3');
  check(heading?.textContent===(lang==='ta'?'இம்முறை ஏன் பொருந்தும்?':'Why this works'),'why after answer');
  check(headings.at(-1)?.textContent===(lang==='ta'?'மீண்டும் பார்த்துச் சரிபார்க்க':'Look back and verify'),'verify last');
  const cases=section.querySelectorAll('[data-case]');
  if(/ex1\.6-q[23]-|ex1\.7-q2-|example-1\.34$/.test(id)){
    check([...cases].map(x=>x.dataset.case).join() === (id.includes('1.7-')?'i,ii':'i,ii,iii'),'ordered cases');
    check(!rendered.some(x=>/\\frac\{?1\}?\{k-1\}|^z=/.test(x)),'classification only');
    if(!id.includes('example'))check(section.querySelector('[data-case][aria-current]')?.dataset.case===id.split('-').at(-1),'case link');
  }
  check(!rendered.some(x=>/(?:P|M|\))_\{\d\d\}|C_\{\d\d\}/.test(x)&&!id.endsWith('ex1.8-q8')),'indexed fallback');
  check(document.documentElement.scrollWidth<=innerWidth+1,'overflow');
  for(const element of main.querySelectorAll('.formula')){
    if(!element.clientWidth)continue;
    check(element.querySelector('.katex-html') && element.querySelector('math'),'KaTeX');
    check(element.scrollWidth<=element.clientWidth+1 ||
          (scrollSource && element.querySelector('annotation')?.textContent===scrollSource) ||
          (element.closest('.vp-panel[data-mode=detailed] .guru-stage') &&
           element.matches('.formula-scroll[tabindex="0"][role="region"][aria-label]') &&
           getComputedStyle(element).overscrollBehaviorX==='contain' &&
           (/\\begin\{[bv]matrix\}/.test(element.querySelector('annotation')?.textContent) ||
            (rowSum && element.querySelector('annotation')?.textContent===rowSum))),
          'wide equation '+element.querySelector('annotation')?.textContent);
  }
  return {errors:[...new Set(errors)],count:rendered.length};
}"""


def run(build, evidence):
    rows = [r for r in json.loads((build/'questions.json').read_text()) if r['chapter']==1]
    assert len(rows)==131
    rows.sort(key=lambda r: (not r.get('assessmentHold'),not r.get('options'),r['id']))
    evidence.mkdir(parents=True, exist_ok=True)
    server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(build)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    errors=[]
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or None)
            for width in (360,390,412,768,1280):
                page=browser.new_page(viewport={'width':width,'height':viewport_height(width, 860)},is_mobile=True,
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
                            expected=KEY[q-1]
                        walks=r.get('walkthroughs',[])
                        rank=r.get('echelonMethod')
                        count=2 if rank else max(1,len(walks))
                        for index in range(count):
                            method=index if count==2 else None
                            tag=rid+('-m2' if index else '')
                            blocks=walks[index] if walks else [b for g in r.get('derivations',{}).values() for b in g]
                            formulas=[m for b in blocks for m in b['math']]
                            for step_id, step in r.get('detailedSteps',{}).items():
                                covered = set()
                                for note in r.get('derivations',{}).get(step_id,[]):
                                    start=note.get('at',0)
                                    covered.update(range(start,start+note.get('replaceCount',0)))
                                formulas.extend(m for j,m in enumerate(step.get('math',[])) if j not in covered)
                            formulas.extend(m for case in r.get('rankCases',[]) for m in case['math'])
                            if rank and index:
                                parts=[rank['plan'],*rank['steps'],*rank.get('cases',[]),rank['why'],rank['check']]
                                formulas=[tex for part in parts for tex in part['math']]
                            result=page.evaluate(CHECK,dict(id=rid,expected=expected,formulas=formulas,method=method,
                                                 rowSum=narrow_row_sum(rid,width),
                                                 scrollSource=single_line_matrix_cases().get(rid,{}).get('source'),
                                                 figure=bool(r.get('figure')),held=bool(r.get('assessmentHold'))))
                            if rank and index:
                                panel=page.locator('.vp-panel')
                                rendered=panel.locator('annotation').all_text_contents()
                                assert not any('vmatrix' in x or r'\det' in x for x in rendered),rid
                                assert panel.locator('.ch1-reduction').count()==sum(
                                    'begin{array}' in x for x in formulas)-1,rid
                            if rid in single_line_matrix_cases() or narrow_row_sum(rid,width):
                                assert_scoped_matrix_scrolling(page,rid,(width,lang,rid))
                            if method==1:
                                for target in (('ta' if lang=='en' else 'en'),lang):
                                    page.locator('#language').click()
                                    assert page.locator('html').get_attribute('lang')==target
                                    assert page.locator('#method-1').get_attribute('aria-selected')=='true',rid
                                    assert page.locator('main').get_attribute('data-route')==rid
                            results[tag]=result
                            if result['errors']:
                                print(width,lang,tag,result['errors'][:3],flush=True)
                                errors.append(tag)
                            if tag in ('g12-ch1-ex1.1-q14-m2','g12-ch1-ex1.8-q22','g12-ch1-ex1.8-q1','g12-ch1-example-1.21','g12-ch1-ex1.6-q2-iii'):
                                page.locator('#deep,.vp-panel').first.screenshot(path=evidence/f'{tag}-{width}-{lang}.png')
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
