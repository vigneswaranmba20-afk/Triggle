"""Exercises 3.1–3.7 source-to-reader, mobile navigation and offline checks."""
import functools
import json
from http.server import ThreadingHTTPServer
import os
from pathlib import Path
import re
import sys
import threading

from playwright.sync_api import expect, sync_playwright

from edition2025.ch3_ex3_1 import SOURCE as EX31
from edition2025.ch3_ex3_2 import SOURCE as EX32
from edition2025.ch3_ex3_3 import SOURCE as EX33
from edition2025.ch3_ex3_4 import SOURCE as EX34
from edition2025.ch3_ex3_5 import SOURCE as EX35
from edition2025.ch3_ex3_6 import SOURCE as EX36
from edition2025.ch3_ex3_7 import SOURCE as EX37
from test_browser import Silent, open_detailed_solution
from edition2025 import gold_exam
from build import content

_DATA_PREFIX = 'window.SocratesGrade12 = '
_raw = (Path(__file__).resolve().parent / 'web' / 'socrates-ch6-data.js').read_text(encoding='utf-8')
assert _raw.startswith(_DATA_PREFIX) and _raw.endswith(';\n')
SOCRATES_DATA = json.loads(_raw[len(_DATA_PREFIX):-2])


def expected_scripts():
    rows = content()
    gold_exam.attach(rows)
    from edition2025.guru_equations import teacher_notes
    teacher_notes(rows)
    from edition2025 import guru_ch3
    guru_ch3.attach(rows)
    reviewed = {q['id']: q['guruMethods'][0] for q in rows if 'guruMethods' in q}
    return reviewed, {row['id']:row['examSteps'] for row in rows if row['chapter'] in (3,4,5,6) and 'examSteps' in row}


REVIEWED, GOLD_SCRIPTS = expected_scripts()


def run(build):
    server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Silent, directory=build))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    errors = []
    overflows = []
    try:
        with sync_playwright() as playwright:
            browser = playwright.chromium.launch(
                executable_path=os.environ.get('CHROMIUM_PATH') or None, args=['--no-sandbox'],
            )
            for width in (360, 390, 412):
                context = browser.new_context(viewport={'width': width, 'height': 844}, is_mobile=True, has_touch=True)
                page = context.new_page()
                page.on('pageerror', lambda error: errors.append(str(error)))
                page.goto(url)
                page.locator('a[href="#chapter-3"]').tap()
                page.locator('a[href="#ex-3.1"]').tap()
                expect(page.locator('.exercise-grid a')).to_have_count(14)
                page.locator('.exercise-grid a').first.tap()
                first = 'g12-ch3-ex3.1-q1'
                expect(page.locator('main')).to_have_attribute('data-route', first)
                solution = open_detailed_solution(page, first, SOCRATES_DATA)
                for lang in ('en', 'ta'):
                    if lang == 'ta':
                        page.locator('#language').tap()
                        if first in SOCRATES_DATA:
                            expect(solution).to_have_attribute('data-mode', 'detailed')
                        else:
                            expect(solution).to_have_attribute('open', '')
                    expect(page.locator('html')).to_have_attribute('lang', lang)
                    if first in SOCRATES_DATA:
                        page.locator('.vp-toggle [data-mode="exam"]').tap()
                    check_source(page, EX31, lang, width, overflows)
                    page.locator('.nav-top a').first.tap()
                    expect(page.locator('main')).to_have_attribute('data-route', 'g12-ch3-ex3.1-q9')
                    page.locator('.nav-top a.next').tap()
                    expect(page.locator('main')).to_have_attribute('data-route', 'g12-ch3-ex3.1-q10')
                    page.locator('.breadcrumb a[href="#ex-3.1"]').tap()
                    expect(page.locator('.exercise-grid a')).to_have_count(14)
                    page.locator('.exercise-grid a').first.tap()
                    expect(page.locator('main')).to_have_attribute('data-route', first)
                    solution = open_detailed_solution(page, first, SOCRATES_DATA)
                page.locator('.breadcrumb a[href="#chapter-3"]').tap()
                page.locator('a[href="#ex-3.2"]').tap()
                expect(page.locator('.exercise-grid a')).to_have_count(5)
                for lang in ('ta', 'en'):
                    if lang == 'en':
                        page.locator('#language').tap()
                    check_source(page, EX32, lang, width, overflows)
                    chart = page.locator('.question-figure img')
                    expect(chart).to_be_visible()
                    page.wait_for_function("document.querySelector('.question-figure img').naturalWidth > 0")
                    assert '(2, −2)' in chart.get_attribute('alt')
                    assert chart.evaluate('e => e.getBoundingClientRect().right <= innerWidth')
                    expect(page.locator('.question-figure figcaption')).to_contain_text(
                        'intersections' if lang == 'en' else 'வெட்டுப்புள்ளிகள்',
                    )
                for source in (EX33, EX34, EX35, EX36, EX37):
                    page.locator('.breadcrumb a[href="#chapter-3"]').tap()
                    page.locator(f'a[href="#ex-{source["exercise"]}"]').tap()
                    expect(page.locator('.exercise-grid a')).to_have_count(len(source['questions']))
                    check_source(page, source, 'en', width, overflows)
                    page.locator('#language').tap()
                    check_source(page, source, 'ta', width, overflows)
                    page.locator('#language').tap()
                page.evaluate('(id) => location.hash = id', 'g12-ch3-ex3.2-q5')
                expect(page.locator('main')).to_have_attribute('data-route', 'g12-ch3-ex3.2-q5')
                page.evaluate('navigator.serviceWorker.ready')
                page.wait_for_function('!!navigator.serviceWorker.controller')
                context.set_offline(True)
                page.reload()
                expect(page.locator('main')).to_have_attribute('data-route', 'g12-ch3-ex3.2-q5')
                page.wait_for_function("document.querySelector('.question-figure img').naturalWidth > 0")
                expect(page.locator('.answer')).to_be_visible()
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not errors, errors
    assert not overflows, overflows
    print('PASS all 55 Chapter 3 routes in EN/TA at 360/390/412px, exact source rendering, diagram, navigation and offline reload.')


