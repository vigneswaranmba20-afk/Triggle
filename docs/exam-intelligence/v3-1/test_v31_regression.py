"""Exercise the archive guard against seeded leaks and actual production outputs."""
import json
import subprocess
import sys
import tempfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROOT / 'docs/exam-intelligence/v3'))
from build_catalogue import check
sys.path.insert(0, str(ROOT / 'development/g12'))
from test_record321_dec25 import check_release, check_mathematics

with tempfile.TemporaryDirectory() as tmp:
    site = Path(tmp)
    for name in ('exam-papers/g12/ch1.json', 'exam-papers/g12/2026-mar.json',
                 'exam-papers/g12/line-area.svg', 'exam-papers/pdfs/tn-g12-2022-may-maths.pdf',
                 'exam-papers/answer-keys/key.pdf', 'g12-preview/teacher/exam-papers/manifest.json',
                 'g12-preview/exam-questions.js', 'g12-preview/exam-questions.css', 'sitemap.xml'):
        file = site / name
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text('/site/exam-papers/?class=12')
        try:
            check(site)
        except AssertionError:
            file.unlink()
        else:
            raise AssertionError(name)
    reader = site / 'g12-preview'
    (reader / 'teacher' / 'exam-papers').rmdir()
    (reader / 'teacher').rmdir()
    (reader / '.g12-preview').touch()
    (reader / 'exam-papers').mkdir()
    (reader / 'exam-papers/manifest.json').write_text('stale')
    (reader / 'exam-questions.js').write_text('stale')
    subprocess.run([sys.executable, ROOT / 'development/g12/build.py', '--production', reader], check=True)
    check(site)
    public = json.loads((reader / 'questions.json').read_text())
    full = json.loads((reader / 'teacher/questions.json').read_text())
    assert sum(row['chapter'] == 1 for row in public) == 131
    assert sum(row['chapter'] == 2 for row in public) == 148
    assert len(full) == 1563 and sum(row.get('kind') == 'textbook-example' for row in full) == 467
    assert [sum(row['chapter'] == n for row in full) for n in (3, 4, 5, 6)] == [86, 110, 134, 158]
    assert public == [row for row in full if row['chapter'] in (1, 2)]
    check_release(reader)
    check_mathematics()
    release = json.loads((reader / 'release.js').read_text().removeprefix('window.G12Release=').rstrip(';\n'))
    assert release['reviewed'] == sorted(row['id'] for row in full if row['chapter'] in (1, 2))
    assert release['public'] == [1, 2]
    assert release['ownerReleased'] == []
print('PASS stale archive rejection, teacher isolation and parity for the certified public bank')
