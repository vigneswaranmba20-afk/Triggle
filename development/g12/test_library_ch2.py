"""Run against a production-mode staged student reader on localhost."""
import argparse
from contextlib import contextmanager
from functools import partial
from http.server import ThreadingHTTPServer
from tempfile import TemporaryDirectory
from threading import Thread
import json
from math import cos, sin, tau
from os import getenv
from pathlib import Path
from urllib.parse import urljoin, urlsplit
from playwright.sync_api import sync_playwright, expect

from discovery import discovery_labs

# Explore activities must remain available independently of retired video files.
LABS = discovery_labs()
LAB_ROUTES = {
    9: ('library-2/formulas/square-root', 'library-2/theorems/square-root-derivation'),
    10: ('library-2/definitions/argument', 'library-2/formulas/principal-argument'),
    11: ('library-2/definitions/polar-form', 'library-2/formulas/polar-euler',
         'library-2/formulas/polar-operations', 'library-2/theorems/polar-property-1',
         'library-2/theorems/polar-property-2', 'library-2/theorems/polar-property-3'),
    12: ('library-2/formulas/de-moivre-powers', 'library-2/theorems/de-moivre'),
    13: ('library-2/definitions/roots-of-unity', 'library-2/formulas/roots-and-unity',
         'library-2/theorems/nth-roots-and-unity'),
}
assert {item['id']: tuple(item['routes']) for item in LABS} == LAB_ROUTES
DISCOVERY = {route: item for item in LABS for route in item['routes']}
assert len(LABS) == 5 and len(DISCOVERY) == 15


def no_video(page):
    expect(page.locator('main video, main source[type^="video/"], .glee-eureka-video')).to_have_count(0)
    assert not page.locator('main [src], main a[href]').evaluate_all(r"""elements => elements
      .map(e => e.getAttribute('src') || e.getAttribute('href'))
      .filter(value => /\.(?:mp4|webm|m4v|mov)(?:[?#]|$)/i.test(value))""")


def calm_navigation(page, group, ids, index, lang):
    shell = page.locator('.glee-shell.calm-reference')
    expect(shell).to_have_count(1)
    nav = shell.locator('.calm-top-nav')
    expect(nav).to_be_visible()
    assert nav.get_attribute('aria-label')
    assert nav.evaluate("""nav => !!(nav.compareDocumentPosition(
        nav.closest('.glee-shell').querySelector('article')) & Node.DOCUMENT_POSITION_FOLLOWING)""")
    for rel, offset, text in [
        ('prev', -1, 'Previous' if lang == 'en' else 'முந்தையது'),
        ('next', 1, 'Next' if lang == 'en' else 'அடுத்து'),
    ]:
        target = index + offset
        link = nav.locator(f'a[rel="{rel}"]')
        expect(link).to_have_count(int(0 <= target < len(ids)))
        if 0 <= target < len(ids):
            assert link.get_attribute('href') == f'#library-2/{group}/{ids[target]}'
            assert text in link.inner_text()

    # Exercise the actual controls at both category boundaries, not just hrefs.
    if index in (0, len(ids) - 1):
        outgoing, returning, target = ('next', 'prev', 1) if index == 0 else ('prev', 'next', index - 1)
        nav.locator(f'a[rel="{outgoing}"]').tap()
        expect(page.locator('main')).to_have_attribute('data-route', f'library-2/{group}/{ids[target]}')
        page.locator(f'.calm-top-nav a[rel="{returning}"]').tap()
        expect(page.locator('main')).to_have_attribute('data-route', f'library-2/{group}/{ids[index]}')


def test_lab(page, route, lang, shots):
    lab = page.locator('.glee-lab')
    asset = DISCOVERY.get(route)
    expect(lab).to_have_count(int(bool(asset)))
    if not asset:
        return
    lesson = asset['id']
    assert lab.get_attribute('data-lesson') == str(lesson)
    assert lab.get_attribute('open') is None
    assert lab.evaluate("""lab => {
        const key = lab.closest('article').querySelector('.book-key');
        return !!lab.closest('.calm-reference') && !lab.contains(key) &&
          !!(key.compareDocumentPosition(lab) & Node.DOCUMENT_POSITION_FOLLOWING);
    }""")
    summary = lab.locator(':scope > summary')
    assert summary.inner_text() == ('Explore' if lang == 'en' else 'ஆராய்ந்து பாருங்கள்')
    summary.press('Enter')
    reveal = lab.locator('button[aria-expanded]')
    expect(reveal).to_have_attribute('aria-expanded', 'true')
    expect(lab.locator('.glee-svg:visible').first).to_be_visible()
    expect(lab.locator('.discovery-recall details')).not_to_have_attribute('open', '')
    inline = lab.locator('input:visible').evaluate_all("els=>els.map(e=>[e.name,e.min,e.max,e.step])")
    expected = [['r','0','5','0.1'],['theta','-180','180','1']] if lesson == 11 else []
    if route.split('/')[-1] in ('polar-operations','polar-property-2','polar-property-3'):
        expected.append(['s','0','5','1'])
    if lesson == 13:
        expected.append(['order','1','12','1'])
    assert inline == expected, (route, inline)
    if lesson == 10:
        choices = lab.locator('.discovery-controls > .discovery-buttons button')
        expect(choices).to_have_count(4)
        for index, (angle, coords) in enumerate([
                (r'\dfrac{\pi}{4}', '1, 1'), (r'\dfrac{3\pi}{4}', '-1, 1'),
                (r'-\dfrac{3\pi}{4}', '-1, -1'), (r'-\dfrac{\pi}{4}', '1, -1')]):
            choices.nth(index).tap()
            expect(choices.nth(index)).to_have_attribute('aria-pressed', 'true')
            assert coords in lab.locator('svg.glee-svg').text_content()
            assert r'\operatorname{Arg}(z)=' + angle + '=' in ''.join(lab.locator('annotation').all_text_contents())
        choices.nth(1).tap()
    reveal.press('Space')
    expect(reveal).to_have_attribute('aria-expanded', 'false')
    assert not lab.locator('.glee-svg:visible').count()
    if lesson == 9:
        assert lab.locator('.discovery-grid .formula').count() == 4
    reveal.press('Space')
    expect(lab.locator('.glee-svg:visible').first).to_be_visible()
    assert lab.locator('.discovery-result').inner_text()
    no_video(page)
    if route == asset['routes'][0]:
        controls(page, lab, lesson, lang, shots)
    summary.press('Enter')
    expect(lab).not_to_have_attribute('open', '')


