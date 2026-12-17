"""Reproduce the reviewed ECHO indexes and coverage. Use --check in CI."""
import argparse
import csv
import io
import json
import re
from collections import Counter, defaultdict

from catalogue import DOC, EXAM, ROOT, books, candidates, digest, exams, read

OUT = DOC / 'echo'
VERSION = '1.2'
FREQUENT_SITTINGS = 3
EDITION = '2025-revised'
BOOKS = ROOT / 'docs/reference-library/2025-user-textbook-manifest.json'
LEDGER = DOC / 'v3/VERIFIED_TEXTBOOK_MAPPINGS.json'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def jsonl(rows):
    return ''.join(json.dumps(row, ensure_ascii=False, separators=(',', ':')) + '\n' for row in rows)


def sitting(p):
    # Paper codes, language, scans and sets are occurrence metadata.
    return p.get('sittingId') or f"tn-dge-g{p['grade']}-{p['year']}-{p['session']['code'].lower()}"


def fingerprint(q, p, b, sources, mapping=None):
    if q['grade'] == 12:
        return digest([q, p, b, {l: s['sha256'] for l, s in sources.items()}, mapping])
    return digest([q['id'], q['paperId'], q['number'], q['marks'], q['chapter'],
                   q.get('pdfPages', [q['pdfPage']]), q['prompt'], p['session'], p['year'],
                   p['officialSource']['sha256'], p['mathsOnlyPdf']['sha256'], q.get('requiredFigure'), b,
                   {l: s['sha256'] for l, s in sources.items()}, mapping])


def supplementary_fingerprint(q, p, b, sources, task):
    return digest([fingerprint(q, p, b, sources), task, q.get('sourceStatus'),
                   q.get('figureEvidence'), q.get('orGroup'), q.get('requirement')])


def printed_tasks(q):
    if q['grade'] == 12:
        return {q['id'], *q['tasks']}
    parts = q['prompt'].get('parts', [])
    roman = ('i', 'ii', 'iii', 'iv', 'v', 'vi', 'vii', 'viii')
    labels = roman[:len(parts)] if parts else re.findall(r'\(([iv]+)\)', q['prompt']['en'])
    return {q['id'], *(f"{q['id']}-{label}" for label in labels)}


def bilingual_sources(b, register):
    vol = None if b['grade'] == 10 else (1 if b['chapter'] <= 6 else 2)
    sources = {r['medium']: r for r in register if (r['grade'],r['volume'])==(b['grade'],vol)}
    require(set(sources)=={'en','ta'}, b)
    for lang, r in sources.items():
        require(b['pages'].get(lang) and all(1 <= n <= r['pdfPages'] for n in b['pages'][lang]), b)
    return sources


