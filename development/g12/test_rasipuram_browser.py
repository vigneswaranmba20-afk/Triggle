"""Compare rendered Exam Mode and exercise the private Detailed Mode reader."""
from mobile_viewports import viewport_height
import argparse
import functools
import hashlib
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import threading
import time

from playwright.sync_api import sync_playwright


class Silent(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# Ignore responsive layout styles and transient focus only. Keep formula source,
# rendered text, option ordering, mark values, links, figures and button state.
SNAPSHOT = r"""() => {
  const main = document.querySelector('main').cloneNode(true);
  // A closed disclosure is not part of the visible quick answer. Keep its label.
  main.querySelectorAll('#deep:not([open]) > :not(summary)').forEach(el=>el.remove());
  for(const image of main.querySelectorAll('img[src]')){
    image.setAttribute('src', image.getAttribute('src').replace(/\?v=[0-9a-f]{16}$/, ''));
  }
  for(const el of main.querySelectorAll('.katex')){
    el.replaceWith('«'+el.querySelector('annotation')?.textContent+'»');
  }
  for(const el of main.querySelectorAll('*')){
    el.removeAttribute('style');
    if(el.matches('.formula,.formula-inline')){
      el.classList.remove('formula-scroll');
      for(const key of ['aria-label','tabindex','role'])el.removeAttribute(key);
    }
  }
  return main.outerHTML;
}"""

INSPECT = """async () => {
  const root = document.querySelector('main');
  const answer = root.querySelector('.answer');
  const why = answer?.nextElementSibling;
  const wide = [...root.querySelectorAll('.formula')].filter(x => x.scrollWidth > x.clientWidth+1 && x.clientWidth);
  const problems = [];
  if(!answer || !answer.offsetHeight || root.querySelectorAll('.answer').length!==1 ||
      !answer.querySelector('.step')?.textContent.trim()) problems.push('answer');
  if(!why || !/^(Why this works|இம்முறை ஏன் பொருந்தும்)/.test(why.textContent) ||
      !why.offsetHeight || !answer.closest('.vp-panel[data-mode=detailed],#deep[open]')) problems.push('order');
  if(root.querySelector('.vp-mark,.katex-error,.math-fallback')) problems.push('mode or formula');
  if(!root.querySelector('.katex math') || root.querySelector('.katex:not(:has(annotation))')) problems.push('MathML');
  if(document.documentElement.scrollWidth>innerWidth+1) problems.push('page overflow');
  if(wide.some(x=>x.tabIndex!==0 || x.getAttribute('role')!=='region')) problems.push('unfocusable equation');
  return {problems, wide:wide.map(x=>x.querySelector('annotation')?.textContent)};
}"""


def run(build, output, chapters, baseline):
    start = time.monotonic()
    questions = json.loads((build/'questions.json').read_text())
    ids = [q['id'] for q in questions if q['chapter'] in chapters]
    controls = [next(q['id'] for q in questions if q['chapter']==ch)
                for ch in [1,2,7,8,9,10,11,12]]
    reference = json.loads(baseline.read_text()) if baseline else None
    server = ThreadingHTTPServer(('127.0.0.1',0), functools.partial(Silent,directory=str(build)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    errors, results = [], {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None, args=['--no-sandbox'])
        for width in ([360,390,412,1024] if reference else [360]):
            for lang in ('en','ta'):
                page = browser.new_page(viewport={'width':width,'height':viewport_height(width, 850)},has_touch=True,service_workers='block')
                page.on('pageerror',lambda exc: errors.append(str(exc)))
                page.goto(f'http://127.0.0.1:{server.server_port}/?lang={lang}#chapter-3')
                page.wait_for_selector('main[data-route="chapter-3"]')
                assert page.locator('html').get_attribute('lang') == lang
                for rid in ids + (controls if width==360 else []):
                    key = f'{rid}/{lang}/{width}'
                    page.evaluate("""id=>new Promise(resolve=>{
                      addEventListener('hashchange',()=>requestAnimationFrame(()=>resolve()),{once:true});
                      location.hash=id;
                    })""",rid)
                    assert page.locator('main').get_attribute('data-route') == rid, rid
                    result = results[key] = {}
                    def snap():
                        return hashlib.sha256(page.evaluate(SNAPSHOT).encode()).hexdigest()
                    if width==360:
                        result['exam'] = snap()
                        if reference and reference[key]['exam'] != result['exam']:
                            errors.append([key,'Exam changed'])
                    if not reference and rid in ids:
                        continue
                    mode = page.evaluate("""async () => {
                      const btn=document.querySelector('.vp-toggle [data-mode="detailed"]');
                      if(btn)btn.click();else document.querySelector('#deep summary')?.click();
                      await document.fonts.ready;
                      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
                      return !!btn;
                    }""")
                    if rid in controls:
                        result['detail'] = snap()
                        if reference and reference[key]['detail'] != result['detail']:
                            errors.append([key,'Unrelated detail changed'])
                        continue
                    result.update(page.evaluate(INSPECT))
                    if result['problems']:
                        errors.append([key,result])
                    if width==360:
                        page.evaluate("""panel=>new Promise(resolve=>{
                          document.querySelector(panel?'.vp-toggle [data-mode="exam"]':'#deep summary').click();
                          requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()));
                        })""",mode)
                        if result['exam']!=snap():
                            errors.append([key,'toggle round trip'])
                page.close()
                print(width,lang,len(ids),'routes;',len(errors),'issues',round(time.monotonic()-start,1),'s',flush=True)
                output.write_text(json.dumps(results,ensure_ascii=False,indent=1))
        browser.close()
    server.shutdown()
    server.server_close()
    assert not errors, errors[:30]


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('build',type=Path)
    parser.add_argument('output',type=Path)
    parser.add_argument('--baseline',type=Path)
    parser.add_argument('--chapters',nargs='+',type=int,default=[3,4,5,6])
    args=parser.parse_args()
    run(args.build,args.output,args.chapters,args.baseline)
