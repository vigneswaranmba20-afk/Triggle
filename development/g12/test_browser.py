"""Exercise the built local preview in Chromium. Set CHROMIUM_PATH if needed."""
import argparse
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import threading
from playwright.sync_api import expect, sync_playwright
from socrates_hydra import overlay
from edition2025.ch2_exam_revision import revisions

CH2_EXAM = revisions()

class Silent(SimpleHTTPRequestHandler):
    def log_message(self,*args):
        pass

def check(page):
    assert page.locator('.katex-error').count()==0
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
    for node in page.locator('main .formula:visible').all():
        assert node.evaluate('e=>e.scrollWidth<=e.clientWidth+1 || (e.scrollWidth>e.clientWidth && getComputedStyle(e).overflowX==="auto")')


def open_detailed_solution(page, rid, overlays):
    deep = page.locator('#deep')
    toggle = page.locator('.vp-toggle')
    if rid not in overlays:
        expect(toggle).to_have_count(0)
        expect(deep).to_be_visible()
        if deep.get_attribute('open') is None:
            deep.locator(':scope > summary').tap()
        expect(deep).to_have_attribute('open', '')
        return deep

    expect(deep).to_have_count(0)
    panel = page.locator('.vp-panel')
    expect(panel).to_be_visible()
    exam = toggle.locator('[data-mode="exam"]')
    detailed = toggle.locator('[data-mode="detailed"]')
    exam.click()
    if rid.startswith('g12-ch1-'):
        expect(page.locator('.nav-top .question-position')).to_have_count(1)
    expect(exam).to_have_attribute('aria-pressed', 'true')
    expect(panel).to_have_attribute('data-mode', 'exam')
    work = panel.locator(f'[id="part-{rid}"]') if rid.startswith(("g12-ch2-ex2.2-q1-", "g12-ch2-ex2.4-q5-", "g12-ch2-ex2.6-q3-", "g12-ch2-ex2.6-q4-", "g12-ch2-ex2.6-q5-", "g12-ch2-ex2.8-q8-", "g12-ch2-ex2.8-q9-")) else panel
    assert [int(m) for m in work.locator('.vp-mark').evaluate_all('nodes => nodes.map(n => n.dataset.marks)')] == [
        step['m'] for step in CH2_EXAM.get(rid, overlays[rid]['steps'])
    ], rid
    detailed.click()
    expect(detailed).to_have_attribute('aria-pressed', 'true')
    expect(panel).to_have_attribute('data-mode', 'detailed')
    expect(panel.locator('.vp-mark')).to_have_count(0)
    if rid.startswith('g12-ch1-'):
        expect(page.locator('.nav-top .question-position')).to_have_count(1)
        assert page.locator('.nav-top').evaluate('n => n.offsetHeight <= 48'), rid
    return panel


def check_changed_difficulty(page, url):
    changed = json.loads(os.environ.get('HYPERDRIVE_G12_DIFFICULTY_IDS', '[]'))
    if not changed:
        return
    authored = json.loads((Path(__file__).parent / 'edition2025/difficulty.json').read_text())['levels']
    names = {'easy': ('Easy', 'எளிது'), 'medium': ('Medium', 'நடுத்தரம்'),
             'hard': ('Hard', 'கடினம்')}
    badge = page.locator('.question-heading .g12-difficulty')
    for index, lang in enumerate(('en', 'ta')):
        if page.locator('html').get_attribute('lang') != lang:
            page.locator('#language').tap()
        for qid in changed:
            page.goto(url + '#' + qid)
            page.wait_for_function('(id)=>document.querySelector("main").dataset.route===id', arg=qid)
            level = authored[qid]
            expect(badge).to_have_attribute('data-level', level)
            expect(badge).to_have_text(names[level][index])
            expect(badge).to_be_visible()
    print(f'PASS all {len(changed)} changed difficulty labels in English and Tamil', flush=True)


