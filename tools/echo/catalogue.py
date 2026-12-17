"""Read the maintained catalogues. Scores select candidates for review only."""
import hashlib
import json
import math
import re
import subprocess
import sys
import unicodedata
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOC = ROOT / 'docs/exam-intelligence'
EXAM = ROOT / 'site/exam-papers'
sys.path.insert(0, str(ROOT / 'development/g12'))
from build import content as grade12_rows


def read(path):
    return json.loads(path.read_text())


def digest(value):
    return hashlib.sha256(json.dumps(value, ensure_ascii=False, sort_keys=True).encode()).hexdigest()


def books(unlocated=None):
    tasks = defaultdict(list)
    for line in (DOC / 'g10-practice/textbook/source-tasks.jsonl').read_text().splitlines():
        task = json.loads(line)
        if unlocated is not None and not task['ids']:
            unlocated.append(dict(grade=10,chapter=task['chapter'],exercise=task['exercise'],
                                  question=task['q'],part=task['part'],pages=task['pdf'],
                                  reason='Printed task has no routed item in the 2025 crosswalk'))
        for key in task['ids']:
            tasks[key].append(task)
    examples = read(ROOT / 'docs/curriculum/grade-10/euclid-shield-v1-inventory.json')
    pages = {f"c10-{ch['number']}-example-{ch['number']}-{n}": {'en': [en], 'ta': [ta]}
             for ch in examples['chapters'] for n, en, ta in ch['records']}
    items = {}
    for q in json.loads(subprocess.check_output(['node', str(ROOT / 'tools/echo/grade10.cjs')])):
        key = q['id']
        located = tasks.get(key, [])
        if not located and key not in pages:
            if unlocated is not None:
                unlocated.append(dict(grade=10,chapter=q['chapter'],exercise=q['exercise'],item=key,
                                      reason='Reader item has no verified 2025 source identity'))
            continue
        loc = pages.get(key) or {l: sorted({p for row in located for p in row['pdf'][l]}) for l in ('en', 'ta')}
        items[key] = dict(grade=10, chapter=q['chapter'], kind='example' if key in pages else 'exercise',
                          exercise=q['exercise'], pages=loc, label=q['label']['en'],
                          prompt=q['q'], math=q.get('questionMath'), options=q.get('options'),
                          diagram=q['diagram'], issues=[r[l+'Issue'] for r in located for l in ('en','ta') if r[l+'Issue']])
    for q in grade12_rows():
        ch = int(q['chapter'])
        vol = 1 if ch <= 6 else 2
        loc = {l: [q['pages'][l] + (8 if vol == 1 else 4)] for l in ('en','ta') if isinstance(q.get('pages',{}).get(l), int)}
        items[q['id']] = dict(grade=12, chapter=ch, kind='example' if q.get('kind')=='textbook-example' else 'exercise',
                              exercise=q['exercise'], label=q['key'], pages=loc,
                              prompt={l:' '.join(p.get(l,'') for p in q['prompt']) for l in ('en','ta')},
                              math=[p.get('math') for p in q['prompt']], options=q.get('options'), diagram=q.get('figure') or False, issues=[])
    return items


def exams():
    available = set(json.loads(subprocess.check_output(['node', str(ROOT / 'tools/echo/available.cjs')])))
    papers, questions = {}, {}
    # Grade 12 evidence is metadata only. No paper, prompt or answer is shipped.
    facts = read(DOC / 'echo/grade12-facts.json')
    papers.update(facts['sessions'])
    for key, row in facts['records'].items():
        paper = papers[row['paperId']]
        assert key.startswith(paper['id']+'-q') and paper['grade'] == 12
        assert all(paper['pageRange']['start'] <= n <= paper['pageRange']['end']
                   for n in row.get('pdfPages', [row['pdfPage']]))
        questions[key] = dict(row, id=key, grade=12, year=paper['year'])
    for grade, manifest in ((10,'manifest.json'),):
        for p in read(EXAM / manifest)['papers']:
            session = p['id'].removeprefix(f'tn-dge-g{grade}-').removesuffix('-maths')
            supp = p['session']['code'].endswith('-SUPP')
            path = 'papers/'+(session if supp else str(p['year']))+'.json'
            pack = read(EXAM / path)
            assert p['id'] not in papers and p['verification']['status']=='verified'
            local = EXAM / p['mathsOnlyPdf']['path']
            assert hashlib.sha256(local.read_bytes()).hexdigest()==p['mathsOnlyPdf']['sha256'], local
            papers[p['id']] = p
            for q in pack['index']['questions']:
                key = q['id']
                assert key not in questions and q.get('paperId', p['id'])==p['id'] and q['year']==p['year'], key
                assert all(p['pageRange']['start'] <= n <= p['pageRange']['end']
                           for n in q.get('pdfPages', [q['pdfPage']])), key
                questions[key] = dict(q, grade=grade, paperId=p['id'], prompt=pack['prompts'].get(key,{}),
                                      solved=key in available)
            if p.get('pdfOnly') and supp:
                assert not pack['index']['questions'] and not pack['index']['solutions'], p['id']
                for q in supplementary_questions(p):
                    assert q['id'] not in questions, q['id']
                    questions[q['id']] = q
    return papers, questions


