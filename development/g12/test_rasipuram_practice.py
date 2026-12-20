"""Replay checked textbook MCQs through Learn mode, including held exclusions."""
from mobile_viewports import viewport_height
import functools
import json
import os
from pathlib import Path
import sys
import threading
from http.server import ThreadingHTTPServer

from playwright.sync_api import sync_playwright
from test_rasipuram_browser import Silent
from infinity import textbook_holds


def run(build):
    rows = json.loads((build/'questions.json').read_text())
    holds = textbook_holds(rows)
    if (build/'release.js').is_file():
        # The public bank preserves Chapters 1 and 2's existing policy.
        # Only the owner release adds new practice exclusions here.
        released = json.loads((build/'release.js').read_text().split('=', 1)[1].rstrip(';\n'))
        assert released['public'] == [1, 2, 3, 4, 5, 6]
        owned = [q for q in rows if q['chapter'] in (3, 4, 5, 6)]
        assert released['ownerReleased'] == sorted(q['id'] for q in owned)
        holds = textbook_holds(owned)
        assert len(holds) == 14
    server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Silent, directory=str(build)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
        for width in (360, 390, 412):
            for lang in ('en', 'ta'):
                page = browser.new_page(viewport={'width':width,'height':viewport_height(width, 850)}, is_mobile=True, has_touch=True,
                                        service_workers='block')
                page.on('pageerror', lambda e: errors.append(str(e)))
                page.goto(f'http://127.0.0.1:{server.server_port}/?lang={lang}#chapter-3')
                page.wait_for_selector('main[data-route="chapter-3"]')
                assert page.evaluate('window.InfinityContent.textbookHolds') == list(holds)
                count = 0
                for chapter in range(3, 7):
                    active = [q for q in rows if q['chapter']==chapter and q.get('options') and q['id'] not in holds]
                    selected = {q['id']:q['id']+'-source-'+str(q['correct'][0]) for q in active}
                    state = dict(mode='learn', ids=list(selected), index=0, selected=selected,
                                 checked={rid:True for rid in selected}, finished=False)
                    page.evaluate("""([ch,session])=>{
                      localStorage.setItem('g12-infinity-practice-v1:'+ch, JSON.stringify(session));
                      location.hash='practice/'+ch;
                    }""",[chapter,state])
                    page.wait_for_selector(f'main[data-route="practice/{chapter}"] .practice-question')
                    for i,q in enumerate(active):
                        result = page.evaluate("""async id=>{
                          const card=document.querySelector('.practice-question');
                          const detail=card.querySelector('.practice-reasoning');
                          detail.querySelector('summary').click();
                          await new Promise(resolve=>detail.addEventListener('toggle',resolve,{once:true}));
                          await document.fonts.ready;
                          await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
                          const answer=detail.querySelector('.answer');
                          const source=questions.find(q=>q.id===id);
                          return [card.dataset.questionId,card.querySelector('input:checked').value,
                            [...card.querySelectorAll('input[type=radio]')].map(el=>el.value),
                            !!card.querySelector('.is-correct'),detail.querySelectorAll('.answer').length,
                            answer?.textContent===answerSection(source.answer).textContent,
                            answer?.nextElementSibling?.textContent===T('Why this works','இம்முறை ஏன் பொருந்தும்?'),
                            !!card.querySelector('a[href="#'+id+'"]'),
                            !card.querySelector('.katex-error,.math-fallback'),
                            document.documentElement.scrollWidth<=innerWidth+1,
                            [...detail.querySelectorAll('.formula')].every(e=>e.scrollWidth<=e.clientWidth+1||e.tabIndex===0),
                            Object.values(source.derivations||{}).flat().every(note=>
                              note.math.every(eq=>[...detail.querySelectorAll('annotation')].some(a=>a.textContent===localizeTex(eq))))];
                        }""",q['id'])
                        expected = [q['id'],selected[q['id']],[q['id']+'-source-'+str(n) for n in range(1,5)],True,1]+[True]*7
                        if result != expected:
                            errors.append([q['id'],lang,width,result])
                        if i+1<len(active):
                            page.locator('.practice-navigation > button').last.evaluate('b=>b.click()')
                        count += 1
                print(f'{lang} {width}px: {count} practice links, {len(errors)} issues', flush=True)
                page.close()
        browser.close()
    server.shutdown()
    server.server_close()
    assert not errors, errors[:5]


if __name__ == '__main__':
    run(Path(sys.argv[1]))
