"""Playwright mobile & bilingual browser test for Grade 12 Chapter 2 (112 items + 9 Bond-light ComplexLabs)."""
import argparse
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import threading
from playwright.sync_api import expect, sync_playwright
from socrates_hydra import overlay
from test_browser import open_detailed_solution


class Silent(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def check_layout(page):
    assert page.locator('.katex-error').count() == 0, "KaTeX error found"
    assert page.locator('#main select').count() == 0, "Native <select> dropdown found"
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), "Horizontal overflow"
    for node in page.locator('main .formula:visible').all():
        assert node.evaluate('e => e.scrollWidth <= e.clientWidth + 1 || (e.scrollWidth > e.clientWidth && getComputedStyle(e).overflowX === "auto")')



def check_grouped_questions(page, lang):
    for ex, number, parts, slot, count, following in (
            ('2.2', 1, 6, 1, 4, '2-i'), ('2.4', 5, 2, 9, 12, '6-i'),
            ('2.6', 3, 4, 3, 5, '4-i'), ('2.6', 4, 3, 4, 5, '5-i'),
            ('2.8', 8, 2, 8, 9, '9-i'), ('2.8', 9, 3, 9, 9, None)):
        parent = f'g12-ch2-ex{ex}-q{number}'
        page.evaluate('location.hash="chapter-2"')
        tile = page.locator(f'a[href="#ex-{ex}"]')
        expect(tile.locator('small')).to_have_text(f'{count} ' + ('items' if lang == 'en' else 'வினாக்கள்'))
        tile.tap()
        expect(page.locator('.exercise-grid a')).to_have_count(count)
        entry = page.locator(f'.exercise-grid a[href^="#{parent}-"]')
        expect(entry).to_have_count(1)
        entry.tap()
        expect(page.locator('.question-heading h1')).to_have_text(('Question ' if lang == 'en' else 'வினா ') + str(number))
        expect(page.locator('.question-position')).to_have_text(f'{slot} / {count}')
        expect(page.locator('.prompt > .step')).to_have_count(1)
        ids = [f'{parent}-{label}' for label in ('i','ii','iii','iv','v','vi')[:parts]]
        for mode in ('exam', 'detailed'):
            page.locator(f'.vp-toggle [data-mode="{mode}"]').tap()
            assert page.locator('.complex-part').evaluate_all('nodes=>nodes.map(n=>n.id)') == ['part-'+rid for rid in ids]
            assert page.locator('.answer [data-part]').evaluate_all('nodes=>nodes.map(n=>n.dataset.part)') == ids
            if ex == '2.8':
                expect(page.locator('.detail-common')).to_have_count(0 if mode == 'exam' else 1)
            page.locator('.complex-parts button').last.tap()
            expect(page.locator('.complex-part').last).to_be_focused()
        if following:
            page.locator('.nav a.next').last.tap()
            expect(page.locator('main')).to_have_attribute('data-route', f'g12-ch2-ex{ex}-q{following}')
            expect(page.locator('.question-position')).to_have_text(f'{slot+1} / {count}')
            page.locator('.nav-top a').first.tap()
            expect(page.locator('main')).to_have_attribute('data-route', ids[0])

    # Exercise 2.8 Q4 is a held multi-part question: four subdivisions grouped with one common quadratic derivation.
    page.evaluate('location.hash="g12-ch2-ex2.8-q4-i"')
    expect(page.locator('main')).to_have_attribute('data-route', 'g12-ch2-ex2.8-q4-i')
    expect(page.locator('.question-heading h1')).to_have_text(('Question ' if lang == 'en' else 'வினா ') + '4')
    expect(page.locator('.question-position')).to_have_text('4 / 9')
    expect(page.locator('.vp-toggle')).to_have_count(0)
    q4_ids = [f'g12-ch2-ex2.8-q4-{p}' for p in ('i', 'ii', 'iii', 'iv')]
    assert page.locator('.answer [data-part]').evaluate_all('nodes=>nodes.map(n=>n.dataset.part)') == q4_ids
    page.locator('.complex-parts button').last.tap()
    expect(page.locator('#deep')).to_have_attribute('open', '')
    expect(page.locator('#deep .detail-common')).to_have_count(1)
    assert page.locator('#deep .complex-held-part').evaluate_all('nodes=>nodes.map(n=>n.id)') == ['part-'+rid for rid in q4_ids]
    expect(page.locator('#deep .complex-held-part').last).to_be_focused()


