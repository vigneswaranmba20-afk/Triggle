"""Partition the production reader before generating any offline manifest."""
from pathlib import Path
import hashlib
import json
import re
import shutil
import subprocess

HERE = Path(__file__).parent
REGISTRY = HERE / 'review_registry.json'


def encode(value):
    return json.dumps(value, ensure_ascii=False, separators=(',', ':'), sort_keys=True)


def version(row, solution):
    # Hash authored material in both languages, never layout, route or difficulty.
    content = {k: v for k, v in row.items() if k not in
               ('difficulty', 'pages', 'volume', 'pdfOffset', 'chapter', 'exercise', 'key')}
    return hashlib.sha256(encode([content, solution]).encode()).hexdigest()


def load_data(out):
    source = (out / 'socrates-ch6-data.js').read_text()
    return json.loads(source.removeprefix('window.SocratesGrade12 = ').strip().removesuffix(';'))


def snapshot(out, chapter):
    solutions = load_data(out)
    return {q['id']: version(q, solutions.get(q['id']))
            for q in json.loads((out / 'questions.json').read_text()) if q['chapter'] == chapter}


def partition(out, rows, *, gold_chapters=False, chapter_two_videos=False):
    registry = json.loads(REGISTRY.read_text())
    public = [int(n) for n, entry in registry['chapters'].items()
              if entry['accessStatus'] == 'public' and entry['reviewStatus'] == 'reviewed'
              and entry['reviewedByRole'] == 'teacher']
    for n in public:
        current = snapshot(out, n)
        approved = registry['chapters'][str(n)]['reviewedContentVersion']
        if not current or current != approved:
            changed = sorted(k for k in current.keys() | approved.keys() if current.get(k) != approved.get(k))
            raise ValueError(f'Teacher re-review required for chapter {n}: {changed}')
    solutions = load_data(out)
    pairs = json.loads(subprocess.check_output([
        'node', '-e', 'global.window={};require(process.argv[1]);process.stdout.write(JSON.stringify(window.SocratesGrade12Practice||{}))',
        str(out / 'independent-practice.js')]))
    from gold.release import CHAPTERS, authorize, install, textbook_holds
    # Keep validating the preserved chapters even while student access is suspended.
    authorized = authorize(out, rows, solutions, pairs)
    certified = public.copy()
    owner_ids = authorized if gold_chapters else []
    if gold_chapters:
        public = sorted(set(certified).union(CHAPTERS))
    released = [q for q in rows if q['chapter'] in public]
    ids = {q['id'] for q in released}
    config = {'public': public, 'reviewed': sorted(q['id'] for q in rows if q['chapter'] in certified),
              'ownerReleased': sorted(owner_ids),
              'counts': {n: sum(q['chapter'] == n and q.get('kind') != 'textbook-example'
                                for q in rows) for n in range(1, 13)}}
    teacher = out / 'teacher'
    # The teacher tree has no service worker or offline manifest.
    shutil.copytree(out, teacher, ignore=shutil.ignore_patterns('.*', 'teacher', 'sw.js'))
    # Compile supplemental material exclusively in the authenticated copy.
    # Neither the approved Gold restore nor the offline student tree includes it.
    from edition2025.guru_equations import teacher_notes
    teacher_rows = json.loads((teacher / 'questions.json').read_text())
    teacher_notes(teacher_rows)
    (teacher / 'questions.json').write_text(encode(teacher_rows))
    shutil.copyfile(HERE / 'edition2025/equations.js', teacher / 'equations.js')
    page = teacher / 'index.html'
    page.write_text(page.read_text().replace('</head>', '<script src="equations.js"></script></head>'))
    # Owner-directed Chapter 2 video retirement: the five Explore activities
    # remain available without publishing or reading any archived clip bytes.
    from discovery import discovery_labs
    discovery = discovery_labs() if 2 in public else []
    for target in (out, teacher):
        shutil.copyfile(HERE / 'review.js', target / 'review.js')
        shutil.copyfile(HERE / 'review.css', target / 'review.css')
        release = dict(config, privateBuild=target==teacher,
                       eurekaImaginaryUnit=False, eurekaVideos=chapter_two_videos)
        if target == out and 2 in public:
            release['discovery'] = discovery
        (target / 'release.js').write_text('window.G12Release=' + encode(release) + ';')
        for name, prefix in [('index.html', ''), ('revision/index.html', '../')]:
            page = target / name
            tags = (f'<link rel="stylesheet" href="{prefix}review.css">'
                    f'<script src="{prefix}release.js"></script><script src="{prefix}review.js"></script>')
            page.write_text(page.read_text().replace('</head>', tags + '</head>'))

    # Only explicit renderer dependencies and figures referenced by released
    # questions can enter the public tree. Never precache a new lesson by default.
    keep = set("""index.html manifest.webmanifest reader.js reader.css release.js review.js review.css
        icon-192.png icon-512.png tamil.woff2 Tamil-font-license.txt matrix-concepts.css
        media-language-policy.js g12-question-header.js g12-question-header.css
        echo.css echo-index.js textbook-references.js socrates-ch6.js worked-example-layout.js
        origami.css origami.js ver-glyph.js jade.css jade.js infinity.css infinity.js socrates-study.css
        socrates-study.js revision/index.html revision/flow.js revision/notebook.js
        revision/revision.css revision/revision.js revision/g12.json""".split())
    # Only the student tree receives the reference libraries. The separate
    # authenticated review tree keeps the original concept lab entry points.
    if public:
        shutil.copyfile(HERE / 'library.css', out / 'library.css')
        keep.add('library.css')
        entry = out / 'index.html'
        html = entry.read_text().replace('</head>', '<link rel="stylesheet" href="library.css"></head>')
        scripts = ''
        if 1 in public:
            for asset in ('library-data.js', 'library.js'):
                shutil.copyfile(HERE / asset, out / asset)
                keep.add(asset)
            scripts += '<script src="library-data.js"></script><script src="library.js"></script>'
        if 2 in public and chapter_two_videos:
            # Only the approved chapter menu videos, never the retired lab clips.
            for episode in ('01', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12', '13', '14', '15', '16', '17'):
                video = f'eureka-platinum-{episode}.mp4'
                if not (out / video).is_file() or not (out / video).stat().st_size:
                    raise ValueError(f'Missing Chapter 2 video: {video}')
                keep.add(video)
            for episode in ('01', '05', '10', '11', '12', '13', '14', '15', '16', '17'):
                captions = f'eureka-platinum-{episode}.en.vtt'
                if not (out / captions).is_file() or not (out / captions).stat().st_size:
                    raise ValueError(f'Missing Chapter 2 captions: {captions}')
                keep.add(captions)
        if 2 in public:
            for asset in ('library-ch2-data.js', 'library-ch2.js', 'library-ch2.css', 'discovery-labs.js'):
                shutil.copyfile(HERE / asset, out / asset)
                keep.add(asset)
            html = html.replace('</head>', '<link rel="stylesheet" href="library-ch2.css"></head>')
            scripts += '<script src="library-ch2-data.js"></script><script src="library-ch2.js"></script>'
        if gold_chapters:
            if 2 not in certified:
                raise ValueError('Gold requires the approved Chapter 2 renderer and styles')
            scripts += install(out, released, keep)
        elif 2 in certified:
            # Chapter 2 also uses the ZEN MICRO instruments and their styles.
            for asset in ('reference-study.js', 'gold.css'):
                shutil.copyfile(HERE / 'gold' / asset, out / asset)
                keep.add(asset)
            scripts += '<script src="reference-study.js"></script>'
        if 2 in certified:
            html = html.replace('</head>', '<link rel="stylesheet" href="gold.css"></head>')
        entry.write_text(html.replace('<script src="reader.js">', scripts + '<script src="reader.js">'))
    keep.update(q['figure']['src'] for q in released if q.get('figure'))
    keep.update(f'revision/g12-ch{n}.json' for n in certified)
    # Inline worked lessons are private too. Match explicit function
    # boundaries so a renamed renderer stops the release for inspection.
    def omit(filename, start, end):
        path = out / filename
        source = path.read_text()
        first = source.index(start)
        path.write_text(source[:first] + source[source.index(end, first):])

    if 6 not in public:
        omit('reader.js', 'function vectorProofDiagram(', 'function practiceHref(')
    omit('reader.js', 'function labs(index)', 'function render(keepOpen=')
    omit('infinity.js', '  function concepts(chapter)', '  function disputed(question)')
    study = out / 'socrates-study.js'
    source = study.read_text()
    choices = source[source.index('  function choiceBody('):source.index('  window.TriggleStudy=')]
    study.write_text('(()=>{\n' + choices + 'window.TriggleStudy={choiceBody,fitChoices,restore:()=>false};})();')
    for path in list(out.rglob('*')):
        if not path.is_file() or path.name.startswith('.') or teacher in path.parents:
            continue
        rel = path.relative_to(out).as_posix()
        if rel not in keep and not rel.startswith('vendor/katex/'):
            path.unlink()
    (out / 'questions.json').write_text(encode(released))
    (out / 'socrates-ch6-data.js').write_text('window.SocratesGrade12 = ' + encode(
        {k: v for k, v in solutions.items() if k in ids}) + ';')
    (out / 'independent-practice.js').write_text('window.SocratesGrade12Practice=' + encode(
        {k: v for k, v in pairs.items() if k in ids and v['target'] in ids}) + ';')
    # The student bank excludes the same disputed routes as the full reader.
    holds = list(textbook_holds([q for q in released if q["chapter"] in CHAPTERS]))
    (out / 'infinity-content.js').write_text('window.InfinityContent={lessons:[],items:[],textbookHolds:' + encode(holds) + '};')
    for name in ('index.html', 'revision/index.html'):
        page = out / name
        def available(match):
            return match[0] if (page.parent / match[1]).is_file() else ''
        page.write_text(re.sub(r'<script (?:defer )?src="([^"]+)"></script>', available, page.read_text()))