def supplementary_questions(paper):
    """Read internal source records for a PDF-only paper with no worked answers."""
    grade = paper['grade']
    paper_id = paper['id']
    source = DOC / 'echo/supplementary' / (paper_id + '.jsonl')
    if not source.is_file():
        return []
    sections = ((14, 1), (28, 2), (42, 5), (44, 8)) if grade == 10 else ((20, 1), (30, 2), (40, 3), (47, 5))
    compulsory = (28, 42) if grade == 10 else (30, 40)
    expected = [str(n) for n in range(1, sections[2][0] + 1)] + [
        str(n) + branch for n in range(sections[2][0] + 1, sections[3][0] + 1) for branch in 'AB']
    rows = [json.loads(line) for line in source.read_text().splitlines()]
    assert [q['number'] for q in rows] == expected, paper_id
    for q in rows:
        printed = q['number']
        number = int(printed.rstrip('AB'))
        branch = printed[-1].lower() if printed[-1] in 'AB' else ''
        section, marks = next((i + 1, marks) for i, (last, marks) in enumerate(sections) if number <= last)
        assert q['id'] == f'{paper_id}-q{number:02d}' + ('-' + branch if branch else ''), q['id']
        assert q['marks'] == marks and q['section'] == ('I', 'II', 'III', 'IV')[section - 1], q['id']
        assert q.get('orGroup') == (str(number) if branch else None), q['id']
        assert q['requirement'] == ('choose_one_alternative' if branch else
                                    'compulsory' if marks == 1 or number in compulsory else 'optional'), q['id']
        pages = q['pdfPages']
        assert pages and pages == sorted(set(pages)) and all(
            paper['pageRange']['start'] <= page <= paper['pageRange']['end'] for page in pages), q['id']
        assert 1 <= q['chapter'] <= (8 if grade == 10 else 12) and q['prompt']['en'].strip(), q['id']
        if marks == 1:
            assert len(q['prompt'].get('options', [])) == 4, q['id']
        assert q['sourceStatus'] in ('verified', 'unresolved'), q['id']
        assert (q['sourceStatus'] == 'unresolved') == bool(q.get('sourceIssue')), q['id']
        assert bool(q.get('requiredFigure')) == bool(q.get('figureEvidence')), q['id']
        assert not {'solved', 'solution', 'answerStatus'} & q.keys(), q['id']
        q.update(grade=grade, year=paper['year'], paperId=paper_id, pdfPage=pages[0], solved=False)
    return rows


def prompt_text(prompt, lang='en'):
    text = prompt.get(lang, '')
    for i, formula in enumerate(prompt.get('notation', [])):
        text = text.replace('{{'+str(i)+'}}',formula['fallback'])
    return ' '.join([text, *prompt.get('parts', [])]) if lang == 'en' else text


def features(text):
    # Preserve case, sign, brackets, units, indices and matrix order. Plain PDF
    # strings and LaTeX can generate different candidates; neither proves equality.
    text = unicodedata.normalize('NFC', text).replace('−', '-')
    for alphabet, digits, marker in [('⁰¹²³⁴⁵⁶⁷⁸⁹⁻', '0123456789-', '^'),
                                      ('₀₁₂₃₄₅₆₇₈₉₋', '0123456789-', '_')]:
        text = re.sub('['+alphabet+']+', lambda m: marker+'('+m[0].translate(str.maketrans(alphabet,digits))+')', text)
    text = text.replace('⁄','/').replace('\\dfrac','\\frac').replace('\\tfrac','\\frac')
    for char, fraction in {'½':'(1/2)', '⅓':'(1/3)', '⅔':'(2/3)', '¼':'(1/4)', '¾':'(3/4)'}.items():
        text = text.replace(char, fraction)
    for command, symbol in [(r'\sqrt','√'),(r'\times','×'),(r'\div','÷'),
                            (r'\leq','≤'),(r'\geq','≥'),(r'\cdot','·')]:
        text = re.sub(re.escape(command)+r'(?![A-Za-z])', lambda _:symbol, text)
    text = re.sub(r'\\frac\{(-?\d+)\}\{(-?\d+)\}', r'(\1/\2)', text)
    text = re.sub(r'([\^_])(?:\{(-?\d+)\}|(\d+))', lambda m:m[1]+'('+(m[2] or m[3])+')', text)
    text = re.sub(r'\\vec\{([A-Za-z])\}', r'\1⃗', text)
    text = re.sub(r'√\{([A-Za-z]|\d+)\}', r'√\1', text)
    # Tamil vowel marks must stay bound to the consonant.
    tokens = re.findall(r'\\[a-zA-Z]+|[0-9]+(?:\.[0-9]+)?|[\u0B80-\u0BFF]+|[^\W\d_]+|[^\s]',text)
    return set(tokens) | {a+' '+b for a,b in zip(tokens,tokens[1:])}


def bilingual_features(text):
    return {(l, feature) for l in ('en','ta') for feature in features(text[l])}


def candidates(items, questions):
    index = defaultdict(set)
    vectors = {}
    for key, b in items.items():
        tokens = bilingual_features(b['prompt'])
        vectors[key] = tokens
        for token in tokens:
            index[b['grade'], token].add(key)
    result = {}
    for qid, q in questions.items():
        if q['grade'] == 12:
            continue  # No source text for similarity searches.
        tokens = bilingual_features({l:prompt_text(q['prompt'],l) for l in ('en','ta')})
        scores = Counter()
        for token in sorted(tokens):
            batch = index[q['grade'], token]
            weight = math.log((len(items)+1)/(len(batch)+1))
            for key in batch:
                scores[key] += weight
        scores = {k:round(v/math.sqrt(max(len(tokens)*len(vectors[k]),1)),4) for k,v in scores.items()}
        result[qid] = sorted((k for k in scores if scores[k]>=1.35),key=lambda k:(-scores[k],k))[:4]
    return result