def assert_socrates_paragraph(page, stage, raw, *, display_math=()):
    """Verify authored prose and every math span independently, not literal markup."""
    step = stage.locator(':scope > .step')
    expect(step).to_have_count(1)
    parts = re.split(r'«([^»]+)»', raw)
    prose = ''.join(parts[::2])
    assert not re.search(r'[«»√²³₀₁₂₃₄₅₆₇₈₉^=×·αβθπ°]|−\d|(?<=[0-9A-Za-z)])\s*/\s*(?=[0-9A-Za-z(√])', prose), (
        'Unrendered mathematical notation in explanation', raw)
    actual_prose = step.evaluate(
        """el => {
            const c = el.cloneNode(true);
            c.querySelectorAll('.katex').forEach(k => k.remove());
            return c.textContent.replace(/\\s+/g, '');
        }"""
    )
    assert actual_prose == re.sub(r'\s+', '', prose), (actual_prose, prose)
    expected_tex = page.evaluate('(forms)=>forms.map(localizeTex)', [*parts[1::2], *display_math])
    assert step.locator('annotation[encoding="application/x-tex"]').all_text_contents() == expected_tex, raw
    expect(step.locator('.katex-error')).to_have_count(0)


def assert_equations_review(page, panel, qid, lang):
    review = REVIEWED[qid]
    stages = panel.locator('.vp-stage').all()
    for stage, expected in zip(stages, [review['plan'], *review['steps'], review['why']], strict=True):
        formulas = []
        for i, tex in enumerate(expected['math']):
            formulas.append(tex)
            formulas.extend(expected.get('sideWork', {}).get(str(i), []))
        assert_socrates_paragraph(page, stage, expected[lang], display_math=formulas)
    expect(panel.locator('.answer + .vp-stage')).to_have_count(1)


