"""Exercise the eight source notes through both Detailed Mode entry points."""
from mobile_viewports import viewport_height
import argparse
import functools
import json
import os
import threading
from http.server import ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

from test_rasipuram_browser import INSPECT, SNAPSHOT, Silent


ROUTES = {
    '3.7': ('7', '8', '9'),
    '4.5': ('5',),
    '5.6': ('6', '15'),
    '6.10': ('3', '4'),
}


def run(build, chapters):
    rows = json.loads((build/'questions.json').read_text())
    ids = {f'g12-ch{ex[0]}-ex{ex}-q{n}' for ex, keys in ROUTES.items()
           if int(ex[0]) in chapters for n in keys}
    cases = [q for q in rows if q['chapter'] in chapters and 'detailCorrection' in q]
    assert {q['id'] for q in cases} == ids
    server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Silent, directory=str(build)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'), args=['--no-sandbox'])
        for lang in ('en', 'ta'):
            for width in (360, 390, 412, 1024):
                page = browser.new_page(viewport={'width': width, 'height': viewport_height(width, 850)}, has_touch=True)
                page.on('pageerror', lambda exc: errors.append(str(exc)))
                page.goto(f'http://127.0.0.1:{server.server_port}/?lang={lang}#chapter-3')
                page.wait_for_selector('main[data-route="chapter-3"]')
                for q in cases:
                    rid = q['id']
                    page.evaluate('id=>location.hash=id', rid)
                    page.wait_for_selector(f'main[data-route="{rid}"]')
                    assert not page.locator('.textbook-correction:visible').count()
                    before = page.evaluate(SNAPSHOT)
                    choices = page.locator('.options button')
                    assert choices.count() == len(q.get('options', []))
                    if choices.count():
                        assert choices.first.is_disabled() == (lang in q.get('assessmentHold', []) or not q['correct'])
                    control = page.locator('.vp-toggle [data-mode="detailed"], #deep summary')
                    control.press('Enter')
                    page.wait_for_selector('.textbook-correction')
                    page.evaluate('document.fonts.ready')
                    page.evaluate('new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))')
                    review = page.evaluate(INSPECT)
                    assert not review['problems'], (rid, lang, width, review)
                    assert page.locator('.prompt h2').inner_text() == (
                        'Original textbook question' if lang == 'en' else 'பாடநூலில் உள்ள வினா')
                    # Compare all rendered paragraphs, including formulas, with the selected
                    # translation. Never accept an answer inherited from the shared key.
                    assert page.evaluate("""id=>{
                      const q=questions.find(row=>row.id===id);
                      const c=q.detailCorrection;
                      const text=b=>paragraph(b).textContent;
                      const inOrder=(sel,blocks)=>JSON.stringify([...document.querySelectorAll(sel)]
                        .map(node=>node.textContent))===JSON.stringify(blocks.map(text));
                      const solution=document.querySelector('#deep[open], .vp-panel[data-mode=detailed]');
                      return inOrder('.prompt .step',c.printed?[c.printed]:q.prompt)
                        && inOrder('.textbook-correction .step',[c.revision,c.reason])
                        && inOrder('.options button .step',q.options||[])
                        && c.working.every(b=>solution.textContent.includes(text(b)))
                        && solution.querySelector('.answer').textContent===answerSection(c.answer).textContent;
                    }""", rid), (rid, width, lang)
                    page.locator('.vp-toggle [data-mode="exam"], #deep summary').press('Enter')
                    page.wait_for_selector('.textbook-correction', state='hidden')
                    page.wait_for_selector('main > .answer')
                    assert page.evaluate(SNAPSHOT) == before, (rid, lang, width)
                page.close()
                print(width, lang, len(ids), 'corrections and round trips passed', flush=True)
        browser.close()
    server.shutdown()
    server.server_close()
    assert not errors, errors


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('build', type=Path)
    parser.add_argument('--chapters', nargs='+', type=int, default=[3, 4, 5, 6])
    args = parser.parse_args()
    run(args.build, args.chapters)
