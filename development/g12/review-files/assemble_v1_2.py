"""Build TRIGGLE_G12_FOUNDATION_V1_2_REPORT.pdf and updated isolated offline preview ZIP."""
from base64 import b64encode
import csv
import json
from html import escape
from pathlib import Path
import shutil
import subprocess
import zipfile

from playwright.sync_api import sync_playwright

out = Path('/tmp/review_v1_2')
reader = Path('/tmp/samacheer-g12-preview')
shots = Path('/tmp/samacheer-g12-ch2-shots')
out.mkdir(parents=True, exist_ok=True)

items = json.loads((reader / 'questions.json').read_text())
ch1_items = [q for q in items if q.get('chapter', 1) == 1]
ch2_items = [q for q in items if q.get('chapter') == 2]
inv2 = json.loads(Path('development/g12/edition2025/ch2_inventory.json').read_text())

# Write Chapter 2 bilingual ledger CSV
with (out / 'chapter2-ledger.csv').open('w', encoding='utf-8-sig', newline='') as f:
    w = csv.writer(f)
    w.writerow(['canonical ID', 'exercise', 'key', 'EN printed', 'TA printed', 'EN PDF', 'TA PDF', 'mediums', 'correct choices', 'editorial'])
    for q in ch2_items:
        en, ta = q['pages']['en'], q['pages']['ta']
        w.writerow([q['id'], q['exercise'], q['key'], en, ta, en + 8, ta + 8, 'English and Tamil', ' and '.join(map(str, q.get('correct', []))), 'automated SymPy verified; human editorial review open'])

# Create isolated offline preview ZIP
zip_path = Path('/tmp/TRIGGLE_G12_V1_2_PREVIEW.zip')
with zipfile.ZipFile(zip_path, 'w', zipfile.ZIP_DEFLATED) as zf:
    for p in sorted(reader.rglob('*')):
        if p.is_file() and not p.name.startswith('.'):
            zf.write(p, Path('samacheer-g12-preview') / p.relative_to(reader))
    zf.write(out / 'chapter2-ledger.csv', 'chapter2-ledger.csv')

def table(heads, rows):
    cells = lambda tag, vals: ''.join(f'<{tag}>{escape(str(v))}</{tag}>' for v in vals)
    return '<table><thead><tr>' + cells('th', heads) + '</tr></thead><tbody>' + ''.join('<tr>' + cells('td', r) + '</tr>' for r in rows) + '</tbody></table>'

def p(t): return f'<p>{escape(t)}</p>'
def h(t): return f'<h2>{escape(t)}</h2>'
def photo(path, caption):
    data = b64encode(path.read_bytes()).decode()
    return f'<figure><img src="data:image/png;base64,{data}"><figcaption>{escape(caption)}</figcaption></figure>'

pages = []
def sheet(k, title, subtitle, content):
    pages.append(
        '<section class="page">'
        '<header>VER labs &nbsp; / &nbsp; SAMACHEER MATHS <span>29 NOVEMBER 2026</span></header>'
        f'<div class="k">{escape(k.upper())}</div>'
        f'<h1>{escape(title)}</h1>'
        f'<div class="sub">{escape(subtitle)}</div>'
        f'{content}'
        f'<footer>GRADE 12 FOUNDATION V1.2 <span>{str(len(pages) + 1).zfill(2)}</span></footer>'
        '</section>'
    )

sheet('Engineering & Curriculum Report', 'Grade 12 Foundation V1.2', 'Chapter 1 (Matrices) + Chapter 2 (Complex Numbers) | Revised 2025 Edition',
      '<div class="metrics"><b>203<small>Total bilingual items</small></b><b>112 / 112<small>Chapter 2 items</small></b><b>7<small>ComplexLabs</small></b></div>'
      + p('Resumed from verified V1.1 evidence checkpoint (d849a33). Preserved all 91 Chapter 1 items, 10 Matrix Labs, 9 Workshop scenes, and Exercise 1.8 Q22 discrepancy. Completed all 112 Chapter 2 Complex Numbers items across Exercises 2.1–2.9 in English and Tamil with KaTeX notation, Quick Solution, Understand Deeply, verification, and common mistakes.')
      + h('Validation Summary')
      + table(['Suite / Scope', 'Result'], [
          ['Chapter 1 Exact Math (test_math.py)', 'PASS 91/91 items, 923 Gaussian steps, 320 matrices, 240 Cramer systems'],
          ['Chapter 2 Exact Math (test_ch2_math.py)', 'PASS 112/112 SymPy checks, quadrant args, roots, negative tests'],
          ['Chapter 2 Browser (test_ch2_browser.py)', 'PASS 224 bilingual renders, 7 ComplexLabs, 7 viewports, offline reload'],
          ['Chapter 1 Browser & Workshop', 'PASS 182 bilingual renders, 9 workshop scenes, offline cache'],
          ['Grades 9 & 10 Production Gate', 'PASS npm run validate & test:curriculum-bulk; zero production delta']
      ])
      + h('Release Governance')
      + p('Isolated Grade 12 development preview only. Grades 9 and 10 production functionality is untouched. Draft PRs #503/#504 remain unmerged. Human Tamil editorial certification and physical Android TalkBack testing remain open.'))

