"""Local bilingual textbook source packets and content-addressed page cache."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile
import time

LANGS = ('en', 'ta')
PNG = b'\x89PNG\r\n\x1a\n'


def digest(data):
    return hashlib.sha256(data).hexdigest()


def canonical(value):
    return json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(',', ':'), allow_nan=False).encode('utf-8')


def require(condition, message):
    if not condition:
        raise ValueError(message)


def packets(rows, manifest, chapter, exercise=None, ids=(), evidence=()):
    """Index question starts, not presumed solution continuation pages."""
    require(type(chapter) is int and 1 <= chapter <= 12, 'Invalid Grade 12 chapter')
    volume = 1 if chapter <= 6 else 2
    books = {}
    for lang in LANGS:
        candidates = [b for b in manifest['books'] if b['grade'] == 12 and
                      b['volume'] == volume and b['medium'] == lang]
        require(len(candidates) == 1, f'Missing or duplicate source book: {lang}')
        book = candidates[0]
        require(chapter in book['chapterNumbers'] and book['editionClaim']['latestRevised'] == 2025,
                f'Wrong chapter or edition: {lang}')
        require(re.fullmatch(r'[a-f0-9]{64}', book['sha256']), f'Invalid source hash: {lang}')
        require(Path(book['fileName']).name == book['fileName'], 'Invalid source filename')
        books[lang] = book
    independent = {}
    for record in evidence:
        require(record['id'] not in independent, 'Duplicate source evidence ID')
        independent[record['id']] = record
    selected = [r for r in rows if int(r.get('chapter') or r['exercise'].split('.')[0]) == chapter
                and (exercise is None or r['exercise'] == exercise)
                and (not ids or r['id'] in ids)]
    require(bool(selected), 'No matching canonical questions')
    require(len({r['id'] for r in selected}) == len(selected), 'Duplicate canonical route')
    require(not ids or set(ids) == {r['id'] for r in selected}, 'Unknown or out-of-scope route')
    groups = {}
    records = []
    for row in sorted(selected, key=lambda r: r['id']):
        require(row.get('volume', 1) == volume, f"Volume mismatch: {row['id']}")
        offset = row.get('pdfOffset', 8)  # Existing reader defaults to eight for Volume I.
        require(type(offset) is int and offset == (8 if volume == 1 else 4), 'Unexpected PDF offset')
        ev = independent.get(row['id'])
        if ev is not None:
            require(ev['volume'] == volume and ev['printedPage'] == row['pages'],
                    f"Source locator mismatch: {row['id']}")
        locators = {}
        for lang in LANGS:
            printed = row['pages'][lang]
            require(type(printed) is int and printed > 0, f"Invalid printed page: {row['id']}")
            page = printed + offset
            book = books[lang]
            require(page <= book['pdfPages'], f"PDF page out of range: {row['id']}")
            if ev is not None:
                require(ev['pdfPage'][lang] == page, f"Independent PDF locator mismatch: {row['id']}")
            key = f"{book['sha256']}:{page}"
            locators[lang] = key
            group = groups.setdefault(key, {'medium': lang, 'volume': volume, 'book_sha256': book['sha256'],
                                            'printed_page': printed, 'pdf_page': page, 'ids': []})
            group['ids'].append(row['id'])
        # Exact question/answer content fingerprints invalidate authoring reuse when content changes.
        payload = {k: row[k] for k in ('id', 'pages', 'prompt', 'answer', 'options', 'correct', 'correctByLanguage', 'figure') if k in row}
        records.append({'id': row['id'], 'exercise': row['exercise'], 'source_pages': locators,
                        'content_sha256': digest(canonical(payload)),
                        'locator_status': 'cross_checked_record' if ev is not None else 'canonical_locator_only'})
    return {'schema': 1, 'grade': 12, 'edition': 2025, 'chapter': chapter, 'volume': volume,
            'authority': 'source_locator_only_not_review_signoff', 'records': records,
            'pages': [dict(groups[k], key=k) for k in sorted(groups)]}, books


def render_cache(packet, books, pdf_dir, cache_dir, dpi=150):
    """Verify PDF bytes and deduplicate page renders; never cache review decisions."""
    require(72 <= dpi <= 300, 'DPI must be 72–300')
    cache_dir.mkdir(parents=True, exist_ok=True)
    require(cache_dir.resolve() == cache_dir.absolute(), 'Cache directory must resolve to itself')
    version = subprocess.run(['pdftoppm', '-v'], capture_output=True, check=True).stderr.decode().strip()
    require(bool(version), 'Unable to identify PDF renderer')
    stats = {'hits': 0, 'misses': 0}
    # Stage exact verified bytes in a temporary directory to avoid source-path races.
    with tempfile.TemporaryDirectory(prefix='mnemosyne-pdf-') as temp:
        staged = {}
        for lang in LANGS:
            book = books[lang]
            data = (pdf_dir / book['fileName']).read_bytes()
            require(digest(data) == book['sha256'], f'PDF hash mismatch: {lang}')
            path = Path(temp) / f'{lang}.pdf'
            path.write_bytes(data)
            staged[lang] = path
        for group in packet['pages']:
            profile = {'book_sha256': group['book_sha256'], 'page': group['pdf_page'],
                       'dpi': dpi, 'renderer': version, 'schema': 1}
            key = digest(canonical(profile))
            target = cache_dir / (key + '.png')
            sidecar = cache_dir / (key + '.json')
            try:
                meta = json.loads(sidecar.read_text(encoding='utf-8'))
                data = target.read_bytes()
                valid = meta == {'profile': profile, 'sha256': digest(data)} and data.startswith(PNG)
            except (OSError, ValueError):
                valid = False
            if valid:
                stats['hits'] += 1
            else:
                with tempfile.TemporaryDirectory(prefix='.render-', dir=cache_dir) as work:
                    prefix = Path(work) / 'page'
                    page = str(group['pdf_page'])
                    subprocess.run(['pdftoppm', '-f', page, '-l', page, '-r', str(dpi), '-png', '-singlefile',
                                    str(staged[group['medium']]), str(prefix)], check=True, capture_output=True)
                    image = prefix.with_suffix('.png')
                    data = image.read_bytes()
                    require(data.startswith(PNG), 'Invalid PDF renderer output')
                    metadata = Path(work) / 'meta.json'
                    metadata.write_bytes(canonical({'profile': profile, 'sha256': digest(data)}))
                    image.replace(target)
                    metadata.replace(sidecar)
                stats['misses'] += 1
            group['image'] = str(target)
    return stats


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--chapter', type=int, required=True)
    scope = parser.add_mutually_exclusive_group()
    scope.add_argument('--exercise')
    scope.add_argument('--id', action='append', default=[])
    parser.add_argument('--pdf-dir', type=Path)
    parser.add_argument('--cache-dir', type=Path)
    parser.add_argument('--dpi', type=int, default=150)
    args = parser.parse_args()
    if bool(args.pdf_dir) != bool(args.cache_dir):
        parser.error('--pdf-dir and --cache-dir must be supplied together')
    from build import content, REPO
    start = time.monotonic()
    manifest = json.loads((REPO / 'docs/reference-library/2025-user-textbook-manifest.json').read_text(encoding='utf-8'))
    evidence = json.loads((REPO / 'site/data/textbook-fidelity/g12-euclid-examples.json').read_text(encoding='utf-8'))
    require(evidence['grade'] == 12 and evidence['edition'] == '2025 revised', 'Unexpected independent source evidence')
    packet, books = packets(content(), manifest, args.chapter, args.exercise, args.id, evidence['records'])
    if args.cache_dir:
        cache = args.cache_dir.resolve()
        require(cache != REPO and REPO not in cache.parents, 'Keep copyrighted page cache outside the repository')
        packet['cache'] = render_cache(packet, books, args.pdf_dir.resolve(), cache, args.dpi)
    packet['seconds'] = round(time.monotonic() - start, 3)
    print(json.dumps(packet, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
