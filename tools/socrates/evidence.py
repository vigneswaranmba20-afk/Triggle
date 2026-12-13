"""Check the review registers against the statement and edition registries.

Data consistency and page presence do not certify the mathematical content.
Run source_pages.py separately with the authorised local PDFs.
"""
from collections import Counter
import csv
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOCS = ROOT / 'docs/socrates'


def rows(name):
    with (DOCS / name).open(encoding='utf-8-sig', newline='') as file:
        return list(csv.DictReader(file))


def main():
    chapters = json.loads((DOCS / 'revision-audit.json').read_text())
    review = json.loads((DOCS / 'statement-review.json').read_text())
    books = json.loads((ROOT / 'docs/reference-library/2025-user-textbook-manifest.json').read_text())['books']
    records = {}
    numbered = {}
    for ch in chapters:
        grade, number = ch['grade'], ch['chapter']
        for lang, b in ch['books'].items():
            expected, = (x for x in books if x['grade'] == grade and x['medium'] == lang
                         and number in x['chapterNumbers'])
            assert expected['sha256'] == b['sha256'] and expected['volume'] == b['volume']
        for item in ch['entries']:
            uid = item['id']
            assert uid not in records
            records[uid] = (grade, number, item)
            for label in item['sourceReview']['labels']:
                key = grade, number, label
                assert key not in numbered, key
                numbered[key] = uid
    assert set(records) == set(review)
    group = Counter(x['cohort'] for x in review.values())
    assert (group['partial'], group['summary'], group['uncompared']) == (155, 163, 117)
    baseline = set()
    labels = set()
    for row in rows('numbered-review.csv'):
        grade, number = int(row['grade']), int(row['chapter'])
        label = row['type'][0] + row['number'].split('.')[-1]
        labels.add((grade, number, label))
        if row['baseline'] == 'topic only':
            baseline.add((grade, number, label))
        if row['occurrence'] == 'b':
            label += 'b'
        uid = numbered.pop((grade, number, label))
        assert row['candidate_record'] == uid and row['topic_id'] == records[uid][2]['topic']
        source = records[uid][2]['sourceReview']
        for lang in ('en', 'ta'):
            expected = set(map(int, row[lang + '_pdf_pages'].split()))
            assert expected.intersection(p['pdf'] for p in source[lang]), uid
    assert not numbered and len(labels) == 209 and len(baseline) == 108
    summary = {uid for uid, r in review.items() if r['cohort'] == 'summary'}
    for row in rows('summary-support.csv'):
        uid = row['record_id']
        summary.remove(uid)
        source = records[uid][2]['sourceReview']
        assert row['statement_sha256'] == review[uid]['sha256']
        assert row['basis'] == source['basis']
        for lang in ('en', 'ta'):
            for field in ('pdf', 'printed'):
                assert list(map(int, row[lang + '_' + field].split())) == [p[field] for p in source[lang]]
    assert not summary
    outstanding = {(ch['grade'], ch['chapter']) for ch in chapters}
    for row in rows('chapter-summary-review.csv'):
        key = int(row['grade']), int(row['chapter'])
        outstanding.remove(key)
        ids = [uid for uid, (g, n, _) in records.items() if (g, n) == key]
        counts = Counter(review[i]['cohort'] for i in ids)
        assert counts['addition'] == int(row['additions'])
        assert len(ids) - counts['addition'] == int(row['reviewed_originals']) == int(row['baseline_records'])
        assert counts['uncompared'] == int(row['baseline_no_specific_comparison'])
        assert counts['partial'] == int(row['baseline_item_comparisons'])
        assert counts['summary'] == int(row['baseline_summary_support'])
    assert not outstanding
    print('PASS 209 numbered keys including both 7.8 definitions, 108 former topic links,', dict(group))


if __name__ == '__main__':
    main()
