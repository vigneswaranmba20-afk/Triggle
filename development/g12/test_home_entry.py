"""Prove the staged homepage renders the Grade 12 Development in progress card (EN/TA) and opens the Chapter 1 reader."""
import functools
from http.server import ThreadingHTTPServer
import json
import os
from pathlib import Path
import sys
import threading
from playwright.sync_api import sync_playwright, expect
from test_browser import Silent
from test_record321_dec25 import check_release

root=Path(sys.argv[1]).resolve()
preview=root/'site/g12-preview'
public=json.loads((preview/'questions.json').read_text())
rows=json.loads((preview/'teacher/questions.json').read_text())
check_release(preview)
assert [sum(q['chapter'] == n for q in public) for n in range(1, 13)] == [131, 148] + [0] * 10
assert [sum(q['chapter'] == n for q in rows) for n in range(3, 7)] == [86, 110, 134, 158]
exercises = [q for q in rows if q.get('kind') != 'textbook-example']
assert len(exercises) == 1096 and len(rows) - len(exercises) == 467
assert len({q['id'] for q in rows}) == len(rows)
chapters=sorted({q['chapter'] for q in rows})
assert len([q for q in exercises if q['exercise']=='1.1'])==19
assert len([q for q in exercises if q.get('chapter')==2])==112
assert 'noindex,nofollow' in (preview/'index.html').read_text()
assert 'g12-preview' not in (root/'site/sitemap.xml').read_text()
assert (root/'_worker.js').is_file() and (root/'_routes.json').is_file()
server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Silent,directory=str(root)))
threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}/site/index.html'
try:
    with sync_playwright() as p:
        browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
        for lang in ('en','ta'):
            context=browser.new_context(viewport={'width':360,'height':800},is_mobile=True,has_touch=True)
            page=context.new_page()
            page.goto(base+('?lang=ta' if lang=='ta' else ''))
            entry=page.locator('.g12-preview-entry')
            entry.wait_for(state='visible')
            card_text=entry.inner_text()
            if os.environ.get('G12_ACCESS_MODE')=='PUBLIC':
                assert entry.locator('.home-grade-label').inner_text() == ('வகுப்பு 12' if lang=='ta' else 'Class 12')
                assert entry.locator('.home-chapter-count').inner_text().startswith('12 ')
                assert entry.locator('.g12-lock-badge').count()==0
            elif lang=='en':
                assert 'Class 12' in card_text and 'Development in progress' in card_text and 'Coming soon' in card_text, card_text
            else:
                assert '12 ஆம் வகுப்பு' in card_text and 'உருவாக்கப் பணிகள் நடைபெற்று வருகின்றன' in card_text and 'விரைவில் அறிமுகமாகும்' in card_text, card_text
            if os.environ.get('G12_ACCESS_MODE')!='PUBLIC':
                assert entry.locator('.g12-lock-badge svg').evaluate('e=>e.getBoundingClientRect().width')<=22
            assert page.locator('.discover-grade-grid [data-grade]').count()==1
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
            entry.click()
            page.locator('a[href="#chapter-1"]').wait_for()
            assert page.locator('.chapter-hub-card').evaluate_all('cards => cards.map(card => card.hash)') == [
                f'#chapter-{chapter}' for chapter in chapters
            ]
            assert page.locator('.chapter-block').count()==0
            assert page.locator('.chapter-hub-card:has(.g12-locked)').evaluate_all(
                'cards => cards.map(card => card.hash)') == [f'#chapter-{n}' for n in range(3, 13)]
            if os.environ.get('G12_ACCESS_MODE')=='PUBLIC':
                for grade in (10,):
                    toggle=page.locator('.g12-class-switch')
                    toggle.click()
                    expect(page.locator('.g12-class-option')).to_have_count(2)
                    expect(page.locator('.g12-class-option[data-grade="12"]')).to_have_attribute('aria-pressed','true')
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
                    page.locator(f'.g12-class-option[data-grade="{grade}"]').click()
                    page.locator('.discover-class-switch').wait_for()
                    page.locator('.discover-class-switch').click()
                    expect(page.locator('.discover-class-option')).to_have_count(2)
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1')
                    page.locator('[data-g12-directory]').click()
                    page.locator('a[href="#chapter-1"]').wait_for()
                    expect(page.locator('html')).to_have_attribute('lang',lang)
            page.locator('a[href="#chapter-1"]').click()
            page.locator('a[href="#ex-1.1"]').wait_for()
            assert page.locator('.matrix-mark').is_visible()
            assert page.locator('html').evaluate("e=>getComputedStyle(e).getPropertyValue('--surface-page').trim()")=='#fafaf6'
            assert page.locator('#site-home').is_visible()
            assert page.locator('#site-home svg').evaluate('e=>e.getBoundingClientRect().width')<=24
            assert page.locator('header').evaluate('e=>e.getBoundingClientRect().height')<=80
            assert page.locator('#current-language').inner_text()==('EN' if lang=='en' else 'தமிழ்')
            assert page.locator('.chapter-title .matrix-mark').evaluate('e=>getComputedStyle(e).backgroundColor')=='rgb(232, 240, 235)'
            assert page.locator('html').get_attribute('data-release')
            page.screenshot(path='/tmp/g12-screenshots/chapter1-'+lang+'-360.png',full_page=True)
            assert page.locator('html').get_attribute('lang')==lang
            expect(page.locator('a[href="#concepts-1"]')).to_have_count(0)
            for group in ('formulas', 'theorems'):
                page.locator(f'a[href="#library-1/{group}"]').click()
                expect(page.locator('.book-row')).to_have_count(14)
                page.locator('.book-back').click()
            # The original private concept deep link must still require login.
            page.evaluate("location.hash='concepts-1'")
            expect(page.locator('#review-key')).to_be_visible()
            assert not page.locator('[data-scene]').count()
            page.keyboard.press('Escape')
            page.locator('a[href="#chapter-1"]').click()
            page.locator('a[href="#ex-1.1"]').click()
            expect(page.locator('main[data-route="ex-1.1"] .exercise-grid a')).to_have_count(19)
            assert page.locator('.exercise-grid').evaluate("e=>getComputedStyle(e).gridTemplateColumns.split(' ').length")>=2
            assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
            page.screenshot(path='/tmp/g12-screenshots/exercise1-1-'+lang+'-360.png',full_page=True)
            page.locator('main[data-route="ex-1.1"] .exercise-grid a').first.click()
            page.locator('.answer').wait_for()
            assert page.locator('.katex-error').count()==0
            assert page.locator('#preview-note').is_visible()
            assert page.locator('.nav-top').is_visible()
            assert page.locator('.question-position').inner_text()=='1 / 19'
            assert page.locator('.prompt').is_visible()
            assert page.locator('.quick').is_visible()
            page.screenshot(path='/tmp/g12-screenshots/exercise1-1-q1-'+lang+'-360.png',full_page=True)
            context.close()
        browser.close()
finally:
    server.shutdown()
    server.server_close()
print('PASS: Class 9/10 tiles preserved; configured Class 12 card (EN/TA) opens the matrix workshop, Exercise 1.1 and the verified solution.')
