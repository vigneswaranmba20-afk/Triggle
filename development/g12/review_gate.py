"""Partition the production reader before generating any offline manifest."""
from pathlib import Path
import hashlib
import json
import re
import shutil
import subprocess
import zipfile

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


def partition(out, rows):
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
    owner_ids = authorize(out, rows, solutions, pairs)
    certified = public.copy()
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
    # EUREKA videos are public only when the existing Chapter 2 library is public.
    # The archive is a source asset; only byte-verified MP4s enter the public build.
    eureka_ready = 2 in public
    eureka_assets = {
        'imaginary-unit-v5.mp4': 'bffd5164af65a03e5596f9d598f20dbcee9597d938f6649993e33ffa1d88a58b',
        'eureka-02-rectangular-form.mp4': '6265e89402f41f98768f8af349850d796a32e1b3df4c327e5958896f548310ef',
        'eureka-03-equality-gold.mp4': 'e94577a129fb9990c426e6e006326eafb3ee83d623152e093a6f0f553ed0d96e',
        'eureka-04-addition-subtraction-revised.mp4': 'eee3acbb7cfc7829da2a4598ea704e6de10fe636c8d85b19e04922e4f5e20876',
        'eureka-05-multiplication-division-inverse.mp4': '775dde28cc4075740c462cfedb7146582378f74f01bebd9a7203d41d58077ad9',
        'eureka-06-conjugate.mp4': '36f446d8c01d9c9c8a9d76fa93f6bf8c60884ba1ad2ebcf04fbddcc207b14eb1',
        'eureka-07-modulus.mp4': '89ff123f917b25fc88ebd9e45ef12246123c7cfb70efedc80144e41a7fbfdc4e',
        'eureka-08-triangle-inequalities.mp4': 'e45a7acd8bbcb1ca14d1161b912b99b216975d7b04b5f2dfc8f9ce691a067d33',
    }
    if eureka_ready:
        source_dir = HERE / 'eureka'
        pilot = source_dir / 'imaginary-unit-eureka-v5.mp4'
        archive = source_dir / 'EUREKA-02-05-UPLOAD.zip'
        additional_archive = source_dir / 'EUREKA-06-08-UPLOAD.zip'
        if not all(path.is_file() for path in (pilot, archive, additional_archive)):
            raise ValueError('EUREKA: approved MP4 or upload archive missing')
        additional_names = {'eureka-06-conjugate.mp4', 'eureka-07-modulus.mp4', 'eureka-08-triangle-inequalities.mp4'}
        original_names = set(eureka_assets) - {'imaginary-unit-v5.mp4'} - additional_names
        with zipfile.ZipFile(archive) as pack, zipfile.ZipFile(additional_archive) as extra:
            if sorted(pack.namelist()) != sorted(original_names) or sorted(extra.namelist()) != sorted(additional_names):
                raise ValueError('EUREKA: unexpected archive members')
            for filename, expected in eureka_assets.items():
                content = pilot.read_bytes() if filename == 'imaginary-unit-v5.mp4' else (extra if filename in additional_names else pack).read(filename)
                if hashlib.sha256(content).hexdigest() != expected:
                    raise ValueError(f'EUREKA: SHA-256 mismatch for {filename}')
                (out / filename).write_bytes(content)
        from discovery import discovery_assets
        discovery = []
        for asset, data in discovery_assets():
            name = asset['public_filename']
            (out / name).write_bytes(data)
            eureka_assets[name] = asset['sha256']
            discovery.append(dict(id=asset['id'], src=name, title=asset['title'],
                                  duration=asset['display_duration'], routes=asset['routes']))
    for target in (out, teacher):
        shutil.copyfile(HERE / 'review.js', target / 'review.js')
        shutil.copyfile(HERE / 'review.css', target / 'review.css')
        release = dict(config, privateBuild=target==teacher)
        if target == out and eureka_ready:
            release['eurekaImaginaryUnit'] = True
            release['eurekaVideos'] = True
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
        if 2 in public:
            for asset in ('library-ch2-data.js', 'library-ch2.js', 'library-ch2.css', 'discovery-labs.js'):
                shutil.copyfile(HERE / asset, out / asset)
                keep.add(asset)
            html = html.replace('</head>', '<link rel="stylesheet" href="library-ch2.css"></head>')
            scripts += '<script src="library-ch2-data.js"></script><script src="library-ch2.js"></script>'
        if 2 not in certified:
            raise ValueError('Gold requires the approved Chapter 2 renderer and styles')
        scripts += install(out, released, keep)
        html = html.replace('</head>', '<link rel="stylesheet" href="gold.css"></head>')
        entry.write_text(html.replace('<script src="reader.js">', scripts + '<script src="reader.js">'))
    if eureka_ready:
        keep.update(eureka_assets)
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
