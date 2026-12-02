"""Project Euclid V1.0 — Comprehensive bilingual typography & layout audit for Grade 12.

Audits every Grade 12 exercise question (all 1,096 items in EN & TA) and all 19 concept
pages in real Chromium, plus multi-viewport mobile/tablet/desktop checks at
320, 360, 390, 412, 430, 768 and 1280px.
"""
import argparse
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import threading

from playwright.sync_api import sync_playwright


class Silent(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


AUDIT_JS = r'''() => {
  const isoPunctRe = /^[.,;:!?)\]\-\u2013\u2014]+$|^-[\u0B80-\u0BFF]+[.,;:!?]?$/;
  const rawLatexRe = /«|»|\\(?:dfrac|frac|begin\{|end\{|tan\^|sin\^|cos\^|sqrt\{|mathbb)/;
  const redundantEnRe = /^(?:the\s+)?(?:value|result|answer|simplified\s+value)(?:\s+is)?[:.]?$/i;
  const redundantTaRe = /^(?:விடை|மதிப்பு|சுருக்கிய\s+மதிப்பு|பதில்)[:.]?$/u;
  const lang = document.documentElement.lang;

  const katexErrors = document.querySelectorAll('.katex-error').length;
  const emptyFormulas = [...document.querySelectorAll('main .formula, main .formula-inline')]
    .filter(el => !el.querySelector('.katex') || !el.textContent.trim()).length;

  const isolatedPunct = [];
  for (const p of document.querySelectorAll('main p')) {
    const txt = p.textContent.trim();
    if (txt && isoPunctRe.test(txt)) isolatedPunct.push(txt);
  }

  // Detect raw unrendered LaTeX outside KaTeX MathML annotations
  const clone = document.querySelector('main').cloneNode(true);
  clone.querySelectorAll('.katex').forEach(k => k.remove());
  const rawLeak = rawLatexRe.test(clone.textContent);

  // Detect duplicate or redundant answer labels / duplicated answer equations
  const ans = document.querySelector('.answer');
  let redundantAnswerLabel = false;
  let duplicateAnswerMath = false;
  if (ans) {
    const ansFormulas = [...ans.querySelectorAll('.formula, .formula-inline')];
    if (ansFormulas.length > 0) {
      const pTexts = [...ans.querySelectorAll('p')].map(p => p.textContent.trim()).filter(Boolean);
      const re = lang === 'ta' ? redundantTaRe : redundantEnRe;
      if (pTexts.some(t => re.test(t))) redundantAnswerLabel = true;
    }
    const annots = [...ans.querySelectorAll('annotation[encoding="application/x-tex"]')]
      .map(a => a.textContent.replace(/\s+/g, ''));
    if (annots.length > 1 && new Set(annots).size < annots.length) {
      duplicateAnswerMath = true;
    }
  }

  // Detect page horizontal overflow and uncontained formula overflow
  const pageOverflow = document.documentElement.scrollWidth > window.innerWidth + 1;
  const clippedFormulas = [];
  for (const f of document.querySelectorAll('main .formula')) {
    const style = getComputedStyle(f);
    if (style.display === 'none') continue;
    if (f.scrollWidth > f.clientWidth + 1 && style.overflowX !== 'auto' && style.overflowX !== 'scroll') {
      clippedFormulas.push(f.textContent.slice(0, 40));
    }
  }
  const inlineOverflow = [];
  for (const u of document.querySelectorAll('main .math-unit')) {
    const rect = u.getBoundingClientRect();
    if (rect.width > 0 && rect.right > window.innerWidth + 1) {
      inlineOverflow.push(u.textContent.slice(0, 40));
    }
  }

  return {
    docH: document.documentElement.scrollHeight,
    katexErrors,
    emptyFormulas,
    isolatedPunct,
    rawLeak,
    redundantAnswerLabel,
    duplicateAnswerMath,
    pageOverflow,
    clippedFormulas,
    inlineOverflow,
  };
}'''


MULTI_VIEWPORT_ROUTES = [
    'g12-ch1-ex1.1-q10',
    'g12-ch1-ex1.6-q3-iii',
    'g12-ch2-ex2.5-q4',
    'g12-ch3-ex3.5-q7',
    'g12-ch4-ex4.3-q3-iii',
    'g12-ch4-ex4.3-q4-ii',
    'g12-ch4-ex4.5-q2-ii',
    'g12-ch5-ex5.1-q12',
    'g12-ch6-ex6.1-q1',
    'g12-ch7-ex7.9-q1-i',
    'g12-ch8-ex8.2-q2-i',
    'g12-ch9-ex9.3-q1-i',
    'g12-ch10-ex10.7-q2',
    'g12-ch11-ex11.5-q3-i',
    'g12-ch12-ex12.1-q1-i',
    'lab-0',
    'complex-lab-0',
]

VIEWPORTS = [
    (320, 568),
    (360, 800),
    (390, 844),
    (412, 915),
    (430, 932),
    (768, 1024),
    (1280, 900),
]


def audit_build(build_dir: Path, report_path: Path | None, strict: bool, check_viewports: bool):
    questions = json.loads((build_dir / 'questions.json').read_text(encoding='utf-8'))
    concept_routes = [f'lab-{i}' for i in range(10)] + [f'complex-lab-{i}' for i in range(9)]
    all_routes = [q['id'] for q in questions] + concept_routes

    server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Silent, directory=str(build_dir)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'

    counts = {
        'pagesAudited': 0,
        'questionsAuditedPerLang': len(questions),
        'conceptsAuditedPerLang': len(concept_routes),
        'katexErrors': 0,
        'emptyFormulas': 0,
        'isolatedPunctPages': 0,
        'isolatedPunctNodes': 0,
        'rawLatexLeaks': 0,
        'redundantAnswerLabels': 0,
        'duplicateAnswerMath': 0,
        'pageOverflow': 0,
        'clippedFormulas': 0,
        'inlineOverflow': 0,
        'jsErrors': 0,
        'viewportChecks': 0,
        'viewportOverflows': 0,
    }
    defects = []
    js_errors = []

    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(
                executable_path=os.environ.get('CHROMIUM_PATH') or None,
                args=['--no-sandbox'],
            )
            ctx = browser.new_context(
                viewport={'width': 390, 'height': 844},
                is_mobile=True,
                has_touch=True,
                reduced_motion='reduce',
            )
            page = ctx.new_page()
            page.on('pageerror', lambda e: js_errors.append(str(e)))

            for lang in ('en', 'ta'):
                page.goto(f'{url}?lang={lang}#home')
                page.wait_for_function('document.querySelector("#main h1") !== null')
                for rid in all_routes:
                    page.evaluate('(id)=>location.hash=id', rid)
                    page.wait_for_function('(id)=>document.querySelector("main").dataset.route===id', arg=rid)
                    if page.locator('#deep').count():
                        page.locator('#deep').evaluate('d=>d.open=true')
                    res = page.evaluate(AUDIT_JS)
                    counts['pagesAudited'] += 1
                    counts['katexErrors'] += res['katexErrors']
                    counts['emptyFormulas'] += res['emptyFormulas']
                    if res['isolatedPunct']:
                        counts['isolatedPunctPages'] += 1
                        counts['isolatedPunctNodes'] += len(res['isolatedPunct'])
                    if res['rawLeak']:
                        counts['rawLatexLeaks'] += 1
                    if res['redundantAnswerLabel']:
                        counts['redundantAnswerLabels'] += 1
                    if res['duplicateAnswerMath']:
                        counts['duplicateAnswerMath'] += 1
                    if res['pageOverflow']:
                        counts['pageOverflow'] += 1
                    counts['clippedFormulas'] += len(res['clippedFormulas'])
                    counts['inlineOverflow'] += len(res['inlineOverflow'])

                    has_defect = any([
                        res['katexErrors'],
                        res['emptyFormulas'],
                        res['isolatedPunct'],
                        res['rawLeak'],
                        res['redundantAnswerLabel'],
                        res['duplicateAnswerMath'],
                        res['pageOverflow'],
                        res['clippedFormulas'],
                        res['inlineOverflow'],
                    ])
                    if has_defect and len(defects) < 60:
                        defects.append({'lang': lang, 'route': rid, **{k: v for k, v in res.items() if k != 'docH' and v}})
                print(f'Audited {len(all_routes)} routes in {lang} (390px)', flush=True)

            if check_viewports:
                for width, height in VIEWPORTS:
                    page.set_viewport_size({'width': width, 'height': height})
                    for lang in ('en', 'ta'):
                        if page.locator('html').get_attribute('lang') != lang:
                            page.locator('#language').tap()
                        for rid in MULTI_VIEWPORT_ROUTES:
                            page.evaluate('(id)=>location.hash=id', rid)
                            page.wait_for_function('(id)=>document.querySelector("main").dataset.route===id', arg=rid)
                            if page.locator('#deep').count():
                                page.locator('#deep').evaluate('d=>d.open=true')
                            res = page.evaluate(AUDIT_JS)
                            counts['viewportChecks'] += 1
                            if res['pageOverflow'] or res['clippedFormulas'] or res['inlineOverflow'] or res['katexErrors']:
                                counts['viewportOverflows'] += 1
                                defects.append({'viewport': f'{width}x{height}', 'lang': lang, 'route': rid, 'res': res})
                print(f'Completed {counts["viewportChecks"]} multi-viewport checks across {len(VIEWPORTS)} widths', flush=True)

            ctx.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()

    counts['jsErrors'] = len(js_errors)
    summary = {'counts': counts, 'jsErrors': js_errors[:20], 'sampleDefects': defects}
    if report_path:
        report_path.parent.mkdir(parents=True, exist_ok=True)
        report_path.write_text(json.dumps(summary, indent=2, ensure_ascii=False), encoding='utf-8')
    print(json.dumps(counts, indent=2))
    if strict:
        failing = {
            k: v for k, v in counts.items()
            if k not in ('pagesAudited', 'questionsAuditedPerLang', 'conceptsAuditedPerLang', 'viewportChecks') and v > 0
        }
        assert not failing, f'Euclid typography gate failed: {failing}\nSamples: {defects[:10]}'
        print('PASS Project Euclid V1.0 complete Grade 12 typography & mobile gate (0 defects across all 2,230 bilingual pages).')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('build', type=Path)
    parser.add_argument('--report', type=Path, default=None)
    parser.add_argument('--no-strict', action='store_true')
    parser.add_argument('--skip-viewports', action='store_true')
    args = parser.parse_args()
    audit_build(args.build.resolve(), args.report, not args.no_strict, not args.skip_viewports)