def controls(page, lab, lesson, lang, shots):
    def set_value(name, value):
        lab.locator(f'[name="{name}"]').evaluate("""(e,v)=>{
          e.value=v;
          e.dispatchEvent(new Event(e.tagName==='SELECT'?'change':'input',{bubbles:true}));
        }""", str(value))

    def output():
        return lab.locator('.discovery-result').inner_text()

    def drawing():
        return lab.locator('svg.glee-svg').first.evaluate('e=>e.innerHTML')

    reveal = lab.locator('button[aria-expanded]')
    lab.locator('details').evaluate_all('ds=>ds.forEach(d=>d.open=true)')
    assert page.evaluate("matchMedia('(prefers-reduced-motion: reduce)').matches")
    for width, height in WIDTHS + [(360, 800)]:
        page.set_viewport_size(dict(width=width, height=height))
        zoom = (width, height) == (360, 800)
        if zoom:
            page.evaluate("document.documentElement.style.setProperty('font-size','200%','important')")
        issues = lab.evaluate("""async lab => {
          await document.fonts.ready;
          await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
          const bad = [];
          if (document.documentElement.scrollWidth > innerWidth+1) bad.push('page');
          for(const el of lab.closest('article').querySelectorAll('.glee-lab,.glee-lab :is(button,summary,input,select,.formula,p)')){
            const rect = el.getBoundingClientRect();
            if (!rect.width) continue;
            if(el.matches('.formula') && el.scrollHeight > el.clientHeight && getComputedStyle(el).overflowY !== 'visible')
              bad.push('vertical-overflow ' + el.textContent.slice(0,50));
            if(rect.left < -1 || rect.right > innerWidth+1) bad.push(el.tagName);
            if(el.matches('button,summary,input,select') && rect.height<43.9) bad.push('touch');
            if(el.scrollWidth>el.clientWidth+1 && !(el.matches('.formula-scroll') && el.tabIndex===0 && el.ariaLabel))
              bad.push('overflow '+el.textContent.slice(0,50));
          }
          for(const svg of lab.querySelectorAll('svg.glee-svg')) {
            if(!svg.getAttribute('aria-label')) bad.push('description');
            const view=svg.viewBox.baseVal, labels=[...svg.querySelectorAll('text')].map(t=>t.getBBox());
            for(const [i,a] of labels.entries()){
              if(a.x<0||a.y<0||a.x+a.width>view.width||a.y+a.height>view.height) bad.push('label');
              for(const b of labels.slice(0,i)) if(a.x<b.x+b.width&&b.x<a.x+a.width&&a.y<b.y+b.height&&b.y<a.y+a.height)
                bad.push('overlap');
            }
          }
          return bad;
        }""")
        assert not issues, (lesson, lang, width, zoom, issues)
        if zoom and lesson == 10:
            # Shallow fourth-quadrant rays put the coordinate label near Re.
            # Check every position, including axes and origin, at maximum zoom.
            errors = lab.evaluate("""lab => {
              const [a,b] = lab.querySelectorAll('input');
              const saved = [a.value,b.value], bad = [];
              const set = (x,y) => {
                a.value=x;
                b.value=y;
                a.dispatchEvent(new Event('input',{bubbles:true}));
              };
              for (let x=+a.min; x<=+a.max; x++) for (let y=+b.min; y<=+b.max; y++) {
                set(x,y);
                const svg = lab.querySelector('.glee-svg');
                const labels = [...svg.querySelectorAll('text')].map(t=>t.getBBox());
                for (const [i,u] of labels.entries()) {
                  if (u.x<0 || u.y<0 || u.x+u.width>240 || u.y+u.height>208) bad.push([x,y,'outside']);
                  for (const v of labels.slice(0,i))
                    if (u.x<v.x+v.width && v.x<u.x+u.width && u.y<v.y+v.height && v.y<u.y+u.height)
                      bad.push([x,y,'overlap']);
                }
                const point=svg.querySelector('circle');
                const t=Math.atan2(y,x), r=(x||y)?74:0;
                if (Math.hypot(point.cx.baseVal.value-120-r*Math.cos(t),
                               point.cy.baseVal.value-104+r*Math.sin(t))>.01) bad.push([x,y,'point']);
                const arcs=svg.querySelectorAll('path[d*=" A"]');
                if (arcs.length!==Number(!!t)+Number(!!(x*y))) bad.push([x,y,'arcs']);
                for (const [i,arc] of arcs.entries()) {
                  const radius=i?53:34, sweep=i?Math.atan(Math.abs(y/x)):Math.abs(t);
                  const length=arc.getTotalLength(), end=arc.getPointAtLength(length);
                  if (Math.abs(length-radius*sweep)>.1 ||
                      Math.hypot(end.x-120-radius*Math.cos(t),end.y-104+radius*Math.sin(t))>.1)
                    bad.push([x,y,'angle']);
                }
              }
              set(...saved);
              return bad;
            }""")
            assert not errors, (lang, errors)
        if zoom:
            page.evaluate("document.documentElement.style.removeProperty('font-size')")
    page.set_viewport_size(dict(width=390, height=844))
    # The final iteration changed both viewport and root font size. Let the
    # reader restore its KaTeX rows before Playwright measures the capture.
    lab.evaluate('''async lab => {
      await document.fonts.ready;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      if (lab.scrollWidth > lab.clientWidth + 1) throw Error('Explore overflow after text reset');
    }''')
    lab.screenshot(path=shots / f'gold-{lang}-{lesson}.png', style='body>header{position:static!important}')
    before, prev = drawing(), output()
    name, value = {9:('a',3),10:('x',1),11:('theta',-180),12:('n',8),13:('order',12)}[lesson]
    set_value(name, value)
    assert drawing() != before and output() != prev, lesson
    if lesson == 9:
        reveal.click()
        assert lab.locator('.discovery-grid .formula').count() == 4
        reveal.click()
        for val in [101, '', 'Infinity']:
            set_value('a', val)
            assert reveal.is_disabled() and lab.locator('[role=status]').inner_text()
        set_value('a', 0)
        set_value('b', 0)
        assert lab.locator('.glee-svg circle').count() == 1 and not lab.locator('.discovery-grid').count()
    elif lesson == 10:
        for x, y, angle in [(1,0,'0'), (-1,0,r'\pi'), (0,1,r'\dfrac{\pi}{2}'), (0,-1,r'-\dfrac{\pi}{2}')]:
            set_value('x', x)
            set_value('y', y)
            assert r'\operatorname{Arg}(z)=' + angle + '=' in ''.join(lab.locator('annotation').all_text_contents())
        set_value('x', 0)
        set_value('y', 0)
        assert lab.locator('.glee-svg path').count() == 1  # Axes alone.
    elif lesson == 11:
        assert r'\operatorname{Arg}(z)=180^\circ' in lab.locator('annotation').all_text_contents()
        set_value('r', 0)
        assert lab.locator('.glee-svg circle').count() == 1
        set_value('s', 0)
        assert ('undefined' if lang == 'en' else 'வரையறுக்கப்படாது') in output()
    elif lesson == 12:
        assert 'z^{8}=16' in lab.locator('annotation').all_text_contents()
        for n in (-4, -1, 0, 1):
            set_value('n', n)
            assert 'z^{'+str(n)+'}=' in ''.join(lab.locator('annotation').all_text_contents())
    else:
        assert page.locator('.glee-figure').count() == 1
        order = lab.locator('input[name=order]')
        unity = lab.locator('.glee-figure .zen-integer')
        target = lab.locator('.zen-target-picker .zen-integer')
        minus, plus = unity.locator('button').all()
        target_order = target.locator('[name=target-order]')
        expect(plus).to_be_disabled()
        order.press('Home')
        expect(minus).to_be_disabled()
        for n in range(1,13):
            if n > 1:
                plus.tap()
            expect(order).to_have_value(str(n))
            expect(unity.locator('output')).to_have_text(str(n))
            expect(target_order).to_have_value(str(n))
            expect(target.locator('output')).to_have_text(str(n))
            assert lab.locator('.glee-figure svg circle:not(.glee-axes circle)').count() == n+1
            assert f'S={int(n==1)},\\quad P={(-1)**(n-1)}' in lab.locator('annotation').all_text_contents()
        minus.tap()
        expect(order).to_have_value('11')
        target_order.press('Home')
        expect(order).to_have_value('1')
        target.locator('button').last.tap()
        expect(order).to_have_value('2')
        target_order.press('ArrowRight')
        expect(order).to_have_value('3')
        expect(target_order).to_be_focused()
        result = lab.locator('.zen-target annotation')
        assert r'|w|=\sqrt[3]{8}=2' in result.all_text_contents()
        assert r'180^\circ=\pi\,\mathrm{rad}' in result.all_text_contents()
        set_value('radius', 0)
        assert 'w=0' in lab.locator('annotation').all_text_contents()
    lab.locator('.zen-actions button').last.click()
    expect(reveal).to_have_attribute('aria-expanded', 'true')
    assert drawing() == before
    reveal.click()
    expect(reveal).to_have_attribute('aria-expanded', 'false')
    assert not lab.locator('.glee-svg:visible').count()
    reveal.click()
    assert drawing() == before
    print('PASS GOLD', lesson, lang, 'controls, keyboard, reduced motion, 7 widths and zoom', flush=True)


GROUPS = {
    'definitions': [
        'imaginary-unit', 'rectangular-form', 'equality', 'argand-plane',
        'conjugate', 'modulus', 'circle-locus', 'polar-form', 'argument', 'roots-of-unity'
    ],
    'formulas': [
        'powers-of-i', 'complex-arithmetic', 'conjugation', 'modulus', 'square-root',
        'principal-argument', 'polar-euler', 'polar-operations', 'de-moivre-powers', 'roots-and-unity'
    ],
    'theorems': [
        'multiplicative-inverse', 'conjugate-sum-product', 'conjugate-real-imaginary',
        'triangle-inequality', 'modulus-product-quotient', 'square-root-derivation',
        'polar-property-1', 'polar-property-2', 'polar-property-3',
        'de-moivre', 'de-moivre-corollaries', 'nth-roots-and-unity'
    ]
}
WIDTHS = [(360, 640), (360, 802), (390, 844), (412, 915), (430, 932), (768, 1024), (1280, 900)]


def goto(page, route):
    page.evaluate('r => location.hash = r', route)
    expect(page.locator('main')).to_have_attribute('data-route', route)


def open_explanations(page):
    # Keep the shared unity diagram in its reference location for geometry checks.
    page.locator('.glee-lab').evaluate_all('items => items.forEach(d => d.open = false)')
    page.locator('.calm-detail:not(.glee-lab):not(.glee-proof-section)').evaluate_all(
        'items => items.forEach(d => d.open = true)')


def select_proof(page, mode):
    proof = page.locator('details.glee-proof-section')
    expect(proof).to_have_count(1)
    if proof.get_attribute('open') is None:
        proof.locator(':scope > summary').press('Enter')
    expect(proof).to_have_attribute('open', '')
    button = page.locator(f'[data-proof-mode="{mode}"]')
    button.evaluate("e => e.scrollIntoView({block:'center', behavior:'instant'})")
    # Older Blink builds sometimes hit a zero-height KaTeX vlist span
    # at one pixel row over the switch. Require clear targets on both sides
    # of the center, reject any actual overlay, and use a real pointer click.
    position = button.evaluate("""button => {
        const box = button.getBoundingClientRect();
        const x = Math.round(box.left + box.width / 2);
        const y = Math.round(box.top + box.height / 2);
        const clear = [0, -4, 4, -8, 8, -12, 12].filter(dy => {
            const hit = document.elementFromPoint(x, y + dy);
            if (hit === button) return true;
            if (hit?.matches('.katex .vlist > span') && hit.getBoundingClientRect().height === 0)
                return false;
            throw Error('Obstructed proof control at ' + dy + ': ' + hit?.outerHTML.slice(0, 120));
        });
        if (clear.length < 5 || !clear.some(d => d < 0) || !clear.some(d => d > 0))
            throw Error('Insufficient clear proof targets: ' + clear);
        return {x: x - box.left, y: y + clear[0] - box.top};
    }""")
    button.click(position=position)
    expect(button).to_have_attribute('aria-pressed', 'true')
    expect(page.locator(f'[data-proof-panel="{mode}"]')).to_be_visible()