def check_rank_video(browser, url):
    """Keep the video in its rank concept and off the Chapter 1 overview."""
    src = 'https://pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev/prism-g12-ch1/PRISM_G12_Rank_and_Geometry.mp4'
    ctx = browser.new_context(is_mobile=True, has_touch=True, service_workers='block')
    page = ctx.new_page()
    # Verify the disabled reader first; retain the original enabled playback checks.
    for lang in ('en', 'ta'):
        page.goto(url + '?lang=' + lang + '#lab-7')
        page.locator('main[data-route="lab-7"]').wait_for()
        enabled = page.evaluate('window.TriggleFeatureFlags.learnThroughVisuals')
        assert isinstance(enabled, bool)
        if not enabled:
            expect(page.locator('.prism-lessons, .prism-progress, .prism-count')).to_have_count(0)
    page.add_init_script("(() => { let flags; Object.defineProperty(window, 'TriggleFeatureFlags', {configurable:true,get(){return flags;},set(value){flags=Object.freeze({...value,learnThroughVisuals:true});}}); })()")
    requests, errors = [], []
    ctx.route(src, lambda route: (requests.append(route.request.url), route.abort()))
    page.on('pageerror', lambda error: errors.append(str(error)))
    try:
        for width in (360, 390):
            page.set_viewport_size({'width': width, 'height': 844})
            for lang in ('en', 'ta'):
                for route in ('chapter-1', 'lab-7'):
                    requests.clear()
                    page.goto(f'{url}?lang={lang}#{route}')
                    expect(page.locator('main')).to_have_attribute('data-route', route)
                    expect(page.locator('html')).to_have_attribute('lang', lang)
                    if route == 'chapter-1':
                        expect(page.locator('[data-lesson="rank-geometry"]')).to_have_count(0)
                        expect(page.locator('[data-prism="chapter-1"]')).to_have_count(0)
                        expect(page.locator('video')).to_have_count(0)
                        assert not requests, 'Chapter overview must not fetch the concept video'
                        check(page)
                        page.locator('.chapter-block a[href="#concepts-1"], .chapter-block a[href="#labs"]').tap()
                        page.locator('a[href="#lab-7"]').tap()
                        expect(page.locator('main')).to_have_attribute('data-route', 'lab-7')
                        expect(page.locator('[data-prism="lab-7"] [data-lesson="rank-geometry"]')).to_be_visible()
                        continue
                    panel = page.locator(f'[data-prism="{route}"]')
                    expect(panel).to_have_count(1)
                    button = panel.locator('[data-lesson="rank-geometry"]')
                    expect(button).to_be_visible()
                    expect(button).to_contain_text('Rank and Geometry')
                    expect(button).to_contain_text('1:43')
                    expect(button).to_contain_text('English' if lang == 'en' else 'ஆங்கிலம்')
                    expect(panel.locator('video')).to_have_count(0)
                    assert not requests, 'Opening the concept must not fetch video'
                    button.tap()
                    video = panel.locator('video')
                    expect(video).to_be_visible()
                    expect(video).to_have_attribute('src', src)
                    assert video.evaluate('v => v.controls && v.playsInline && v.paused && !v.autoplay && v.preload === "none"')
                    panel.locator('.prism-speed select').select_option('1.5')
                    assert video.evaluate('v => v.playbackRate') == 1.5
                    check(page)
                    page.evaluate('window.previousRankVideo = document.querySelector(".prism-video")')
                    panel.locator('.prism-close').tap()
                    expect(video).to_have_count(0)
                    expect(button).to_have_attribute('aria-expanded', 'false')
                    expect(button).to_be_focused()
                    assert page.evaluate('previousRankVideo.paused && !previousRankVideo.getAttribute("src")')
                    button.tap()
                    page.evaluate('window.previousRankVideo = document.querySelector(".prism-video")')
                    page.locator('#language').tap()
                    expect(page.locator('html')).to_have_attribute('lang', 'ta' if lang == 'en' else 'en')
                    expect(page.locator('.prism-video')).to_have_count(0)
                    assert page.evaluate('previousRankVideo.paused && !previousRankVideo.getAttribute("src")')
        page.goto(url + '?lang=en#lab-7')
        page.locator('[data-lesson="rank-geometry"]').tap()
        page.evaluate('window.previousRankVideo = document.querySelector(".prism-video"); location.hash = "lab-6"')
        expect(page.locator('main')).to_have_attribute('data-route', 'lab-6')
        expect(page.locator('[data-prism]')).to_have_count(0)
        assert page.evaluate('previousRankVideo.paused && !previousRankVideo.getAttribute("src")')
        assert not errors, errors
        print('PASS Rank and Geometry: concept-only placement, chapter navigation, bilingual mobile controls, no autoplay, close and navigation cleanup', flush=True)
    finally:
        ctx.close()


