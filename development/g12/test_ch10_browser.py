"""Check the bilingual differential equations reader at agreed mobile widths."""
from mobile_viewports import viewport_height
import functools
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright

from edition2025.ch10_ex10_1 import SOURCE as EX101
from edition2025.ch10_ex10_2 import SOURCE as EX102
from edition2025.ch10_ex10_3 import SOURCE as EX103
from edition2025.ch10_ex10_4 import SOURCE as EX104
from edition2025.ch10_ex10_5 import SOURCE as EX105
from edition2025.ch10_ex10_6 import SOURCE as EX106
from edition2025.ch10_ex10_7 import SOURCE as EX107
from edition2025.ch10_ex10_8 import SOURCE as EX108
from edition2025.ch10_ex10_9 import SOURCE as EX109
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
                page.locator('a[href="#chapter-10"]').tap()
                for source in (EX101, EX102, EX103, EX104, EX105, EX106, EX107, EX108, EX109):
                    page.locator(f'a[href="#ex-{source["exercise"]}"]').tap()
                    expect(page.locator('.exercise-grid a')).to_have_count(len(source['questions']))
                    check_source(page,source,'en',width,overflows)
                    page.locator('#language').tap()
                    check_source(page,source,'ta',width,overflows)
                    page.locator('#language').tap()
                    page.locator('.breadcrumb a[href="#chapter-10"]').tap()
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not overflows,overflows
    assert not errors,errors
    print('PASS 107 Exercises 10.1–10.9 routes in English and Tamil at 360/390/412px.')


if __name__=='__main__':
    run(Path(sys.argv[1]).resolve())
