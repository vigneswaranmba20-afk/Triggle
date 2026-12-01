"""Verify Exercises 4.1 and 4.2 in the bilingual mobile reviewer reader."""
import functools
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright

from edition2025.ch4_ex4_1 import SOURCE as EX41
from edition2025.ch4_ex4_2 import SOURCE as EX42
from test_ch3_browser import Silent, check_source


def run(build):
    server = ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Silent,directory=build))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    overflows, errors = [], []
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None, args=['--no-sandbox'])
            for width in (320,390,412):
                context = browser.new_context(viewport={'width':width,'height':844},is_mobile=True,has_touch=True)
                page = context.new_page()
                page.on('pageerror', lambda error: errors.append(str(error)))
                page.goto(url)
                page.locator('a[href="#chapter-4"]').tap()
                page.locator('a[href="#ex-4.1"]').tap()
                expect(page.locator('.exercise-grid a')).to_have_count(12)
                for lang in ('en','ta'):
                    if lang == 'ta':
                        page.locator('#language').tap()
                    check_source(page,EX41,lang,width,overflows)
                    page.evaluate("location.hash = 'g12-ch4-ex4.1-q3'")
                    expect(page.locator('main')).to_have_attribute('data-route','g12-ch4-ex4.1-q3')
                    if page.locator('#deep').get_attribute('open') is None:
                        page.locator('#deep summary').tap()
                    graph=page.locator('.question-figure img')
                    expect(graph).to_be_visible()
                    page.wait_for_function("document.querySelector('.question-figure img').naturalWidth > 0")
                    assert graph.evaluate('e => e.getBoundingClientRect().right <= innerWidth')
                    assert '6π' in graph.get_attribute('alt')
                page.locator('.breadcrumb a[href="#chapter-4"]').tap()
                page.locator('a[href="#ex-4.2"]').tap()
                expect(page.locator('.exercise-grid a')).to_have_count(13)
                for lang in ('ta','en'):
                    if lang == 'en':
                        page.locator('#language').tap()
                    check_source(page,EX42,lang,width,overflows)
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not overflows, overflows
    assert not errors, errors
    print('PASS all 25 Chapter 4 routes and sine graph in EN/TA at 320/390/412px.')


if __name__ == '__main__':
    run(Path(sys.argv[1]).resolve())
