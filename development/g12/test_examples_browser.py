"""Browser verification for Grade 12 Chapters 1–4 worked examples (136 items, EN/TA, 360px & 390px)."""
import functools
from http.server import ThreadingHTTPServer
import json
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright
from socrates_inventory import load_data
from test_browser import Silent, open_detailed_solution


def run(build: Path):
    server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Silent, directory=str(build)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    questions = json.loads((build / 'questions.json').read_text(encoding='utf-8'))
    examples = [q for q in questions if q.get('kind') == 'textbook-example' and q['chapter'] in (1, 2, 3, 4)]
    assert len(examples) == 136, len(examples)
    overlays = load_data(build / 'socrates-ch6-data.js')

    errors, missing = [], []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(
                executable_path=os.environ.get('CHROMIUM_PATH') or None,
                args=['--no-sandbox'],
            )
            # 1. Navigation & UI checks at 360px and 390px
            for width in (360, 390):
                ctx = browser.new_context(viewport={'width': width, 'height': 844}, is_mobile=True, has_touch=True, reduced_motion='reduce')
                page = ctx.new_page()
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.on('response', lambda r: missing.append(r.url) if r.status == 404 else None)
                page.goto(url)

                for ch, expected_count in ((1, 40), (2, 36), (3, 31), (4, 29)):
                    page.goto(url + f'#chapter-{ch}')
                    tile = page.locator(f'a[href="#examples-{ch}"]')
                    expect(tile).to_be_visible()
                    tile.tap()
                    expect(page.locator('.exercise-grid a')).to_have_count(expected_count)
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), f'Overflow at #examples-{ch} ({width}px)'

                    # Open first example and check EN + TA toggle, deep toggle, nav, breadcrumb
                    page.locator('.exercise-grid a').first.tap()
                    route = f'g12-ch{ch}-example-{ch}.1'
                    expect(page.locator('main')).to_have_attribute('data-route', route)
                    expect(page.locator('h1')).to_contain_text(f'Example {ch}.1')
                    solution = open_detailed_solution(page, route, overlays)
                    page.locator('#language').tap()
                    expect(page.locator('html')).to_have_attribute('lang', 'ta')
                    expect(page.locator('h1')).to_contain_text(f'எடுத்துக்காட்டு {ch}.1')
                    if route in overlays:
                        expect(solution).to_have_attribute('data-mode', 'detailed')
                    else:
                        expect(solution).to_have_attribute('open', '')
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), f'TA overflow at ch{ch} ex1 ({width}px)'
                    page.locator('.nav-top a.next').tap()
                    expect(page.locator('main')).to_have_attribute('data-route', f'g12-ch{ch}-example-{ch}.2')
                    page.locator('#language').tap()
                ctx.close()

            # 2. Sweep all 136 worked examples in EN and TA at 390px for KaTeX, SVG, and overflow
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, reduced_motion='reduce')
            page = ctx.new_page()
            page.on('pageerror', lambda e: errors.append(str(e)))
            page.on('response', lambda r: missing.append(r.url) if r.status == 404 else None)
            page.goto(url)
            for lang in ('en', 'ta'):
                if page.locator('html').get_attribute('lang') != lang:
                    page.locator('#language').tap()
                for q in examples:
                    page.evaluate('(id) => location.hash = id', q['id'])
                    page.wait_for_function('(id) => document.querySelector("main").dataset.route === id', arg=q['id'])
                    open_detailed_solution(page, q['id'], overlays)
                    assert page.locator('.katex-error').count() == 0, f'KaTeX error on {q["id"]} ({lang})'
                    assert page.locator('.answer').inner_text().strip(), f'Empty answer on {q["id"]} ({lang})'
                    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), f'Overflow on {q["id"]} ({lang})'
                    if q['id'].startswith('g12-ch2-example-2.'):
                        assert page.locator('.nav-top .question-position').count() == 1
                        assert page.locator('.nav-top').evaluate('n => n.offsetHeight <= 48'), q['id']
                        headings = page.locator('.vp-panel .vp-stage-heading').count()
                        assert headings or page.locator('.vp-panel .guru-stage[data-solution-step]').count(), q['id']
                        assert page.locator('.vp-panel .platinum-number').count() == headings, q['id']
                    if 'figure' in q:
                        if page.locator('.solution-figure').count():
                            page.locator('.solution-figure').evaluate('d => d.open = true')
                        img = page.locator('.question-figure img')
                        expect(img).to_be_visible()
                        page.wait_for_function('document.querySelector(".question-figure img")?.naturalWidth > 0')
                        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), f'Figure overflow on {q["id"]} ({lang})'
                        if q['key'] == '2.11':
                            trigger = page.locator('.example-figure-open')
                            trigger.tap()
                            expect(page.locator('dialog[open] img')).to_be_visible()
                            page.go_back()
                            expect(page.locator('dialog')).to_have_count(0)
                            expect(trigger).to_be_focused()
                            expect(page.locator('main')).to_have_attribute('data-route', q['id'])
                            page.go_forward()
                            expect(page.locator('dialog[open]')).to_be_visible()
                            page.keyboard.press('Escape')
                            expect(page.locator('dialog')).to_have_count(0)
            ctx.close()
            browser.close()
    finally:
        server.shutdown()

    assert not errors, f'Page errors: {errors}'
    assert not missing, f'404 assets: {missing}'
    print('PASS 136/136 Grade 12 worked examples browser check (EN & TA, 360px/390px, KaTeX, SVGs, navigation).')


if __name__ == '__main__':
    build_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path('/tmp/eureka-xii/build')
    run(build_dir)
