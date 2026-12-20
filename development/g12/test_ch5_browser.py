"""Verify circle lessons and the tangent figure on bilingual mobile routes."""
from mobile_viewports import viewport_height
import functools
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright

from edition2025.ch5_ex5_1 import SOURCE as EX51
from edition2025.ch5_ex5_2 import SOURCE as EX52
from edition2025.ch5_ex5_3 import SOURCE as EX53
from edition2025.ch5_ex5_4 import SOURCE as EX54
from edition2025.ch5_ex5_5 import SOURCE as EX55
from edition2025.ch5_ex5_6 import SOURCE as EX56
from test_browser import open_detailed_solution
from test_ch3_browser import SOCRATES_DATA, Silent, check_source


def run(build):
    server = ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Silent,directory=build))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    overflows, errors = [], []
    try:
        with sync_playwright() as p:
            browser=p.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
            for width in (360,390,412):
                context=browser.new_context(viewport={'width':width,'height':viewport_height(width, 844)},is_mobile=True,has_touch=True)
                page=context.new_page()
                page.on('pageerror',lambda error: errors.append(str(error)))
                page.goto(url)
                page.locator('a[href="#chapter-5"]').tap()
                page.locator('a[href="#ex-5.1"]').tap()
                expect(page.locator('.exercise-grid a')).to_have_count(15)
                for lang in ('en','ta'):
                    if lang=='ta': page.locator('#language').tap()
                    check_source(page,EX51,lang,width,overflows)
                    page.evaluate("location.hash = 'g12-ch5-ex5.1-q9'")
                    expect(page.locator('main')).to_have_attribute('data-route','g12-ch5-ex5.1-q9')
                    open_detailed_solution(page, 'g12-ch5-ex5.1-q9', SOCRATES_DATA)
                    graph=page.locator('.question-figure img')
                    expect(graph).to_be_visible()
                    page.wait_for_function("document.querySelector('.question-figure img').naturalWidth > 0")
                    assert graph.evaluate('e => e.getBoundingClientRect().right <= innerWidth')
                    assert '(3, −3)' in graph.get_attribute('alt')
                for source,count in ((EX52,28),(EX53,6),(EX54,8),(EX55,11),(EX56,25)):
                    page.locator('.breadcrumb a[href="#chapter-5"]').tap()
                    page.locator(f'a[href="#ex-{source["exercise"]}"]').tap()
                    expect(page.locator('.exercise-grid a')).to_have_count(count)
                    check_source(page,source,'ta',width,overflows)
                    page.locator('#language').tap()
                    check_source(page,source,'en',width,overflows)
                    page.locator('#language').tap()
                for lang in ('ta','en'):
                    for key, asset in (('5','suspension-cable'),('6','cooling-tower-section')):
                        qid=f'g12-ch5-ex5.5-q{key}'
                        page.evaluate('(id) => location.hash = id',qid)
                        expect(page.locator('main')).to_have_attribute('data-route',qid)
                        diagram=page.locator('.prompt .question-figure img')
                        expect(diagram).to_be_visible()
                        page.wait_for_function("document.querySelector('.prompt .question-figure img').naturalWidth > 0")
                        assert diagram.evaluate('e => e.getBoundingClientRect().right <= innerWidth')
                        assert f'{asset}.svg' in diagram.get_attribute('src')
                        assert ('மீ' in diagram.get_attribute('alt')) == (lang=='ta')
                    page.locator('#language').tap()
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not overflows,overflows
    assert not errors,errors
    print('PASS all 93 Chapter 5 routes and three figures in EN/TA at 360/390/412px.')


if __name__=='__main__':
    run(Path(sys.argv[1]).resolve())
