"""Check the bilingual integration reader at agreed mobile widths."""
from mobile_viewports import viewport_height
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
from edition2025.ch9_ex9_8 import SOURCE as EX98, records as area_records
from edition2025.ch9_ex9_9 import SOURCE as EX99
from edition2025.ch9_ex9_10 import SOURCE as EX910
from test_ch3_browser import SOCRATES_DATA, Silent, check_source

AREA_FIGURES = {row["key"]: row["figure"] for row in area_records() if "figure" in row}


def check_integration_typography(page, width):
    def go(route):
        page.evaluate('(route) => location.hash = route', route)
        expect(page.locator('main')).to_have_attribute('data-route', route)

    def check_displays():
        displays = page.locator('.integration-display:visible')
        assert displays.count(), page.url
        for display in displays.all():
            expect(display.locator('.katex-display math[display="block"]')).to_have_count(1)
            assert display.evaluate('e => e.scrollWidth <= e.clientWidth + 1'), (width, page.url, display.inner_text())
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (width, page.url)

    go('g12-ch9-example-9.5')
    prompt = page.locator('.prompt')
    integral = prompt.locator('.formula-display-row > .integration-display')
    label = prompt.locator('.prose')
    expect(integral.locator('annotation')).to_have_text(r'\int_0^3 (3x^2 - 4x + 5)\,dx')
    expect(integral.locator('.op-symbol.large-op')).to_be_visible()
    assert label.bounding_box()['y'] + label.bounding_box()['height'] <= integral.bounding_box()['y']
    for example in ('9.4', '9.19', '9.28', '9.47'):
        go(f'g12-ch9-example-{example}')
        for mode in ('exam', 'detailed'):
            page.locator(f'.vp-toggle [data-mode="{mode}"]').tap()
            expect(page.locator('.vp-panel')).to_have_attribute('data-mode', mode)
            expect(page.locator('.vp-panel .integration-display').first).to_be_visible()
            check_displays()

    go('g12-ch9-ex9.10-q1')
    check_displays()
    expect(page.locator('.options button')).to_have_count(4)
    go('concept/g12-ch9-area-between-curves-and-volume')
    check_displays()
    # The two abbreviated integral references embedded in prose remain inline.
    for tex in (r'\int_a^c', r'\int_c^b'):
        expect(page.locator('.formula-inline annotation').get_by_text(tex, exact=True)).to_have_count(1)

    go('g12-ch10-ex10.9-q9')
    expect(page.locator('.quick .formula').filter(has_text=r'\int(1-1/x)')).to_be_visible()
    expect(page.locator('.integration-display')).to_have_count(0)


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
                        if exercise == '9.8' and route in SOCRATES_DATA:
                            source_figure = AREA_FIGURES[key]
                            for mode in ('exam', 'detailed'):
                                page.locator(f'.vp-toggle [data-mode="{mode}"]').tap()
                                panel = page.locator('.vp-panel')
                                expect(panel).to_have_attribute('data-mode', mode)
                                figure = panel.locator('.socrates-figure[data-figure-source="textbook"] img')
                                expect(figure).to_be_visible()
                                expect(figure).to_have_attribute('alt', source_figure['alt'][language])
                                assert figure.get_attribute('src').split('?')[0] == source_figure['src']
                                assert figure.evaluate('img => img.decode().then(() => img.naturalWidth > 0)')
                                assert figure.evaluate('img => img.getBoundingClientRect().right <= innerWidth + 1')
                            continue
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
            for width in (360, 390, 412):
                context=browser.new_context(viewport={'width':width,'height':viewport_height(width, 844)},is_mobile=True,has_touch=True)
                page=context.new_page()
                page.on('pageerror',lambda error: errors.append(str(error)))
                page.goto(f'http://127.0.0.1:{server.server_port}/')
                expect(page.locator('main h1')).to_be_visible()
                page.evaluate('document.fonts.ready')
                check_integration_typography(page,width)
                page.locator('#language').tap()
                expect(page.locator('html')).to_have_attribute('lang','ta')
                check_integration_typography(page,width)
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not overflows,overflows
    assert not errors,errors
    print('PASS 75 Exercises 9.1–9.10 routes in English and Tamil at 360/390/412px, including four diagrams.')
    print('PASS bilingual Chapter 9 integral displays at 360/390/412px, including both SOCRATES modes, textbook MCQs and concept rules.')


if __name__=='__main__':
    run(Path(sys.argv[1]).resolve())