def audit(page, label, shots, capture=False):
    result = page.evaluate(r"""async () => {
      await document.fonts.ready;
      await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
      const bad = [], wide = [];
      const root = document.querySelector('main');
      if (document.documentElement.scrollWidth > innerWidth + 1) bad.push('page-overflow:' + document.documentElement.scrollWidth + '>' + innerWidth);
      if (root.dataset.route === 'chapter-2') {
        const tiles = [...root.querySelectorAll('.hub-tile')].map(a => a.getBoundingClientRect());
        const columns = root.querySelector('.study-paths').clientWidth <= 16*parseFloat(getComputedStyle(root).fontSize) ? 1 : 2;
        if (tiles.length !== 6 || tiles.some((r,i) => Math.abs(r.width-tiles[0].width)>1 ||
            Math.abs(r.height-tiles[0].height)>1 || r.x!==tiles[i%columns].x ||
            r.y!==tiles[i-i%columns].y) || (columns===2 && tiles[0].right>tiles[1].left)) bad.push('chapter grid');
      }
      if (root.dataset.route === 'g12-ch2-ex2.9-q1') {
        const buttons = [...root.querySelectorAll('.options button')];
        if (buttons.some(b => getComputedStyle(b).borderWidth !== '0px' || b.scrollWidth > b.clientWidth+1 ||
            (innerWidth >= 360 && parseFloat(getComputedStyle(document.documentElement).fontSize) <= 16 &&
             b.offsetTop !== buttons[0].offsetTop))) bad.push('short MCQ options');
      }
      const normalSize = parseFloat(getComputedStyle(document.documentElement).fontSize) <= 16;
      if (root.dataset.route.endsWith('/roots-and-unity')) {
        const key = [...root.querySelectorAll('.book-key')].find(e =>
          e.querySelector('annotation')?.textContent.startsWith(String.raw`w_k=\sqrt[n]{r}`));
        if (!key) bad.push('nth-root missing');
        // Calm first introduces roots of unity. The unchanged general-root
        // formula is checked geometrically when its explanation is expanded.
        if (key && !key.closest('details:not([open])')) {
          const ops = [...key.querySelectorAll('.katex-html .mop')].filter(e => ['cos','sin'].includes(e.textContent));
          if (ops.length !== 2 || key.querySelectorAll('.katex-html .mfrac').length !== 2)
            bad.push('nth-root structure');
          // The two terms fit together at standard size. With enlarged text,
          // they may stack inside a single pair of parentheses.
          if (normalSize && ops.length === 2 &&
              Math.abs(ops[0].getBoundingClientRect().top - ops[1].getBoundingClientRect().top) > 1)
            bad.push('unnecessary nth-root break');
        }
      }
      if (root.querySelectorAll('h1').length !== 1) bad.push('heading-count');
      if (root.querySelector('.katex-error,.math-fallback,[role=tab],.review-dialog')) bad.push('katex-or-ui-error');
      for (const a of root.querySelectorAll('.book-shell a,.book-tile,.glee-mode-btn,.zen-integer button,.zen-integer input,.glee-why summary,.calm-detail>summary,.glee-proof-section>summary,.glee-lab>summary')) {
        const r = a.getBoundingClientRect();
        if (r.width === 0 && r.height === 0) continue;
        if (r.height < 43.9 || r.left < -1 || r.right > innerWidth + 1) {
          bad.push('target:' + (a.getAttribute('href') || a.textContent.trim().slice(0, 20)) + ':' + Math.round(r.height));
        }
        if (a.matches('.calm-detail>summary,.glee-lab>summary') && a.scrollWidth > a.clientWidth + 1)
          bad.push('summary-overflow:' + a.textContent.trim().slice(0, 40));
      }
      for (const e of root.querySelectorAll('.book-paper .formula,.book-paper .formula-inline')) {
        if (e.closest('[hidden]') || (e.closest('details') && !e.closest('details').open)) continue;
        const glyphs = e.querySelector('.katex-html');
        if (!e.querySelector('math annotation') || !glyphs || !glyphs.getBoundingClientRect().height)
          bad.push('math-missing');
        if (glyphs?.classList.contains('glee-stacked')) {
          // Check the visual symbols as well as the original accessible expression.
          const original = document.createElement('span');
          const tex = e.querySelector('annotation').textContent;
          katex.render(tex, original, {displayMode:e.classList.contains('formula'), strict:'ignore'});
          const symbols = node => {
            const copy = node.querySelector('.katex-html').cloneNode(true);
            // KaTeX draws extra-tall parentheses using SVG paths.
            for (const paren of copy.querySelectorAll('.mopen,.mclose')) {
              const path = paren.querySelector('.delimsizing.mult svg path');
              if (path) {
                // Tall square brackets have straight horizontal and vertical
                // strokes. Round parentheses include curves in this KaTeX build.
                const square = /^[MmHhVvZz\d.\s-]+$/.test(path.getAttribute('d'));
                paren.textContent = (square ? '[]' : '()')[Number(paren.matches('.mclose'))];
              }
            }
            return copy.textContent.replace(/[\s\u200b]/g, '');
          };
          // KaTeX serializes aligned HTML by column. For a single-column
          // reflow independently serialize the source in reading order.
          let visual = original;
          if (glyphs.classList.contains('glee-rows') && tex.startsWith('\\begin{aligned}')) {
            visual = document.createElement('span');
            const rows = tex.replace('\\begin{aligned}', '\\begin{gathered}')
              .replace('\\end{aligned}', '\\end{gathered}').replaceAll('&', ' ');
            katex.render(rows, visual, {displayMode:true, strict:'ignore'});
          }
          if (symbols(e) !== symbols(visual) ||
              e.querySelector('math').outerHTML !== original.querySelector('math').outerHTML)
            bad.push('changed-expression:' + tex);
          if (!glyphs.querySelector('.mtable')) bad.push('missing-rows:' + tex);
        }
        // A single pixel of KaTeX overhang created a nested Android scrollbar
        // beside the inverse tangent on definitions/argument. Do not clip it.
        if (e.clientHeight && e.scrollHeight > e.clientHeight && getComputedStyle(e).overflowY !== 'visible')
          bad.push('vertical-overflow:' + e.querySelector('annotation').textContent);
        if (e.clientWidth && e.scrollWidth > e.clientWidth + 1) {
          wide.push(e.querySelector('annotation').textContent);
          if (normalSize && innerWidth >= 360 && e.closest('.glee-paper'))
            bad.push('unnecessary-scroll:' + wide.at(-1));
          if (e.tabIndex !== 0 || !e.ariaLabel || getComputedStyle(e).overflowX !== 'auto') bad.push('focus-scroll');
        }
      }
      for (const e of root.querySelectorAll('.book-shell p,.book-row,.book-page,.book-shell h1,.book-shell h2')) {
        if (e.closest('[hidden]') || (e.closest('details') && !e.closest('details').open)) continue;
        if (e.scrollWidth > e.clientWidth + 1) bad.push('clip:' + e.innerText.slice(0, 40));
      }
      return {bad, wide};
    }""")
    if capture or result['bad']:
        # Full-page PNG capture on shared CI runners can exceed the 8s interaction budget.
        page.screenshot(path=shots / (label + '.png'), full_page=True, timeout=30_000)
    assert not result['bad'], (label, result)
    return result['wide']


DIAGRAMS = {'argand-plane', 'conjugate', 'modulus', 'circle-locus', 'argument', 'roots-of-unity'}


def audit_diagram(page, name, lang, width, shots):
    figures = page.locator('.glee-figure')
    expect(figures).to_have_count(2 if name in ('modulus', 'equal-modulus') else 1)
    figure = figures.nth(1 if name == 'equal-modulus' else 0)
    expect(figure).to_be_visible()
    figure.scroll_into_view_if_needed()
    expect(figure.locator('svg.glee-svg')).to_be_visible()
    control = figure.locator('input[name=order]')
    if name == 'roots-of-unity':
        expect(control).to_have_value('3')
        expect(figure.locator('select')).to_have_count(0)
        assert control.evaluate('e=>[e.type,e.min,e.max,e.step]') == ['range','1','12','1']
    for n in ((1, 2, 4, 3) if name == 'roots-of-unity' else (0,)):
        if n:
            control.press('Home')
            for _ in range(n - 1):
                control.press('ArrowRight')
            expect(control).to_have_value(str(n))
        label = f'{lang}-{width}-{name}-{n}'
        data = figure.evaluate(r"""async fig => {
          await document.fonts.ready;
          await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
          const svg = fig.querySelector('.glee-svg'), view = svg.viewBox.baseVal;
          const bad = [], labels = [...svg.querySelectorAll('text')];
          const boxes = labels.map(e => e.getBBox());
          const intersects = (a,b,d) => b.x < a.x+a.width+d && a.x < b.x+b.width+d &&
                                         b.y < a.y+a.height+d && a.y < b.y+b.height+d;
          for (const [i,b] of boxes.entries()) {
            if (!b.width || !b.height || b.x < 2 || b.y < 2 ||
                b.x+b.width > view.width-2 || b.y+b.height > view.height-2)
              bad.push('clipped ' + labels[i].textContent);
            for (let j=0; j<i; j++) if (intersects(b,boxes[j],2))
              bad.push(labels[i].textContent+' overlaps '+labels[j].textContent);
          }
          // Test the stroke itself, not a diagonal's or circle's bounding rectangle.
          for (const shape of svg.querySelectorAll('line,polyline,polygon,circle,path')) {
            const style = getComputedStyle(shape);
            if (style.stroke === 'none' && !shape.matches('circle,.glee-axes polygon')) continue;
            const margin = 1.5 + (style.stroke === 'none' ? 0 : parseFloat(style.strokeWidth)/2);
            const bounds = shape.getBBox(), length = shape.getTotalLength();
            for (const [i,b] of boxes.entries()) {
              if (!intersects(bounds,b,margin)) continue;
              for (let k=0; k<=length; k+=.5) {
                const p = shape.getPointAtLength(k);
                if (p.x>b.x-margin && p.x<b.x+b.width+margin && p.y>b.y-margin && p.y<b.y+b.height+margin) {
                  bad.push(labels[i].textContent+' touches '+shape.tagName);
                  break;
                }
              }
            }
          }
          const axes = svg.querySelector('.glee-axes');
          const coords = e => [e.cx.baseVal.value, e.cy.baseVal.value, e.r.baseVal.value];
          const [x,y] = coords(axes.querySelector('circle'));
          const [h,v] = axes.querySelectorAll('line');
          if (h.y1.baseVal.value!==y || h.y2.baseVal.value!==y || v.x1.baseVal.value!==x ||
              v.x2.baseVal.value!==x || svg.querySelector('.glee-axes ~ polygon[fill]'))
            bad.push('axes or origin');
          for (const e of [document.documentElement, fig, ...fig.querySelectorAll('figcaption,.glee-region,.formula,.formula-inline')])
            if (e.scrollWidth > e.clientWidth+1) bad.push('overflow '+e.tagName);
          const arc = svg.querySelector('.glee-turn');
          const length = arc?.getTotalLength();
          return {bad, labels:labels.map(e=>e.textContent), origin:[x,y],
                  dots:[...svg.querySelectorAll('circle')].filter(e=>!axes.contains(e)).map(coords),
                  caption:fig.querySelector('figcaption').textContent, alt:svg.getAttribute('aria-label'),
                  maths:[...fig.querySelectorAll('annotation')].map(e=>e.textContent),
                  length, arc:arc && [0,.5,1].map(t=>{
                    const p=arc.getPointAtLength(t*length);
                    return [p.x-x,y-p.y];
                  })};
        }""")
        if data['bad']:
            figure.screenshot(path=shots / (label + '.png'))
        assert not data['bad'], (label, data['bad'])
        assert {'Re', 'Im', 'O'} <= set(data['labels'])
        assert data['alt'] and data['alt'] in data['caption']
        assert any('அ' <= c <= '௿' for c in data['alt']) == (lang == 'ta')
        dots = data['dots']
        if n:
            assert data['origin'] == [140, 100] and dots[0] == [140, 100, 64]
            assert len(dots) == n + 1
            names = {1:['1'], 2:['1','−1'], 3:['1','ω','ω²'], 4:['1','i','−1','−i']}
            assert data['labels'][3:] == ['θ', *names[n]]
            for k, (x, y, _) in enumerate(dots[1:]):
                assert abs(x-140-64*cos(tau*k/n)) < .1 and abs(y-100+64*sin(tau*k/n)) < .1, label
            # Check the swept angle, direction and endpoint, including the full turn.
            radius = data['arc'][0][0]
            assert radius > 0 and abs(data['length']/radius - tau/n) < .01, label
            for t, (x,y) in zip((0,.5,1), data['arc']):
                assert abs(x-radius*cos(t*tau/n)) < .1 and abs(y-radius*sin(t*tau/n)) < .1, label
            angle = [r'2\pi', r'\pi', r'\dfrac{2\pi}{3}', r'\dfrac{\pi}{2}'][n-1]
            assert data['maths'] == [rf'\theta = {angle} = {360//n}^\circ'], label
            assert ['ω = 1','ω = −1','ω²','ω = i'][n-1] in data['alt']
        elif name == 'circle-locus':
            (x,y,r), centre, a, b, c = dots
            assert centre[:2] == [x,y] and r > 0
            distances = [((u-x)**2+(v-y)**2)**.5 for u,v,_ in (a,b,c)]
            assert distances[0] < r < distances[2] and abs(distances[1]-r) < .01
            assert data['maths'] == ['r>0','|z-z_0|<r','|z-z_0|=r','|z-z_0|>r']
        elif name == 'modulus':
            assert {'|x|','|y|','|z|','M','P(x, y)'} <= set(data['labels'])
            assert data['maths'] == [r'OM=|x|,\quad MP=|y|', r'OP=|z|=\sqrt{x^2+y^2}']
        elif name == 'conjugate':
            assert dots[0][0] == dots[1][0] and dots[0][1]+dots[1][1] == 2*data['origin'][1]
        elif name == 'equal-modulus':
            (x,y,r), *points = dots
            assert [x,y] == data['origin'] and r == 65 and len(points) == 4
            assert {(u-x,y-v) for u,v,_ in points} == {(39,52),(-39,52),(-39,-52),(39,-52)}
            assert all(abs(((u-x)**2+(v-y)**2)**.5-r)<.01 for u,v,_ in points)
            assert {'3 + 4i','−3 + 4i','−3 − 4i','3 − 4i'} <= set(data['labels'])


