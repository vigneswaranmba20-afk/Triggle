"""Playwright mobile & bilingual browser test for Grade 12 Chapter 2 (112 items + 9 Bond-light ComplexLabs)."""
import argparse
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import threading
from playwright.sync_api import expect, sync_playwright


class Silent(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_layout(page):
    assert page.locator('.katex-error').count() == 0, "KaTeX error found"
    assert page.locator('#main select').count() == 0, "Native <select> dropdown found"
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), "Horizontal overflow"
    for node in page.locator('main .formula:visible').all():
        assert node.evaluate('e => e.scrollWidth <= e.clientWidth + 1 || (e.scrollWidth > e.clientWidth && getComputedStyle(e).overflowX === "auto")')


def run(build, shots):
    server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Silent, directory=str(build)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    shots.mkdir(parents=True, exist_ok=True)
    questions = json.loads((build / 'questions.json').read_text())
    chapters = {q['chapter'] for q in questions}
    rows = [q for q in questions if q['chapter'] == 2]
    assert len(rows) == 112, len(rows)
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None, args=['--no-sandbox'])
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, reduced_motion='reduce')
            p = ctx.new_page()
            errors, external = [], []
            p.on('pageerror', lambda e: errors.append(str(e)))
            p.on('request', lambda r: external.append(r.url) if not r.url.startswith(url) else None)

            p.goto(url)
            p.locator('.chapter-hub-card').first.wait_for(state='visible')
            assert p.locator('.chapter-hub-card').evaluate_all('cards => cards.map(card => card.hash)') == [
                f'#chapter-{chapter}' for chapter in sorted(chapters)
            ]
            assert p.locator('.chapter-block').count() == 0
            p.locator('a[href="#chapter-2"]').tap()
            assert p.locator('a[href^="#ex-1."]').count() == 0
            p.locator('a[href="#ex-2.4"]').tap()
            assert p.locator('.breadcrumb').is_visible()
            p.locator('a[href="#g12-ch2-ex2.4-q4"]').tap()
            assert p.locator('.breadcrumb').is_visible()
            expect(p.locator('main')).to_have_attribute('data-route', 'g12-ch2-ex2.4-q4')
            expect(p.locator('.nav-top a')).to_have_count(2)
            p.locator('summary').tap()
            assert p.locator('#deep').get_attribute('open') is not None
            p.locator('#language').tap()
            assert p.locator('html').get_attribute('lang') == 'ta'
            assert p.locator('#deep').get_attribute('open') is not None
            p.locator('#language').tap()

            for lang in ['en', 'ta']:
                if p.locator('html').get_attribute('lang') != lang:
                    p.locator('#language').tap()
                for r in rows:
                    p.evaluate('(id) => location.hash = id', r['id'])
                    p.wait_for_function('(id) => document.querySelector("main").dataset.route === id', arg=r['id'])
                    p.locator('details').evaluate('d => d.open = true')
                    assert p.locator('.answer').inner_text().strip(), r['id']
                    assert p.locator('.katex-error').count() == 0, r['id']
                    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (lang, r['id'])
                print(f'PASS 112 Chapter 2 question/deep/answer routes ({lang})', flush=True)

                p.evaluate('() => location.hash = "complex-labs"')
                p.wait_for_function('() => document.querySelector("main").dataset.route === "complex-labs"')
                assert p.locator('.concept-index-card').count() == 9
                check_layout(p)

                for i in range(9):
                    p.evaluate('(i) => location.hash = "complex-lab-" + i', i)
                    p.wait_for_function('(id) => document.querySelector("main").dataset.route === id', arg=f'complex-lab-{i}')
                    p.locator('.cx-svg').wait_for()
                    assert p.locator('.breadcrumb').is_visible()
                    assert p.locator('.concept-brief').is_visible()
                    assert p.locator('.concept-mistake').is_visible()
                    assert p.locator('.concept-check').is_visible()
                    assert p.locator('.concept-remember').is_visible()
                    assert p.locator('.lab-output .katex').count() >= 1
                    for btn in p.locator('.cx-presets button').all():
                        btn.tap()
                        assert p.locator('.lab-output .katex').count() >= 1
                    chk_btns = p.locator('.concept-check .check-opt')
                    assert chk_btns.count() == 3
                    chk_btns.first.tap()
                    assert p.locator('.check-feedback').inner_text().strip()
                    check_layout(p)

                p.evaluate('() => location.hash = "complex-glossary"')
                p.wait_for_function('() => document.querySelector("main").dataset.route === "complex-glossary"')
                assert p.locator('dl dt').count() >= 14
                check_layout(p)
                print(f'PASS 9 foundational ComplexLabs + knowledge checks + glossary ({lang})', flush=True)

            for w, h in [(320, 740), (360, 800), (390, 844), (412, 915), (768, 1024), (1280, 900), (844, 390)]:
                p.set_viewport_size({'width': w, 'height': h})
                for lang in ['en', 'ta']:
                    if p.locator('html').get_attribute('lang') != lang:
                        p.locator('#language').tap()
                    for rid in ['home', 'chapter-2', 'complex-labs', 'g12-ch2-ex2.4-q7-ii', 'g12-ch2-ex2.8-q5', 'g12-ch2-ex2.9-q23', 'complex-lab-1', 'complex-lab-5', 'complex-lab-8']:
                        p.goto(url + '#' + rid)
                        p.wait_for_function('(id) => document.querySelector("main").dataset.route === id', arg=rid)
                        p.locator('#main h1').wait_for()
                        if rid.startswith('g12'):
                            p.locator('details').evaluate('d => d.open = true')
                        check_layout(p)
                        if (w, lang, rid) in [
                            (390, 'en', 'chapter-2'),
                            (390, 'ta', 'chapter-2'),
                            (390, 'en', 'complex-labs'),
                            (390, 'en', 'complex-lab-5'),
                            (390, 'ta', 'complex-lab-8'),
                            (390, 'en', 'g12-ch2-ex2.4-q7-ii'),
                            (390, 'ta', 'g12-ch2-ex2.8-q5'),
                            (320, 'en', 'g12-ch2-ex2.9-q23'),
                        ]:
                            p.evaluate('document.fonts.ready')
                            p.screenshot(path=shots / f'{lang}-{w}-{rid}.png')
                print('PASS viewport', w, h, flush=True)

            # MCQ feedback check on Ex 2.9 Q25 (option 1 is correct)
            p.set_viewport_size({'width': 390, 'height': 844})
            p.goto(url + '#g12-ch2-ex2.9-q25')
            p.locator('.options button').first.wait_for()
            p.locator('.options button').nth(2).tap()
            assert p.locator('.options button').nth(2).get_attribute('class') == 'bad'
            p.locator('.options button').nth(0).tap()
            assert p.locator('.options button').nth(0).get_attribute('class') == 'good'

            # The two editions ask for different extrema in Q8.
            p.goto(url + '#g12-ch2-ex2.9-q8')
            p.wait_for_function("document.querySelector('main').dataset.route.endsWith('q8')")
            for lang, correct in (('en', 1), ('ta', 3)):
                if p.locator('html').get_attribute('lang') != lang:
                    p.locator('#language').tap()
                p.locator('.options button').nth(correct - 1).tap()
                assert p.locator('.options button').nth(correct - 1).get_attribute('class') == 'good'
                p.locator('.options button').nth(3 - correct).tap()
                assert p.locator('.options button').nth(3 - correct).get_attribute('class') == 'bad'

            # Offline reload check on Chapter 2
            p.evaluate('navigator.serviceWorker.ready')
            p.wait_for_function('!!navigator.serviceWorker.controller')
            ctx.set_offline(True)
            p.reload()
            p.locator('.answer').wait_for()
            p.goto(url + '#complex-lab-0')
            p.locator('.cx-svg').wait_for()
            ctx.set_offline(False)

            assert not errors, errors
            assert not external, external
            print('PASS Chapter 2 MCQ feedback, offline reload, zero external requests/errors', flush=True)
            ctx.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('build', type=Path)
    parser.add_argument('screenshots', type=Path)
    a = parser.parse_args()
    run(a.build.resolve(), a.screenshots)
