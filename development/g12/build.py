"""Build the isolated Grade 12 reviewer reader. Usage: python3 development/g12/build.py OUT."""
import argparse
import hashlib
import json
import re
from pathlib import Path
import shutil
import sys

HERE=Path(__file__).resolve().parent
REPO=HERE.parents[1]
sys.path.insert(0,str(REPO/'site/tools/bulk'))
from edition2025 import legacy, systems, mcq, ch1_examples, ch2_examples, ch2_ex2_1_to_2_4, ch2_ex2_5_to_2_7, ch2_ex2_8_to_2_9, ch3_examples, ch3_ex3_1, ch3_ex3_2, ch3_ex3_3, ch3_ex3_4, ch3_ex3_5, ch3_ex3_6, ch3_ex3_7, ch4_examples, ch4_ex4_1, ch4_ex4_2, ch4_ex4_3, ch4_ex4_4, ch4_ex4_5, ch4_ex4_6, ch5_ex5_1, ch5_ex5_2, ch5_ex5_3, ch5_ex5_4, ch5_ex5_5, ch5_ex5_6, ch6_ex6_1, ch6_ex6_2, ch6_ex6_3, ch6_ex6_4, ch6_ex6_5, ch6_ex6_6, ch6_ex6_7, ch6_ex6_8, ch6_ex6_9, ch6_ex6_10, ch7_ex7_1, ch7_ex7_2, ch7_ex7_3, ch7_ex7_4, ch7_ex7_5, ch7_ex7_6, ch7_ex7_7, ch7_ex7_8, ch7_ex7_9, ch7_ex7_10, ch8_ex8_1, ch8_ex8_2, ch8_ex8_3, ch8_ex8_4, ch8_ex8_5, ch8_ex8_6, ch8_ex8_7, ch8_ex8_8, ch9_ex9_1, ch9_ex9_2, ch9_ex9_3, ch9_ex9_4, ch9_ex9_5, ch9_ex9_6, ch9_ex9_7, ch9_ex9_8, ch9_ex9_9, ch9_ex9_10, ch10_ex10_1, ch10_ex10_2, ch10_ex10_3, ch10_ex10_4, ch10_ex10_5, ch10_ex10_6, ch10_ex10_7, ch10_ex10_8, ch10_ex10_9, ch11_ex11_1, ch11_ex11_2, ch11_ex11_3, ch11_ex11_4, ch11_ex11_5, ch11_ex11_6, ch12_ex12_1, ch12_ex12_2, ch12_ex12_3

from edition2025 import (
    ch5_examples, ch6_examples, ch7_examples, ch8_examples,
    ch9_examples, ch10_examples, ch11_examples, ch12_examples,
)

