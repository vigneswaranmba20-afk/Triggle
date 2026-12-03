"""Check the bilingual integration reader at agreed mobile widths."""
import functools
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright

from edition2025.ch9_ex9_1 import SOURCE as EX91
from edition2025.ch9_ex9_2 import SOURCE as EX92
from edition2025.ch9_ex9_3 import SOURCE as EX93
from edition2025.ch9_ex9_4 import SOURCE as EX94
from edition2025.ch9_ex9_5 import SOURCE as EX95
from edition2025.ch9_ex9_6 import SOURCE as EX96
from edition2025.ch9_ex9_7 import SOURCE as EX97
from edition2025.ch9_ex9_8 import SOURCE as EX98
from edition2025.ch9_ex9_9 import SOURCE as EX99
from edition2025.ch9_ex9_10 import SOURCE as EX910
from test_ch3_browser import Silent, check_source


def run(build):
    server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Silent,directory=build))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    overflows,errors=[],[]
    try:
        with sync_playwright() as playwright:
            browser=playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
            for width in (320,390,412):
                context=browser.new_context(viewport={'width':width,'height':844},is_mobile=True,has_touch=True)
                page=context.new_page()
                page.on('pageerror',lambda error: errors.append(str(error)))
                page.goto(f'http://127.0.0.1:{server.server_port}/')
                page.locator('a[href="#chapter-9"]').tap()
                for source in (EX91, EX92, EX93, EX94, EX95, EX96, EX97, EX98, EX99, EX910):
                    page.locator(f'a[href="#ex-{source["exercise"]}"]').tap()
                    expect(page.locator('.exercise-grid a')).to_have_count(len(source['questions']))
                    check_source(page,source,'en',width,overflows)
                    page.locator('#language').tap()
                    check_source(page,source,'ta',width,overflows)
                    page.locator('#language').tap()
                    page.locator('.breadcrumb a[href="#chapter-9"]').tap()
                for language in ('en', 'ta'):
                    if language == 'ta':
                        page.locator('#language').tap()
                    for exercise, key in [('9.8','6'),('9.8','8'),('9.8','10'),('9.9','5')]:
                        route=f'g12-ch9-ex{exercise}-q{key}'
                        page.evaluate('(route) => location.hash = route',route)
                        expect(page.locator('main')).to_have_attribute('data-route',route)
                        if exercise == '9.9':
                            expect(page.locator('.prompt .question-figure img')).to_be_visible()
                        elif page.locator('#deep').get_attribute('open') is None:
                            page.locator('#deep summary').tap()
                        figure=page.locator('.question-figure img')
                        expect(figure).to_be_visible()
                        page.wait_for_function("document.querySelector('.question-figure img').naturalWidth > 0")
                        assert figure.evaluate('e => e.getBoundingClientRect().right <= innerWidth')
                        has_tamil=any('\u0b80'<=ch<='\u0bff' for ch in figure.get_attribute('alt'))
                        assert has_tamil==(language=='ta')
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not overflows,overflows
    assert not errors,errors
    print('PASS 75 Exercises 9.1–9.10 routes in English and Tamil at 320/390/412px, including four diagrams.')


if __name__=='__main__':
    run(Path(sys.argv[1]).resolve())
