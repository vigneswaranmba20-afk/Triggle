"""Verify every former clearance record is retired, regardless of historical approval."""
import json
from pathlib import Path

HERE = Path(__file__).resolve().parent
ledger = json.loads((HERE / 'PUBLICATION_CLEARANCE_LEDGER.json').read_text())
facts = json.loads((HERE.parent / 'echo/grade12-facts.json').read_text())
assert len(ledger['records']) == 324
assert set(ledger['records']) == {key for key, row in facts['records'].items() if row['solved']}
for name in ('questions', 'MARCH_2026_WORKING.json', 'EARLIER_PAPERS_WORKING.json',
             'SUPPLEMENTARY_PAPERS_WORKING.json', 'EXAM_SOURCE_INVENTORY.json'):
    assert not (HERE.parent / 'v3' / name).exists(), name
for record in ledger['records'].values():
    assert record['paperId'] in facts['sessions']
    assert not (HERE.parents[2] / 'site/exam-papers/g12' / (record['diagramAsset'] or '')).exists()
print('PASS all 324 historical clearances excluded from publication')
