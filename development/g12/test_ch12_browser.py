"""Check the bilingual discrete mathematics reader at agreed mobile widths."""
from mobile_viewports import viewport_height
import functools
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright

from edition2025.ch12_ex12_1 import SOURCE as EX121
from edition2025.ch12_ex12_2 import SOURCE as EX122
from edition2025.ch12_ex12_3 import SOURCE as EX123
from test_ch3_browser import Silent, check_source


def run(build):
    server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Silent,directory=build))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    overflows,errors=[],[]
    try:
        with sync_playwright() as playwright:
            browser=playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
            for width in (360,390,412):
                context=browser.new_context(viewport={'width':width,'height':viewport_height(width, 844)},is_mobile=True,has_touch=True)
                page=context.new_page()
                page.on('pageerror',lambda error: errors.append(str(error)))
                page.goto(f'http://127.0.0.1:{server.server_port}/')
                page.locator('a[href="#chapter-12"]').tap()
                for source in (EX121, EX122, EX123):
                    page.locator(f'a[href="#ex-{source["exercise"]}"]').tap()
                    expect(page.locator('.exercise-grid a')).to_have_count(len(source['questions']))
                    check_source(page,source,'en',width,overflows)
                    page.locator('#language').tap()
                    check_source(page,source,'ta',width,overflows)
                    page.locator('#language').tap()
                    page.locator('.breadcrumb a[href="#chapter-12"]').tap()
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not overflows,overflows
    assert not errors,errors
    print('PASS 75 Exercises 12.1–12.3 routes in English and Tamil at 360/390/412px.')


if __name__=='__main__':
    run(Path(sys.argv[1]).resolve())