THEOREM_LABS = {
    'multiplicative-inverse': 'inverse',
    'conjugate-sum-product': 'laws',
    'conjugate-real-imaginary': 'axes',
    'modulus-product-quotient': 'scale',
    'de-moivre-corollaries': 'angles',
}


def check_theorem_lab(page, name, height):
    kind = THEOREM_LABS[name]
    box = page.locator(f'.theorem-lab [data-study-kind="{kind}"]')
    expect(box).to_be_visible()
    result = box.locator('.study-result annotation')
    initial = result.all_text_contents()
    assert len(initial) == 2
    options = box.locator('button[aria-pressed]')
    assert options.count() == {'angles': 4, 'scale': 2, 'laws': 2}.get(kind, 0)
    for option in options.all():
        option.tap()
        expect(option).to_have_attribute('aria-pressed', 'true')
        expect(result).to_have_count(2)
    assert box.evaluate("""async el => {
      await document.fonts.ready;
      return el.offsetHeight + (document.querySelector('body > header')?.offsetHeight || 0);
    }""") <= height, (name, height)
    for slider in box.locator('input').all():
        slider.press('Home')
        for _ in range(-int(slider.get_attribute('min'))):
            slider.press('ArrowRight')
    if kind in ('inverse', 'scale'):
        expect(result).to_have_count(1)
        expect(box.locator('.ring')).to_have_count(0)
    elif kind == 'axes':
        assert result.nth(1).text_content().count('=') == 2
    elif kind == 'angles':
        assert 'cis}(0' in result.nth(1).text_content()
    else:
        assert result.nth(1).text_content().endswith('=0')
    toggle = box.locator('button[aria-expanded]')
    toggle.tap()
    expect(box.locator('svg,.study-result annotation')).to_have_count(0)
    toggle.tap()
    expect(box.locator('svg')).to_have_count(1)
    box.locator('button').last.tap()
    assert result.all_text_contents() == initial


def check_coordinate_lab(page, name, height):
    box = page.locator('.coordinate-lab .reference-study')
    expect(box).to_be_visible()
    result = box.locator('.study-result annotation')
    initial = result.all_text_contents()
    assert len(initial) == 2
    assert box.evaluate("""async el => {
      await document.fonts.ready;
      const header = document.querySelector('body > header');
      return el.offsetHeight + (header?.offsetHeight || 0);
    }""") <= height, (name, height)
    slider = box.locator('input[name=b]')
    if name == 'equality':
        assert initial[1].endswith(r'z\ne w')
        slider.press('ArrowRight')
        slider.press('ArrowRight')
        assert result.nth(1).text_content().endswith('z=w')
    else:
        assert initial[1] == '|z-z_0|=3=3'
        slider.press('ArrowRight')
        assert result.nth(1).text_content() == '|z-z_0|=2<3'
        box.locator('input[name=r]').press('Home')
        assert result.nth(1).text_content() == '|z-z_0|=2>1'
    toggle = box.locator('button[aria-expanded]')
    toggle.tap()
    expect(box.locator('svg,.study-result annotation')).to_have_count(0)
    toggle.tap()
    expect(box.locator('svg')).to_have_count(1)
    box.locator('button').last.tap()
    assert result.all_text_contents() == initial


def check_chapter_five_labs(page):
    expected = {'library-5/'+group+'/'+topic
                for topic in ('conic', 'parabola')
                for group in ('definitions', 'formulas', 'theorems')
                if (group, topic) != ('theorems', 'conic')}
    routes = page.evaluate("""() => GoldBooks[5].flatMap(item =>
        Object.keys(item.groups).map(group => 'library-5/'+group+'/'+item.id))""")
    circles = {'library-5/'+group+'/'+topic
               for topic in ('circle', 'pencil', 'diameter', 'position', 'tangents', 'outside')
               for group in ('definitions', 'formulas', 'theorems')
               if group != 'definitions' or topic in ('circle', 'tangents')}
    assert len(circles) == 14 and len(expected) == 5 and not circles & expected
    expected |= circles
    focal = {'library-5/'+group+'/'+topic
             for topic in ('ellipse', 'hyperbola', 'classify', 'focal-equation')
             for group in ('definitions', 'formulas', 'theorems')
             if (group, topic) != ('definitions', 'focal-equation')}
    assert len(focal) == 11 and not focal & expected
    expected |= focal
    contacts = {'library-5/'+group+'/'+topic
                for topic in ('parameters', 'normals', 'central', 'slope', 'perpendicular',
                              'contact-count', 'reflection')
                for group in ('definitions', 'formulas', 'theorems')
                if group != 'definitions' or topic == 'parameters'}
    assert len(expected) == 30 and len(contacts) == 15 and not contacts & expected
    expected |= contacts
    assert len(routes) == 45 and set(routes) == expected
    main = page.locator('main')
    for width, height in ((360, 802), (390, 844), (412, 915)):
        page.set_viewport_size({'width': width, 'height': height})
        for route in sorted(expected):
            page.evaluate('r => location.hash=r', route)
            expect(main).to_have_attribute('data-route', route)
            assert main.locator('.calm-top-nav a').evaluate_all("a=>a.map(x=>x.hash)") == \
                main.locator('.book-pages:not(.calm-top-nav) a').evaluate_all("a=>a.map(x=>x.hash)")
            main.locator('.angle-lab > summary').press('Enter')
            box = main.locator('.angle-lab .reference-study')
            expect(box).to_be_visible()
            for lang in ('en', 'ta'):
                if lang == 'ta':
                    page.locator('#language').tap()
                expect(page.locator('html')).to_have_attribute('lang', lang)
                expect(box).to_be_visible()
                result = box.locator('.study-result')
                initial = result.inner_text()
                assert any('அ' <= c <= '௿' for c in initial) == (lang == 'ta')
                slider = box.locator('input')
                slider.press('Home')
                if route in contacts:
                    start = result.inner_text()
                    slider.press('ArrowRight')
                    expect(box.locator('svg[role=img]')).to_have_count(1)
                    def choose(value):
                        slider.evaluate('''(e,v) => {
                            e.value = v;
                            e.dispatchEvent(new Event('input', {bubbles:true}));
                        }''', value)
                    if route.endswith('theorems/normals'):
                        for k, lines in [(0, 3), (2, 2), (3, 1)]:
                            choose(k)
                            expect(box.locator('svg path.accent')).to_have_count(lines)
                    elif route.endswith('formulas/contact-count'):
                        for h, lines in [(-1, 2), (0, 1), (1, 0)]:
                            choose(h)
                            expect(box.locator('svg path.accent')).to_have_count(lines)
                    elif route.endswith('/slope'):
                        choose(0)
                        assert result.locator('annotation').last.text_content() == (
                            'x=0' if '/theorems/' in route else 'm=0')
                    elif route.endswith('/reflection'):
                        expect(box.locator('svg path.accent')).to_have_count(3)
                    elif route.endswith('/perpendicular'):
                        assert r'90^\circ' in result.locator('annotation').last.text_content()
                    else:
                        assert result.inner_text() != start
                    assert 'NaN' not in result.inner_text()
                elif route in focal:
                    topic = route.split('/')[-1]
                    if topic in ('ellipse', 'hyperbola'):
                        marker = '=10' if topic == 'ellipse' else '=6'
                        assert result.locator('annotation').last.text_content().endswith(marker)
                        slider.press('ArrowRight')
                        assert result.locator('annotation').last.text_content().endswith(marker)
                        expect(box.locator('svg circle.point')).to_have_count(3)
                    elif topic == 'focal-equation':
                        slider.press('ArrowRight')
                        slider.press('ArrowRight')
                        assert result.locator('annotation').last.text_content() == '1-e^2=0'
                        slider.press('End')
                        expect(box.locator('svg polyline')).to_have_count(2)
                    elif '/formulas/' in route:
                        slider.press('ArrowRight')
                        slider.press('ArrowRight')
                        assert r'x=\pm1' in result.locator('annotation').last.text_content()
                    else:
                        for _ in range(4):
                            slider.press('ArrowRight')
                        assert slider.input_value() == '1'
                        slider.press('ArrowRight')
                        expect(box.locator('svg polyline')).to_have_count(4)
                elif route in circles:
                    topic = route.split('/')[-1]
                    if topic == 'outside':
                        assert result.locator('annotation').first.text_content() == 'OP<3'
                        for _ in range(6):
                            slider.press('ArrowRight')
                        assert result.locator('annotation').first.text_content() == 'OP=3'
                    if topic == 'tangents':
                        assert result.locator('annotation').last.text_content() == 'x=3'
                    slider.press('End')
                    tokens = ' '.join(result.locator('annotation').all_text_contents())
                    marker = {'circle': '=16' if '/definitions/' in route else '(x-3)',
                              'pencil': r'x=\pm2', 'diameter': r'90^\circ',
                              'position': '=16', 'tangents': 'x=3', 'outside': r'\sqrt{40}'}[topic]
                    assert marker in tokens, (route, tokens)
                    expect(box.locator('svg[role=img]')).to_have_count(1)
                elif route.endswith('/conic'):
                    slider.press('ArrowRight')
                    slider.press('ArrowRight')
                    assert slider.input_value() == '1'
                    assert ('Parabola' if lang == 'en' else 'பரவளையம்') in result.inner_text()
                    slider.press('End')
                    expect(box.locator('svg polyline')).to_have_count(2)
                elif '/theorems/' in route:
                    slider.press('End')
                    assert result.locator('annotation').last.text_content().endswith('=12')
                else:
                    for _ in range(6):
                        slider.press('ArrowRight')
                    assert slider.input_value() == '0'
                    assert result.locator('annotation').last.text_content() == 'PF=PM=1'
                assert box.evaluate("""async e=>{
                    await document.fonts.ready;
                    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
                    return e.offsetHeight+document.querySelector('body>header').offsetHeight<=innerHeight &&
                      document.documentElement.scrollWidth<=innerWidth+1 &&
                      [...e.querySelectorAll('input,button,.formula')].every(f=>
                        f.matches('.formula')?f.scrollWidth<=f.clientWidth+1:f.offsetHeight>=44);
                }"""), (route, lang, width)
                box.locator('[aria-expanded]').tap()
                expect(box.locator('svg,.study-result annotation')).to_have_count(0)
                box.locator('[aria-expanded]').tap()
                box.locator('button').last.tap()
                assert initial == result.inner_text()
                check = main.locator('.angle-check')
                check.locator('summary').press('Enter')
                assert check.locator('a').get_attribute('href')[1:] in expected
                check.locator('summary').press('Enter')
                if '/theorems/' in route:
                    proof = main.locator('details.glee-proof-section')
                    proof.locator('summary').press('Enter')
                    for mode in ('detailed', 'exam'):
                        proof.locator(f'[data-proof-mode="{mode}"]').click()
                        expect(proof.locator(f'[data-proof-panel="{mode}"]')).to_be_visible()
                    proof.locator('summary').press('Enter')
                expect(main.locator('.katex-error')).to_have_count(0)
            page.locator('#language').tap()
            expect(page.locator('html')).to_have_attribute('lang', 'en')
            main.locator('.angle-lab > summary').press('Enter')
            expect(box).not_to_be_visible()


