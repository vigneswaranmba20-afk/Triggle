"""Build the review PDF and loopback-only archive from the verified feature."""
from base64 import b64encode
import csv
import functools
from html import escape
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import os
import shutil
import subprocess
import threading
import zipfile

from playwright.sync_api import sync_playwright
from pypdf import PdfReader

out=Path('/tmp/review')
reader,tests,shots=out/'reader',out/'tests',out/'screenshots'
base='6ed2b3a84b4170d4bbb80b7cb3fac565f4202b01'
head='68ceb12d6a68aca25059b8d9681ad10b1869e3a2'
parent='https://github.com/vigneswaranmba20-afk/Triggle/pull/503'
items=json.loads((reader/'questions.json').read_text())
inv=json.loads(Path('development/g12/edition2025/inventory.json').read_text())['exercises']
books=[b for b in json.loads(Path('docs/reference-library/2025-user-textbook-manifest.json').read_text())['books'] if b['grade']==12]
results=json.loads((tests/'preview-results.json').read_text())
chapters=['Applications of Matrices and Determinants','Complex Numbers','Theory of Equations','Inverse Trigonometric Functions','Two-Dimensional Analytical Geometry II','Applications of Vector Algebra','Applications of Differential Calculus','Differentials and Partial Derivatives','Applications of Integration','Ordinary Differential Equations','Probability Distributions','Discrete Mathematics']
provisional=[91,112,55,81,95,102,125,94,75,107,86,75]
scores=[('Mathematical accuracy',9.5,'Symbolic exceptional cases, independent item checks and row replay. Proof coverage varies by prose claim.'),('Textbook coverage',10.0,'All 91 printed terminal items have source pages, both mediums and a final answer.'),('English educational quality',8.7,'Concise and expanded working, symbol guide and distractor checks. Explanatory depth varies.'),('Tamil educational quality',8.2,'Shared formulas and complete Tamil fields. Independent editorial reading remains open.'),('Mathematical typography',9.1,'KaTeX, augmented separators and focusable wide equations passed preview tests.'),('Mobile usability',9.0,'Narrow widths, landscape, language retention and bookmarks tested. Physical phone test remains.'),('Interactive learning',9.0,'Ten experiments and nine workshop scenes. Student comprehension has not been measured.'),('Accessibility',8.5,'Keyboard, reduced motion and automated WCAG scans. TalkBack and browser-menu zoom remain open.'),('Performance',8.3,'Local assets, offline caching and zero production bundle delta. Field performance is unknown.'),('Maintainability',8.7,'Edition data and exact calculations are separate. The workshop adapter depends on upstream text.')]

def run_git(*args):
    return subprocess.check_output(['git',*args],text=True).strip()