def content():
    ch1=list(legacy.records(REPO))+systems.records()+mcq.records()+ch1_examples.records()
    for r in ch1:
        r.setdefault('chapter',1)
    ch2=ch2_examples.records()+ch2_ex2_1_to_2_4.records()+ch2_ex2_5_to_2_7.records()+ch2_ex2_8_to_2_9.records()
    ch3 = ch3_examples.records() + ch3_ex3_1.records() + ch3_ex3_2.records() + ch3_ex3_3.records() + ch3_ex3_4.records()
    ch3 += ch3_ex3_5.records() + ch3_ex3_6.records() + ch3_ex3_7.records()
    ch4 = ch4_examples.records() + ch4_ex4_1.records() + ch4_ex4_2.records() + ch4_ex4_3.records() + ch4_ex4_4.records() + ch4_ex4_5.records() + ch4_ex4_6.records()
    ch5 = ch5_ex5_1.records() + ch5_ex5_2.records() + ch5_ex5_3.records() + ch5_ex5_4.records() + ch5_ex5_5.records() + ch5_ex5_6.records()
    ch6 = ch6_ex6_1.records() + ch6_ex6_2.records() + ch6_ex6_3.records() + ch6_ex6_4.records() + ch6_ex6_5.records() + ch6_ex6_6.records() + ch6_ex6_7.records() + ch6_ex6_8.records() + ch6_ex6_9.records() + ch6_ex6_10.records()
    rows = ch1 + ch2 + ch3 + ch4 + ch5 + ch6 + ch7_ex7_1.records() + ch7_ex7_2.records() + ch7_ex7_3.records() + ch7_ex7_4.records() + ch7_ex7_5.records() + ch7_ex7_6.records() + ch7_ex7_7.records() + ch7_ex7_8.records() + ch7_ex7_9.records() + ch7_ex7_10.records() + ch8_ex8_1.records() + ch8_ex8_2.records() + ch8_ex8_3.records() + ch8_ex8_4.records() + ch8_ex8_5.records() + ch8_ex8_6.records() + ch8_ex8_7.records() + ch8_ex8_8.records() + ch9_ex9_1.records() + ch9_ex9_2.records() + ch9_ex9_3.records() + ch9_ex9_4.records() + ch9_ex9_5.records() + ch9_ex9_6.records() + ch9_ex9_7.records() + ch9_ex9_8.records() + ch9_ex9_9.records() + ch9_ex9_10.records() + ch10_ex10_1.records() + ch10_ex10_2.records() + ch10_ex10_3.records() + ch10_ex10_4.records() + ch10_ex10_5.records() + ch10_ex10_6.records() + ch10_ex10_7.records() + ch10_ex10_8.records() + ch10_ex10_9.records() + ch11_ex11_1.records() + ch11_ex11_2.records() + ch11_ex11_3.records() + ch11_ex11_4.records() + ch11_ex11_5.records() + ch11_ex11_6.records() + ch12_ex12_1.records() + ch12_ex12_2.records() + ch12_ex12_3.records()
    for module in (ch5_examples, ch6_examples, ch7_examples, ch8_examples,
                   ch9_examples, ch10_examples, ch11_examples, ch12_examples):
        rows.extend(module.records())
    assert len({r['id'] for r in rows})==len(rows)
    return rows

def production_release_enabled(name, config=HERE/'production.env'):
    key = name + '='
    values = [line[len(key):].strip() for line in config.read_text().splitlines() if line.startswith(key)]
    if len(values) != 1 or values[0] not in {'HOLD', 'RELEASED'}:
        raise ValueError(f'Set {name} to HOLD or RELEASED in production.env')
    return values[0] == 'RELEASED'


