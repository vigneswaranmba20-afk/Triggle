"""Validate the metadata replacing the retired source and answer packs."""
import json
from pathlib import Path
from collections import Counter

HERE = Path(__file__).resolve().parent
facts = json.loads((HERE.parent / 'echo/grade12-facts.json').read_text())
assert len(facts['sessions']) == 8
counts = Counter()
for key, row in facts['records'].items():
    assert set(row) <= {'paperId', 'chapter', 'marks', 'number', 'pdfPage', 'pdfPages', 'solved',
                        'requirement', 'orGroup', 'textbook', 'textbookParts', 'sourceStatus',
                        'tasks', 'promptHash'}, key
    assert key.startswith(row['paperId'] + '-q')
    assert row['marks'] in (1, 2, 3, 5)
    counts[row['paperId']] += 1
assert counts == {session: 54 for session in facts['sessions']}
for edge in map(json.loads, (HERE.parent / 'echo/matches.jsonl').read_text().splitlines()):
    if edge['grade'] == 12:
        row = facts['records'][edge['question']]
        assert 'solution' not in edge and edge['paper'] == row['paperId']
        assert edge['number'] == row['number'] and edge['marks'] == row['marks']
        assert edge['session'] == facts['sessions'][edge['paper']]['session']
print('PASS Grade 12 factual occurrence evidence')
