"""Verify that every Chapter 7 source task has a bilingual SOCRATES solution."""
from collections import Counter

from build import HERE, content
from socrates_inventory import load_data


def verify():
    rows = {row['id']: row for row in content()
            if row.get('chapter') == 7 and row.get('kind') != 'textbook-example'}
    overlay = load_data(HERE / 'web' / 'socrates-ch6-data.js')
    assert set(rows) == {rid for rid in overlay if rid.startswith('g12-ch7-ex7.')}
    expected = (16, 14, 17, 9, 12, 9, 7, 12, 9, 20)
    assert Counter(row['exercise'] for row in rows.values()) == {
        f'7.{n}': count for n, count in enumerate(expected, 1)
    }
    assert sum('-' in row['key'] for row in rows.values()) == 58
    assert sum(bool(row.get('options')) for row in rows.values()) == 20
    assert sum(rid.startswith('g12-ch7-example-') for rid in overlay) == 72
    for rid, row in rows.items():
        record = overlay[rid]
        assert bool(row.get('figure')) == record.get('figureRequired', False), rid
        assert record['diagram'] is None, rid
        assert all(record[field].strip() for field in ('planEn', 'planTa', 'checkEn', 'checkTa')), rid
        assert any(step['math'] for step in record['steps']), rid
        if row.get('options'):
            assert [step['m'] for step in record['steps']] == [1], rid
    print('PASS all 125 Chapter 7 SOCRATES routes, including 58 subparts and 20 MCQs.')


if __name__ == '__main__':
    verify()
