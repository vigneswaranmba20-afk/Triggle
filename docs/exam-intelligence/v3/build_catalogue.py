"""Fail closed if retired Grade 12 paper resources reappear in a release."""
from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[3]
RETIRED = re.compile(r'^(?:exam-papers/(?:g12/|answer-keys/|pdfs/tn-g12-|spectrum-levels\.js)|'
                      r'g12-preview/(?:teacher/)?(?:exam-papers/|exam-questions\.(?:js|css)))')


def check(site):
    for file in site.rglob('*'):
        if file.is_file():
            assert not RETIRED.match(file.relative_to(site).as_posix()), file
    for name in ('sitemap.xml', 'service-worker.js', 'g12-preview/sw.js', 'g12-preview/index.html'):
        file = site / name
        if file.exists():
            assert not re.search(r'exam-questions|exam-papers/(?:g12/|pdfs/tn-g12-|answer-keys/|\?class=12)', file.read_text()), file
    manifest = site / 'exam-papers/manifest.json'
    if manifest.exists():
        data = json.loads(manifest.read_text())
        assert all(p['grade'] == 10 for p in data['papers'])
        assert '12' not in data['gradeAccess']


if __name__ == '__main__':
    check(ROOT / 'site')
    for name in ('answer-keys', 'exam-papers', 'web/exam-questions.js', 'web/exam-questions.css'):
        assert not (ROOT / 'development/g12' / name).exists(), name
    print('PASS Grade 12 exam archive excluded')