def check_chapter_six_labs(page):
    expected = {'library-6/'+group+'/'+topic
                for topic in ('projection', 'products')
                for group in ('definitions', 'formulas', 'theorems')
                if (group, topic) != ('theorems', 'projection')}
    expected |= {'library-6/'+group+'/'+topic
                 for topic in ('vector', 'laws', 'triangle', 'work', 'torque')
                 for group in ('formulas', 'theorems' if topic in ('laws', 'triangle') else 'definitions')}
    triples = {'library-6/definitions/determinant'} | {
        'library-6/'+group+'/'+topic
        for topic in ('determinant', 'cyclic', 'linear', 'flat', 'dependent', 'scale')
        for group in ('formulas', 'theorems')}
    assert len(triples) == 13 and not expected & triples
    expected |= triples
    identities = {'library-6/definitions/nested'} | {
        'library-6/'+group+'/'+topic
        for topic in ('nested', 'expansion', 'jacobi', 'lagrange')
        for group in ('formulas', 'theorems')}
    assert len(identities) == 9 and not expected & identities
    expected |= identities
    lines = {'library-6/'+group+'/'+topic
             for topic in ('line', 'two-points', 'line-angle', 'coplanar', 'parallel', 'skew')
             for group in ('definitions', 'formulas', 'theorems')
             if group != 'definitions' or topic in ('line', 'coplanar', 'skew')}
    assert len(lines) == 15 and not expected & lines
    expected |= lines
    planes = {'library-6/definitions/normal'} | {
        'library-6/'+group+'/'+topic
        for topic in ('normal', 'cartesian', 'three', 'contained', 'planes', 'coefficients', 'inclination')
        for group in ('formulas', 'theorems')}
    assert len(planes) == 15 and not expected & planes
    expected |= planes
    distances = {'library-6/'+group+'/'+topic
                 for topic in ('point-plane', 'separation', 'family', 'mirror', 'meeting')
                 for group in ('formulas', 'theorems')}
    assert len(distances) == 10 and not expected & distances
    expected |= distances
    routes = page.evaluate("""() => GoldBooks[6].flatMap(item =>
        Object.keys(item.groups).map(group => 'library-6/'+group+'/'+item.id))""")
    assert len(routes) == len(expected) == 77 and set(routes) == expected
    assert set(page.evaluate('Array.from(ReferenceStudy.vectorRoutes)')) == expected
    main = page.locator('main')
    for width, height in ((360, 802), (390, 844), (412, 915)):
        page.set_viewport_size({'width': width, 'height': height})
        for route in sorted(expected):
            page.evaluate('r => location.hash=r', route)
            expect(main).to_have_attribute('data-route', route)
            assert main.locator('.calm-top-nav a').evaluate_all("a=>a.map(x=>x.hash)") == \
                main.locator('.book-pages:not(.calm-top-nav) a').evaluate_all("a=>a.map(x=>x.hash)")
            main.locator('.angle-lab > summary').press('Enter')
            box = main.locator('.angle-lab .reference-study')
            expect(box).to_be_visible()
            for lang in ('en', 'ta'):
                if lang == 'ta':
                    page.locator('#language').tap()
                expect(page.locator('html')).to_have_attribute('lang', lang)
                expect(box).to_be_visible()
                result = box.locator('.study-result')
                initial = result.inner_text()
                assert any('அ' <= c <= '௿' for c in initial) == (lang == 'ta')
                slider = box.locator('input')
                slider.press('Home')
                topic = route.split('/')[-1]
                theorem = '/theorems/' in route
                cases = {
                    'point-plane': [(v, [f'={v*v+4}', '=2'] if theorem else
                                     [f'={5*v}', f'={abs(v)}']) for v in (-3, 0, 3)],
                    'separation': ([(v, [f'=(5,{v},0)', '=2']) for v in (-3, 0, 3)] if theorem else
                                   [(h, [f'={h}', f'={abs(3-h)}']) for h in (0, 3, 5)]),
                    'family': [(v, [f'=({v},1,0)' if theorem else f'=(1,{v},0)', '=0'])
                               for v in (-4, 0, 4)],
                    'mirror': ([(p, [f'={p-3}', f'=(2,0,{2*p-3})']) for p in (0, 3, 4)] if theorem else
                               [(h, [f'={1-h}', f'=(2,0,{2-h})']) for h in (-2, 1, 3)]),
                    'meeting': [(m, [f'={m}', answer]) for m, answer in zip(range(-2, 3),
                                ['=0', '=0', '0=0', '=0', '=0'] if theorem else
                                [r'=\dfrac12', '=1', r'1\ne0', '=-1', r'=-\dfrac12'])],
                    'normal': ([(x, [f'=({x},0,3)', '=3']) for x in (-3, 0, 3)]
                               if '/theorems/' in route else [(p, [f'=(0,0,{p})', f'={p}']) for p in (0, 4, 5)]),
                    'cartesian': [(t, [f'={6*t}', f'=({2*t},{3*t},{6*t})']) for t in (-2, 0, 1)],
                    'three': [(h, [f'=(1,{h},0)', fr'={2*h}\hat k']) for h in (-3, 0, 3)],
                    'contained': [(v, ['=0', f'={v}'] if '/theorems/' in route else
                                   [f'={v}', '=0']) for v in (-2, 0, 2)],
                    'planes': [(v, [fr'={v}^\circ', fr'={min(v,180-v)}^\circ'])
                               for v in (0, 60, 90, 120, 180)],
                    'coefficients': [(d, [f'=({1+d/2:g},{1-d/2:g},0)', r'=90^\circ']) for d in (-4, 1, 4)],
                    'inclination': [(v, [fr'={v}^\circ', fr'={90-v}^\circ']) for v in (0, 30, 90)],
                    'line': [(t, [f'=({1+t},2,{3-t})', '=4']) for t in (-3, 0, 3)],
                    'two-points': [(t, ['=A+t(B-A)', f'=({int(4*t)},{int(2*t)},0)'])
                                   for t in (-1, 0, 0.5, 1, 2)],
                    'line-angle': [(v, [fr'={v}^\circ', fr'={min(v,180-v)}^\circ'])
                                   for v in (0, 60, 90, 120, 180)],
                    'coplanar': [(h, [f'={h}', f'={abs(h)}']) for h in (-3, 0, 3)],
                    'parallel': [(h, [f'={25+h*h}', '=5'] if '/theorems/' in route else
                                  [f'=(0,{h},0)', f'={abs(h)}']) for h in (-3, 0, 3)],
                    'skew': [(h, [f'={9+h*h}', '=3'] if '/theorems/' in route else
                              [f'={h}', f'={abs(h)}']) for h in (-3, 0, 3)],
                    'nested': [(t, [f'=(1,{-t},0)', '=(1,0,0)']) for t in (-3, 0, 3)],
                    'expansion': [(t, [f'={t}', f'=(1,{-t},0)']) for t in (-3, 0, 3)],
                    'jacobi': [(t, [f'=(0,{t})', r'=\vec0']) for t in (-3, 0, 3)],
                    'lagrange': [(t, [f'={1+area}', f'={area}']) for t in (-3, 0, 3)
                                 for area in [t*t if '/theorems/' in route else 2*t]],
                    'determinant': [(h, ['='+str(6*h), '='+str(abs(6*h))]) for h in (-3, 0, 3)],
                    'cyclic': [(n, ['=1' if n <= 3 else '=-1', '=1']) for n in range(1, 7)],
                    'linear': [(t, ['='+str(1+t), '='+str(abs(1+t))]) for t in (-3, -1, 2)],
                    'flat': [(h, ['='+str(h), '='+str(abs(h))]) for h in (-3, 0, 3)],
                    'dependent': [(h, ['='+str(h)+r'\hat k', '='+str(abs(h))]) for h in (-3, 0, 3)],
                    'scale': [(t, ['='+str(2*t), '='+str(abs(2*t))]) for t in (-2, 0, 2)],
                    'projection': [(-4, ['=(-4,0,0)']), (0, ['=(0,0,0)']), (4, ['=(4,0,0)'])],
                    'products': [(0, ['=6', '=0']), (90, ['=0', '=6']), (180, ['=-6', '=0'])],
                    'vector': [(-3, ['=15', '(-3,-4,0)']), (3, ['=15', '(3,4,0)']), (0, ['=0'])],
                    'laws': [(v, [str(2*v)+r'\hat k', str(-2*v)+r'\hat k', '=0' if '/theorems/' in route else '=2'])
                             for v in (-3, 0, 3)],
                    'triangle': [(30, ['2.05', '=3']), (150, ['6.77', '=3']), (90, ['=5', '=6'])],
                    'work': [(v, ['='+str(w)+r'\,\mathrm J']) for v, w in [(0, 6), (90, 0), (180, -6)]],
                    'torque': [(v, ['='+str(2*v)+r'\,\mathrm{N\,m}']) for v in (-4, 0, 4)],
                }
                for value, expected_values in cases[topic]:
                    slider.fill(str(value))
                    actual = result.locator('annotation').all_text_contents()
                    assert len(actual) == len(expected_values) + int(route.endswith('theorems/products'))
                    assert all(a.endswith(b) for a, b in zip(actual, expected_values))
                    expect(box.locator('.study-plot > svg')).to_have_count(1)
                assert box.evaluate("""async e=>{
                    await document.fonts.ready;
                    await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
                    return e.offsetHeight+document.querySelector('body>header').offsetHeight<=innerHeight &&
                      document.documentElement.scrollWidth<=innerWidth+1 &&
                      [...e.querySelectorAll('input,button,.formula')].every(f=>
                        f.matches('.formula')?f.scrollWidth<=f.clientWidth+1:f.offsetHeight>=44);
                }"""), (route, lang, width)
                box.locator('[aria-expanded]').tap()
                expect(box.locator('.study-plot > svg,.study-result annotation')).to_have_count(0)
                box.locator('[aria-expanded]').tap()
                box.locator('button').last.tap()
                assert initial == result.inner_text()
                check = main.locator('.angle-check')
                check.locator('summary').press('Enter')
                assert check.locator('a').get_attribute('href')[1:] in expected
                check.locator('summary').press('Enter')
                if '/theorems/' in route:
                    proof = main.locator('details.glee-proof-section')
                    proof.locator('summary').press('Enter')
                    for mode in ('detailed', 'exam'):
                        proof.locator(f'[data-proof-mode="{mode}"]').click()
                        expect(proof.locator(f'[data-proof-panel="{mode}"]')).to_be_visible()
                    proof.locator('summary').press('Enter')
                expect(main.locator('.katex-error')).to_have_count(0)
            page.locator('#language').tap()
            expect(page.locator('html')).to_have_attribute('lang', 'en')
            main.locator('.angle-lab > summary').press('Enter')
            expect(box).not_to_be_visible()


