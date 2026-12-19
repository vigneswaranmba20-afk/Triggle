"""Compare two --curriculum-check builds on mobile. Usage: python compare_ch2_exam.py BASE NEW."""
from functools import partial
from http.server import ThreadingHTTPServer
import json
import os
from pathlib import Path
import sys
from threading import Thread

from playwright.sync_api import sync_playwright
from test_browser import Silent

MEASURE = r"""async id => {
  const panel = document.querySelector('.vp-panel');
  const mode = name => document.querySelector('.vp-toggle [data-mode="'+name+'"]').click();
  mode('exam');
  await document.fonts.ready;
  await Promise.all([...panel.querySelectorAll('img')].map(image=>image.decode()));
  const section = document.getElementById('part-'+id) || panel;
  const equations = [...section.querySelectorAll('.vp-stage .formula')];
  const result = {
    height: section.offsetHeight,
    scroll: document.documentElement.scrollHeight - innerHeight,
    pageOverflow: document.documentElement.scrollWidth - innerWidth,
    wide: equations.filter(f=>f.scrollWidth > f.clientWidth+1).length,
    errors: equations.filter(f=>!f.querySelector('.katex')).length,
    size: Math.min(...equations.map(f=>parseFloat(getComputedStyle(f).fontSize))),
    count: equations.length
  };
  mode('detailed');
  // Only the build revision of the unchanged diagram asset differs.
  result.detail = panel.outerHTML.replace(/\.svg\?v=[a-f0-9]+"/g,'.svg"');
  return result;
}"""


def serve(directory):
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(Silent, directory=directory))
    Thread(target=server.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{server.server_port}/'


def compare(browser, directories, ids):
    errors = []
    pages = []
    for directory in directories:
        page = browser.new_page(is_mobile=True, has_touch=True, service_workers='block')
        page.on('pageerror', lambda e: errors.append(str(e)))
        pages.append((page, serve(directory)))
    for lang in ('en', 'ta'):
        for page, url in pages:
            page.goto(f'{url}?lang={lang}#{ids[0]}')
        for width in (320, 360, 390, 412, 430):
            totals = [[0, 0, 0] for _ in pages]
            for page, _ in pages:
                page.set_viewport_size({'width': width, 'height': 740})
            for rid in ids:
                results = []
                for (page, _), total in zip(pages, totals):
                    page.evaluate('id=>location.hash=id', rid)
                    page.wait_for_selector(f'main[data-route="{rid}"] .vp-panel')
                    result = page.evaluate(MEASURE, rid)
                    assert result['count'] and not result['errors'] and not result['pageOverflow'], rid
                    results.append(result)
                    for i, metric in enumerate(('height', 'scroll', 'wide')):
                        total[i] += result[metric]
                old, new = results
                assert old['detail'] == new['detail'], (rid, lang, width)
                assert new['size'] >= old['size'] and not new['wide'], (rid, lang, width)
            print(lang, width, 'panel px, scroll px, wide equations', totals, flush=True)
    assert not errors, errors


if __name__ == '__main__':
    base, new = map(Path, sys.argv[1:])
    before, after = [json.loads((d/'questions.json').read_text()) for d in (base, new)]
    selected = [row['id'] for row in after if 'examSteps' in row]
    assert len(selected) == 39
    for row in after:
        row.pop('examSteps', None)
        row.pop('examProfiles', None)
    assert before == after
    for asset in ('socrates-ch6-data.js', 'ex2-13-circle-bounds.svg'):
        assert (base/asset).read_bytes() == (new/asset).read_bytes()
    with sync_playwright() as pw:
        chromium = pw.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH'), args=['--no-sandbox'])
        compare(chromium, (base, new), selected)
