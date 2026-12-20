"""Verify vector proofs, work and torque in the Grade 12 reader on mobile."""
from mobile_viewports import viewport_height
import functools
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright

from edition2025.ch6_ex6_1 import SOURCE as EX61
from edition2025.ch6_ex6_2 import SOURCE as EX62
from edition2025.ch6_ex6_3 import SOURCE as EX63
from edition2025.ch6_ex6_4 import SOURCE as EX64
from edition2025.ch6_ex6_5 import SOURCE as EX65
from edition2025.ch6_ex6_6 import SOURCE as EX66
from edition2025.ch6_ex6_7 import SOURCE as EX67
from edition2025.ch6_ex6_8 import SOURCE as EX68
from edition2025.ch6_ex6_9 import SOURCE as EX69
from edition2025.ch6_ex6_10 import SOURCE as EX610
from test_ch3_browser import Silent, check_source


def run(build):
    server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Silent,directory=build))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    overflows,errors=[],[]
    try:
        with sync_playwright() as playwright:
            browser=playwright.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
            for width in (360,390,412):
                context=browser.new_context(viewport={'width':width,'height':viewport_height(width, 844)},is_mobile=True,has_touch=True)
                page=context.new_page()
                page.on('pageerror',lambda error: errors.append(str(error)))
                page.goto(url)
                page.locator('a[href="#chapter-6"]').tap()
                for source,count in ((EX61,14),(EX62,10),(EX63,10),(EX64,11),(EX65,7),(EX66,6),(EX67,7),(EX68,4),(EX69,8),(EX610,25)):
                    page.locator(f'a[href="#ex-{source["exercise"]}"]').tap()
                    expect(page.locator('.exercise-grid a')).to_have_count(count)
                    check_source(page,source,'en',width,overflows)
                    page.locator('#language').tap()
                    check_source(page,source,'ta',width,overflows)
                    page.locator('#language').tap()
                    page.locator('.breadcrumb a[href="#chapter-6"]').tap()
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not overflows,overflows
    assert not errors,errors
    print('PASS all 102 Chapter 6 routes in EN/TA at 360/390/412px.')


if __name__=='__main__':
    run(Path(sys.argv[1]).resolve())
