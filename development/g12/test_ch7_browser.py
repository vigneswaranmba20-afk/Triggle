"""Verify Chapter 7 source fidelity, navigation and SOCRATES figures on mobile."""
from mobile_viewports import viewport_height
import functools
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright

from edition2025.ch7_ex7_1 import SOURCE as EX71
from edition2025.ch7_ex7_2 import SOURCE as EX72
from edition2025.ch7_ex7_3 import SOURCE as EX73
from edition2025.ch7_ex7_4 import SOURCE as EX74
from edition2025.ch7_ex7_5 import SOURCE as EX75
from edition2025.ch7_ex7_6 import SOURCE as EX76
from edition2025.ch7_ex7_7 import SOURCE as EX77
from edition2025.ch7_ex7_8 import SOURCE as EX78
from edition2025.ch7_ex7_9 import SOURCE as EX79
from edition2025.ch7_ex7_10 import SOURCE as EX710
from socrates_preflight import check_fullscreen
from test_ch3_browser import Silent, check_source


def check_figure(page, qid, filename, translated, lang):
    page.evaluate('(id) => location.hash = id',qid)
    expect(page.locator('main')).to_have_attribute('data-route',qid)
    for mode in ('exam','detailed'):
        page.locator(f'.vp-toggle [data-mode="{mode}"]').tap()
        panel=page.locator(f'.vp-panel[data-mode="{mode}"]')
        figure=panel.locator('.socrates-figure')
        expect(figure).to_have_count(1)
        diagram=figure.locator('img')
        expect(diagram).to_be_visible()
        assert diagram.evaluate('img => img.decode().then(() => img.naturalWidth > 0)')
        assert diagram.evaluate('img => img.getBoundingClientRect().right <= innerWidth')
        assert filename in diagram.get_attribute('src')
        assert (translated in diagram.get_attribute('alt'))==(lang=='ta')
        check_fullscreen(page,figure)
    page.locator('.vp-toggle [data-mode="exam"]').tap()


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
                page.locator('a[href="#chapter-7"]').tap()
                page.locator('a[href="#ex-7.1"]').tap()
                expect(page.locator('.exercise-grid a')).to_have_count(16)
                for lang in ('en','ta'):
                    if lang=='ta':
                        page.locator('#language').tap()
                    check_source(page,EX71,lang,width,overflows)
                    expect(page.locator('main .meta')).to_contain_text('volume 2' if lang=='en' else 'தொகுதி 2')
                    check_figure(page,'g12-ch7-ex7.1-q7','beacon-related-rates.svg','கி.மீ.',lang)
                for source,count in ((EX72,14),(EX73,17),(EX74,9),(EX75,12),(EX76,9),(EX77,7),(EX78,12),(EX79,9),(EX710,20)):
                    page.locator('.breadcrumb a[href="#chapter-7"]').tap()
                    page.locator(f'a[href="#ex-{source["exercise"]}"]').tap()
                    expect(page.locator('.exercise-grid a')).to_have_count(count)
                    check_source(page,source,'ta',width,overflows)
                    page.locator('#language').tap()
                    check_source(page,source,'en',width,overflows)
                    page.locator('#language').tap()
                for lang in ('ta','en'):
                    for exercise,key,filename,translated in (
                        ('7.8','9','semicircle-rectangle','உயரம்'),
                        ('7.8','12','cone-cylinder-optimization','உயரம்'),
                        ('7.9','2-i','sketch-cubic','வளைவரை'),
                        ('7.9','2-ii','sketch-radical','வளைவரை'),
                        ('7.9','2-iii','sketch-rational','கிளைகள்'),
                        ('7.9','2-iv','sketch-logistic','வளைவரை'),
                    ):
                        check_figure(page,f'g12-ch7-ex{exercise}-q{key}',filename,translated,lang)
                    page.locator('#language').tap()
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not overflows,overflows
    assert not errors,errors
    print('PASS all 125 Exercises 7.1–7.10 source-to-reader routes and seven refined diagrams in EN/TA at 360/390/412px.')


if __name__=='__main__':
    run(Path(sys.argv[1]).resolve())