def check_angle_pages(page):
    routes = ['library-4/'+key for key in ('definitions/sine', 'formulas/sine',
                                          'formulas/sums', 'theorems/sums')]
    all_routes = page.evaluate("""() => GoldBooks[4].flatMap(item =>
        Object.keys(item.groups).map(group => 'library-4/'+group+'/'+item.id))""")
    assert len(all_routes) == 36 and set(routes) <= set(all_routes)
    assert len(set(all_routes) - set(routes)) == 32
    for width, height in ((360, 802), (390, 844), (412, 915)):
        page.set_viewport_size({'width': width, 'height': height})
        for route in all_routes:
            page.evaluate('r => location.hash=r', route)
            main = page.locator('main')
            expect(main).to_have_attribute('data-route', route)
            assert main.locator('.calm-top-nav a').evaluate_all("links=>links.map(a=>a.hash)") == \
                main.locator('.book-pages:not(.calm-top-nav) a').evaluate_all("links=>links.map(a=>a.hash)")
            main.locator('.angle-lab > summary').press('Enter')
            box = main.locator('.angle-lab .reference-study')
            result = box.locator('.study-result')
            expect(box).to_be_visible()
            initial = result.inner_text()
            for language in ('en', 'ta'):
                if language == 'ta':
                    page.locator('#language').tap()
                expect(page.locator('html')).to_have_attribute('lang', language)
                expect(box).to_be_visible()
                assert any('அ' <= c <= '௿' for c in result.inner_text()) == (language == 'ta')
                assert box.evaluate("""async e=>{
                  await document.fonts.ready;
                  await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
                  return e.offsetHeight+document.querySelector('body>header').offsetHeight<=innerHeight &&
                    document.documentElement.scrollWidth<=innerWidth+1 &&
                    [...e.querySelectorAll('input,button,.formula')].every(f=>
                      f.matches('.formula')?f.scrollWidth<=f.clientWidth+1:f.offsetHeight>=44);
                }"""), (route, width, language)
                x = box.locator('input').first
                x.press('End')
                if route not in routes:
                    last = result.inner_text()
                    x.press('Home')
                    if route.endswith(('/secant', '/cosecant')):
                        assert '1' in result.inner_text()
                    x.evaluate('''e => {
                        e.value = e.name === 'b' ? '2' : '0.5';
                        e.dispatchEvent(new Event('input', {bubbles:true}));
                    }''')
                    assert result.inner_text() != last
                    assert 'NaN' not in result.inner_text()
                    if route.endswith(('/secant', '/cosecant')):
                        assert result.locator('annotation').text_content() == '|x|<1'
                    if route.endswith('theorems/triples'):
                        assert result.locator('annotation').first.text_content().endswith(r'=\pi')
                    if route.endswith('formulas/triples'):
                        assert r'\frac{\pi}{2}' in result.locator('annotation').first.text_content()
                    expect(box.locator('.study-plot svg')).to_have_count(1)
                    x.press('End')
                    assert result.inner_text() == last
                elif route.endswith('/sine'):
                    assert result.locator('annotation').text_content() == '|x|>1'
                    x.press('ArrowLeft')
                    x.press('ArrowLeft')
                    assert result.locator('annotation').text_content().endswith('=\\pi/2')
                    expect(box.locator('.study-plot .point')).to_have_count(1)
                else:
                    buttons = box.locator('[aria-pressed]')
                    buttons.nth(1).click()
                    expect(box.locator('.study-plot svg')).to_have_count(0)
                    buttons.nth(2).click()
                    box.locator('input[name=y]').press('End')
                    assert 'D=-3' in result.locator('annotation').last.text_content()
                    buttons.nth(4).click()
                    assert result.locator('annotation').first.text_content().endswith('=0')
                toggle = box.locator('[aria-expanded]')
                toggle.tap()
                expect(box.locator('.study-plot svg,.study-result annotation')).to_have_count(0)
                toggle.tap()
                box.locator('button').last.tap()
                expect(box.locator('.study-plot svg')).to_have_count(1)
                check = main.locator('.angle-check')
                check.locator('summary').press('Enter')
                expect(check.locator('p')).to_be_visible()
                assert check.locator('a').get_attribute('href')[1:] in all_routes
                check.locator('summary').press('Enter')
                if '/theorems/' in route:
                    main.locator('.glee-proof-section > summary').press('Enter')
                    for mode in ('detailed', 'exam'):
                        main.locator(f'[data-proof-mode="{mode}"]').click()
                        expect(main.locator(f'[data-proof-panel="{mode}"]')).to_be_visible()
                    main.locator('.glee-proof-section > summary').press('Enter')
                expect(main.locator('.katex-error')).to_have_count(0)
            page.locator('#language').tap()
            expect(page.locator('html')).to_have_attribute('lang', 'en')
            assert result.inner_text() == initial
            main.locator('.angle-lab > summary').press('Enter')
            expect(box).not_to_be_visible()
        print('PASS Chapter 4 four bilingual prototypes and 32 branch explorations', width, height, flush=True)


def check_chapter_three_readings(page):
    page.set_viewport_size({'width': 360, 'height': 802})
    groups = page.evaluate("""() => Object.fromEntries(['definitions','formulas','theorems']
        .map(group=>[group,GoldBooks[3].filter(item=>Object.hasOwn(item.groups,group))
          .map(item=>'library-3/'+group+'/'+item.id)]))""")
    routes = {route for entries in groups.values() for route in entries}
    assert len(routes) == 31
    assert routes == set(page.evaluate("""() => Object.keys(ReferenceStudy.routes)
        .filter(route=>route.startsWith('library-3/'))"""))
    for lang in ('en', 'ta'):
        if lang == 'ta':
            page.locator('#language').tap()
        expect(page.locator('html')).to_have_attribute('lang', lang)
        prompts = set()
        for group, entries in groups.items():
            for i, route in enumerate(entries):
                page.evaluate('r => location.hash=r', route)
                main = page.locator('main')
                expect(main).to_have_attribute('data-route', route)
                expected = ['#'+entries[j] for j in (i-1, i+1) if 0 <= j < len(entries)]
                for nav in ('.calm-top-nav', '.book-pages:not(.calm-top-nav)'):
                    assert main.locator(nav+' a').evaluate_all(
                        "links=>links.map(a=>a.getAttribute('href'))") == expected, route
                explore = main.locator('.reference-panel > summary')
                expect(explore).to_have_count(1)
                expect(explore).to_have_css('background-color', 'rgb(9, 93, 75)')
                assert explore.evaluate('s=>s.offsetHeight') >= 48
                check = main.locator('.root-check')
                summary = check.locator('summary')
                prompts.add(summary.inner_text())
                expect(check.locator('p')).not_to_be_visible()
                summary.press('Enter')
                expect(check.locator('p')).to_be_visible()
                for part in ('summary', 'p', 'a'):
                    assert any('அ' <= c <= '௿' for c in check.locator(part).inner_text()) == (lang == 'ta')
                target = check.locator('a').get_attribute('href')
                assert target.startswith('#') and target[1:] in routes and target != '#'+route
                expect(check.locator('annotation')).to_have_count(1)
                expect(main.locator('.katex-error')).to_have_count(0)
                assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (route, lang)
                summary.press('Enter')
                expect(check.locator('p')).not_to_be_visible()
        assert len(prompts) == len(routes)
    page.locator('#language').tap()
    expect(page.locator('html')).to_have_attribute('lang', 'en')
    print('PASS Chapter 3 bilingual questions, links, navigation and Explore styling', flush=True)


def check_equation_labs(page, width):
    height = {360: 802, 390: 844, 412: 915}[width]
    page.set_viewport_size({'width': width, 'height': height})
    routes = page.evaluate("""() => Object.fromEntries(Object.entries(ReferenceStudy.routes)
        .filter(([route])=>route.startsWith('library-3/')))""")
    assert len(routes) == 31
    additions = {r: k for r, k in routes.items() if k.startswith('eq-')}
    assert len(additions) == 18 and len(set(additions.values())) == 12
    for route, kind in additions.items():
        page.evaluate('r => location.hash=r', route)
        expect(page.locator('main')).to_have_attribute('data-route', route)
        page.locator('.equation-lab > summary').press('Enter')
        box = page.locator('.equation-lab .reference-study')
        expect(box).to_be_visible()
        result = box.locator('.study-result')
        initial = result.inner_text()
        for lang in ('en', 'ta'):
            if lang == 'ta':
                page.locator('#language').tap()
            expect(page.locator('html')).to_have_attribute('lang', lang)
            expect(box).to_be_visible()
            assert any('அ' <= c <= '௿' for c in result.inner_text()) == (lang == 'ta')
            first = box.locator('input').first
            first.press('End')
            if kind in ('eq-progressions', 'eq-reciprocal'):
                box.locator('[aria-pressed]').last.tap()
                expect(box.locator('[aria-pressed]').last).to_have_attribute('aria-pressed', 'true')
            expect(box.locator('.study-plot svg')).to_have_count(1)
            assert box.evaluate("""async e => {
              await document.fonts.ready;
              await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
              const header = document.querySelector('body > header');
              return e.offsetHeight+(header?.offsetHeight||0)<=innerHeight &&
                document.documentElement.scrollWidth<=innerWidth+1 &&
                [...e.querySelectorAll('.formula,button,input')].every(f=>
                  (f.matches('button,input') ? f.offsetHeight>=44 : f.scrollWidth<=f.clientWidth+1));
            }"""), (route, lang, width)
            toggle = box.locator('[aria-expanded]')
            toggle.tap()
            expect(box.locator('.study-plot svg,.study-result annotation')).to_have_count(0)
            toggle.tap()
            box.locator('button').last.tap()
            expect(box.locator('.study-plot svg')).to_have_count(1)
            expect(page.locator('.katex-error')).to_have_count(0)
        page.locator('#language').tap()
        expect(page.locator('html')).to_have_attribute('lang','en')
        assert result.inner_text() == initial
    page.set_viewport_size({'width': width, 'height': 844})
    print('PASS Chapter 3 remaining 18 bilingual labs', width, height, flush=True)


