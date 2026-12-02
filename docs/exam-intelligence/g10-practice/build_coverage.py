"""Build the per-question evidence ledger from both source inventories and observed reader checks."""
import argparse
import json
import subprocess
from pathlib import Path

HERE = Path(__file__).resolve().parent
PUBLIC = HERE.parents[2] / 'site/exam-papers'
from functools import cache

@cache
def read(path):
    return json.loads(path.read_text())
# Explicitly numbered (i)… tasks on official page images. Other requested outputs
# still belong to their parent solution. Q43/44 alternatives each have their own ID.
PARTS = {
    'tn-g10-2024-q30': 4, 'tn-g10-2024-q44b': 2,
    'tn-g10-2025-q30': 4, 'tn-g10-2025-q41': 4, 'tn-g10-2025-q44b': 3,
    'tn-g10-2026-q44b': 2,
}
old = read(HERE.parent/'v0-6/canonical-exam-dataset-g10-v0-6.json')['records']
extra = read(HERE/'2022-23/inventory.json')['questions']
historical = {r['exam_question_id']: {
    'id': r['exam_question_id'], 'chapter': r['chapter'], 'number': r['question_number'],
    'year': r['examination_year'], 'marks': r['marks'], 'pdfPage': r['source_pdf_page'],
    'subparts': ['i','ii','iii','iv'][:PARTS.get(r['exam_question_id'], 0)]
} for r in old}
expected = {**historical, **{r['id']: r for r in extra}}
index = read(PUBLIC/'intelligence.json')
prompts = read(PUBLIC/'questions.json')
rows = {r['id']: r for r in index['questions']}
assert expected.keys() == rows.keys() and len(expected) == 230
papers = {p['year']: p for p in read(PUBLIC/'manifest.json')['papers']}
review_paths = {eid: str(path.relative_to(HERE)) for path in sorted(HERE.glob('*/records.json')) for eid in read(path)}
snapshot = read(HERE/'qa/served-routes.json')
walk = {(i, lang): result == 'pass' and state == 'worked' for i,lang,state,result in snapshot['results']}
contract = subprocess.run(['node', HERE/'reader-contract.cjs'], text=True, check=True, capture_output=True,
    input=json.dumps(dict(rows=index['questions'], prompts=prompts, solutions=index['solutions'])))
worked = set(json.loads(contract.stdout)['available'])
print_notes = {
    "tn-g10-2023-q09": "The paper offers infinity for the slope of a vertical line. The solution states that the slope is undefined.",
    "tn-g10-2023-q28": "The four bases are unique only under the prime-base interpretation. An explicit second solution demonstrates the ambiguity.",
    "tn-g10-2024-q23": "The printed identity requires positive sine. The worked answer specifies its domain and gives a counterexample.",
    "tn-g10-2025-q03": "Euclidean division allows a zero quotient or remainder. The worked answer corrects the printed positivity assumption.",
    "tn-g10-2026-q25": "The printed identity requires positive sine. The worked answer specifies its domain and gives a counterexample.",
}
records = []
for eid, item in sorted(expected.items()):
    row = rows[eid]
    assert all(row[k] == item[k] for k in ('id','number','chapter','year','pdfPage','marks'))
    paper = papers[row['year']]
    reviewed = review_paths.get(eid)
    origin = reviewed or '../v2/IMPLEMENTATION_REPORT.md'
    evidence = read(HERE/reviewed)[eid]['evidence'] if reviewed else None
    present = eid in worked
    seen = {lang: walk.get((eid, lang), False) for lang in ('en','ta')}
    records.append(dict(**row, paper=paper['id'], setCode=paper['subject']['code'], session=paper['session']['code'],
        printedQualification=print_notes.get(eid), printedPage=row['pdfPage']-paper['pageRange']['start']+1, subparts=item['subparts'],
        atomicTasks=max(1,len(item['subparts'])), sourceImageEvidence=origin, bilingualSourceReviewed=bool(evidence or eid in read(HERE/'v2-prompts.json')),
        questionEN=bool(prompts.get(eid, {}).get('en')), questionTA=bool(prompts.get(eid, {}).get('ta')),
        solutionEN=present, solutionTA=present, localReader=seen, independentMathEvidence=origin,
        completeLocally=present and all(seen.values()), outstandingReason=None if present and all(seen.values()) else 'Inspect the source, availability and reader checks for this ID.'))
def totals(items):
    return dict(expected=len(items),locallyComplete=sum(r['completeLocally'] for r in items),
        atomicTasks=sum(r['atomicTasks'] for r in items),atomsInCompleteRecords=sum(r['atomicTasks'] for r in items if r['completeLocally']))
out = dict(board='Tamil Nadu Directorate of Government Examinations',grade=10,subject='Mathematics',
    convention='Q1–42 plus 43(a,b) and 44(a,b) give 46 independently addressable records per session. Explicitly labelled nested tasks are counted separately in atomicTasks. Both languages share an ID. Unlettered requested outputs are checked within the parent.',
    sources={p['id']:{'url':p['sourceUrl'],'sha256':p['officialSource']['sha256'],'pages':p['pageRange']} for p in papers.values()},
    readerEvidence='qa/served-routes.json',historical=totals([r for r in records if r['id'] in historical]),
    expansion=totals([r for r in records if r['id'] not in historical]), totals=totals(records),
    chapters={str(ch): totals([r for r in records if r['chapter']==ch]) for ch in range(1,9)},
    papers={str(year):totals([r for r in records if r['year']==year]) for year in sorted(papers)}, records=records)
target=HERE/'exam-coverage.json'
data=json.dumps(out,ensure_ascii=False,indent=2)+'\n'
if __name__ == '__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    if parser.parse_args().check:
        assert target.read_text()==data, 'Stale exam coverage ledger'
    else:
        target.write_text(data)
    print(out['totals'],out['chapters'])
