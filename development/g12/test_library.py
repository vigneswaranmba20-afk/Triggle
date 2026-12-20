"""Run against a production-mode staged student reader on localhost."""
import argparse
import json
from pathlib import Path
from urllib.parse import urljoin
from os import getenv
from playwright.sync_api import sync_playwright, expect
from mobile_viewports import MOBILE_VIEWPORTS

FORMULAS = 'adjoint inverse orthogonal coding transformations echelon rank elementary systems inversion cramer gaussian consistency homogeneous'.split()
GROUPS = {'formulas': FORMULAS, 'theorems': [f'1.{i}' for i in range(1, 15)]}

WIDTHS = [*MOBILE_VIEWPORTS, (768, 1024), (1280, 900)]
LAYOUTS = [(size, False) for size in WIDTHS] + [(MOBILE_VIEWPORTS[0], True)]


def goto(page, route):
    page.evaluate('r => location.hash = r', route)
    expect(page.locator('main')).to_have_attribute('data-route', route)


def audit(page, label, shots, capture=False):
    result = page.evaluate("""async () => {
      await document.fonts.ready;
      await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
      const bad = [], wide = [];
      const root = document.querySelector('main');
      if(document.documentElement.scrollWidth>innerWidth+1) bad.push('page');
      if(root.querySelectorAll('h1').length!==1) bad.push('heading');
      if(root.querySelector('.katex-error,.math-fallback,[role=tab],.review-dialog')) bad.push('error');
      for(const a of root.querySelectorAll('.book-shell a,.book-tile')){
        const r=a.getBoundingClientRect();
        if(r.height<43.9 || r.left<0 || r.right>innerWidth+1) bad.push(a.href);
      }
      for(const e of root.querySelectorAll('.book-paper .formula,.book-paper .formula-inline')){
        if(!e.querySelector('math annotation')||!e.querySelector('.katex-html')) bad.push('math');
        if(e.clientWidth && e.scrollWidth>e.clientWidth+1){
          wide.push(e.querySelector('annotation').textContent);
          if(e.tabIndex!==0 || !e.ariaLabel || getComputedStyle(e).overflowX!=='auto')bad.push('focus');
        }
      }
      for(const e of root.querySelectorAll('.book-shell p,.book-row,.book-page,.book-shell h1,.book-shell h2'))
        if(e.scrollWidth>e.clientWidth+1)bad.push(e.innerText.slice(0,48));
      return {bad,wide};
    }""")
    if capture or result['bad']:
        page.screenshot(path=shots/(label+'.png'), full_page=True)
    assert not result['bad'], (label, result)
    return result['wide']


def run(url, shots):
    shots.mkdir(exist_ok=True, parents=True)
    errors, evidence, math = [], {}, {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=getenv('CHROMIUM_PATH') or None)
        for lang in ['en','ta']:
            page = browser.new_page(viewport={'width':390,'height':844}, is_mobile=True,
                                    has_touch=True, reduced_motion='reduce', service_workers='block')
            page.set_default_timeout(8000)
            page.on('pageerror', lambda e: errors.append(str(e)))
            def console(message):
                if message.type != 'error':
                    return
                source = message.location['url']
                # Chromium requests this unreferenced root icon on the baseline too.
                if source == urljoin(url, '/favicon.ico') and '404' in message.text:
                    print('BASELINE', source, message.text)
                    return
                errors.append((source, message.text))
            page.on('console', console)
            page.on('response', lambda r: errors.append(r.url) if r.status>=400 else None)
            page.on('request', lambda r: errors.append(r.url) if not r.url.startswith((url,'data:','blob:')) else None)
            page.goto(url+'?keep=1&lang='+lang+'#chapter-1')
            expect(page.locator('.book-tile')).to_have_count(2)
            assert page.locator('.study-paths a').evaluate_all('a=>a.map(x=>x.hash)') == [
                '#library-1/formulas','#library-1/theorems','#examples-1','#practice/1']
            for group, ids in GROUPS.items():
                start = 'library-1/'+group
                page.locator('.book-'+group).tap()
                expect(page.locator('.book-row')).to_have_count(len(ids))
                links = page.locator('.book-row').evaluate_all('a=>a.map(x=>x.hash.slice(1))')
                assert links == [start+'/'+k for k in ids]
                for i, route in enumerate(links):
                    page.locator('.book-row').nth(i).tap()
                    expect(page.locator('main')).to_have_attribute('data-route',route)
                    assert page.evaluate('scrollY') < 2
                    assert page.locator('h1').inner_text() in page.title()
                    assert page.locator('.book-back').get_attribute('href')=='#'+start
                    if group=='theorems':
                        assert page.locator('.book-paper section').count()==(2 if i<10 else 1)
                    for rel, target in [('prev',i-1),('next',i+1)]:
                        a=page.locator('.book-page[rel='+rel+']')
                        if target in range(len(ids)):
                            assert a.get_attribute('href')=='#'+links[target]
                        else:
                            assert not a.count()
                    tokens=page.locator('main annotation').all_text_contents()
                    if lang=='en':
                        math[route]=tokens
                    else:
                        assert sorted(tokens)==sorted(math[route]),route
                    page.locator('.book-back').tap()
                page.locator('.book-row').first.focus()
                page.keyboard.press('Enter')
                expect(page.locator('main')).to_be_focused()
                page.locator('[rel=next]').tap()
                page.locator('[rel=prev]').tap()
                page.go_back()
                expect(page.locator('main')).to_have_attribute('data-route',links[1])
                page.go_forward()
                expect(page.locator('main')).to_have_attribute('data-route',links[0])
                page.locator('#language').tap()
                page.reload()
                expect(page.locator('html')).to_have_attribute('lang','ta' if lang=='en' else 'en')
                expect(page.locator('.book-paper')).to_be_visible()
                assert '?keep=1#' in page.url
                page.locator('#language').tap()
                goto(page,start+'/unknown')
                expect(page.locator('.book-row')).to_have_count(14)
                page.locator('.book-back').tap()
            for (w,h), zoom in LAYOUTS:
                page.set_viewport_size({'width':w,'height':h})
                if zoom:
                    page.add_style_tag(content='html{font-size:200%!important}')
                size = lang+'-'+str(w)+('-zoom' if zoom else '')
                for route in ['chapter-1']+[f'library-1/{g}'+('/'+k if k else '') for g,ids in GROUPS.items() for k in ['']+ids]:
                    goto(page,route)
                    label=size+'-'+route.replace('/','-')
                    capture=route in ['chapter-1','library-1/theorems','library-1/formulas','library-1/formulas/adjoint','library-1/theorems/1.9','library-1/theorems/1.14']
                    evidence[label]=audit(page,label,shots,capture)
                print('PASS',size,flush=True)
            page.close()
        browser.close()
    (shots.parent/'widths.json').write_text(json.dumps(evidence,indent=1))
    (shots.parent/'equations.json').write_text(json.dumps(math,indent=1))
    assert not errors, errors
    print('PASS both languages, navigation, equations, proofs, errors, requests and',len(evidence),'layouts')


if __name__=='__main__':
    cli=argparse.ArgumentParser()
    cli.add_argument('url')
    cli.add_argument('shots',type=Path)
    args=cli.parse_args()
    run(args.url,args.shots)
