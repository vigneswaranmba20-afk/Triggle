"""The Chapter 3–6 owner release is independent of the teacher registry."""
import hashlib
import json
import shutil
import re
import subprocess
from . import CHAPTERS, HERE, chapter
from infinity import textbook_holds


def evidence(out, rows, solutions, practice):
    result = {}
    for n in CHAPTERS:
        records = [q for q in rows if q['chapter'] == n]
        ids = {q['id'] for q in records}
        figures = {q['figure']['src'] for q in records if q.get('figure')}
        content = [records, {k: solutions[k] for k in ids if k in solutions},
                   {k: practice[k] for k in ids if k in practice},
                   {f: hashlib.sha256((out / f).read_bytes()).hexdigest() for f in figures}]
        result[str(n)] = {
            'count': len(records),
            'holds': sorted(textbook_holds(records)),
            'sha256': hashlib.sha256(json.dumps(content, ensure_ascii=False, sort_keys=True,
                                                separators=(',', ':')).encode()).hexdigest()
        }
    return result


def authorize(out, rows, solutions, practice):
    policy = json.loads((HERE / 'release.json').read_text())
    if policy['authorization'] != 'EUREKA Gold II / 637408':
        raise ValueError('Unknown owner authorization')
    if policy['chapters'] != evidence(out, rows, solutions, practice):
        raise ValueError('Owner release differs from the authorized bilingual content or holds')
    return [q['id'] for q in rows if q['chapter'] in CHAPTERS]


def install(out, rows, keep):
    books = {n: chapter(n, rows) for n in CHAPTERS}
    data = json.dumps(books, ensure_ascii=False, separators=(',', ':'))
    (out / 'gold-data.js').write_text('window.GoldBooks=' + data + ';')
    subprocess.run(['node', str(HERE / 'check.cjs'), str(out / 'gold-data.js')], check=True)
    keep.add('gold-data.js')
    for name in ('gold.js', 'gold.css', 'reference-study.js', 'gold-figures.js'):
        shutil.copyfile(HERE / name, out / name)
        keep.add(name)
    return videos(out, books, keep) + ''.join(f'<script src="{name}.js"></script>' for name in ('gold-data', 'gold-figures', 'reference-study', 'gold'))



# Only owner-approved silent English assets may be registered here. No source,
# player or student-facing placeholder is emitted for an empty manifest.
APPROVED_VIDEOS = ()


def videos(out, books, keep):
    if not APPROVED_VIDEOS:
        return ''
    allowed = {f"library-{n}/{group}/{item['id']}" for n, book in books.items()
               for item in book for group in item['groups']}
    routes = {}
    for route, filename, checksum, title, duration in APPROVED_VIDEOS:
        if route not in allowed or route in routes or not re.fullmatch(r'gold-[3-6]-[a-z0-9-]+\.mp4', filename):
            raise ValueError('Unapproved Gold route or filename')
        data = (HERE.parent / 'eureka' / filename).read_bytes()
        if not data or hashlib.sha256(data).hexdigest() != checksum:
            raise ValueError('Gold video SHA-256 mismatch')
        (out / filename).write_bytes(data)
        keep.add(filename)
        routes[route] = dict(src=filename, title=title, duration=duration)
    # Keep the exact native, click-to-load player independent of Chapter 2.
    # Its script and styles are emitted only for an approved nonempty manifest.
    player = (HERE / 'video-player.js').read_text()
    script = ("'use strict';\nwindow.GoldVideo=(()=>{\n" + player +
              'const clips=' + json.dumps(routes) + ';\n' +
              "return (route,lang)=>lang==='en' && clips[route] ? eurekaVideo(clips[route]) : null;\n})();")
    (out / 'gold-video.js').write_text(script)
    keep.add('gold-video.js')
    shutil.copyfile(HERE / 'video-player.css', out / 'gold-video.css')
    keep.add('gold-video.css')
    return '<link rel="stylesheet" href="gold-video.css"><script src="gold-video.js"></script>'