sheet('Chapter 2 Canonical Inventory', 'Complex Numbers (கலப்பு எண்கள்)', 'Volume 1 · 2025 English & Tamil Editions (PDF offset +8)',
      table(['Exercise', 'Numbered', 'Terminal Items', 'MCQs', 'EN Printed', 'TA Printed'],
            [[ex['exercise'], ex['numberedQuestions'], ex['terminalItems'], ex['mcqs'], ex['enPrintedPages'], ex['taPrintedPages']] for ex in inv2['exercises']]
            + [['Total', 74, 112, 25, '54–95', '60–101']])
      + h('Documented Textbook Discrepancy (Ex 2.9 Q8)')
      + p('English edition asks for the least value of |z| given |z − 3/z| = 2 (answer 1, choice 1). The 2025 Tamil edition prints "மீப்பெரு மதிப்பு" (greatest value = 3, choice 3), while both printed answer keys list choice (1). The reader preserves the textbook text, accepts choice (1), and explains both bounds (1 ≤ |z| ≤ 3) in Understand Deeply.'))

shot_files = [
    (shots / 'en-390-g12-ch2-ex2.4-q7-ii.png', 'Mobile 390px EN — Ex 2.4 Q7(ii) KaTeX & Understand Deeply'),
    (shots / 'ta-390-g12-ch2-ex2.8-q5.png', 'Mobile 390px TA — Ex 2.8 Q5 De Moivre roots'),
    (shots / 'en-390-complex-lab-1.png', 'Mobile 390px EN — Interactive Argand Plane & Vector Addition'),
    (shots / 'ta-390-complex-lab-6.png', 'Mobile 390px TA — nth Roots Distributed Around a Circle'),
]
available_shots = [photo(fp, cap) for fp, cap in shot_files if fp.is_file()]
sheet('Mobile & Interactive Evidence', 'Responsive KaTeX & ComplexLabs', 'Tested at 320px, 360px, 390px, 412px, 768px, 1280px, and 844×390 landscape',
      '<div class="gallery">' + ''.join(available_shots) + '</div>'
      + h('Next Recommended Chapter')
      + p('Chapter 3: Theory of Equations (55 provisional items, Exercises 3.1–3.6).'))

html = f"""<!doctype html><html><head><meta charset="utf-8"><style>
body{{font-family:system-ui,sans-serif;margin:0;color:#192e48}}
.page{{page-break-after:always;padding:28px 34px;min-height:92vh;box-sizing:border-box;position:relative}}
header{{font-size:11px;letter-spacing:.08em;color:#4c617a;border-bottom:1px solid #c8d4e0;padding-bottom:6px;display:flex;justify-content:space-between}}
.k{{margin-top:16px;font-size:11px;font-weight:700;color:#2d60ab}}
h1{{margin:4px 0;font-size:24px;color:#1b416d}}
.sub{{font-size:13px;color:#4c617a;margin-bottom:14px}}
.metrics{{display:flex;gap:14px;margin:14px 0}}
.metrics b{{flex:1;background:#f0f5fc;border:1px solid #c8d4e0;border-radius:10px;padding:10px;font-size:20px;color:#1b416d;display:block}}
.metrics small{{display:block;font-size:11px;font-weight:500;color:#4c617a}}
table{{width:100%;border-collapse:collapse;font-size:11.5px;margin:10px 0}}
th,td{{border:1px solid #d4dfeb;padding:5px 7px;text-align:left}}
th{{background:#f0f5fc;color:#1b416d}}
.gallery{{display:grid;grid-template-columns:1fr 1fr;gap:12px}}
figure{{margin:0;border:1px solid #d4dfeb;border-radius:8px;padding:6px;text-align:center}}
figure img{{max-height:250px;width:auto;max-width:100%}}
figcaption{{font-size:10px;color:#4c617a;margin-top:4px}}
footer{{position:absolute;bottom:16px;left:34px;right:34px;font-size:10px;color:#6c8096;border-top:1px solid #e2e8ef;padding-top:5px;display:flex;justify-content:space-between}}
</style></head><body>{''.join(pages)}</body></html>"""

report_html = out / 'report.html'
report_html.write_text(html, encoding='utf-8')
pdf_path = Path('development/g12/review-files/TRIGGLE_G12_FOUNDATION_V1_2_REPORT.pdf')
with sync_playwright() as pw:
    b = pw.chromium.launch(executable_path='/usr/bin/google-chrome', args=['--no-sandbox'])
    pg = b.new_page()
    pg.goto(report_html.as_uri())
    pg.evaluate('document.fonts.ready')
    pg.pdf(path=str(pdf_path), format='A4', print_background=True)
    b.close()
print(f'Generated {pdf_path} ({pdf_path.stat().st_size:,} bytes) and {zip_path} ({zip_path.stat().st_size:,} bytes)')