def build(out, *, infinity_review=False, prism_fusion_review=False, socrates=False, independent_practice=False, gate=False,
          gold_chapters=False, chapter_two_videos=False):
    out=out.resolve()
    if REPO==out or REPO in out.parents:
        raise ValueError("Use a separate build directory outside the checkout")
    out.mkdir(parents=True,exist_ok=True)
    if any(out.iterdir()) and not (out/'.g12-preview').is_file():
        raise ValueError("Choose an empty directory for the first build")
    (out/'.g12-preview').touch()
    fusion_marker = out / '.prism-fusion-review'
    has_socrates = (out / '.socrates-review').exists() or (
        fusion_marker.exists() and fusion_marker.read_text().strip() == 'socrates')
    if has_socrates and not socrates:
        raise ValueError('Use a separate output directory for builds without the Socrates pilot')
    if socrates and fusion_marker.exists() and not has_socrates:
        raise ValueError('Use a separate output directory for the Socrates pilot')
    if fusion_marker.exists() and not (prism_fusion_review or socrates):
        raise ValueError('Use a separate output directory for the standard Grade 12 build')
    review_marker = out / '.infinity-review'
    if review_marker.exists() and not (infinity_review or prism_fusion_review or socrates):
        raise ValueError('Use a separate output directory for the standard Grade 12 build')
    # A reused output must not carry retired Chapter 2 clips into either
    # reader tree. Original source videos and archives remain untouched.
    from discovery import remove_retired_chapter_two_media
    remove_retired_chapter_two_media(out)
    for p in (HERE/'web').iterdir():
        if not chapter_two_videos and p.name.startswith('eureka-'):
            (out/p.name).unlink(missing_ok=True)
            continue
        shutil.copyfile(p,out/p.name)
    if not chapter_two_videos:
        # Keep the source player and metadata intact, but ship neither to the reader.
        reader = out/'reader.js'
        script = reader.read_text()
        start = script.index('function eurekaLessons()')
        script = script[:start] + script[script.index('function chapterView(ch)', start):]
        script = script.replace("  if(ch===2)root.querySelector('.chapter-block').append(eurekaLessons());\n", '')
        script = script.replace("  root.querySelector('.eureka-lessons')?.disposeEureka();\n", '')
        if 'eurekaLessons' in script or 'disposeEureka' in script:
            raise ValueError('Unexpected Chapter 2 player dependency')
        reader.write_text(script)
    shutil.copyfile(REPO/'site/assets/media-language-policy.js', out/'media-language-policy.js')
    for name in ("echo-index.js", "textbook-references.js", "echo.css"):
        shutil.copyfile(REPO/"site/exam-papers"/name, out/name)
    rows=content()
    from edition2025.guru import methods, alternative_plans, extra_steps
    from edition2025.ch1_equations import prepare_reader
    from edition2025.ch1_review import align_work
    from edition2025.ch2_exam_revision import attach_revision
    from edition2025.rasipuram import attach
    attach(rows)
    attach_revision(rows)
    from edition2025 import gold_exam
    gold_exam.attach(rows)
    from gold import diagrams
    diagrams.attach(rows, out)
    prepare_reader(rows)
    walkthroughs = methods()
    derivations = extra_steps()
    chapter_one = json.loads((HERE/"edition2025/ch1_detail.json").read_text())
    for row in rows:
        if row["id"] in chapter_one:
            row["detailedSteps"] = chapter_one.pop(row["id"])
        if row["id"] in derivations:
            row["derivations"] = derivations.pop(row["id"])
        if row["id"] in walkthroughs:
            row["walkthroughs"] = walkthroughs.pop(row["id"])
            if len(row["walkthroughs"]) == 2:
                row["alternativePlan"] = alternative_plans[row["id"]]
        if row['chapter'] == 1 and row['id'].startswith('g12-ch1-'):
            align_work(row)
    if chapter_one or derivations or walkthroughs:
        raise ValueError(f"Missing GURU routes: {list(chapter_one | derivations | walkthroughs)}")
    from edition2025 import rajeswaran
    rajeswaran.attach(rows)
    from edition2025 import record321
    record321.attach(rows)
    from difficulty import textbook_difficulty
    difficulty, _ = textbook_difficulty(rows)
    for row in rows:
        if row["id"] in difficulty:
            row["difficulty"] = difficulty[row["id"]]
    if infinity_review or prism_fusion_review or socrates:
        from infinity import build_review
        review_marker.touch()
        build_review(out, rows)
    if prism_fusion_review or socrates:
        fusion_marker.write_text('socrates\n' if socrates else '', encoding='utf-8')
        names = ('lessons.js', 'media.js')
        for asset in (HERE/'prism_fusion').iterdir():
            if asset.suffix in {'.js', '.svg'}:
                shutil.copyfile(asset, out/('prism-fusion-' + asset.name))
        entry = out/'index.html'
        html = entry.read_text(encoding='utf-8')
        scripts = ''.join(f'<script src="prism-fusion-{name}"></script>' for name in names)
        entry.write_text(html.replace('<script src="reader.js">', scripts + '<script src="reader.js">', 1), encoding='utf-8')
    if socrates:
        names = ('complex.js', 'roots.js', 'reader.js')
        for name in (*names, 'reader.css'):
            shutil.copyfile(HERE/'socrates'/name, out/('socrates-' + name))
        entry = out/'index.html'
        html = entry.read_text(encoding='utf-8')
        scripts = ''.join(f'<script src="socrates-{name}"></script>' for name in names)
        html = html.replace('</head>', '<link rel="stylesheet" href="socrates-reader.css"></head>', 1)
        entry.write_text(html.replace('<script src="reader.js">', scripts + '<script src="reader.js">', 1), encoding='utf-8')
    if independent_practice:
        name = 'independent-practice.js'
        shutil.copyfile(HERE/'independent-practice/pairs.js', out/name)
        entry = out/'index.html'
        html = entry.read_text(encoding='utf-8')
        entry.write_text(html.replace('<script src="reader.js">',
                                      f'<script src="{name}"></script><script src="reader.js">', 1), encoding='utf-8')
    else:
        (out/'independent-practice.js').unlink(missing_ok=True)
    site=REPO/'site'; assets=site/'assets'
    # The revision catalogue follows the Fusion journey. The standalone
    # Infinity review has a different order for the complex-number lessons.
    if prism_fusion_review or socrates:
        revision = out / 'revision'
        shutil.copytree(HERE / 'revision', revision, dirs_exist_ok=True)
        for name in ['revision.css', 'index.html', 'revision.js', 'notebook.js', 'explore.mjs', 'flow.js']:
            source = site / 'revision' / name
            text = source.read_text(encoding='utf-8').replace('../assets/vendor/katex/', '../vendor/katex/').replace('../assets/vendor/noto-sans-tamil/', '../')
            text = text.replace('../assets/ver-glyph.js', '../ver-glyph.js').replace('../assets/socrates-study.css', '../socrates-study.css').replace('../icons/icon-192-v2.png', '../icon-192.png')
            (revision / name).write_text(text, encoding='utf-8')
        for name in ['socrates-study.css', 'socrates-study.js']:
            shutil.copyfile(assets / name, out / name)
        entry = out / 'index.html'
        html = entry.read_text(encoding='utf-8').replace('</head>', '<link rel="stylesheet" href="socrates-study.css"></head>')
        entry.write_text(html.replace('<script src="reader.js">','<script src="revision/flow.js"></script><script src="socrates-study.js"></script><script src="reader.js">'), encoding='utf-8')
    (out/'vendor/katex/fonts').mkdir(parents=True,exist_ok=True)
    for name in ['katex.min.css','katex.min.js','LICENSE']:
        shutil.copyfile(assets/'vendor/katex'/name,out/'vendor/katex'/name)
    for p in (assets/'vendor/katex/fonts').glob('*.woff2'):
        shutil.copyfile(p,out/'vendor/katex/fonts'/p.name)
    for name in ['jade.css','jade.js','ver-glyph.js','matrix-core.js','matrix-concepts.js','matrix-concepts.css','g12-question-header.js','g12-question-header.css']:
        shutil.copyfile(assets/name,out/name)
    for size in [192,512]:
        shutil.copyfile(site/f'icons/icon-{size}-v2.png',out/f'icon-{size}.png')
    shutil.copyfile(assets/'vendor/noto-sans-tamil/tamil.woff2',out/'tamil.woff2')
    shutil.copyfile(assets/'vendor/noto-sans-tamil/OFL.txt',out/'Tamil-font-license.txt')
    shutil.copyfile(HERE/'edition2025/glossary.json',out/'glossary.json')
    shutil.copyfile(HERE/'edition2025/ch2_glossary.json',out/'ch2_glossary.json')
    # Reused reader outputs must not republish the retired paper archive.
    for tree in (out, out/'teacher'):
        if (tree/'exam-papers').is_dir():
            shutil.rmtree(tree/'exam-papers')
        for filename in ('exam-questions.js', 'exam-questions.css'):
            (tree/filename).unlink(missing_ok=True)
    # Apply the approved bilingual revision before the standard release checks.
    from edition2025 import record321_dec25, guru_dec27
    chapter_two = record321_dec25.attach(rows, out)
    guru_dec27.attach(chapter_two)
    (out/'questions.json').write_text(json.dumps(rows,ensure_ascii=False,separators=(',',':')))
    entry = out/'index.html'
    html = entry.read_text()
    if '<script src="ver-glyph.js">' not in html:
        html = html.replace('<script src="reader.js">', '<script src="ver-glyph.js"></script><script src="reader.js">')
    entry.write_text(html.replace('</head>', '<link rel="stylesheet" href="jade.css"></head>')
                     .replace('<script src="reader.js">', '<script src="jade.js"></script><script src="reader.js">'))
    if gate:
        from review_gate import partition
        partition(out, rows, gold_chapters=gold_chapters, chapter_two_videos=chapter_two_videos)
    # Use one compiler for the full local QA reader and the protected copy.
    # Never attach unapproved material to the student or Gold restore trees.
    from edition2025.guru_equations import teacher_notes
    full = out/'teacher' if gate else out
    full_rows = json.loads((full/'questions.json').read_text())
    teacher_notes(full_rows)
    from edition2025 import guru_ch3
    guru_ch3.attach(full_rows)
    guru_ch3.label_axes(full)
    (full/'questions.json').write_text(json.dumps(full_rows, ensure_ascii=False, separators=(',', ':')))
    shutil.copyfile(HERE/'edition2025/equations.js', full/'equations.js')
    page = full/'index.html'
    page.write_text(page.read_text().replace('</head>', '<script src="equations.js"></script></head>'))
    client = (site/'tools/fresh_client.js').read_text()
    for name, script in [('reader.js', './sw.js'), ('revision/revision.js', '../sw.js')]:
        bundle = out/name
        if bundle.is_file():
            with bundle.open('a', encoding='utf-8') as stream:
                stream.write("\n" + client.replace("/* FRESH_SCRIPT */ ''", repr(script)))
    files=sorted(p for p in out.rglob('*') if p.is_file() and not p.name.startswith('.') and p.name!='sw.js')
    precache_files=[p for p in files if p.suffix.lower() not in ('.pdf', '.mp4') and out/'teacher' not in p.parents]
    digest=hashlib.sha256()
    for p in files:
        digest.update(str(p.relative_to(out)).encode()+b'\0'+p.read_bytes())
    template=(HERE/'service-worker.template').read_text()
    template=template.replace('/* FRESH_WORKER */', (site/'tools/fresh_worker.js').read_text())
    digest.update(template.encode())
    revision=digest.hexdigest()[:16]
    # A refreshed document must never load the previous worker's unversioned assets.
    entry=out/'index.html'
    html=entry.read_text(encoding='utf-8').replace('<html lang="en">',f'<html lang="en" data-release="{revision}">',1)
    html=re.sub(r'((?:src|href)=")([^"#?]+\.(?:css|js|png|webmanifest))"',lambda m: f'{m[1]}{m[2]}?v={revision}"',html)
    entry.write_text(html,encoding='utf-8')
    sheet = out/'revision/index.html'
    if sheet.is_file():
        sheet.write_text(sheet.read_text().replace('<html lang="en">', f'<html lang="en" data-release="{revision}">', 1))
    hashes = {'./' + p.relative_to(out).as_posix().removesuffix('index.html'):
              hashlib.sha256(p.read_bytes()).hexdigest() for p in precache_files}
    sw=template.replace('__REV__',revision).replace('__FILES__',json.dumps(hashes))
    (out/'sw.js').write_text(sw)
    return sum(p.stat().st_size for p in files)