def check_prism(page, ctx, url):
    """Validate the actual Grade 12 page, no preloading, exact source and cleanup."""
    requests = []
    host = 'https://pub-ed71b86e97a64b428086e292b26fb7a2.r2.dev/prism-g12-ch2/'
    ctx.route(host + '**', lambda route: (requests.append(route.request.url), route.abort()))
    for lang in ('en', 'ta'):
        page.set_viewport_size({'width': 360, 'height': 640})
        page.goto(f'{url}?lang={lang}#chapter-2')
        expect(page.locator('main')).to_have_attribute('data-route', 'chapter-2')
        panel = page.locator('[data-prism="chapter-2"]')
        expect(panel).to_have_count(1)
        assert panel.locator('details').get_attribute('open') is None
        assert panel.locator('[data-lesson]').count() == 5
        assert panel.locator('video').count() == 0
        assert not requests, 'PRISM must not preload video'
        panel.locator('summary').tap()
        expect(panel.locator('[data-lesson="001"]')).to_be_visible()
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
        for route, primary in (('complex-lab-0', '005'), ('complex-lab-1', '004')):
            page.goto(f'{url}?lang={lang}#{route}')
            expect(page.locator('main')).to_have_attribute('data-route', route)
            panel = page.locator('[data-prism]')
            expect(panel.locator('.prism-primary')).to_have_attribute('data-lesson', primary)
            assert panel.locator('details').get_attribute('open') is None
            assert panel.locator('[data-lesson]').count() == 4
            assert panel.locator('video').count() == 0
            expect(page.locator('.concept-brief')).to_be_visible()
            expect(page.locator('.cx-svg')).to_be_visible()
            lab = page.locator('[data-prism-explore]')
            expect(lab).to_have_count(1)
            assert lab.evaluate("e => Boolean(e.compareDocumentPosition(document.querySelector('.concept-brief')) & Node.DOCUMENT_POSITION_FOLLOWING)")
            panel.locator('.prism-primary').tap()
            video = panel.locator('video')
            expect(video).to_be_visible()
            assert video.evaluate('v => v.controls && v.playsInline && v.paused && !v.autoplay && v.preload === "none"')
            src = video.get_attribute('src')
            assert src.startswith(host + 'prism-' + primary + '-')
            assert len(src.rsplit('-', 1)[1].removesuffix('.mp4')) == 64
            panel.locator('.prism-speed select').select_option('1.5')
            assert video.evaluate('v => v.playbackRate') == 1.5
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
            video.evaluate("v => v.dispatchEvent(new Event('ended'))")
            explore = panel.locator('.prism-explore')
            expect(explore).to_be_visible()
            expect(explore).to_contain_text('Lesson complete' if lang == 'en' else 'பாடம் முடிந்தது')
            explore.tap()
            expect(lab).to_be_focused()
            if route == 'complex-lab-1':
                expect(lab).to_have_attribute('data-nexus-mode', 'add')
                expect(lab.locator('.cx-controls input')).to_have_count(2)
            panel.locator('.prism-close').tap()
            expect(panel.locator('video')).to_have_count(0)
            expect(panel.locator('.prism-primary')).to_have_attribute('aria-expanded', 'false')
            panel.locator('.prism-primary').tap()
            page.evaluate('window.oldPrismVideo = document.querySelector(".prism-video")')
            page.evaluate('location.hash = "complex-lab-2"')
            expect(page.locator('main')).to_have_attribute('data-route', 'complex-lab-2')
            expect(page.locator('[data-prism]')).to_have_count(0)
            assert page.evaluate('window.oldPrismVideo.paused && !window.oldPrismVideo.getAttribute("src")')
        page.goto(f'{url}?lang={lang}#chapter-2')
        panel = page.locator('[data-prism="chapter-2"]')
        panel.locator('summary').tap()
        panel.locator('[data-lesson="003"]').tap()
        panel.locator('.prism-explore').tap()
        expect(page.locator('main')).to_have_attribute('data-route', 'complex-lab-1')
        expect(page.locator('[data-prism-explore]')).to_be_focused()
        expect(page.locator('[data-prism-explore]')).to_have_attribute('data-nexus-mode', 'plot')
        # Opening the stage with preload=none is allowed to issue metadata requests
        # on particular browsers, but the initial chapter entry must be inert.
        requests.clear()
    ctx.unroute(host + '**')
    print('PASS PRISM: bilingual mobile chapter playlist, lesson mapping, native controls, explicit playback and route cleanup', flush=True)


