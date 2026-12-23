"""Run against a production-mode staged student reader on localhost."""
import argparse
import json
from pathlib import Path
from urllib.parse import urljoin
from os import getenv
from playwright.sync_api import sync_playwright, expect

FORMULAS = 'adjoint inverse orthogonal coding transformations echelon rank elementary systems inversion cramer gaussian consistency homogeneous'.split()
GROUPS = {'formulas': FORMULAS, 'theorems': [f'1.{i}' for i in range(1, 15)]}
WIDTHS = [(360,640), (360,802), (390,844), (412,870), (430,932), (768,1024),
          (1280,900), (844,390)]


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
        if(e.clientHeight && e.matches('main[data-route="library-1/formulas/adjoint"] .book-paper > section > .formula')
           && e.querySelector('.mtable') && e.scrollHeight>e.clientHeight) bad.push('vertical matrix overflow');
        if(e.clientWidth && e.scrollWidth>e.clientWidth+1){
          wide.push(e.querySelector('annotation').textContent);
          if(e.tabIndex!==0 || !e.ariaLabel || getComputedStyle(e).overflowX!=='auto')bad.push('focus');
        }
      }
      for(const e of root.querySelectorAll('.book-shell p,.book-row,.book-page,.book-shell h1,.book-shell h2'))
        if(e.scrollWidth>e.clientWidth+1)bad.push(e.innerText.slice(0,48));
      for(const summary of root.querySelectorAll('.mx-panel > summary,.mx-recall > summary')){
        const r=summary.getBoundingClientRect();
        if(r.height<44 || r.left<0 || r.right>innerWidth+1 || summary.scrollWidth>summary.clientWidth+1)
          bad.push('disclosure '+summary.innerText);
      }
      const paper=root.querySelector('.book-paper');
      if(paper){
        const text=paper.querySelector('section > p');
        if(text && parseFloat(getComputedStyle(text).fontSize)<16) bad.push('small body text');
        const explore=paper.querySelector('.mx-panel');
        if(explore && parseFloat(getComputedStyle(explore).paddingTop)!==0) bad.push('nested card padding');
      }
      return {bad,wide};
    }""")
    if capture or result['bad']:
        page.screenshot(path=shots/(label+'.png'), full_page=True)
    assert not result['bad'], (label, result)
    return result['wide']



def audit_matrix_topics(page, lang, shots):
    # Exercise the public reference pages independently of the teacher lab.
    for width, height in [(360,802), (390,844), (412,915)]:
        page.set_viewport_size({'width':width,'height':height})
        for topic in FORMULAS:
            goto(page,'library-1/formulas/'+topic)
            page.locator('.mx-panel > summary').tap()
            lab = page.locator('.mx-lab')
            expect(lab.locator('.mx-reset')).to_be_visible()
            expect(lab.locator('.mx-live annotation').first).to_be_attached()
            def check():
                result = lab.evaluate("""async el => {
                  await document.fonts.ready;
                  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
                  const rect=el.getBoundingClientRect();
                  const overflow=[...el.querySelectorAll('.formula,button,.mx-grid')].some(n=>n.scrollWidth>n.clientWidth+1);
                  const small=[...el.querySelectorAll('button')].some(n=>n.offsetHeight<44 || n.offsetWidth<44);
                  return [Math.round(rect.top),Math.round(rect.bottom),overflow,small,document.documentElement.scrollWidth];
                }""")
                assert result[0]>=0 and result[1]<=height and not any(result[2:4]) and result[4]<=width+1, (topic,lang,width,result)
                return lab.locator('.mx-live annotation').all_text_contents()
            initial = check()
            if topic=='adjoint':
                adj = [[1,-1,2],[-1,2,-4],[1,-2,5]]
                for k in range(9):
                    i,j=divmod(k,3)
                    lab.locator('.mx-source button').nth(k).tap()
                    assert check()[-1]==rf'(\operatorname{{adj}} A)_{{{j+1}{i+1}}}=A_{{{i+1}{j+1}}}={adj[j][i]}'
                    expect(lab.locator('.mx-target span').nth(3*j+i)).to_have_class('mx-hit')
                    expect(lab.locator('.mx-cut')).to_have_count(4)
            elif topic!='inverse':
                buttons=lab.locator('.mx-options button')
                expected={
                    'orthogonal':['(2,0)','(0,-2)','(-2,0)','(0,2)'],
                    'coding':['17&26','22&37','9&10'],
                    'transformations':[r'2&3&8\\1&1&3',r'2&2&6\\2&3&8',r'1&1&3\\0&1&2'],
                    'echelon':[r'2&3&8',r'0&\boxed{1}&2',r'0&0&0'],
                    'rank':[r'|A|=0,\quad\rho(A)=2',r'|A|=1,\quad\rho(A)=3',r'|A|=2,\quad\rho(A)=3'],
                    'elementary':[r'1&1\\1&2',r'1&0\\-1&1',r'2&-1\\-1&1'],
                    'systems':['2-1=1','1-2=-1','3-0=3'],
                    'consistency':['-2y=-2','0=0','0=2'],
                    'homogeneous':['(x,y)=(0,0)','(x,y)=(-1,1)','(x,y)=(1,-1)']
                }.get(topic,['(x,y)=(2,1)','(x,y)=(1,2)','(x,y)=(3,0)'])
                expect(buttons).to_have_count(len(expected))
                expect(page.locator('.mx-recall p')).to_be_hidden()
                for k,token in enumerate(expected):
                    if k==1:
                        buttons.nth(k).press('Enter')
                    else:
                        buttons.nth(k).tap()
                    expect(buttons.nth(k)).to_have_attribute('aria-pressed','true')
                    eq=check()
                    assert token in '\n'.join(eq), (topic, k, eq)
                    if k:
                        assert eq!=initial
                    if topic in ('orthogonal','consistency'):
                        expect(lab.locator('svg[role=img]')).to_be_visible()
            else:
                undo=lab.locator(':scope > button').first
                for t in [2,1,0]:
                    lab.locator('.mx-options button').nth(t).tap()
                    eq=check()
                    assert eq[0].endswith('='+str(2*t))
                    if t:
                        assert eq[1]==rf'A^{{-1}}=\dfrac{{1}}{{{2*t}}}\begin{{bmatrix}}{t}&-1\\0&2\end{{bmatrix}}'
                        undo.press('Enter')
                        assert check()[-1]==r'A^{-1}A=AA^{-1}=I_2'
                        undo.tap()
                        assert check()==eq
                    else:
                        expect(undo).to_be_disabled()
                        assert eq[-1]==r'A\binom{1}{0}=A\binom{0}{2}=\binom{2}{0}'
            page.screenshot(path=shots/f'{topic}-{lang}-{width}.png')
            lab.locator('.mx-reset').tap()
            assert check()==initial
            page.locator('.mx-recall summary').tap()
            expect(page.locator('.mx-recall p')).to_be_visible()
            assert not page.locator('.katex-error,.math-fallback').count()
    page.set_viewport_size({'width':390,'height':844})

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
                expect(page.locator('.ch1-top-nav')).to_have_count(0)
                for i, route in enumerate(links):
                    page.locator('.book-row').nth(i).tap()
                    expect(page.locator('main')).to_have_attribute('data-route',route)
                    assert page.evaluate('scrollY') < 2
                    assert page.locator('h1').inner_text() in page.title()
                    assert page.locator('.book-back').get_attribute('href')=='#'+start
                    if group=='theorems':
                        assert page.locator('.book-paper section').count()==(2 if i<10 else 1)
                    top=page.locator('.ch1-top-nav')
                    expect(page.locator('.book-top + .ch1-top-nav + h1')).to_be_visible()
                    labels=['← Previous','Next →'] if lang=='en' else ['← முந்தையது','அடுத்து →']
                    expect(top.locator('.book-page')).to_have_text(labels)
                    for slot,(rel,target) in enumerate([('prev',i-1),('next',i+1)]):
                        bottom=page.locator('.book-paper + .book-pages a[rel='+rel+']')
                        action=top.locator('.book-page').nth(slot)
                        if target in range(len(ids)):
                            assert action.get_attribute('rel')==rel
                            assert action.get_attribute('href')==bottom.get_attribute('href')=='#'+links[target]
                        else:
                            assert action.get_attribute('aria-disabled')=='true'
                            assert action.get_attribute('href') is None
                            assert not bottom.count()
                    assert page.locator('.mx-panel').count()==int(group=='formulas')
                    tokens=page.locator('main annotation').all_text_contents()
                    if lang=='en':
                        math[route]=tokens
                    else:
                        assert sorted(tokens)==sorted(math[route]),route
                    page.locator('.book-back').tap()
                page.locator('.book-row').first.focus()
                page.keyboard.press('Enter')
                expect(page.locator('main')).to_be_focused()
                page.locator('.ch1-top-nav [rel=next]').tap()
                expect(page.locator('main')).to_have_attribute('data-route',links[1])
                page.locator('.ch1-top-nav [rel=prev]').tap()
                expect(page.locator('main')).to_have_attribute('data-route',links[0])
                page.locator('.book-paper + .book-pages [rel=next]').tap()
                page.locator('.book-paper + .book-pages [rel=prev]').tap()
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
            audit_matrix_topics(page, lang, shots)
            for w,h in WIDTHS+[(360,800)]:
                page.set_viewport_size({'width':w,'height':h})
                zoom=h==800 and w==360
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
