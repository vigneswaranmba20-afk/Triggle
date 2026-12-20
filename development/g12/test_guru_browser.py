"""Check the staged bilingual student release using its actual navigation and controls."""
from mobile_viewports import viewport_height
from pathlib import Path
from playwright.sync_api import sync_playwright, expect
import argparse
import os
import json


def run(site, evidence):
    evidence.mkdir(parents=True, exist_ok=True)
    checks, errors = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH') or None)
        for width in [360, 390, 412, 768, 1280]:
            context = browser.new_context(viewport={'width':width,'height':viewport_height(width, 870)}, has_touch=True,
                                          is_mobile=width < 800, service_workers='block', reduced_motion='reduce')
            page = context.new_page()
            page.set_default_timeout(12000)
            page.on('pageerror',lambda error: errors.append(str(error)))
            for lang in ['en','ta']:
                for number in [3, 5, 8, 9, 14, 6, 7, '2-ii', 'mcq']:
                    rid = 'g12-ch1-ex1.'+('8-q3' if number=='mcq' else '1-q'+str(number))
                    if number == 3:
                        page.goto(f'{site}/g12-preview/?lang={lang}#{rid}',wait_until='domcontentloaded')
                    else:
                        page.evaluate('rid=>location.hash=rid',rid)
                    expect(page.locator('main')).to_have_attribute('data-route',rid)
                    expect(page.locator('html')).to_have_attribute('lang',lang)
                    page.locator('.vp-toggle [data-mode=exam]').click()
                    tabs = page.locator('.guru-tabs [role=tab]')
                    expect(tabs).to_have_count(0)
                    exam = page.locator('.vp-panel').inner_text()
                    page.locator('.vp-toggle [data-mode=detailed]').click()
                    page.evaluate('document.fonts.ready')
                    if number in [3,5,8,9,14]:
                        expect(tabs).to_have_count(2)
                        expect(tabs.first).to_have_attribute('aria-selected','true')
                        expect(tabs.first).to_have_text('Method 1' if lang=='en' else 'முறை 1')
                        panel = page.locator('.vp-panel')
                        before = panel.inner_text()
                        state = page.evaluate('JSON.stringify(localStorage)')
                        tabs.first.press('ArrowRight')
                        expect(tabs.last).to_be_focused()
                        expect(tabs.last).to_have_attribute('aria-selected','true')
                        assert before != panel.inner_text()
                        assert state == page.evaluate('JSON.stringify(localStorage)')
                        expect(page.locator('.guru-stage')).not_to_have_count(0)
                        expect(page.locator('.prompt')).to_have_count(1)
                        expect(page.locator('.answer')).to_have_count(1)
                        if width==390 and number==3:
                            page.locator('.guru-tabs').scroll_into_view_if_needed()
                            page.screenshot(path=evidence/f'q3-{lang}.png')
                        check_layout(page)
                        tabs.last.press('Home')
                        assert before == panel.inner_text()
                        tabs.last.tap()
                        expect(tabs.last).to_have_attribute('aria-selected','true')
                    else:
                        expect(tabs).to_have_count(0)
                    if number=='mcq':
                        choices=page.locator('.options button')
                        assert choices.locator('b').all_text_contents()==['(1)','(2)','(3)','(4)']
                        expect(page.locator('.prompt .adj-ratio')).to_be_visible()
                        choices.nth(0).tap()
                        expect(choices.nth(0)).to_have_class('bad')
                        choices.nth(1).tap()
                        expect(choices.nth(1)).to_have_class('good')
                        expect(page.locator('.options [aria-pressed=true]')).to_have_count(1)
                        if width in (360,390,412):
                            page.locator('.prompt').scroll_into_view_if_needed()
                            page.screenshot(path=evidence/f'mcq-{width}-{lang}.png')
                    check_layout(page)
                    page.locator('.vp-toggle [data-mode=exam]').click()
                    assert exam == page.locator('.vp-panel').inner_text()
                    checks.append((rid,lang,width))
                print('PASS',lang,width,len(checks),flush=True)
            context.close()
        browser.close()
    assert not errors,errors
    (evidence/'ui.json').write_text(json.dumps(checks))


def check_layout(page):
    page.evaluate('new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))')
    assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
    assert not page.locator('.katex-error,.math-fallback').count()
    assert page.evaluate("""()=>[...document.querySelectorAll('.formula')].every(e=>
        e.scrollWidth<=e.clientWidth+1 || (e.tabIndex===0 && e.hasAttribute('aria-label')))""")
    assert page.evaluate("""()=>[...document.querySelectorAll('.options button,.guru-tabs button')]
        .every(b=>b.getBoundingClientRect().height>=44 && b.getBoundingClientRect().right<=innerWidth+1)""")


if __name__=='__main__':
    parser=argparse.ArgumentParser()
    parser.add_argument('site')
    parser.add_argument('evidence',type=Path)
    args=parser.parse_args()
    run(args.site.rstrip('/'),args.evidence)