def verified(decision, q, p, b, register, ledger):
    qid, key, task, why = (decision[n] for n in ('question','item','task','comparison'))
    kind = decision['class']
    supplementary = p['session']['code'].endswith('-SUPP')
    source_only = supplementary and p.get('pdfOnly') and q.get('sourceStatus') == 'verified'
    method = decision['method']
    march_review = method == 'march-bilingual-page-comparison'
    require(kind in ('EXACT','VARIANT') and why and (q['solved'] or source_only), qid)
    require(q['grade']==b['grade']==p['grade'] and (march_review or q['chapter']==b['chapter']), (qid,key,'chapter'))
    require(p['id']==q['paperId'] and q['id']==qid and p['year']==q['year'], qid)
    if q['grade'] == 12:
        require('prompt' not in q and re.fullmatch('[0-9a-f]{64}', q['promptHash']), qid)
    else:
        require(q['prompt'].get('en') and (q['prompt'].get('ta') or source_only), qid)
    sources = bilingual_sources(b, register)
    mapping = None
    if method=='v3-bilingual-source-review':
        record = ledger[qid]
        mapping = next(m for m in record['mappings'] if m['textbookQuestionId']==key)
        src = record['officialSource']
        require(re.findall(r'PDF (\d+)',mapping['evidenceRef']) ==
                [str(b['pages'][l][0]) for l in ('en','ta')], (qid,'book pages'))
        require(record['questionNumber'].replace('-','').upper()==q['number'].upper() and record['marks']==q['marks']
                and mapping['exerciseId']==b['exercise'], qid)
        require(record['verificationStatus']==mapping['verificationStatus']=='verified' and
                record['curriculumVersion']==EDITION and record['paperId']==p['id'] and
                (src['pdfPage'],src['sha256'],src['url'])==
                (q['pdfPage'],p['officialSource']['sha256'],p['officialSource']['pdfUrl']), qid)
        require(mapping['relation'] in {'same_question_reordered_options','exact_textbook_question'}
                and kind=='EXACT' and key in q.get('textbookParts',[q.get('textbook')])
                and task==mapping.get('examTaskId',qid), qid)
    elif method == 'supplementary-bilingual-page-comparison':
        require(supplementary and kind == 'EXACT', qid)
        require(task in printed_tasks(q), (qid, task))
    elif march_review:
        require(p['session']['code'] == 'MAR' and kind == 'EXACT' and q['solved'], qid)
        require(task in printed_tasks(q), (qid, task))
        mapping = {'task': task}
        if 'bookPart' in decision:
            part = decision['bookPart']
            require(part in re.findall(r'\(([iv]+)\)', b['prompt']['en']), (key, part))
            mapping['bookPart'] = part
    else:
        require(method=='bilingual-page-comparison' and task==qid and q['solved'], qid)
    expected = (supplementary_fingerprint(q, p, b, sources, task) if method == 'supplementary-bilingual-page-comparison'
                else fingerprint(q, p, b, sources, mapping))
    require(decision['fingerprint']==expected,
            f'{qid} / {key}: reviewed inputs changed; compare original pages again')
    slug = p['id'].removeprefix(f"tn-dge-g{p['grade']}-").removesuffix('-maths')
    edge = dict(version=VERSION, status='verified', classification=kind, method=method,
                grade=b['grade'], syllabus=EDITION, chapter=b['chapter'], kind=b['kind'], exercise=b['exercise'],
                item=key, label=b['label'], books={l:dict(sha256=r['sha256'],pages=b['pages'][l]) for l,r in sources.items()},
                paper=p['id'], sitting=sitting(p), year=p['year'], session=p['session'], slug=slug,
                examType='supplementary' if supplementary else 'regular',
                question=qid, task=task, number=q['number'], marks=q['marks'],
                section={1:'I',2:'II',3:'III',5:'III' if b['grade']==10 else 'IV',8:'IV'}[q['marks']],
                original=dict(url=p['officialSource']['pdfUrl'],sha256=p['officialSource']['sha256'],pages=q.get('pdfPages',[q['pdfPage']])))
    if q['solved'] and p['grade'] == 10:
        edge['solution'] = '/site/exam-papers/?'+f'paper={slug}&question={qid}&answer=1'
    if march_review and 'bookPart' in mapping:
        edge['bookPart'] = mapping['bookPart']
    edge['comparison'] = why
    return edge