changes=run_git('diff','--name-status',base+'..'+head)
commits=run_git('log','--reverse','--format=%H %s',base+'..'+head)
(tests/'feature-commits.txt').write_text(commits+'\n')
(tests/'changed-files.tsv').write_text(changes+'\n')
(tests/'source-fingerprints.json').write_text(json.dumps(books,indent=2))
shutil.copyfile('development/g12/edition2025/inventory.json',tests/'exercise-inventory.json')
with (tests/'chapter1-ledger.csv').open('w',encoding='utf-8-sig',newline='') as f:
    w=csv.writer(f);w.writerow(['canonical ID','exercise','key','EN printed','TA printed','EN PDF','TA PDF','mediums','correct choices','editorial'])
    for q in items:
        en,ta=q['pages']['en'],q['pages']['ta']
        w.writerow([q['id'],q['exercise'],q['key'],en,ta,en+8,ta+8,'English and Tamil',' and '.join(map(str,q.get('correct',[]))),'independent human review open'])
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args):pass
srv=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(reader)))
threading.Thread(target=srv.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{srv.server_port}/'
images=[
 ('quick-en','en','g12-ch1-ex1.6-q3-iii',390,844),
 ('deep-ta','ta','g12-ch1-ex1.6-q3-iii',390,844),
 ('workshop-en','en','workshop/0',390,844),
 ('workshop-ta','ta','workshop/0',390,844),
 ('parameter-ta','ta','lab-8',390,844),
 ('mcq-desktop','en','g12-ch1-ex1.8-q22',1280,900),
 ('mcq-accepted','en','g12-ch1-ex1.8-q22',1280,900)]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
    for name,lang,route,width,height in images:
        context=browser.new_context(viewport={'width':width,'height':height},reduced_motion='reduce')
        page=context.new_page();page.goto(url+'#'+route)
        page.wait_for_function('(id)=>document.querySelector("main").dataset.route===id',arg=route)
        if lang=='ta':page.locator('#language').click()
        if name=='deep-ta':
            page.locator('details').evaluate('d=>{d.open=true;d.scrollIntoView({block:"start"})}')
        if name.startswith('workshop'):
            page.locator('[data-cell="1,0"]').click()
            page.locator('[data-action="cofactor-step"]').click()
            page.locator('[data-visual]').scroll_into_view_if_needed()
        if name=='parameter-ta':page.locator('#lab-case').select_option(index=1)
        if name=='mcq-accepted':
            page.locator('.options button').nth(1).click()
            assert page.locator('.good-text').inner_text()=='Correct.'
            page.locator('details').evaluate('d=>d.open=true')
            page.locator('.options').evaluate('e=>scrollTo(0,e.getBoundingClientRect().top+scrollY-12)')
        page.evaluate('document.fonts.ready')
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
        page.screenshot(path=shots/(name+'.png'));context.close()
    browser.close()
srv.shutdown();srv.server_close()

def table(heads,rows):
    cells=lambda tag,vals:''.join('<'+tag+'>'+escape(str(v))+'</'+tag+'>' for v in vals)
    return '<table><thead><tr>'+cells('th',heads)+'</tr></thead><tbody>'+''.join('<tr>'+cells('td',r)+'</tr>' for r in rows)+'</tbody></table>'
def p(t):return '<p>'+escape(t)+'</p>'
def h(t):return '<h2>'+escape(t)+'</h2>'
def photo(name,caption):
    data=b64encode((shots/(name+'.png')).read_bytes()).decode()
    return '<figure><img src="data:image/png;base64,'+data+'"><figcaption>'+escape(caption)+'</figcaption></figure>'
pages=[]
def sheet(k,title,subtitle,content):
    pages.append('<section class="page"><header>VER labs &nbsp; / &nbsp; SAMACHEER MATHS <span>29 NOVEMBER 2026</span></header><div class="k">'+escape(k.upper())+'</div><h1>'+escape(title)+'</h1><div class="sub">'+escape(subtitle)+'</div>'+content+'<footer>GRADE 12 FOUNDATION V1.1 <span>'+str(len(pages)+1).zfill(2)+'</span></footer></section>')

sheet('Engineering and curriculum report','Chapter 1 is built for review','Applications of Matrices and Determinants | Class 12 | Revised 2025 edition',
 '<div class="metrics"><b>91 / 91<small>Bilingual items</small></b><b>8 / 8<small>Exercises</small></b><b>25<small>MCQs</small></b></div>'+
 p('Every printed Chapter 1 exercise item has a stable ID, English and Tamil prompts, concise working, a deeper explanation and a final answer. The independent mathematical checks passed on the development branch. Two correct answers to Exercise 1.8 Q22 are now accepted.')+
 h('What changed')+table(['Measure','Reported V1.0','Verified V1.1'],[
 ['Chapter 1 coverage','51 items including 1.4–1.5','91 items including 1.6–1.8. Zero missing.'],['Available base','Named feature branch','38 integrated English items and 8 staged Cramer candidates on main.'],['Mathematical reliability','320 matrices and 240 Cramer systems','Both suites rerun. Added exact row certificates and symbolic rank cases.'],['Grade 12 census','765 main questions · 233 MCQs','784 main questions · 250 MCQs · 92 exercises.'],['Student experience','9.5 / 10 requested','8.9 / 10 evidence-based self-assessment.']])+
 h('Release decision')+p('Development review only. The product branch has no production merge, DNS update or deployment. A local package serves the reader on device loopback. Tamil editorial certification, physical Android observation and student learning trials remain open.')+
 '<p><a href="'+parent+'">Open draft pull request #503</a></p>')
enpg=['15–16','27','33','35–36','37','42','47','48–50']
tapg=['16–17','29','36','39','41','47','53','53–56']
sheet('Source audit','What counts as one item','Printed pages refer to Volume 1 in the corresponding language.',
 table(['Exercise','Main','Items','MCQs','EN / TA','EN page','TA page'],[[x['exercise'],x['main'],x['terminal'],x['mcq'],str(x['terminal'])+' / '+str(x['terminal']),enpg[i],tapg[i]] for i,x in enumerate(inv[:8])]+[['Total',63,91,25,'91 / 91','15–50','16–56']])+
 h('Reconciling 91, 93 and 95')+p('Of 63 numbered questions, 13 split into 41 separately labelled parts. The other 50 each contribute one item. Thus 41 + 50 = 91. The V1.0 cover gives 91 and its chapter table gives 93. Its 51 complete plus 40 pending agrees with 91. No historical item-level derivation for 93 was found.')+
 p('The legacy map splits three unlettered compound instructions further. It divides 1.1 Q4 and Q6 into two tasks each and 1.3 Q2 into three, giving 95 internal tasks. The reader keeps every requested calculation under its printed ID.')+
 h('Pages and provenance')+p('Add 8 to a Volume 1 printed page to obtain its PDF page. Exercise 1.6 is English PDF 50 and Tamil PDF 55. The English answer key is on printed pages 282–283 and the Tamil key on 310–311. The ZIP contains a 91-row item ledger with both printed and PDF references.')+
 p('The four original PDFs were checked against the existing SHA-256 manifest in Work. The recovery runner uses the edition index and recorded fingerprints. Private textbook PDFs were not transferred to the runner.'))
rows=[]
for i,n in enumerate(chapters,1):
    subset=[x for x in inv if x['exercise'].startswith(str(i)+'.')]
    rows.append([i,n,len(subset),sum(x['main'] for x in subset),sum(x['mcq'] for x in subset),provisional[i-1]])
sheet('Grade-wide inventory','Twelve chapters, two volumes','Numbered questions and MCQs were reconciled against printed exercise boundaries in both mediums.',
 table(['Ch.','Title','Ex.','Main','MCQ','Items*'],rows+[['','Total',92,784,250,1098]])+
 p('*Chapter 1 is reconciled at terminal-item level. The other chapters use a provisional bilingual label census. The 1,098 estimate corrects split roman labels, one duplicated English label, an algebraic f(x) and an alphabetic multipart question. Independent certification outside Chapter 1 remains open. V1.0 reported 1,091.')+
 table(['Book','PDF pages','SHA-256 fingerprint'],[[b['medium'].upper()+' '+str(b['volume']),b['pdfPages'],b['sha256'][:18]+'…'+b['sha256'][-12:]] for b in books]))
sheet('Mathematical reliability','What was proved and checked','The authoring engine uses exact fractions. The reference checks use SymPy and independent calculations.',
 table(['Evidence','Result and scope'],[
 ['91 items','46 older or staged items, 12 fixed systems, 8 parameter outcomes and 25 MCQs. The independent check binds a mathematical answer, identity, invariant or option to each item.'],
 ['Displayed steps','89 rendered Gaussian operations and their printed matrices decoded and independently replayed.'],
 ['Generated cases','The checker reproduced 923 intermediate transformations across 12 textbook systems and 164 seeded or adversarial matrices.'],
 ['Mutation rejection','Rejected zero scaling, sign reversal, an incorrect intermediate matrix and an incorrect pivot.'],
 ['Original suites','320 seeded matrices including 86 singular matrices. 240 Cramer systems. Cross-checked the eight Exercise 1.4 systems and five 1.5 systems.'],
 ['Parameter branches','Determinant polynomials, nonzero minors, exceptional ranks, free-variable substitution and null spaces cover entire parameter ranges.']])+
 h('Why Q22 has two correct options')+p('For the homogeneous system, a nonzero solution exists exactly when det A = sin² θ − cos² θ = −cos(2θ) is zero. On 0 ≤ θ ≤ π, the solutions are π/4 and 3π/4. Both language keys print only option 4. The reader accepts options 2 and 4. All other MCQ choices agree with the printed keys.')+
 h('Other editorial notes')+p('Exercise 1.7 Q2(i) contrasts the English “unique solution” with Tamil wording for “trivial solution.” The zero vector always solves the homogeneous system. λ ≠ 8 makes it the only solution. Exercise 1.6 Q3 consistently uses μ from its equations. MCQ 1 takes the identity-in-A interpretation. MCQ 19 requires positive x,y and a nonzero coefficient determinant.'))
sheet('Bilingual experience and mobile QA','What a student can do','Switch language on the same question, open a detailed explanation and revisit an experiment offline.',
 table(['Dimension','Evidence from the Work run'],[
 ['Bilingual content','91 dual-language prompts, solutions and answers. 1,192 aligned blocks, including 100 choices and shared formula-only blocks. Some source prompts are condensed.'],
 ['Concepts','Ten foundational experiments, including a 19-entry symbol guide, plus all nine original workshop scenes adapted for Tamil.'],
 ['Navigation and typography','All 182 language/question routes rendered. Tested 320, 360, 390, 412, 768 and 1280 px and 844 × 390 landscape. Long equations have a focusable scroll region.'],
 ['Interactions','Checked touch, keyboard, saved location, red errors, repeat correct-answer effects, proof dialogs, reduced motion, 200% text scaling and measured 2× visual-viewport zoom.'],
 ['Accessibility and cache','18 axe-core WCAG A/AA scans had zero violations. Two service-worker revisions preserved the unrelated cache, language and expanded explanation. Offline reload passed.'],
 ['Performance','Preview 1,214,109 bytes including its worker. Per-file gzip estimate 490,856 bytes. Five concurrent-QA loopback loads took 636, 26,175, 745, 381 and 499 ms. Median 636 ms. Field timing is unknown.'],
 ['Independent translation','22 passages were back-translated locally with Helsinki-NLP’s Dravidian-to-English model. It mistranslated rank and adjoint terminology and lost the Q22 argument. The probe could not certify Tamil meaning.']])+
 p('Physical Android installation, TalkBack and full browser-menu zoom remain unverified. The Work host denied full Chrome’s profile socket. The measurements above distinguish visual zoom and text scaling from that menu path. No independent teacher approval was obtained.'))
sheet('Visual evidence 01','One question, two mediums','Exercise 1.6 Q3(iii) · freshly captured 390 × 844 phone views from the review build.',
 '<div class="phones">'+photo('quick-en','English · Quick Solution')+photo('deep-ta','Tamil · Understand Deeply')+'</div>'+
 p('The last row contains (λ − 5)z = μ − 9. When λ = 5 and μ = 9, it adds no condition. The first two equations are independent, leaving a free variable. Switching language preserves the question and the open explanation.'))
sheet('Visual evidence 02','Explore a cofactor','The original workshop exposes the same matrix operation and interactive controls in both mediums.',
 '<div class="phones">'+photo('workshop-en','English · Cofactor selection')+photo('workshop-ta','Tamil · Cofactor selection')+'</div>'+
 p('The student chooses an entry, finds its minor and applies its cofactor sign. The extended activity transposes the cofactor matrix to form the adjoint. The original PNGs and a separate Tamil parameter-lab capture are in the companion ZIP.'))
sheet('Visual evidence 03','The added answer in use','English desktop, 1280 × 900. The screenshot shows a correct response to choice 2.',
 '<div class="desk">'+photo('mcq-accepted','Exercise 1.8 Q22 · Both correct choices are named in the final answer.')+'</div>'+
 table(['Choice','Angle','Determinant'],[[1,'2π/3','1/2'],[2,'3π/4','0'],[3,'5π/6','−1/2'],[4,'π/4','0']])+
 p('The expanded explanation shows how dividing by sin θ + cos θ would discard one solution.'))
sheet('Independent self-audit','How the experience scored','Equal-weight assessment of ten dimensions. The score describes this review build, without student-trial or teacher certification.',
 table(['Dimension','/10','Evidence or present limit'],[[a,format(b,'.1f'),c] for a,b,c in scores])+
 h('Seven perspectives')+p('A beginner has a symbol guide and separate solution depths. A Tamil-medium learner gets the same formulas with Tamil explanations. A teacher can inspect the two source ambiguities. A researcher can replay each displayed Gaussian step. An engineer can build the edition separately. An accessibility reviewer can reproduce the touch and keyboard checks. A reliability reviewer can test cache upgrades and higher-grade route protection.')+
 p('The equal-weight mean is 8.90/10. The requested 9.5/10 student-experience target remains unverified.'))
def status_of(rev,suite):
    f=tests/(rev+'-'+suite+'.status')
    return ('Pass' if f.read_text().strip()=='0' else 'Failed') if f.is_file() else 'Unavailable'
observed='On the original Work host, npm test, the curriculum bulk suite, standard solutions, KaTeX and the 41-chapter validator passed. All 83 public browser commands were attempted. At least 81 passed, including timed-out suites that passed unchanged on retry. The long Grade 9 notation sweep timed out. Grade 10 Exercise 3.13 Q3 overflowed by 5 px at 320 px without keyboard focus; the same assertion failed on the original main. The separate complete Grade 9 typography sweep passed 757 items in both languages at four widths.'
sheet('Engineering gates','QA disposition','The table records independent comparison runs on the original main and the exact product commit.',
 p('Product CI ran all 83 public browser commands successfully across four shards (19, 21, 22 and 21). The overall quality gate passed. Publishing was skipped. The original Work browser observation below remains device-specific.')+'<p><a href="https://github.com/vigneswaranmba20-afk/Triggle/actions/runs/46266987362">Product regression run 46266987362</a></p>'+p(observed)+table(['Hosted rerun','Original main','Feature'],[['Grade 9 long notation sweep',status_of('base','test_g9_clear_math_browser'),status_of('feature','test_g9_clear_math_browser')],['Grade 10 Exercises 3.13–3.14',status_of('base','test_g10_ch3_ex313_to_314_browser'),status_of('feature','test_g10_ch3_ex313_to_314_browser')]])+
 h('Fresh preview checks')+table(['Suite','Status','Suite','Status'],[[results[j]['name'],'Pass' if results[j]['exit']==0 else 'Failed',results[j+1]['name'] if j+1<len(results) else '',('Pass' if results[j+1]['exit']==0 else 'Failed') if j+1<len(results) else ''] for j in range(0,len(results),2)])+
 p('Original Work Lighthouse 12.8.2 SEO scores were 100/100 for both local public homepages. The repository SEO suite checked 40 sitemap entries, canonical and hreflang behavior, the two active grades, 17 public chapters and Grade 11/12 redirects. Read-only requests to the live robots and sitemap returned HTTP 403 from Work. No production write was made.')+
 p('The Work environment disconnected during final packaging. This report and its screenshot originals were rebuilt from the committed feature in a separate review runner. The source hash checks, full-grade provisional census and translation probe above are recorded Work observations. Fresh runner logs and comparison statuses are in the ZIP.'))
sheet('Handoff','Reproduce the review','Product branch feat/g12-foundation-v1-1. Draft PR #503 remains unmerged.',
 p('The V1.0 feature ref was unavailable. Work began from main at '+base+'. The development branch preserved the 38 integrated English items and eight staged Cramer candidates, then supplied the missing content and Tamil paths.')+
 h('Product revisions')+'<pre>'+escape('\n'.join(c.split()[0] for c in commits.splitlines()))+'</pre>'+
 h('Commands from the repository root')+'<pre>'+escape('npm ci\npython3 development/g12/build.py /tmp/g12\npython3 development/g12/audit_sources.py /private/book-directory\npython3 development/g12/test_math.py\npython3 development/g12/test_browser.py /tmp/g12 /tmp/g12-shots\npython3 development/g12/test_workshop.py /tmp/g12 /tmp/g12-shots\npython3 development/g12/test_cache.py /tmp/g12\npython3 development/g12/test_accessibility.py /tmp/g12 /path/to/axe.min.js\nnode site/tools/test_g12_matrix_concepts_browser.cjs\nnode site/tools/test_g12_matrix_math.cjs\nnode site/tools/bulk/test_trace_cramer.cjs\nnpm run validate && npm run test:curriculum-bulk && npm test\nnpm run test:browser')+'</pre>'+
 p('The ZIP includes the complete changed-file inventory, 92 exercise anchors, the Chapter 1 ledger, screenshots and test commands and outputs. To open on Android, extract the ZIP and run python start_preview.py inside its folder in Termux. Open the loopback address printed in the terminal.')+
 h('Next assignment')+p('Grade 12 Complex Numbers V1.2. Its nine exercises contain 74 numbered questions and 25 MCQs. Verify the printed subparts and both-medium terminology before expanding the reader. Chapter 1 public release requires a separate approval.')+'<p><a href="'+parent+'">View the product pull request</a></p>')

css="""@page{size:A4;margin:0}*{box-sizing:border-box}body{margin:0;color:#1b3046;font:10pt/1.42 Arial,sans-serif} .page{width:210mm;height:297mm;padding:13mm 15mm 17mm;position:relative;break-after:page;border-top:4px solid #19374d}.page:last-child{break-after:auto}header,footer{font:bold 8pt Arial;color:#546776;letter-spacing:.7px}header span,footer span{float:right}footer{position:absolute;bottom:9mm;left:15mm;right:15mm;border-top:1px solid #d2dce4;padding-top:2.5mm}.k{font:bold 8pt Arial;color:#217365;letter-spacing:1.1px;margin:10mm 0 2mm}h1{font-size:25pt;margin:0;color:#1b3046;line-height:1.1}h2{font-size:12pt;color:#225c78;margin:5mm 0 1.7mm}.sub{font-size:10pt;color:#52677a;margin:3mm 0 6mm}p{margin:0 0 3mm}table{border-collapse:collapse;width:100%;font-size:8.8pt;line-height:1.34;margin:3mm 0 4mm}th{background:#1b354b;color:#fff;text-align:left}td,th{padding:2.15mm;vertical-align:top}tr:nth-child(even){background:#edf3f6}tbody{border-bottom:1px solid #bdccd4}.metrics{display:flex;gap:2.5mm;margin:2mm 0 6mm}.metrics b{flex:1;background:#e6f1ee;padding:4mm;font-size:24pt;border-radius:3mm}.metrics small{display:block;color:#455c69;font-size:9pt}.phones{display:flex;gap:6mm}.phones figure{width:50%;min-width:0}.phones img{width:100%;height:155mm;object-fit:contain;background:#f0f3f5}.desk img{width:100%;height:116mm;object-fit:contain;background:#f0f3f5}figure{margin:2mm 0 4mm}figcaption{font-weight:bold;font-size:9pt;color:#245771;margin-top:2mm}pre{font:8.6pt/1.55 monospace;background:#eef3f6;padding:3mm;white-space:pre-wrap;overflow-wrap:anywhere}a{color:#195a7c}"""
html='<!DOCTYPE html><html lang="en"><meta charset="utf-8"><title>TRIGGLE — Grade 12 Foundation V1.1</title><style>'+css+'</style><body>'+''.join(pages)+'</body></html>'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
    page=browser.new_page();page.set_content(html,wait_until='load')
    # Tighten only crowded pages, then verify the last content element clears its footer.
    for section in page.locator('.page').all():
        section.evaluate("""e=>{const f=e.querySelector('footer');for(let n=0;n<6 && f.previousElementSibling.getBoundingClientRect().bottom>f.getBoundingClientRect().top-4;n++){e.style.lineHeight=String(1.40-.035*n);for(const td of e.querySelectorAll('td,th'))td.style.padding=(2.05-.2*n)+'mm';e.querySelector('.k').style.marginTop=(9-n)+'mm';for(const p of e.querySelectorAll('p'))p.style.marginBottom=(2.9-.2*n)+'mm';}}""")
        assert section.evaluate("e=>{const f=e.querySelector('footer');return f.previousElementSibling.getBoundingClientRect().bottom<=f.getBoundingClientRect().top+1}"),section.locator('h1').inner_text()
    pdf=out/'TRIGGLE_G12_FOUNDATION_V1_1_REPORT.pdf'
    page.pdf(path=pdf,prefer_css_page_size=True,print_background=True)
    browser.close()
doc=PdfReader(pdf)
assert len(doc.pages)==len(pages) and 'Reproduce the review' in doc.pages[-1].extract_text()
launcher='''from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
if __name__=="__main__":
    folder=Path(__file__).resolve().parent/"reader"
    with ThreadingHTTPServer(("127.0.0.1",8012),partial(SimpleHTTPRequestHandler,directory=str(folder))) as srv:
        print("Open http://127.0.0.1:8012/ on this device. Ctrl+C to stop.",flush=True)
        try:srv.serve_forever()
        except KeyboardInterrupt:pass
'''
with zipfile.ZipFile(out/'TRIGGLE_G12_V1_1_PREVIEW.zip','w',compression=zipfile.ZIP_DEFLATED) as z:
    z.writestr('start_preview.py',launcher)
    z.writestr('README.txt','Samacheer Maths | VER labs | Grade 12 Chapter 1\nExtract this folder. Run python start_preview.py, then visit http://127.0.0.1:8012 on the same device.\nThe server binds to loopback. The package includes seven curated screenshot originals in screenshots/, test data and a 91-row ledger in tests/.\nDraft PR '+parent+'\nProduct commit '+head+'\n')
    for folder in [reader,tests]:
        for file in sorted(folder.rglob('*')):
            if file.is_file() and not file.name.startswith('.'):z.write(file,file.relative_to(out))
    for name,*rest in images:z.write(shots/(name+'.png'),'screenshots/'+name+'.png')
assert len(items)==91
print('Verified',len(pages),'PDF pages, 91 items and seven curated screenshots.')