def run(build,shots):
    server=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Silent,directory=str(build)))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    url=f'http://127.0.0.1:{server.server_port}/'
    shots.mkdir(parents=True,exist_ok=True)
    rows=[r for r in json.loads((build/'questions.json').read_text()) if r.get('chapter',1)==1 and r.get('kind')!='textbook-example']
    overlays = overlay((build/'socrates-ch6-data.js').read_text(encoding='utf-8'))
    assert len(rows)==91,len(rows)
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None,args=['--no-sandbox'])
            ctx=browser.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True,reduced_motion='reduce')
            p=ctx.new_page();errors=[];external=[]
            p.on('pageerror',lambda e:errors.append(str(e)))
            p.on('request',lambda r:external.append(r.url) if not r.url.startswith(url) else None)
            p.goto(url);p.locator('a[href="#chapter-1"]').tap();p.locator('a[href="#ex-1.6"]').tap()
            expect(p.locator('main')).to_have_attribute('data-route', 'ex-1.6')
            entries = p.locator('.exercise-grid .link')
            assert entries.locator('.g12-question-icon[data-chapter="1"]').count() == entries.count()
            sample = 'g12-ch1-ex1.6-q2-ii'
            expect(entries).to_have_count(6)  # four independent systems and two case groups
            p.locator('a[href="#g12-ch1-ex1.6-q2-i"]').tap()
            expect(p.locator('.case-links a')).to_have_count(3)
            p.locator(f'.case-links a[href="#{sample}"]').tap()
            expect(p.locator('[data-case="ii"][aria-current]')).to_be_in_viewport()
            expect(p.locator('.answer')).to_have_count(1)
            assert p.locator('.question-heading .g12-difficulty[data-level="hard"]').inner_text() == 'Hard'
            solution = open_detailed_solution(p, sample, overlays)
            p.locator('#language').tap()
            if sample in overlays:
                expect(solution).to_have_attribute('data-mode', 'detailed')
            else:
                expect(solution).to_have_attribute('open', '')
            assert p.locator('html').get_attribute('lang')=='ta'
            assert p.locator('.question-heading .g12-difficulty[data-level="hard"]').inner_text() == 'கடினம்'
            p.locator('#language').tap()
            check_changed_difficulty(p, url)
            # Render every record and its full workings. Collect errors inside the page to
            # capture orphaned math blocks and restore direct-link navigation on failure.
            for lang in ['en','ta']:
                if p.locator('html').get_attribute('lang')!=lang:p.locator('#language').tap()
                for r in rows:
                    p.evaluate('(id)=>location.hash=id',r['id'])
                    p.wait_for_function('(id)=>document.querySelector("main").dataset.route===id',arg=r['id'])
                    label = r['key'].replace('-', '(') + (')' if '-' in r['key'] else '')
                    if r.get('caseParent'):
                        expect(p.locator('[data-case][aria-current]')).to_have_attribute('data-case',r['key'].split('-')[1])
                        assert p.locator('h1').inner_text().endswith(r['key'].split('-')[0])
                        p.locator('.vp-toggle [data-mode=exam]').click()
                    assert p.locator('h1').inner_text().endswith(label), r['id']
                    open_detailed_solution(p, r['id'], overlays)
                    assert p.locator('.answer').inner_text().strip()
                    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1'),r['id']
                print('PASS 91 question/deep/answer routes',lang,flush=True)
                for i in range(10):
                    p.evaluate('(i)=>location.hash="lab-"+i',i); picker=p.locator('[data-lab-picker]');picker.wait_for()
                    assert p.locator('#main select').count()==0,f'Native select found in lab-{i}'
                    assert p.locator('.concept-brief').is_visible() and p.locator('.concept-remember').is_visible()
                    chips=picker.locator('.lab-chip')
                    assert chips.count()>=2
                    for k in range(chips.count()):
                        chips.nth(k).tap()
                        assert chips.nth(k).get_attribute('aria-pressed')=='true'
                        assert p.locator('.lab-output .katex').count()>=1
                        assert p.locator('.lab-effect p').inner_text().strip()
                    if i==4:
                        assert p.locator('.lab-cipher-card').count()==3
                    check(p)
                print('PASS all inline choices in ten modernized 6-part concepts (0 dropdowns)',lang,flush=True)
            # All 19 primary rules must fit fully in both languages, including narrow phones.
            fusion = p.evaluate('Boolean(window.PrismFusion)')
            socrates = p.evaluate('Boolean(window.SocratesReview)')
            for w in [360,390,412,768]:
                p.set_viewport_size({'width':w,'height':844})
                for lang in ['en','ta']:
                    if p.locator('html').get_attribute('lang')!=lang:p.locator('#language').tap()
                    for rid in [*('lab-'+str(i) for i in range(10)),*('complex-lab-'+str(i) for i in range(9))]:
                        p.goto(url+'#'+rid);p.wait_for_function('(id)=>document.querySelector("main").dataset.route===id',arg=rid)
                        if socrates and rid == 'complex-lab-0':
                            rules = p.locator('.socrates-stage[data-stage="unit"] .formula')
                            rules.first.wait_for()
                        elif fusion and rid.startswith('complex-lab-'):
                            rules = p.locator('.fusion-concept-brief > .formula')
                            rules.first.wait_for()
                        else:
                            p.locator('.concept-rule').wait_for()
                            assert p.locator('.concept-brief > :first-child').get_attribute('class')=='concept-rule',rid
                            rules = p.locator('.concept-rule .formula')
                        p.evaluate('document.fonts.ready')
                        for formula in rules.all():
                            assert formula.evaluate('e=>e.scrollWidth<=e.clientWidth+1'),(w,lang,rid,formula.inner_text())
                        check(p)
            p.set_viewport_size({'width':390,'height':844})
            for lang in ('en','ta'):
                if p.locator('html').get_attribute('lang')!=lang:
                    p.locator('#language').tap()
                for route in ('lab-7','lab-9'):
                    p.goto(url+'#'+route)
                    p.wait_for_function('(id)=>document.querySelector("main").dataset.route===id',arg=route)
                    p.evaluate("document.documentElement.style.fontSize='200%'")
                    p.evaluate('document.fonts.ready')
                    assert p.evaluate('document.documentElement.scrollWidth')<=391,(lang,route)
                    assert p.locator('.concept-rule .formula').evaluate_all(
                        "nodes=>nodes.every(e=>e.scrollWidth<=e.clientWidth+1||getComputedStyle(e).overflowX==='auto')"
                    ), (lang,route)
                    p.evaluate("document.documentElement.style.fontSize=''")
            for w,h in [(360,640),(360,802),(390,844),(412,915),(768,1024),(1280,900),(844,390)]:
                p.set_viewport_size({'width':w,'height':h})
                for lang in ['en','ta']:
                    if p.locator('html').get_attribute('lang')!=lang:p.locator('#language').tap()
                    for id in ['home','g12-ch1-ex1.2-q3-iii','g12-ch1-ex1.6-q3-iii','g12-ch1-ex1.8-q22','lab-4','lab-5','lab-8']:
                        p.goto(url+'#'+id);p.wait_for_function('(id)=>document.querySelector("main").dataset.route===id',arg=id);p.locator('#main h1').wait_for();check(p)
                        if id.startswith('g12'):
                            solution = open_detailed_solution(p, id, overlays)
                            check(p)
                        if (w,lang,id) in [(390,'en','g12-ch1-ex1.6-q3-iii'),(390,'ta','lab-8'),(1280,'en','g12-ch1-ex1.8-q22'),(390,'ta','g12-ch1-ex1.6-q3-iii')]:
                            if lang=='ta' and id.startswith('g12'):
                                solution.evaluate('d=>d.scrollIntoView({block:"start"})')
                            else:p.evaluate('window.scrollTo(0,0)')
                            p.screenshot(path=shots/f'{lang}-{w}-{id}.png')
                print('PASS viewport',w,h,flush=True)
            p.goto(url+'#g12-ch1-ex1.8-q22');p.locator('.options button').first.wait_for()
            for idx in [0,1,3,3]:
                p.locator('.options button').nth(idx).tap()
                assert p.locator('.options button').nth(idx).get_attribute('class')==('bad' if idx==0 else 'good')
            feedback=p.locator('.options + [role="status"]')
            assert feedback.inner_text() in ('Correct.','சரியான விடை.')
            assert feedback.evaluate("""e=>e.getAnimations({subtree:true}).length===0
                && getComputedStyle(e,'::after').animationName==='none'""")
            held = [
                'g12-ch1-ex1.8-q1', 'g12-ch3-ex3.7-q7', 'g12-ch3-ex3.7-q8',
                'g12-ch6-ex6.10-q7', 'g12-ch7-ex7.10-q5', 'g12-ch8-ex8.8-q8',
                'g12-ch11-ex11.6-q11',
            ]
            for lang in ['en', 'ta']:
                if p.locator('html').get_attribute('lang') != lang:
                    p.locator('#language').tap()
                tamil_holds = ['g12-ch2-ex2.9-q3', 'g12-ch3-ex3.7-q9', 'g12-ch8-ex8.8-q9']
                for route in held + tamil_holds:
                    p.goto(url+'#'+route)
                    p.wait_for_function('(id)=>document.querySelector("main").dataset.route===id',arg=route)
                    assert p.locator('.options button').count() == 4, (route, lang)
                    disabled = 0 if route in tamil_holds and lang == 'en' else 4
                    assert p.locator('.options button:disabled').count() == disabled, (route, lang)
                    assert p.locator('.answer').count() == 1, (route, lang)
            p.set_viewport_size({'width':390,'height':844})
            p.goto(url+'#'+sample)
            if sample in overlays:
                detailed = p.locator('.vp-toggle [data-mode="detailed"]')
                detailed.focus()
                p.keyboard.press('Enter')
                expect(detailed).to_have_attribute('aria-pressed', 'true')
                expect(p.locator('.vp-panel')).to_have_attribute('data-mode', 'detailed')
            else:
                solution = p.locator('#deep')
                solution.evaluate('d=>d.open=false')
                solution.locator(':scope > summary').focus()
                p.keyboard.press('Enter')
                expect(solution).to_have_attribute('open', '')
            p.locator('.nav a').last.click();p.go_back();assert p.url.endswith('q2-ii')
            p.add_style_tag(content='html{font-size:200%}');check(p)
            cdp=ctx.new_cdp_session(p);cdp.send('Emulation.setPageScaleFactor',{'pageScaleFactor':2})
            assert p.evaluate('visualViewport.scale')==2
            cdp.send('Emulation.setPageScaleFactor',{'pageScaleFactor':1})
            print('PASS answer feedback, keyboard, Back, reduced motion, 200% text and visual zoom',flush=True)
            p.evaluate('navigator.serviceWorker.ready');p.wait_for_function('!!navigator.serviceWorker.controller')
            await_input='''async()=>{const c=await caches.open((await caches.keys()).find(x=>x.startsWith("samacheer-g12-preview")));return !!(await c.match("./questions.json"))}'''
            p.wait_for_function(await_input)
            ctx.set_offline(True);p.reload();p.locator('.answer').wait_for();p.goto(url+'#lab-2');p.locator('[data-lab-picker] .lab-chip').nth(1).click()
            assert p.locator('.lab-output .katex').count()>0
            ctx.set_offline(False);assert not errors,errors;assert not external,external
            print('PASS offline reload, cached math lab, no external requests or runtime errors',flush=True)
            ctx.close()
            check_rank_video(browser, url)
            browser.close()
    finally:server.shutdown();server.server_close()
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('build',type=Path);parser.add_argument('screenshots',type=Path)
    a=parser.parse_args();run(a.build.resolve(),a.screenshots)
    from test_matrix_spacing import run as check_matrix_spacing
    check_matrix_spacing(a.build.resolve(),a.screenshots/'matrices')