def run(build, shots):
    server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Silent, directory=str(build)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    shots.mkdir(parents=True, exist_ok=True)
    questions = json.loads((build / 'questions.json').read_text())
    overlays = overlay((build / 'socrates-ch6-data.js').read_text(encoding='utf-8'))
    chapters = {q['chapter'] for q in questions}
    rows = [q for q in questions if q['chapter'] == 2 and q.get('kind') != 'textbook-example']
    assert len(rows) == 112, len(rows)
    examples = [q for q in questions if q['chapter'] == 2 and q.get('kind') == 'textbook-example']
    assert len(examples) == 36
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None, args=['--no-sandbox'])
            ctx = browser.new_context(viewport={'width': 390, 'height': 844}, is_mobile=True, has_touch=True, reduced_motion='reduce')
            p = ctx.new_page()
            p.add_init_script("(() => { let flags; Object.defineProperty(window, 'TriggleFeatureFlags', {configurable:true,get(){return flags;},set(value){flags=Object.freeze({...value,learnThroughVisuals:true});}}); })()")
            errors, external = [], []
            p.on('pageerror', lambda e: errors.append(str(e)))
            p.on('request', lambda r: external.append(r.url) if not r.url.startswith(url) else None)

            p.goto(url)
            p.locator('.chapter-hub-card').first.wait_for(state='visible')
            assert p.locator('.chapter-hub-card').evaluate_all('cards => cards.map(card => card.hash)') == [
                f'#chapter-{chapter}' for chapter in sorted(chapters)
            ]
            assert p.locator('.chapter-block').count() == 0
            p.locator('a[href="#chapter-2"]').tap()
            assert p.locator('a[href^="#ex-1."]').count() == 0
            p.locator('a[href="#ex-2.4"]').tap()
            assert p.locator('.breadcrumb').is_visible()
            sample = 'g12-ch2-ex2.4-q4'
            p.locator(f'a[href="#{sample}"]').tap()
            assert p.locator('.breadcrumb').is_visible()
            expect(p.locator('main')).to_have_attribute('data-route', sample)
            expect(p.locator('.nav-top a')).to_have_count(2)
            solution = open_detailed_solution(p, sample, overlays)
            p.locator('#language').tap()
            assert p.locator('html').get_attribute('lang') == 'ta'
            if sample in overlays:
                expect(solution).to_have_attribute('data-mode', 'detailed')
            else:
                expect(solution).to_have_attribute('open', '')
            p.locator('#language').tap()

            for lang in ['en', 'ta']:
                if p.locator('html').get_attribute('lang') != lang:
                    p.locator('#language').tap()
                check_grouped_questions(p, lang)
                for r in rows + examples:
                    p.evaluate('(id) => location.hash = id', r['id'])
                    p.wait_for_function('(id) => document.querySelector("main").dataset.route === id', arg=r['id'])
                    open_detailed_solution(p, r['id'], overlays)
                    expect(p.locator('.nav-top .question-position')).to_have_count(1)
                    expect(p.locator('main > .breadcrumb')).to_have_count(1)
                    assert p.locator('.nav-top').evaluate('n => n.offsetHeight <= 48'), r['id']
                    headings = p.locator('.vp-panel .vp-stage-heading').count()
                    assert p.locator('.vp-panel .platinum-number').count() == headings, r['id']
                    answers = p.locator('main .answer')
                    parts = p.locator('.complex-part').count()
                    expect(answers).to_have_count(parts or 1)
                    assert all(text.strip() for text in answers.all_inner_texts()), r['id']
                    if r['id'] in overlays:
                        why = 'Why this works' if lang == 'en' else 'இம்முறை ஏன் பொருந்தும்?'
                        if r.get('sharedWorking') or r.get('walkthroughs') and r.get('detailWhy'):
                            why = 'How it works' if lang == 'en' else 'இது எவ்வாறு செயல்படுகிறது?'
                        verify = 'Look back and verify' if lang == 'en' else 'மீண்டும் பார்த்துச் சரிபார்க்க'
                        assert answers.evaluate_all("""(nodes, [why, verify]) => nodes.every(answer => {
                            const reason = answer.nextElementSibling;
                            const check = reason?.nextElementSibling;
                            return answer.offsetHeight > 0 &&
                                answer.previousElementSibling?.matches('[data-solution-step]') &&
                                reason?.querySelector('h3')?.textContent === why &&
                                check?.querySelector('h3')?.textContent === verify &&
                                answer.closest('.complex-part,.vp-panel')?.querySelectorAll('.answer').length === 1;
                        })""", [why, verify]), r['id']
                    assert p.locator('.katex-error').count() == 0, r['id']
                    assert p.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (lang, r['id'])
                print(f'PASS 148 Chapter 2 question/deep/answer routes ({lang})', flush=True)

                p.evaluate('() => location.hash = "complex-labs"')
                p.wait_for_function('() => document.querySelector("main").dataset.route === "complex-labs"')
                infinity = p.evaluate('window.InfinityContent?.lessons.filter(lesson => lesson.chapter === 2) ?? []')
                expected = [f'#complex-lab-{i}' for i in range(9)] + ['#concept/' + lesson['id'] for lesson in infinity]
                assert p.locator('.concept-index-card').evaluate_all('cards => cards.map(card => card.hash)') == expected
                check_layout(p)

                for i in range(9):
                    p.evaluate('(i) => location.hash = "complex-lab-" + i', i)
                    p.wait_for_function('(id) => document.querySelector("main").dataset.route === id', arg=f'complex-lab-{i}')
                    p.locator('.cx-svg').wait_for()
                    assert p.locator('.breadcrumb').is_visible()
                    assert p.locator('.concept-brief').is_visible()
                    assert p.locator('.concept-mistake').is_visible()
                    assert p.locator('.concept-check').is_visible()
                    assert p.locator('.concept-remember').is_visible()
                    assert p.locator('.lab-output .katex').count() >= 1
                    for btn in p.locator('.cx-presets button').all():
                        btn.tap()
                        assert p.locator('.lab-output .katex').count() >= 1
                    chk_btns = p.locator('.concept-check .check-opt')
                    assert chk_btns.count() == 3
                    chk_btns.first.tap()
                    assert p.locator('.check-feedback').inner_text().strip()
                    check_layout(p)

                p.evaluate('() => location.hash = "complex-glossary"')
                p.wait_for_function('() => document.querySelector("main").dataset.route === "complex-glossary"')
                assert p.locator('dl dt').count() >= 14
                check_layout(p)
                print(f'PASS 9 foundational ComplexLabs + knowledge checks + glossary ({lang})', flush=True)

            for w, h in [(360, 640), (360, 802), (390, 844), (412, 915), (768, 1024), (1280, 900), (844, 390)]:
                p.set_viewport_size({'width': w, 'height': h})
                for lang in ['en', 'ta']:
                    if p.locator('html').get_attribute('lang') != lang:
                        p.locator('#language').tap()
                    for rid in ['home', 'chapter-2', 'complex-labs', 'g12-ch2-ex2.4-q7-ii', 'g12-ch2-ex2.8-q5', 'g12-ch2-ex2.9-q23', 'complex-lab-1', 'complex-lab-5', 'complex-lab-8']:
                        p.goto(url + '#' + rid)
                        p.wait_for_function('(id) => document.querySelector("main").dataset.route === id', arg=rid)
                        p.locator('#main h1').wait_for()
                        if rid.startswith('g12'):
                            open_detailed_solution(p, rid, overlays)
                        check_layout(p)
                        if (w, lang, rid) in [
                            (390, 'en', 'chapter-2'),
                            (390, 'ta', 'chapter-2'),
                            (390, 'en', 'complex-labs'),
                            (390, 'en', 'complex-lab-5'),
                            (390, 'ta', 'complex-lab-8'),
                            (390, 'en', 'g12-ch2-ex2.4-q7-ii'),
                            (390, 'ta', 'g12-ch2-ex2.8-q5'),
                            (360, 'en', 'g12-ch2-ex2.9-q23'),
                        ]:
                            p.evaluate('document.fonts.ready')
                            p.screenshot(path=shots / f'{lang}-{w}-{rid}.png')
                print('PASS viewport', w, h, flush=True)

            for w in (360, 390, 412, 1280):
                p.set_viewport_size({'width': w, 'height': 844})
                for lang in ('en', 'ta'):
                    for route, endpoint in (
                        ('g12-ch2-ex2.2-q2-i', 'C'), ('g12-ch2-ex2.2-q2-ii', 'E'),
                        ('g12-ch2-ex2.5-q8', 'z+iz'), ('g12-ch2-ex2.9-q3', '(1, 1)'),
                    ):
                        p.goto(f'{url}?lang={lang}#{route}')
                        expect(p.locator('main')).to_have_attribute('data-route', route)
                        expect(p.locator('html')).to_have_attribute('lang', lang)
                        if route in overlays:
                            panel = open_detailed_solution(p, route, overlays)
                            step = overlays[route].get('diagramPlacement', {}).get('detailedStep')
                            stage = panel.locator(f'[data-solution-step="{step}"]') if step else panel.locator('[data-solution-stage="plan"]')
                            figure = stage.locator('.socrates-figure')
                            control = figure.locator('.example-figure-open')
                            expect(control).to_have_attribute('aria-label', 'Enlarge figure' if lang == 'en' else 'படத்தைப் பெரிதாக்கு')
                            plot = figure.locator('img')
                            control.press('Enter')
                            expect(p.locator('.example-figure-dialog img')).to_be_visible()
                        else:
                            control = p.locator('.solution-figure summary')
                            expect(control).to_have_text('Figure' if lang == 'en' else 'படம்')
                            plot = p.locator('.solution-figure img')
                            expect(plot).to_be_hidden()
                            control.press('Enter')
                        expect(plot).to_be_visible()
                        assert plot.evaluate('img => img.complete && img.naturalWidth > 0')
                        assert endpoint in plot.get_attribute('alt')
                        assert p.locator('.answer .katex-mathml').count()
                        check_layout(p)
                        if w == 390:
                            p.evaluate('document.fonts.ready')
                            p.screenshot(path=shots / f'{lang}-{w}-{route}.png', full_page=True)
                        if route in overlays:
                            p.keyboard.press('Escape')
                            expect(p.locator('.example-figure-dialog')).to_have_count(0)
                            expect(control).to_be_focused()
                        else:
                            control.press('Space')
                            expect(plot).to_be_hidden()
                    route = 'g12-ch2-ex2.2-q3'
                    p.goto(f'{url}?lang={lang}#{route}')
                    expect(p.locator('main')).to_have_attribute('data-route', route)
                    expect(p.locator('.solution-figure')).to_have_count(0)
            print('PASS Argand plots, bilingual figure controls and keyboard access at four widths', flush=True)

            p.set_viewport_size({'width': 360, 'height': 640})
            for lang in ('en', 'ta'):
                # Dynamic SVG labels must render genuine superscripts and subscripts,
                # not raw programming syntax, in both languages.
                p.goto(f'{url}?lang={lang}#complex-lab-0')
                expect(p.locator('main')).to_have_attribute('data-route', 'complex-lab-0')
                power = p.locator('.cx-controls input').first
                for exponent in range(-8, 13):
                    power.fill(str(exponent))
                    label = p.locator('.cx-svg text[data-cx-math-label]').first
                    expect(label.locator('tspan[baseline-shift="super"]')).to_have_text(str(exponent).replace('-', '−'))
                    assert '^' not in label.text_content() and '_' not in label.text_content()
                    expected = ('1', 'i', '−1', '−i')[exponent % 4]
                    assert label.text_content() == f"i{str(exponent).replace('-', '−')} = {expected}"
                p.goto(f'{url}?lang={lang}#complex-lab-8')
                expect(p.locator('main')).to_have_attribute('data-route', 'complex-lab-8')
                for preset in p.locator('.cx-presets button').all():
                    preset.tap()
                    labels = p.locator('.cx-svg text[data-cx-math-label]')
                    assert labels.count() >= 2
                    for index, label in enumerate(labels.all()):
                        expect(label.locator('tspan[baseline-shift="sub"]')).to_have_text(str(index))
                        assert '_' not in label.text_content()
                for scene, values, expected_tex in (
                    (1, ('4', '4', '4', '4'), '8 + 8i'),
                    (2, ('-2', '2'), r'(-2)^2 + (2)^2'),
                    (3, ('-3', '2'), r'(-3)^2 + (2)^2'),
                    (8, ('2',), r'\sqrt[2]{27}'),
                ):
                    route = f'complex-lab-{scene}'
                    p.goto(f'{url}?lang={lang}#{route}')
                    expect(p.locator('main')).to_have_attribute('data-route', route)
                    if scene == 1:
                        lab = p.locator('[data-prism-explore]')
                        expect(lab).to_have_attribute('data-nexus-mode', 'plot')
                        expect(lab.locator('.cx-controls input')).to_have_count(2)
                        lab.locator('[data-mode="rotate"]').tap()
                        expect(lab.locator('.cx-controls input')).to_have_count(2)
                        lab.locator('.cx-controls input').first.fill('3')
                        lab.locator('.cx-controls input').last.fill('-1')
                        assert 'iz = 1 + 3i' in lab.locator('.lab-output annotation').all_text_contents()
                        lab.locator('[data-mode="add"]').tap()
                        assert '= 4 + 2i' in lab.locator('.lab-output annotation').all_text_contents()
                        expect(lab.locator('a[href="#g12-ch2-ex2.2-q2-i"]')).to_be_visible()
                        lab.locator('[data-relation="minus"]').tap()
                        assert '-iz = -1 - 3i' in lab.locator('.lab-output annotation').all_text_contents()
                        assert '= 2 - 4i' in lab.locator('.lab-output annotation').all_text_contents()
                        expect(lab.locator('a[href="#g12-ch2-ex2.2-q2-ii"]')).to_be_visible()
                        expect(lab.locator('.cx-controls input')).to_have_count(2)
                        lab.locator('.cx-controls input').first.fill('0')
                        lab.locator('.cx-controls input').last.fill('0')
                        assert '= 0' in lab.locator('.lab-output annotation').all_text_contents()
                        lab.locator('[data-relation="free"]').tap()
                        expect(lab.locator('.cx-controls input')).to_have_count(4)
                    if scene == 8:
                        p.locator('.cx-presets button').nth(1).tap()
                    for control, value in zip(p.locator('.cx-controls input').all(), values, strict=True):
                        control.fill(value)
                    assert any(expected_tex in tex for tex in p.locator('.lab-output annotation').all_text_contents()), route
                    assert p.locator('.cx-svg circle').evaluate_all('''circles => circles.every(c => {
                        const [x, y, r] = ['cx', 'cy', 'r'].map(attr => Number(c.getAttribute(attr)));
                        return x-r >= 0 && x+r <= 280 && y-r >= 0 && y+r <= 280;
                    })'''), route
                    if scene == 8:
                        expect(p.locator('.cx-presets button[aria-pressed="true"]')).to_have_count(0)
                    if scene == 1:
                        expect(p.locator('[data-mode="add"]')).to_have_attribute('aria-pressed', 'true')
                        expect(p.locator('[data-relation="free"]')).to_have_attribute('aria-pressed', 'true')
                    check_layout(p)

                p.goto(f'{url}?lang={lang}#complex-lab-5')
                expect(p.locator('main')).to_have_attribute('data-route', 'complex-lab-5')
                modes = p.locator('.cx-presets button')
                modes.nth(2).tap()
                expect(modes.nth(2)).to_have_attribute('aria-pressed', 'true')
                expect(p.locator('.cx-svg circle').first).to_have_attribute('fill', 'none')
                p.locator('.cx-controls input').last.fill('1')
                expect(modes.first).to_have_attribute('aria-pressed', 'true')
                expect(modes.nth(2)).to_have_attribute('aria-pressed', 'false')
                assert any(r'(y - (1))^2 = 1' in tex for tex in p.locator('.lab-output annotation').all_text_contents())
                modes.nth(1).tap()
                expect(p.locator('.cx-controls')).to_be_hidden()
                assert any('x = 0' in tex for tex in p.locator('.lab-output annotation').all_text_contents())
                check_layout(p)

                p.goto(f'{url}?lang={lang}#complex-lab-7')
                expect(p.locator('main')).to_have_attribute('data-route', 'complex-lab-7')
                assert any('r_2>0' in tex for tex in p.locator('.concept-brief annotation').all_text_contents())
                check_layout(p)
            print('PASS negative-square notation and plotted slider endpoints in both languages', flush=True)

            # MCQ feedback check on Ex 2.9 Q25 (option 1 is correct)
            p.set_viewport_size({'width': 390, 'height': 844})
            p.goto(url + '#g12-ch2-ex2.9-q25')
            p.locator('.options button').first.wait_for()
            p.locator('.options button').nth(2).tap()
            assert p.locator('.options button').nth(2).get_attribute('class') == 'bad'
            p.locator('.options button').nth(0).tap()
            assert p.locator('.options button').nth(0).get_attribute('class') == 'good'

            # The two editions ask for different extrema in Q8.
            p.goto(url + '#g12-ch2-ex2.9-q8')
            p.wait_for_function("document.querySelector('main').dataset.route.endsWith('q8')")
            for lang, correct in (('en', 1), ('ta', 3)):
                if p.locator('html').get_attribute('lang') != lang:
                    p.locator('#language').tap()
                p.locator('.options button').nth(correct - 1).tap()
                assert p.locator('.options button').nth(correct - 1).get_attribute('class') == 'good'
                p.locator('.options button').nth(3 - correct).tap()
                assert p.locator('.options button').nth(3 - correct).get_attribute('class') == 'bad'

            # Offline reload check on Chapter 2
            p.evaluate('navigator.serviceWorker.ready')
            p.wait_for_function('!!navigator.serviceWorker.controller')
            ctx.set_offline(True)
            p.reload()
            p.locator('.answer').wait_for()
            p.goto(url + '#complex-lab-0')
            p.locator('.cx-svg').wait_for()
            ctx.set_offline(False)

            assert not errors, errors
            assert not external, external
            print('PASS Chapter 2 MCQ feedback, offline reload, zero external requests/errors', flush=True)
            check_prism(p, ctx, url)
            assert not errors, errors
            ctx.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('build', type=Path)
    parser.add_argument('screenshots', type=Path)
    a = parser.parse_args()
    run(a.build.resolve(), a.screenshots)
