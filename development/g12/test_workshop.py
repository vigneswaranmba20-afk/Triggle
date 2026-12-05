"""Drive the original nine workshop scenes in both languages on the preview origin."""
import argparse
import functools
from http.server import ThreadingHTTPServer
from pathlib import Path
import os
import re
import threading
from playwright.sync_api import expect, sync_playwright
from test_browser import Silent,check

def run(bundle,shots):
    server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Silent,directory=str(bundle)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
            for lang in ['en','ta']:
                ctx=browser.new_context(viewport={'width':390,'height':844},has_touch=True,reduced_motion='reduce')
                p=ctx.new_page();errors=[];p.on('pageerror',lambda e:errors.append(str(e)));p.goto(url+'#workshop');p.locator('[data-scene="0"]').wait_for()
                if lang=='ta':p.locator('#language').click()
                unified=p.evaluate('Boolean(window.InfinityReview)')
                dock='.concept-nav-bottom' if unified else '[data-adaptive-dock]'
                for i in range(9):
                    p.locator(f'[data-scene="{i}"]').click()
                    assert p.locator('.matrix-concepts select').count()==0,f'Native select found in workshop scene {i}'
                    dock_pos=p.locator(dock).evaluate('el=>getComputedStyle(el).position')
                    assert dock_pos=='static',f'Navigation dock must not float over content (got {dock_pos})'
                    overlap=p.evaluate('''selector=>{
                        const s=document.querySelector('.mc-stage').getBoundingClientRect();
                        const d=document.querySelector(selector).getBoundingClientRect();
                        return d.top < s.bottom - 1;
                    }''',dock)
                    assert not overlap,f'Navigation dock overlaps stage in scene {i}'
                    for group in p.locator('[data-controls] [data-control]').all():
                        chips=group.locator('.mc-chip')
                        if group.is_visible() and chips.count()>1:
                            chips.nth(1).click()
                    for button in p.locator('[data-controls] [data-action]').all():
                        if button.is_enabled():button.click()
                    p.locator('[data-check-toggle]').click()
                    correct=p.evaluate('(i)=>TriggleMatrixConcepts.scenes[i].answer',i)
                    for j in range(p.locator('[data-answer]').count()):
                        p.locator(f'[data-answer="{j}"]').click()
                        assert p.locator('[data-feedback]').get_attribute('class').startswith('good' if j==correct else 'bad')
                        if lang=='ta':assert re.search('[\u0b80-\u0bff]',p.locator('[data-feedback]').inner_text()),(i,j)
                    p.locator('[data-proof]').click();dialog=p.locator('dialog')
                    assert dialog.is_visible()
                    if lang=='ta':
                        assert re.search('[\u0b80-\u0bff]',dialog.locator('p').first.inner_text())
                        for selector in ['[data-pedagogy]','[data-controls]','[data-result]','[data-takeaway]','[data-visual]']:
                            prose=p.locator(selector).inner_text()
                            words=set(re.findall(r'\b[a-zA-Z]{4,}\b',prose))
                            assert not words-{'MATH'},(i,selector,prose)  # MATH is a cipher payload.
                    p.keyboard.press('Escape')
                    if i==0:
                        p.locator('[data-check-toggle]').click();p.locator('[data-visual]').scroll_into_view_if_needed()
                        p.screenshot(path=shots/f'{lang}-390-cofactor-workshop.png')
                    check(p)
                    if unified:
                        expect(p.locator('.concept-heading-controls a')).to_have_attribute('href','#concepts-1')
                        expected_next='#workshop/'+str(i+1) if i<8 else '#lab-9'
                        expect(p.locator(dock+' .next')).to_have_attribute('href',expected_next)
                        p.locator('.concept-heading-controls a').click()
                        p.locator('a[href="#workshop"]').click()
                    else:
                        p.locator('[data-index-toggle]').click()
                p.goto(url+'#workshop/0')
                cell=p.locator('[data-cell="0,0"]')
                cell.focus()
                cell.press('Enter')
                expect(cell).to_be_focused()
                size=p.locator('[data-control="size"] [data-option="2"]')
                size.focus()
                size.press('Enter')
                expect(size).to_be_focused()

                p.goto(url+'#workshop/5')
                row=p.locator('[data-drag-row="0"]')
                row.focus()
                row.press('Enter')
                expect(row).to_be_focused()
                p.locator('[data-quick-op="0"]').click()
                assert 'R1 ↔ R2' in p.locator('[data-result]').inner_text()
                p.locator('[data-control="kind"] [data-option="add"]').click()
                p.locator('[data-control="scalar"] [data-option="0"]').click()
                expect(p.locator('[data-action="row-apply"]')).to_be_disabled()

                p.goto(url+'#workshop/6')
                rank=p.locator('[data-control="mode"] [data-option="rank"]')
                rank.focus()
                rank.press('ArrowRight')
                expect(p.locator('[data-control="mode"] [data-option="inverse"]')).to_be_focused()
                p.locator('[data-control="case"] [data-option="singular"]').click()
                p.locator('[data-action="identity-step"]').click()
                assert 'A⁻¹' not in p.locator('.mc-flow').inner_text()
                expect(p.locator('[data-action="identity-step"]')).to_be_disabled()
                assert not errors,errors
                print('PASS nine workshop scenes, inline controls (0 dropdowns), static nav, prediction feedback, proof dialogs and focus/width in',lang,flush=True)
                ctx.close()
            browser.close()
    finally:server.shutdown();server.server_close()
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('bundle',type=Path);parser.add_argument('screenshots',type=Path)
    args=parser.parse_args();run(args.bundle.resolve(),args.screenshots)
