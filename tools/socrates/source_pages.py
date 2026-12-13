"""Check section locators against the eight authorized 2025 books offline.

Usage: python3 tools/socrates/source_pages.py DIRECTORY
Files use grade, language and optional volume, e.g. 9en.pdf and 12ta2.pdf.
No PDF, extracted text or page image is included in the repository.
"""
import hashlib
import json
import re
import subprocess
import sys
from functools import lru_cache
from pathlib import Path


@lru_cache(maxsize=8)
def read_book(pdf, digest):
    if hashlib.sha256(pdf.read_bytes()).hexdigest() != digest:
        raise ValueError(f'Wrong edition or damaged book: {pdf.name}')
    data = subprocess.check_output(['pdftotext', '-layout', str(pdf), '-'])
    return data.decode('utf-8').split('\f')


def main(directory):
    audit = Path(__file__).resolve().parents[2] / 'docs/socrates/revision-audit.json'
    counts = {'en': 0, 'ta': 0}
    references = 0
    for chapter in json.loads(audit.read_text(encoding='utf-8')):
        for lang, book in chapter['books'].items():
            filename = f"{chapter['grade']}{lang}{book['volume'] or ''}.pdf"
            pages = read_book(directory / filename, book['sha256'])
            for entry in chapter['entries']:
                for location in entry['sourceReview'][lang]:
                    pdf = location['pdf']
                    if not 1 <= pdf <= len(pages) or not pages[pdf - 1].strip():
                        raise ValueError(f"{filename} page {pdf}, {entry['id']}")
                    if location['printed'] != pdf - book['pdfStart'] + book['printedStart']:
                        raise ValueError(f"{filename} printed locator for {entry['id']}")
                    references += 1
            for section in chapter['sections']:
                number = section['headingPdfPage'][lang]
                label = re.escape(section['id'])
                letter = '[A-Za-z]' if lang == 'en' else '[\u0b80-\u0bff]'
                pattern = rf'^\s*{label}\.?[ \t\x07]*{letter}'
                if not re.search(pattern, pages[number - 1], re.MULTILINE):
                    raise ValueError(f"{filename} page {number}, section {section['id']}")
                counts[lang] += 1
    if counts != {'en': 205, 'ta': 205} or read_book.cache_info().misses != 8:
        raise ValueError(counts)
    print('PASS 8 edition hashes and 410 numbered heading locations, 205 per language')
    print('PASS', references, 'nonempty page references including repeated use')
    print('This verifies page locations only. Item equivalence and wording need separate review.')


if __name__ == '__main__':
    main(Path(sys.argv[1]))