def check_source(page, source, lang, width, overflows):
    for key, evidence in source['questions'].items():
        qid = f"g12-ch{source['chapter']}-ex{source['exercise']}-q{key}"
        page.evaluate('(id) => location.hash = id', qid)
        expect(page.locator('main')).to_have_attribute('data-route', qid)
        if source['chapter'] in (3, 4, 5, 6):
            expect(page.locator('.nav-top .question-position')).to_have_count(1)
            expect(page.locator('main > .breadcrumb')).to_have_count(1)
            assert page.locator('.nav-top').evaluate('n => n.offsetHeight <= 48'), qid
            titles = page.locator('.vp-panel .vp-stage-heading h3')
            headings = titles.filter(has_text=re.compile(r'^\d+\.')).count() if qid == 'g12-ch6-ex6.1-q9' else titles.count()
            assert page.locator('.vp-panel .platinum-number').count() == headings, qid
        if qid == 'g12-ch6-ex6.1-q9':
            toggle = page.locator('.vp-toggle')
            exam = toggle.locator('[data-mode="exam"]')
            detailed = toggle.locator('[data-mode="detailed"]')
            expect(toggle).to_be_visible()
            expect(exam).to_have_attribute('aria-pressed', 'true')
            expect(page.locator('.vp-panel')).to_have_attribute('data-mode', 'exam')
            expect(page.locator('.vp-mark')).to_have_count(5)
            assert sum(int(m.get_attribute('data-marks')) for m in page.locator('.vp-mark').all()) == 5
            expect(page.locator('.vp-figure svg')).to_be_visible()
            expect(page.locator('.vp-panel input[type="range"]')).to_have_count(0)
            assert page.locator('.vp-key-note a').get_attribute('href').endswith('#page=6')
            expect(page.locator('.vp-panel .katex-error')).to_have_count(0)
            for formula in page.locator('.vp-panel .formula').all():
                assert formula.evaluate('e => e.scrollWidth <= e.clientWidth + 1'), (lang, width, formula.inner_text())
            detailed.tap()
            expect(detailed).to_have_attribute('aria-pressed', 'true')
            expect(page.locator('.vp-panel')).to_have_attribute('data-mode', 'detailed')
            expect(page.locator('.vp-mark')).to_have_count(0)
            expect(page.locator('.vp-panel input[type="range"]')).to_have_count(2)
            slider = page.locator('[data-angle="alpha"]')
            slider.evaluate("e => { e.value = '80'; e.dispatchEvent(new Event('input', {bubbles:true})); }")
            values = page.locator('.vp-check').evaluate("e => [Number(e.dataset.lhs), Number(e.dataset.rhs)]")
            assert abs(values[0] - values[1]) < 1e-12
            assert abs(values[0] - __import__('math').cos(__import__('math').radians(55))) < 1e-12
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
            for formula in page.locator('.vp-panel .formula').all():
                assert formula.evaluate('e => e.scrollWidth <= e.clientWidth + 1'), (lang, width, formula.inner_text())
            page.locator('#language').tap()
            expect(page.locator('.vp-panel')).to_have_attribute('data-mode', 'detailed')
            page.locator('#language').tap()
            expect(page.locator('.vp-panel')).to_have_attribute('data-mode', 'detailed')
            exam.tap()
            expect(exam).to_have_attribute('aria-pressed', 'true')
            expect(page.locator('.vp-panel')).to_have_attribute('data-mode', 'exam')
            expect(page.locator('.vp-mark')).to_have_count(5)
            expect(page.locator('#deep')).to_have_count(0)
        elif qid in SOCRATES_DATA and lang not in evidence.get('assessmentHold', []):
            toggle = page.locator('.vp-toggle')
            panel = page.locator('.vp-panel')
            expect(toggle).to_be_visible()
            expect(panel).to_have_attribute('data-mode', 'exam')
            item = SOCRATES_DATA[qid]
            total = int(panel.get_attribute('data-total'))
            marks = [int(m.get_attribute('data-marks')) for m in panel.locator('.vp-mark').all()]
            assert total in (1, 2, 3, 5) and marks == [s['m'] for s in item['steps']] and sum(marks) == total, (qid,total,marks)
            expected = GOLD_SCRIPTS[qid] if source['chapter'] in (3,4,5,6) else item['steps']
            assert marks == [s['m'] for s in expected]
            for number, (stage, step) in enumerate(zip(panel.locator('.vp-stage').all(), expected, strict=True), 1):
                title = stage.locator('h3')
                if '«' in step[lang]:
                    parts = re.split(r'«([^»]+)»', step[lang])
                    assert title.locator('annotation').all_text_contents() == parts[1::2]
                    assert title.evaluate("""e=>{const c=e.cloneNode(true);c.querySelectorAll('.katex').forEach(k=>k.remove());return c.textContent}""") == f"{number}. {''.join(parts[::2])}"
                else:
                    expect(title).to_have_text(f"{number}. {step[lang]}")
                expect(stage.locator(':scope > .formula')).to_have_count(len(step['math']))
                assert stage.locator(':scope > .formula annotation').all_text_contents() == page.evaluate(
                    '(forms)=>forms.map(localizeTex)',step['math'])
            if qid == 'g12-ch6-ex6.3-q3':
                assert [int(m.get_attribute('data-marks')) for m in panel.locator('.vp-mark').all()] == [2,1]
                assert panel.locator('.vp-key-note a').get_attribute('href').endswith('#page=4')
            elif item.get('historical'):
                assert total == item['historical']['marks']
                expect(panel.locator('.vp-key-note a')).to_have_count(0)
                expect(panel.locator('.vp-key-note')).to_contain_text('suggested study guide' if lang == 'en' else 'கற்றல் வழிகாட்டி')
            else:
                expect(panel.locator('.vp-total')).to_contain_text('Suggested:' if lang == 'en' else 'பரிந்துரை:')
            expect(panel.locator('.katex-error')).to_have_count(0)
            toggle.locator('[data-mode="detailed"]').tap()
            expect(panel).to_have_attribute('data-mode','detailed')
            expect(panel.locator('.vp-mark')).to_have_count(0)
            expect(panel.locator('.vp-stage').first).to_be_visible()
            if qid in REVIEWED:
                assert_equations_review(page, panel, qid, lang)
            else:
                assert_socrates_paragraph(page, panel.locator('.vp-stage').first, item['planEn' if lang == 'en' else 'planTa'])
                assert_socrates_paragraph(page, panel.locator('.vp-stage').last, item['checkEn' if lang == 'en' else 'checkTa'])
            expect(panel.locator('.katex-error')).to_have_count(0)
            assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (qid,lang,width)
            for formula in panel.locator('.formula:visible').all():
                if not formula.evaluate('e => e.scrollWidth <= e.clientWidth + 1'):
                    overflows.append((width, lang, qid, formula.locator('annotation').text_content()))
            toggle.locator('[data-mode="exam"]').tap()
            expect(panel).to_have_attribute('data-mode','exam')
            expect(page.locator('#deep')).to_have_count(0)
        else:
            expect(page.locator('.vp-toggle')).to_have_count(0)
            if page.locator('#deep').get_attribute('open') is None:
                page.locator('#deep summary').tap()
        expect(page.locator('.quick')).to_be_visible()
        expect(page.locator('.answer')).to_be_visible()
        if lang in evidence.get('assessmentHold', []) and not evidence.get('options'):
            expect(page.locator('.assessment-hold')).to_be_visible()
            expect(page.locator('.vp-toggle')).to_have_count(0)
        expect(page.locator('.quick .katex')).not_to_have_count(0)
        expect(page.locator('.katex-error')).to_have_count(0)
        for step, block in zip(page.locator('.prompt > .step').all(), evidence['prompt'], strict=True):
            parts = re.split(r'«([^»]+)»', block[lang])
            actual_prose = step.evaluate(
                """el => {
                    const c = el.cloneNode(true);
                    c.querySelectorAll('.katex').forEach(k => k.remove());
                    return c.textContent.replace(/\\s+/g, '');
                }"""
            )
            assert actual_prose == re.sub(r'\s+', '', ''.join(parts[::2])), (qid, lang, actual_prose)
            assert step.locator('annotation[encoding="application/x-tex"]').all_text_contents() == parts[1::2] + block['math']
        if evidence.get('options'):
            for option, source_option in zip(page.locator('.options .step').all(), evidence['options'], strict=True):
                parts = re.split(r'«([^»]+)»', source_option[lang])
                actual_prose = option.evaluate(
                    """el => {
                        const c = el.cloneNode(true);
                        c.querySelectorAll('.katex').forEach(k => k.remove());
                        return c.textContent.replace(/\\s+/g, '');
                    }"""
                )
                assert actual_prose == re.sub(r'\s+', '', ''.join(parts[::2])), (qid, lang, actual_prose)
                assert option.locator('annotation').all_text_contents() == parts[1::2] + source_option['math']
            choices = page.locator('.options button')
            if source['exercise'] == '3.7' and (key == '8' or (key == '9' and lang == 'ta')):
                expect(page.locator('.options button:disabled')).to_have_count(4)
            if (source['exercise'] == '5.6' and key == '6') or (source['exercise'] == '6.10' and key in {'3','4'}):
                expect(page.locator('.options button:disabled')).to_have_count(4)
            held_in_language = lang in evidence.get('assessmentHold', [])
            if held_in_language:
                expect(choices).to_have_count(4)
                for choice in choices.all():
                    expect(choice).to_be_disabled()
            if source['exercise'] == '5.6' and key in ('14', '15') and not held_in_language:
                correct_choice = choices.nth({'14': 2, '15': 0}[key])
                correct_choice.tap()
                expect(correct_choice).to_have_class('good')
            if source['exercise'] == '4.6' and key == '10':
                for index in (0, 3):
                    choices.nth(index).tap()
                    expect(choices.nth(index)).to_have_class('good')
            if (source['exercise'], key) in {('9.10', '20'), ('11.6', '10')}:
                expect(page.locator('.options button:disabled')).to_have_count(4)
            if source['exercise'] == '12.3' and key == '7':
                choices.nth(2).tap()
                expect(choices.nth(2)).to_have_class('good')
            if source['exercise'] == '7.10':
                if key == '11':
                    for index in ((2,) if lang == 'en' else (0, 1, 3)):
                        choices.nth(index).tap()
                        expect(choices.nth(index)).to_have_class('good')
                if key == '15' or (key == '18' and lang == 'ta'):
                    expect(page.locator('.options button:disabled')).to_have_count(4)
            if source['exercise'] == '3.7' and key == '1':
                choices.nth(3).tap()
                expect(choices.nth(3)).to_have_class('good')
            if source['exercise'] == '3.7' and key == '6':
                expect(page.locator('.assessment-note')).to_be_visible()
                choices.nth(2).tap()
                expect(choices.nth(2)).to_have_class('bad')
                choices.nth(3).tap()
                expect(choices.nth(3)).to_have_class('good')
        if qid in ('g12-ch4-ex4.5-q2-i', 'g12-ch4-ex4.5-q2-ii', 'g12-ch4-ex4.5-q2-iii'):
            diagram = page.locator('.question-figure img')
            expect(diagram).to_be_visible()
            page.wait_for_function("document.querySelector('.question-figure img').naturalWidth > 0")
            assert diagram.evaluate('e => e.getBoundingClientRect().right <= innerWidth')
            assert '|u|' in diagram.get_attribute('alt')
        if qid == 'g12-ch3-ex3.6-q2':
            diagram = page.locator('.question-figure img')
            expect(diagram).to_be_visible()
            assert '(2.5, 9.75)' in diagram.get_attribute('alt')
            assert diagram.evaluate('e => e.getBoundingClientRect().right <= innerWidth')
            expect(page.locator('.question-figure figcaption')).to_contain_text(
                'vertical scales' if lang == 'en' else 'செங்குத்து அளவுகோல்கள்',
            )
        expect(page.locator('main .meta')).to_contain_text(f"PDF {evidence[lang + 'Page'] + source['pdfOffset']}")
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1'), (width, lang, qid)
        for formula in page.locator('main .formula:visible').all():
            if not formula.evaluate('e => e.scrollWidth <= e.clientWidth + 1'):
                overflows.append((width, lang, qid, formula.locator('annotation').text_content()))


if __name__ == '__main__':
    run(Path(sys.argv[1]).resolve())
