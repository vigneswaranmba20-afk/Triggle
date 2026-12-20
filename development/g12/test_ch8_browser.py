"""Check the bilingual differentials reader at agreed mobile widths."""
from mobile_viewports import viewport_height
import functools
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright

from edition2025.ch8_ex8_1 import SOURCE as EX81
from edition2025.ch8_ex8_2 import SOURCE as EX82
from edition2025.ch8_ex8_3 import SOURCE as EX83
from edition2025.ch8_ex8_4 import SOURCE as EX84
from edition2025.ch8_ex8_5 import SOURCE as EX85
from edition2025.ch8_ex8_6 import SOURCE as EX86
from edition2025.ch8_ex8_7 import SOURCE as EX87
from edition2025.ch8_ex8_8 import SOURCE as EX88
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
                page.locator('a[href="#chapter-8"]').tap()
                for source in (EX81, EX82, EX83, EX84, EX85, EX86, EX87, EX88):
                    page.locator(f'a[href="#ex-{source["exercise"]}"]').tap()
                    expect(page.locator('.exercise-grid a')).to_have_count(len(source['questions']))
                    check_source(page,source,'en',width,overflows)
                    page.locator('#language').tap()
                    check_source(page,source,'ta',width,overflows)
                    page.locator('#language').tap()
                    page.locator('.breadcrumb a[href="#chapter-8"]').tap()
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not overflows,overflows
    assert not errors,errors
    print('PASS 94 Exercises 8.1–8.8 routes in English and Tamil at 360/390/412px.')


if __name__=='__main__':
    run(Path(sys.argv[1]).resolve())