def outputs():
    unlocated = []
    items, (papers, questions) = books(unlocated), exams()
    register = read(BOOKS)['books']
    ledger = read(LEDGER)['questions']
    decisions = [json.loads(s) for s in (OUT/'decisions.jsonl').read_text().splitlines()]
    held = []
    for row in read(OUT/'pending-papers.json'):
        if row['paper'] not in papers:
            held.append(row['question'])
            continue
        require(row['question'] in questions and questions[row['question']]['paperId']==row['paper'],
                f"Missing or changed paper route for {row['question']}")
        decisions.append(row)
    edges, seen = [], {}
    duplicate_decisions = 0
    for d in decisions:
        q=questions[d['question']]
        key=d['item'],d['task']
        if key in seen:
            require(seen[key]==d, ('conflicting decisions',key))
            duplicate_decisions += 1
            continue
        seen[key]=d
        edges.append(verified(d,q,papers[q['paperId']],items[d['item']],register,ledger))
    edges.sort(key=lambda e:(e['item'],-e['year'],e['paper'],e['task']))
    forward, reverse, sessions = defaultdict(list),defaultdict(list),{}
    for e in edges:
        part=e['task'].removeprefix(e['question']).lstrip('-')
        row = [e['question'],e['slug'],e['classification'],e['number'],part,e['marks']]
        if 'bookPart' in e:
            row.append(e['bookPart'])
        forward[e['item']].append(row)
        if 'solution' in e and e['method'] != 'march-bilingual-page-comparison':
            reverse[e['question']].append([e['item'],e['classification'],e['exercise'],e['label'],part])
        sessions[f"{e['grade']}/{e['slug']}"]=[e['sitting'],e['session']['en'],e['session']['ta'],e['examType']]
    index=dict(version=VERSION,frequent=FREQUENT_SITTINGS,byItem=forward,byQuestion=reverse,sessions=sessions)
    js='window.TriggleEchoIndex='+json.dumps(index,ensure_ascii=False,sort_keys=True,separators=(',',':'))+';\n'
    queue=[]
    reviewed={(e['question'],e['item']) for e in edges}
    rejected={(r['question'],r['item']) for r in read(OUT/'rejections.json')}
    require(not (reviewed & rejected), 'conflicting decisions')
    for qid, keys in sorted(candidates(items, questions).items()):
        for key in keys:
            if (qid,key) in reviewed or (qid,key) in rejected:
                continue
            b=items[key]
            queue.append(dict(question=qid, page=questions[qid]['pdfPage'], item=key, pages=b['pages'],
                              need='reconcile chapter and compare both originals' if b['chapter']!=questions[qid]['chapter']
                              else 'verify full diagram and givens on both pages' if b['diagram'] else
                              'compare bilingual givens, constraints, choices and complete requested result'))
    pending={r['item'] for r in queue}
    totals=defaultdict(Counter)
    for key,b in items.items():
        kinds={edge[2] for edge in forward.get(key,[])}
        group=totals[b['grade'],b['chapter'],b['kind']]
        group['total']+=1
        group['exact' if 'EXACT' in kinds else 'variantOnly' if kinds else 'unresolved' if key in pending else 'noVerifiedMatch']+=1
    stream=io.StringIO(newline='')
    writer=csv.writer(stream,lineterminator='\n')
    cols=['total','exact','variantOnly','noVerifiedMatch','unresolved']
    writer.writerow(['grade','chapter','kind',*cols])
    for group,counts in sorted(totals.items()):
        writer.writerow([*group,*[counts[k] for k in cols]])
    inventory = []
    for pid, p in sorted(papers.items()):
        pack = [q for q in questions.values() if q['paperId']==pid]
        if p['grade'] == 12:
            inventory.append(dict(paper=pid, grade=12, sitting=sitting(p), session=p['session'],
                                  year=p['year'], examType='supplementary' if p['session']['code'].endswith('-SUPP')
                                  else 'regular', questionRecords=len(pack), answerRoutes=0))
            continue
        inventory.append(dict(paper=pid, grade=p['grade'], subject='Mathematics', sitting=sitting(p),
                              session=p['session'], year=p['year'], examType='supplementary' if
                              p['session']['code'].endswith('-SUPP') else 'regular', language=p['language'],
                              paperCode=p.get('paperCode') or p['subject']['code'], series=p.get('series'),
                              original=p['officialSource'], crop=p['mathsOnlyPdf'], originalPageRange=p['pageRange'],
                              sourceVerification=p['verification'], questionRecords=len(pack),
                              answerRoutes=sum(q['solved'] for q in pack)))
    stats = dict(version=VERSION, edition=EDITION, duplicateDecisionsRemoved=duplicate_decisions, heldForPaperRoute=held, papers=inventory)
    return {EXAM/'echo-index.js':js, OUT/'sources.json':json.dumps(stats,ensure_ascii=False,indent=2)+'\n', OUT/'matches.jsonl':jsonl(edges),
            OUT/'unlocated.jsonl':jsonl(unlocated), OUT/'review-queue.jsonl':jsonl(queue),OUT/'coverage.csv':stream.getvalue()}


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check',action='store_true')
    args=parser.parse_args()
    for file,body in outputs().items():
        if args.check:
            require(file.is_file() and file.read_bytes()==body.encode(), f'Stale {file.relative_to(ROOT)}')
        else:
            file.write_bytes(body.encode())