def check_root_labs(page, width):
    height = {360: 802, 390: 844, 412: 915}[width]
    page.set_viewport_size({'width': width, 'height': height})
    paths = ['formulas/conjugate', 'theorems/conjugate', 'definitions/signs',
             'formulas/signs', 'theorems/signs']
    registered = page.evaluate("""() => Object.entries(ReferenceStudy.routes)
        .filter(([,kind])=>['conjugate','signs'].includes(kind)).map(([route])=>route)""")
    assert sorted(registered) == sorted('library-3/'+path for path in paths)
    for path in paths:
        route = 'library-3/' + path
        page.evaluate('r => location.hash=r', route)
        expect(page.locator('main')).to_have_attribute('data-route', route)
        page.locator('.root-lab > summary').press('Enter')
        box = page.locator('.root-lab .reference-study')
        expect(box).to_be_visible()
        first = box.locator('input').first
        result = box.locator('.study-result')
        initial = result.inner_text()
        for lang in ('en', 'ta'):
            if lang == 'ta':
                page.locator('#language').tap()
            expect(page.locator('html')).to_have_attribute('lang', lang)
            expect(box).to_be_visible()
            assert any('அ' <= c <= '௿' for c in result.inner_text()) == (lang == 'ta')
            if path.endswith('signs'):
                expect(box.locator('.ring')).to_have_count(2)
                box.locator('input[name=c]').press('End')
                expect(box.locator('.ring')).to_have_count(0)
                expect(box.locator('.change')).to_have_count(2)
                first.press('ArrowRight')
                box.locator('input[name=c]').press('ArrowLeft')
                box.locator('input[name=c]').press('ArrowLeft')
                expect(box.locator('.ring')).to_have_count(1)
                assert result.locator('annotation').text_content().endswith('D=0')
            else:
                box.locator('input[name=b]').press('ArrowLeft')
                assert result.locator('annotation').last.text_content() == 'P(x)=x^2-4x+4'
                expect(box.locator('.ring')).to_have_attribute('cy','96')
            assert box.evaluate("""async e => {
              await document.fonts.ready;
              await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
              const header = document.querySelector('body > header');
              return e.offsetHeight+(header?.offsetHeight||0)<=innerHeight &&
                document.documentElement.scrollWidth<=innerWidth+1 &&
                [...e.querySelectorAll('.formula,.variation-row,button,input')].every(f=>
                  (f.matches('button,input') ? f.offsetHeight>=44 : f.scrollWidth<=f.clientWidth+1));
            }"""), (route, lang, width)
            toggle = box.locator('[aria-expanded]')
            toggle.tap()
            expect(box.locator('svg,.study-result annotation,.variation-row')).to_have_count(0)
            toggle.tap()
            box.locator('button').last.tap()
            expect(box.locator('svg')).to_have_count(1)
            page.locator('.root-check > summary').tap()
            expect(page.locator('.root-check p')).to_be_visible()
            page.locator('.root-check > summary').tap()
            expect(page.locator('.katex-error')).to_have_count(0)
        page.locator('#language').tap()
        expect(page.locator('html')).to_have_attribute('lang','en')
        assert result.inner_text() == initial
    page.set_viewport_size({'width': width, 'height': 844})
    print('PASS Chapter 3 five bilingual root labs', width, height, flush=True)


@contextmanager
def restored_gold_reader():
    """Test the preserved 3–6 libraries without installing them in the student artifact."""
    from build import build
    from test_browser import Silent

    with TemporaryDirectory() as directory:
        reader = Path(directory) / 'site/g12-preview'
        build(reader, infinity_review=True, prism_fusion_review=True, independent_practice=True,
              gate=True, gold_chapters=True)
        policy = json.loads((reader / 'release.js').read_text().split('=', 1)[1].rstrip(';'))
        assert policy['public'] == [1, 2, 3, 4, 5, 6]
        assert len(policy['ownerReleased']) == 488
        with ThreadingHTTPServer(('127.0.0.1', 0), partial(Silent, directory=directory)) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                yield f'http://127.0.0.1:{server.server_port}/site/g12-preview/'
            finally:
                server.shutdown()


