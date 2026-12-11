"""Browser regression for Chapter 1 matrix legibility, independent of TeX layout rules.

Run against a built Grade 12 reader.  The first four routes reproduce the
owner's screenshots; the fifth covers augmented matrices. Geometry uses
painted text bounds and the actual bracket SVGs,
not row-height CSS values or the presence of particular presentation commands.
"""
import argparse
import functools
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
import re
import threading

from playwright.sync_api import expect, sync_playwright
from socrates_hydra import overlay


ROUTES = (
    'g12-ch1-ex1.3-q5',
    'g12-ch1-example-1.11',
    'g12-ch1-example-1.12',
    'g12-ch1-example-1.19',
    'g12-ch1-example-1.21',
    'g12-ch1-ex1.1-q7',
    'g12-ch1-ex1.1-q9',
    'g12-ch1-ex1.8-q10',
    'g12-ch1-ex1.1-q15',  # Three row vectors must still fit a narrow phone.
)
MATRIX_TEX = re.compile(r'\\begin\{(?:bmatrix|pmatrix|vmatrix|Bmatrix|Vmatrix|matrix|array)\}')


class Silent(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def authored_formulas(value):
    """Read source expressions independently of the browser's layout transform."""
    found = set()
    if isinstance(value, dict):
        math = value.get('math', [])
        if isinstance(math, str):
            found.add(math)
        elif isinstance(math, list):
            found.update(item for item in math if isinstance(item, str))
        for item in value.values():
            found.update(authored_formulas(item))
    elif isinstance(value, list):
        for item in value:
            found.update(authored_formulas(item))
    elif isinstance(value, str):
        found.update(re.findall(r'«([^»]+)»', value))
    return {re.sub(r'\s+', '', tex) for tex in found}


MATRIX_GEOMETRY = r'''() => {
  const ctx = document.createElement('canvas').getContext('2d');
  const box = rect => ({left:rect.left,right:rect.right,top:rect.top,bottom:rect.bottom});
  const union = rects => rects.length ? ({
    left:Math.min(...rects.map(r=>r.left)),right:Math.max(...rects.map(r=>r.right)),
    top:Math.min(...rects.map(r=>r.top)),bottom:Math.max(...rects.map(r=>r.bottom))
  }) : null;
  // Range boxes include the font's unused ascender/descender area. Canvas
  // TextMetrics maps that baseline to the actual ink bounds for each glyph.
  function glyphs(element) {
    const result=[],walker=document.createTreeWalker(element,NodeFilter.SHOW_TEXT);
    let node;
    while((node=walker.nextNode())) {
      if(!node.textContent.replace(/[\s\u200b]/g,''))continue;
      const parent=node.parentElement;
      if(parent.closest('.katex-mathml'))continue;
      const style=getComputedStyle(parent),range=document.createRange();
      range.selectNodeContents(node);
      const rect=range.getBoundingClientRect();
      if(!rect.width||!rect.height)continue;
      ctx.font=`${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
      const metrics=ctx.measureText(node.textContent),baseline=rect.top+metrics.fontBoundingBoxAscent;
      const ink=Number.isFinite(baseline) ? {
        left:rect.left,right:rect.right,
        top:baseline-metrics.actualBoundingBoxAscent,
        bottom:baseline+metrics.actualBoundingBoxDescent
      } : box(rect);
      result.push({...ink,size:parseFloat(style.fontSize),script:!!parent.closest('.msupsub')});
    }
    for(const svg of element.querySelectorAll('svg')) {
      const rect=svg.getBoundingClientRect();
      if(rect.width&&rect.height)result.push({...box(rect),size:null,script:false});
    }
    return result;
  }
  const matrices=[],scrolling=[],annotations=[];
  for(const formula of document.querySelectorAll('main .formula, main .formula-inline')) {
    if(!formula.getClientRects().length)continue;
    const annotation=formula.querySelector('annotation[encoding="application/x-tex"]')?.textContent;
    if(annotation)annotations.push(annotation);
    if(formula.scrollWidth>formula.clientWidth+1) {
      scrolling.push({source:annotation,overflow:getComputedStyle(formula).overflowX,
        tabIndex:formula.tabIndex,role:formula.getAttribute('role'),label:formula.getAttribute('aria-label')});
    }
    for(const table of formula.querySelectorAll('.katex-html .mtable')) {
      // A bracketed matrix is a table directly between an opening and closing
      // delimiter. Nested gathered cells and outer derivations are not matrices.
      let group=table.parentElement;
      while(group&&!group.classList.contains('minner')&&!group.classList.contains('mtable'))
        group=group.parentElement;
      if(!group?.classList.contains('minner'))continue;
      const opening=[...group.children].find(n=>n.classList.contains('mopen'));
      const closing=[...group.children].find(n=>n.classList.contains('mclose'));
      if(!opening||!closing)continue;
      const columns=[...table.children].filter(n=>/^col-align-/.test(n.className));
      const cells=columns.map(column=>[...column.querySelector(':scope > .vlist-t > .vlist-r > .vlist').children]);
      const rows=[];
      for(let row=0;row<Math.max(...cells.map(column=>column.length));row++) {
        const ink=cells.flatMap(column=>column[row]?glyphs(column[row]):[]);
        const bounds=union(ink);
        if(bounds)rows.push(bounds);
      }
      const fontSize=parseFloat(getComputedStyle(table).fontSize),content=union(rows);
      if(!content)continue;
      const left=union(glyphs(opening)),right=union(glyphs(closing));
      const nestedSizes=cells.flatMap(column=>column.flatMap(cell=>
        [...cell.querySelectorAll('.mtable')].flatMap(nested=>glyphs(nested)
          .filter(g=>g.size&&!g.script).map(g=>g.size/fontSize))));
      // Inline math may legitimately rise above its inline CSS line box. Only
      // boxes that actually clip/scroll vertically can hide a matrix glyph.
      const clipping=[];
      for(let ancestor=formula;ancestor&&ancestor.tagName!=='BODY';ancestor=ancestor.parentElement) {
        if(/^(auto|scroll|hidden|clip)$/.test(getComputedStyle(ancestor).overflowY))
          clipping.push(ancestor.getBoundingClientRect());
      }
      const clipTop=clipping.length?Math.max(...clipping.map(r=>r.top)):-Infinity;
      const clipBottom=clipping.length?Math.min(...clipping.map(r=>r.bottom)):Infinity;
      matrices.push({source:annotation,rows:rows.length,fontSize,
        rowGaps:rows.slice(1).map((row,i)=>(row.top-rows[i].bottom)/fontSize),
        nestedMinimum:nestedSizes.length?Math.min(...nestedSizes):null,
        bracketed:!!left&&!!right,
        bracketTop:Math.min(left?.top??Infinity,right?.top??Infinity)-content.top,
        bracketBottom:content.bottom-Math.max(left?.bottom??-Infinity,right?.bottom??-Infinity),
        bracketLeft:(left?.right??Infinity)-content.left,
        bracketRight:content.right-(right?.left??-Infinity),
        clippedTop:Math.max(0,clipTop-Math.min(content.top,left?.top??Infinity,right?.top??Infinity)),
        clippedBottom:Math.max(0,Math.max(content.bottom,left?.bottom??-Infinity,right?.bottom??-Infinity)-clipBottom),
        verticalOverflow:formula.scrollHeight-formula.clientHeight});
    }
  }
  return {matrices,scrolling,annotations,
    overflow:document.documentElement.scrollWidth>innerWidth+1,
    katexErrors:document.querySelectorAll('.katex-error').length};
}'''


def settled(page):
    page.evaluate('document.fonts.ready')
    page.evaluate('() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)))')


def assert_geometry(result, label, sources):
    assert not result['overflow'], f'{label}: page overflow'
    assert result['katexErrors'] == 0, f'{label}: KaTeX error'
    assert result['matrices'], f'{label}: no rendered bracketed matrices'
    for matrix in result['matrices']:
        where = f'{label}: {matrix["source"][:100]}'
        assert matrix['bracketed'], f'{where}: missing brackets'
        # Two physical pixels at the smallest tested math size separate rows
        # without relying on a particular authored TeX spacing command.
        assert all(gap >= .12 for gap in matrix['rowGaps']), f'{where}: crowded rows {matrix["rowGaps"]}'
        if matrix['nestedMinimum'] is not None:
            assert matrix['nestedMinimum'] >= .95, f'{where}: shrunken multiline cells {matrix["nestedMinimum"]}'
        for edge in ('bracketTop', 'bracketBottom', 'bracketLeft', 'bracketRight'):
            assert matrix[edge] <= 1, f'{where}: bracket does not contain entries ({edge}={matrix[edge]})'
        for edge in ('clippedTop', 'clippedBottom', 'verticalOverflow'):
            assert matrix[edge] <= 1, f'{where}: vertically clipped matrix ({edge}={matrix[edge]})'
    for tex in result['annotations']:
        if MATRIX_TEX.search(tex):
            assert re.sub(r'\s+', '', tex) in sources, f'{label}: original matrix annotation changed: {tex}'
    for formula in result['scrolling']:
        assert formula['overflow'] in ('auto', 'scroll'), f'{label}: uncontained wide formula'
        assert formula['tabIndex'] == 0 and formula['role'] == 'region' and formula['label'], f'{label}: inaccessible equation scrolling'


def check_wide_matrix(page):
    """Exercise keyboard scrolling with a deliberately wide, valid matrix."""
    page.evaluate(r'''() => {
      const host=document.createElement('div');host.id='matrix-scroll-regression';
      host.style.cssText='width:220px;max-width:100%';
      host.append(math(String.raw`\begin{bmatrix}123456 & 234567 & 345678 & 456789 & 567890\\[0.3em]654321 & 765432 & 876543 & 987654 & 109876\end{bmatrix}`));
      document.querySelector('main').append(host);
    }''')
    settled(page)
    formula = page.locator('#matrix-scroll-regression .formula')
    assert formula.evaluate('n => n.scrollWidth > n.clientWidth + 1'), 'Wide matrix probe did not overflow'
    expect(formula).to_have_attribute('tabindex', '0')
    expect(formula).to_have_attribute('role', 'region')
    assert formula.get_attribute('aria-label')
    formula.focus()
    page.keyboard.press('ArrowRight')
    page.wait_for_function('document.querySelector("#matrix-scroll-regression .formula").scrollLeft > 0')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')
    page.locator('#matrix-scroll-regression').evaluate('n => n.remove()')


def check_other_chapter(page, url):
    page.goto(url + '?lang=en#g12-ch2-ex2.1-q1')
    expect(page.locator('main')).to_have_attribute('data-route', 'g12-ch2-ex2.1-q1')
    settled(page)
    assert page.locator('main .matrix-formula').count() == 0
    # Render the same matrix under Chapter 2: its HTML must match the pinned
    # renderer directly, ensuring the Chapter 1 treatment does not leak.
    assert page.evaluate(r'''() => {
      const tex=String.raw`\begin{bmatrix}\frac{1}{2}&3\\4&\frac{5}{6}\end{bmatrix}`;
      const actual=math(tex),reference=document.createElement('div');
      katex.render(tex,reference,{displayMode:true,throwOnError:true,trust:false,strict:'ignore',output:'htmlAndMathml'});
      return actual.innerHTML===reference.innerHTML&&!actual.classList.contains('matrix-formula');
    }'''), 'Chapter 1 matrix treatment changed another chapter'
    assert page.locator('.katex-error').count() == 0
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth + 1')


def check_text_enlargement(page, url, width):
    """Keep a wide matrix contained even before the resize callback runs."""
    for lang in ('en', 'ta'):
        page.goto(f'{url}?lang={lang}#lab-9')
        expect(page.locator('main')).to_have_attribute('data-route', 'lab-9')
        expect(page.locator('html')).to_have_attribute('lang', lang)
        # The AX=0 choice is the widest symbol-guide formula. It is also the
        # persisted choice after the existing browser suite visits every chip.
        page.locator('[data-lab-picker] .lab-chip').nth(5).click()
        settled(page)
        immediate_width = page.evaluate("""() => {
          document.documentElement.style.fontSize='200%';
          return document.documentElement.scrollWidth;
        }""")
        # Mobile innerWidth expands with an overflowing page, so compare with
        # the configured viewport instead of that moving measurement.
        assert immediate_width <= width + 1, (lang, width, 'immediate text enlargement', immediate_width)
        settled(page)
        assert page.evaluate('document.documentElement.scrollWidth') <= width + 1, (lang, width, 'settled text enlargement')
        assert page.locator('.concept-rule .formula').evaluate_all(
            "nodes=>nodes.every(e=>e.scrollWidth<=e.clientWidth+1||getComputedStyle(e).overflowX==='auto')"
        ), (lang, width, 'uncontained enlarged formula')
        page.evaluate("document.documentElement.style.fontSize=''")
        settled(page)


def run(build, screenshots=None):
    build = Path(build).resolve()
    questions = {q['id']: q for q in json.loads((build / 'questions.json').read_text())}
    overlays = overlay((build / 'socrates-ch6-data.js').read_text(encoding='utf-8'))
    sources = {route: authored_formulas([questions[route], overlays[route]]) for route in ROUTES}
    server = ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Silent, directory=str(build)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f'http://127.0.0.1:{server.server_port}/'
    errors, measured = [], 0
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None, args=['--no-sandbox'])
            for width in (320, 390, 412, 1280):
                context = browser.new_context(viewport={'width': width, 'height': 900},
                                              is_mobile=width < 800, has_touch=width < 800,
                                              reduced_motion='reduce', service_workers='block')
                page = context.new_page()
                page.on('pageerror', lambda error: errors.append(str(error)))
                for lang in ('en', 'ta'):
                    for route in ROUTES:
                        page.goto(f'{url}?lang={lang}#{route}')
                        expect(page.locator('main')).to_have_attribute('data-route', route)
                        expect(page.locator('html')).to_have_attribute('lang', lang)
                        for mode in ('exam', 'detailed'):
                            page.locator(f'.vp-toggle [data-mode="{mode}"]').click()
                            expect(page.locator('.vp-panel')).to_have_attribute('data-mode', mode)
                            settled(page)
                            result = page.evaluate(MATRIX_GEOMETRY)
                            assert_geometry(result, f'{route}/{lang}/{mode}/{width}px', sources[route])
                            assert not result['scrolling'], f'{route}/{lang}/{mode}/{width}px: regression formulas must fit without scrolling'
                            measured += len(result['matrices'])
                            if screenshots and width == 390 and lang == 'en' and mode == 'exam':
                                destination = Path(screenshots)
                                destination.mkdir(parents=True, exist_ok=True)
                                page.screenshot(path=str(destination / f'{route}-390-en.png'), full_page=True)
                if width == 320:
                    check_wide_matrix(page)
                    check_other_chapter(page, url)
                if width < 800:
                    check_text_enlargement(page, url, width)
                context.close()
            browser.close()
    finally:
        server.shutdown()
        server.server_close()
    assert not errors, errors
    print(f'PASS Chapter 1 matrix spacing: {measured} matrices; {len(ROUTES)} routes × 4 widths × EN/TA × Exam/Detailed; source annotations, brackets, row clearance, scrolling, immediate 200% text enlargement and Chapter 2 isolation.', flush=True)


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('build', type=Path)
    parser.add_argument('--screenshots', type=Path)
    args = parser.parse_args()
    run(args.build, args.screenshots)