if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output',type=Path)
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument('--infinity-review', action='store_true', help='Include Project Infinity in an isolated review build')
    mode.add_argument('--prism-fusion-review', action='store_true', help='Include the Chapters 2–3 Fusion review')
    mode.add_argument('--socrates-review', action='store_true', help='Include the two Socrates pilot lessons for review')
    mode.add_argument('--curriculum-check', action='store_true', help='All authored routes for isolated local tests only')
    mode.add_argument('--production', action='store_true', help='Use the versioned Grade 12 content release setting')
    args = parser.parse_args()
    production_flags = args.production or args.curriculum_check
    include_infinity = production_release_enabled('G12_INFINITY_RELEASE') if production_flags else args.infinity_review
    include_fusion = production_release_enabled('G12_PRISM_FUSION_RELEASE') if production_flags else args.prism_fusion_review
    include_socrates = production_release_enabled('G12_SOCRATES_RELEASE') if production_flags else args.socrates_review
    include_practice = production_release_enabled('G12_INDEPENDENT_PRACTICE_RELEASE') if production_flags else args.socrates_review
    if args.production and include_fusion and not include_infinity:
        parser.error('PRISM Fusion requires the INFINITY chapter reader in production')
    if args.production and include_socrates and not include_fusion:
        parser.error('Socrates requires the PRISM Fusion chapter reader in production')
    size = build(args.output, infinity_review=include_infinity, prism_fusion_review=include_fusion,
                 socrates=include_socrates, independent_practice=include_practice, gate=args.production,
                 gold_chapters=args.production and production_release_enabled('G12_GOLD_CHAPTERS_RELEASE'),
                 chapter_two_videos=args.production and production_release_enabled('G12_CH2_VIDEOS_RELEASE'))
    print(f"Built Grade 12 reader; {size:,} bytes before service worker.")