def run(url, shots):
    shots.mkdir(exist_ok=True, parents=True)
    errors, media_requests, evidence, math_tokens = [], [], {}, {}
    with restored_gold_reader() as gold_url, sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=getenv('CHROMIUM_PATH') or None, args=['--no-sandbox'])
        for lang in ['en', 'ta']:
            page = browser.new_page(viewport={'width': 390, 'height': 844}, is_mobile=True,
                                    has_touch=True, reduced_motion='reduce', service_workers='block')
            page.set_default_timeout(8000)
            page.on('pageerror', lambda e: errors.append(str(e)))

            def on_console(msg):
                if msg.type != 'error':
                    return
                src = msg.location['url']
                if (src in (urljoin(url, '/favicon.ico'), urljoin(gold_url, '/favicon.ico')) or '/__auth/status' in src) and '404' in msg.text:
                    return
                errors.append((src, msg.text))

            page.on('console', on_console)
            page.on('response', lambda r: errors.append(r.url) if r.status >= 400 and not r.url.endswith('/favicon.ico') and '/__auth/status' not in r.url else None)
            def on_request(request):
                if not request.url.startswith((url, gold_url, 'data:', 'blob:')):
                    errors.append(request.url)
                if request.resource_type == 'media' or Path(urlsplit(request.url).path).suffix.lower() in ('.mp4', '.webm', '.m4v', '.mov'):
                    media_requests.append(request.url)

            page.on('request', on_request)

            # The hub opens interactive practice; Exercise 2.9 retains the textbook index.
            page.goto(url + '?keep=1&lang=' + lang + '#chapter-2')
            expect(page.locator('.glee-tile')).to_have_count(3)
            no_video(page)
            expect(page.locator('.eureka-lessons, main iframe, main track')).to_have_count(0)
            assert page.evaluate('window.G12Release.public') == [1, 2]
            assert page.evaluate('typeof window.GoldBooks') == 'undefined'
            assert page.evaluate('window.G12Release.eurekaVideos') is False
            assert page.evaluate('window.G12Release.eurekaImaginaryUnit') is False
            assert page.evaluate('window.G12Release.discovery') == LABS
            assert page.locator('.study-paths a').evaluate_all('a => a.map(x => x.hash)') == [
                '#library-2/definitions', '#library-2/formulas', '#library-2/theorems',
                '#examples-2', '#library-2/exercises', '#practice/2'
            ]
            assert page.locator('a[href="#concepts-2"], a[href="#complex-labs"], a[href*="revision/"], main h2.section, .exercise-tile').count() == 0
            counts = page.locator('.study-paths small').all_text_contents()
            assert counts[:5] == ['10','10','12','36','9']
            practice_count = int(counts[5])
            assert practice_count > 0
            practice_tile = page.locator('.study-paths a[href="#practice/2"]')
            assert ('MCQ Practice' if lang == 'en' else 'பலவுள் தெரிவுப் பயிற்சி') in practice_tile.inner_text()
            practice_tile.tap()
            expect(page.locator('main')).to_have_attribute('data-route', 'practice/2')
            expect(page.locator('.study-start')).to_be_enabled()
            assert int(page.locator('.infinity-counter').inner_text().split()[0]) == practice_count
            assert page.locator('.exercise-grid').count() == 0
            assert page.locator('input[name="combination"][value="learn:all"]').count() == 1
            assert page.locator('input[name="combination"][value="exam:all"]').count() == 1
            goto(page, 'chapter-2')
            page.locator('.study-paths a[href="#library-2/exercises"]').tap()
            exercises = page.locator('.exercise-tile')
            expect(exercises).to_have_count(9)
            assert exercises.evaluate_all('a => a.map(x => x.hash)') == [f'#ex-2.{i}' for i in range(1,10)]
            # Tiles count printed parents. Every original subdivision still has its own route.
            assert [int(v.split()[0]) for v in exercises.locator('small').all_text_contents()] == [6,4,5,12,13,5,6,9,25]
            for exercise, records, parents in [('2.4', 14, 7), ('2.5', 15, 10), ('2.6', 11, 5), ('2.7', 12, 6), ('2.8', 15, 9)]:
                keys = page.evaluate('ex => questions.filter(q => q.exercise === ex).map(q => q.key)', exercise)
                assert len(set(keys)) == len(keys) == records, (exercise, keys)
                assert {int(k.split('-')[0]) for k in keys} == set(range(1, parents + 1))
            exercises.last.tap()
            expect(page.locator('main')).to_have_attribute('data-route', 'ex-2.9')
            expect(page.locator('a[href="#practice/2"]')).to_have_count(1)
            mcqs = page.locator('.exercise-grid a')
            assert mcqs.evaluate_all('a => a.map(x => x.hash)') == [f'#g12-ch2-ex2.9-q{i}' for i in range(1,26)]
            mcqs.first.tap()
            expect(page.locator('.options button > b')).to_have_text(['(1)', '(2)', '(3)', '(4)'])
            goto(page, 'chapter-2')

            # 2. Walk every Definition, Formula, and Theorem entry
            for group, ids in GROUPS.items():
                start = 'library-2/' + group
                page.locator('.glee-' + group).tap()
                expect(page.locator('.glee-lab,.glee-eureka-video')).to_have_count(0)
                expect(page.locator('.book-row')).to_have_count(len(ids))
                links = page.locator('.book-row').evaluate_all('a => a.map(x => x.hash.slice(1))')
                assert links == [start + '/' + k for k in ids], (group, links)
                for i, route in enumerate(links):
                    page.locator('.book-row').nth(i).tap()
                    expect(page.locator('main')).to_have_attribute('data-route', route)
                    assert page.locator('h1').inner_text() in page.title()
                    assert page.locator('.book-back').get_attribute('href') == '#' + start
                    expect(page.locator('.glee-review-note')).to_be_visible()
                    assert 'Teacher Reviewed' not in page.locator('main').inner_text()
                    no_video(page)
                    calm_navigation(page, group, ids, i, lang)
                    # The first encounter is quiet; explanations and proofs are
                    # native, keyboard-operable disclosures rather than overlays.
                    for detail in page.locator('.calm-detail, details.glee-proof-section').all():
                        assert detail.get_attribute('open') is None, route
                        expect(detail.locator(':scope > summary')).to_be_visible()
                    evidence[f'{lang}-initial-{group}-{ids[i]}'] = audit(page, f'{lang}-initial-{group}-{ids[i]}', shots)
                    article = page.locator('.glee-paper')
                    expect(article.locator('.calm-example')).to_be_visible()
                    expect(article.locator('.calm-core .book-key').first).to_be_visible()
                    if group == 'formulas':
                        visible = '\n'.join(article.locator('.calm-core annotation, .calm-example annotation').all_text_contents())
                        for token in {
                            'principal-argument': [r'-\pi<\theta\le\pi', 'z=0', r'\alpha-\pi', r'\operatorname{Arg}(-1-i)', r'-\dfrac{3\pi}{4}'],
                            'roots-and-unity': ['w_k=', 'w=0', 'z=0', r'n\ge 2', 'n-1'],
                            'complex-arithmetic': [r'z_2\ne 0', '0^0'],
                            'conjugation': [r'z_2\ne 0', r'n\le0'],
                            'modulus': [r'z_2\ne0', r'n\le0'],
                            'de-moivre-powers': ['q>0', '0^0'],
                        }.get(ids[i], []):
                            assert token in visible, (route, token)
                    explore = article.locator('.reference-panel > summary,.glee-lab > summary')
                    expect(explore).to_have_count(1)
                    expect(explore).to_be_visible()
                    expect(explore).to_have_css('background-color', 'rgb(9, 93, 75)')
                    size = explore.evaluate("s => [s.offsetHeight, getComputedStyle(s).minHeight]")
                    assert size[0] >= 48, (route, lang, size)
                    check = article.locator('.ch2-prediction')
                    expect(check).to_have_count(1)
                    expect(check.locator('p')).not_to_be_visible()
                    check.locator('summary').press('Enter')
                    expect(check.locator('p')).to_be_visible()
                    assert '@' not in check.inner_text()
                    assert any('அ' <= c <= '௿' for c in check.inner_text()) == (lang == 'ta')
                    target = check.locator('a').get_attribute('href')
                    assert target.startswith('#library-2/') and target != '#' + route
                    check.locator('summary').press('Enter')
                    expect(check.locator('p')).not_to_be_visible()
                    test_lab(page, route, lang, shots)
                    open_explanations(page)
                    if route == 'library-2/definitions/imaginary-unit':
                        wheel = page.locator('.glee-quarter-turn-svg')
                        expect(wheel).to_be_visible()
                        expect(wheel.locator('.eureka-arc')).to_have_count(4)
                        labels = wheel.locator('text').all_text_contents()
                        assert labels.count('× i') == 4
                        assert {'1', 'i', '−1', '−i', '0', '90°'} <= set(labels)
                        assert wheel.evaluate("""svg => [...svg.querySelectorAll('.eureka-arc')].every(p => {
                          const a = p.getPointAtLength(0);
                          const b = p.getPointAtLength(p.getTotalLength());
                          return (a.x-180)*(155-b.y)-(155-a.y)*(b.x-180)>0;
                        })"""), 'Quarter-turn direction must be anticlockwise'
                        assert wheel.evaluate('svg => svg.getBoundingClientRect().width <= svg.parentElement.clientWidth')


                    if group == 'formulas':
                        details = page.locator('.glee-why').first
                        if details.count():
                            details.locator('summary').tap()
                            expect(details).to_have_attribute('open', '')

                    if group == 'theorems':
                        proof = page.locator('details.glee-proof-section')
                        expect(proof).to_have_count(1)
                        summary = proof.locator(':scope > summary')
                        if lang == 'en':
                            assert summary.inner_text() == 'Why it works'
                        else:
                            assert any('அ' <= c <= '௿' for c in summary.inner_text())
                        expect(page.locator('.glee-proof-head')).not_to_be_visible()
                        summary.press('Enter')
                        expect(proof).to_have_attribute('open', '')
                        exam_btn = page.locator('.glee-mode-btn[data-proof-mode="exam"]')
                        guru_btn = page.locator('.glee-mode-btn[data-proof-mode="detailed"]')
                        expect(exam_btn).to_have_attribute('aria-pressed', 'true')
                        expect(guru_btn).to_have_attribute('aria-pressed', 'false')
                        guru_btn.tap()
                        expect(guru_btn).to_have_attribute('aria-pressed', 'true')
                        expect(page.locator('.glee-guru-panel')).to_be_visible()
                        assert page.locator('.glee-guru-part').count() >= 4
                        exam_btn.tap()
                        expect(exam_btn).to_have_attribute('aria-pressed', 'true')

                    no_video(page)
                    tokens = page.locator('main annotation').all_text_contents()
                    if lang == 'en':
                        math_tokens[route] = tokens
                    else:
                        assert sorted(tokens) == sorted(math_tokens[route]), route
                    page.locator('.book-back').tap()

                # Check unknown subroute fallback & language switch persistence
                goto(page, start + '/unknown')
                expect(page.locator('.glee-lab,.glee-eureka-video')).to_have_count(0)
                expect(page.locator('.book-row')).to_have_count(len(ids))
                page.locator('.book-back').tap()

            # 3. Verify non-invasive link from De Moivre's Theorem to existing Exercise 2.8 Q1
            goto(page, 'library-2/theorems/de-moivre')
            open_explanations(page)
            page.locator('.glee-link-pill[href="#g12-ch2-ex2.8-q1"]').tap()
            expect(page.locator('main')).to_have_attribute('data-route', 'g12-ch2-ex2.8-q1')
            expect(page.locator('.answer')).to_be_visible()

            # 4. Verify in-place language toggle on theorem Detailed Mode
            goto(page, 'library-2/theorems/triangle-inequality')
            select_proof(page, 'detailed')
            page.locator('#language').tap()
            expect(page.locator('html')).to_have_attribute('lang', 'ta' if lang == 'en' else 'en')
            expect(page.locator('.glee-mode-btn[data-proof-mode="detailed"]')).to_have_attribute('aria-pressed', 'true')
            expect(page.locator('details.glee-proof-section')).to_have_attribute('open', '')
            expect(page.locator('.glee-guru-panel')).to_be_visible()
            page.locator('#language').tap()

            # 5. Verify legacy protected routes still trigger teacher lock on public reader
            for legacy_route in ('concepts-2', 'complex-labs'):
                page.goto(url + '?lang=' + lang + '#' + legacy_route)
                expect(page.locator('#review-key')).to_be_visible()
                page.locator('#review-dialog footer button[type=button]').click()
                page.locator('.chapter-hub-card').first.wait_for()
            page.goto(url + '?lang=' + lang + '#chapter-2')
            expect(page.locator('main')).to_have_attribute('data-route', 'chapter-2')

            # 6. Reflow an actual long identity with enlarged phone text and
            # restore its original rendering when it fits. Calm's wider plain
            # paper fits this identity at 360px with standard-size text.
            # The first condition in the same entry fits throughout.
            goto(page, 'library-2/formulas/de-moivre-powers')
            key = page.locator('.book-key').first
            original = key.locator('annotation').text_content()
            for width, enlarged in ((360, True), (768, False), (360, True)):
                page.set_viewport_size({'width': width, 'height': 800})
                page.evaluate("enlarged => enlarged ? document.documentElement.style.setProperty('font-size','200%','important') : document.documentElement.style.removeProperty('font-size')", enlarged)
                expect(key.locator('.glee-stacked')).to_have_count(int(enlarged))
                expect(key.locator('annotation')).to_have_text(original)
                expect(page.locator('.glee-paper .formula').first.locator('.glee-stacked')).to_have_count(0)
            page.evaluate("document.documentElement.style.removeProperty('font-size')")

            # All entries at phone widths, plus desktop samples and enlarged text.
            sample_routes = [
                'chapter-2', 'library-2/exercises', 'ex-2.9', 'g12-ch2-ex2.9-q1',
                'library-2/definitions', 'library-2/definitions/argand-plane', 'library-2/definitions/argument', 'library-2/definitions/roots-of-unity',
                'library-2/formulas', 'library-2/formulas/square-root', 'library-2/formulas/principal-argument', 'library-2/formulas/roots-and-unity',
                'library-2/theorems', 'library-2/theorems/triangle-inequality', 'library-2/theorems/de-moivre', 'library-2/theorems/nth-roots-and-unity'
            ]
            for w, h in WIDTHS + [(360, 800)]:
                page.set_viewport_size({'width': w, 'height': h})
                zoom = (w == 360 and h == 800)
                if zoom:
                    # Reset mobile page scale after the desktop viewport before doubling text.
                    page.reload()
                    page.locator("main[data-route]").wait_for()
                    page.add_style_tag(content='html{font-size:200%!important}')
                size = f'{lang}-{w}' + ('-zoom' if zoom else '')
                routes = list(sample_routes)
                if w in (360, 390, 412, 430):
                    routes.extend(route for route in math_tokens if route not in routes)
                for route in routes:
                    goto(page, route)
                    label = size + '-' + route.replace('/', '-')
                    open_explanations(page)
                    if route.startswith('library-2/theorems/'):
                        select_proof(page, 'exam')
                        evidence[label + '-exam'] = audit(page, label + '-exam', shots)
                        select_proof(page, 'detailed')
                    if route.startswith('library-2/formulas/'):
                        page.locator('.glee-why').evaluate_all('items => items.forEach(d => d.open = true)')
                    name = route.split('/')[-1]
                    if route.startswith('library-2/theorems/') and name in THEOREM_LABS:
                        if (w, h) in ((360, 802), (390, 844), (412, 915)):
                            check_theorem_lab(page, name, h)
                    else:
                        expect(page.locator('.theorem-lab')).to_have_count(0)
                    if route in ('library-2/definitions/equality', 'library-2/definitions/circle-locus'):
                        if (w, h) in ((360, 802), (390, 844), (412, 915)):
                            check_coordinate_lab(page, name, h)
                    else:
                        expect(page.locator('.coordinate-lab')).to_have_count(0)
                    if w in (360, 390, 430) and not zoom and route.startswith('library-2/definitions/') and name in DIAGRAMS:
                        audit_diagram(page, name, lang, w, shots)
                        if name == 'modulus':
                            audit_diagram(page, 'equal-modulus', lang, w, shots)
                    capture = (w in (360, 390, 412) and not zoom and route in (
                        'chapter-2',
                        'library-2/definitions/argand-plane',
                        'library-2/formulas/principal-argument',
                        'library-2/formulas/de-moivre-powers',
                        'library-2/theorems/polar-property-3',
                        'library-2/theorems/de-moivre'
                    ))
                    evidence[label] = audit(page, label, shots, capture)
                print('PASS', size, flush=True)

            # 7. Verify Chapter 1 remains completely untouched
            page.set_viewport_size({'width': 390, 'height': 844})
            page.goto(url + '?lang=' + lang + '#chapter-1')
            # The reader loads its question bank asynchronously after document load.
            expect(page.locator('main[data-route="chapter-1"] .study-paths a')).to_have_count(4)
            assert page.locator('.study-paths a').evaluate_all('a => a.map(x => x.hash)') == [
                '#library-1/formulas', '#library-1/theorems', '#examples-1', '#practice/1'
            ]
            # Continue exercising every Gold lab in the loopback-only restoration fixture.
            if lang == 'en':
                for width in (360, 390, 412):
                    page.goto(gold_url + '?lang=en#chapter-3')
                    expect(page.locator('main[data-route="chapter-3"] .study-paths a')).to_have_count(6)
                    check_root_labs(page, width)
                    check_equation_labs(page, width)
                page.goto(gold_url + '?lang=en#chapter-3')
                check_chapter_three_readings(page)
                page.goto(gold_url + '?lang=en#chapter-4')
                check_angle_pages(page)
                page.goto(gold_url + '?lang=en#chapter-5')
                check_chapter_five_labs(page)
                page.goto(gold_url + '?lang=en#chapter-6')
                check_chapter_six_labs(page)
            page.close()
        browser.close()

    (shots.parent / 'ch2-widths.json').write_text(json.dumps(evidence, indent=1))
    (shots.parent / 'ch2-equations.json').write_text(json.dumps(math_tokens, indent=1))
    assert not errors, errors
    assert not media_requests, media_requests
    print('PASS Chapter 2 Calm library: both languages, top navigation, 32 entries, optional Explore and guided proofs, zero video requests, SVGs, auth lock, Chapter 1 untouched, and', len(evidence), 'layouts')


if __name__ == '__main__':
    cli = argparse.ArgumentParser()
    cli.add_argument('url')
    cli.add_argument('shots', type=Path)
    args = cli.parse_args()
    run(args.url, args.shots)
