"""Verify bilingual edition anchors, item IDs and wording fields. PDFs stay local."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re
import subprocess

from build import HERE, REPO, content
from edition2025.legacy import TEXTBOOK_EXERCISES
from edition2025.ch2_ex2_5_to_2_7 import EX27
from edition2025.ch3_ex3_1 import SOURCE as EX31
from edition2025.ch3_ex3_7 import SOURCE as EX37
from edition2025.ch4_ex4_6 import SOURCE as EX46
from edition2025.ch5_ex5_6 import SOURCE as EX56
from edition2025.ch6_ex6_10 import SOURCE as EX610
from edition2025.ch7_ex7_5 import SOURCE as EX75
from edition2025.ch7_ex7_10 import SOURCE as EX710
from edition2025.ch8_ex8_8 import SOURCE as EX88
from edition2025.ch9_ex9_10 import SOURCE as EX910
from edition2025.ch10_ex10_9 import SOURCE as EX109
from edition2025.ch10_ex10_8 import SOURCE as EX108
from edition2025.ch11_ex11_2 import SOURCE as EX112
from edition2025.ch11_ex11_3 import SOURCE as EX113
from edition2025.ch11_ex11_4 import SOURCE as EX114
from edition2025.ch11_ex11_5 import SOURCE as EX115
from edition2025.ch11_ex11_6 import SOURCE as EX116
from edition2025.ch12_ex12_1 import SOURCE as EX121
from edition2025.ch12_ex12_3 import SOURCE as EX123


def verify(source):
    inventory = json.loads((HERE/'edition2025/inventory.json').read_text())
    manifest = json.loads((REPO/inventory['manifest']).read_text())
    exercises = inventory['exercises']
    assert len(exercises) == 92
    assert sum(row['main'] for row in exercises) == 784
    assert sum(row['mcq'] for row in exercises) == 250
    printed_keys = {}
    complex_keys = {}
    if source:
        for book in (b for b in manifest['books'] if b['grade'] == 12):
            lang, vol = book['medium'], book['volume']
            path = source / f'{lang}{vol}.pdf'
            assert hashlib.sha256(path.read_bytes()).hexdigest() == book['sha256'], path
            pages = subprocess.check_output(['pdftotext','-layout',str(path),'-']).decode().split('\f')
            assert len(pages)-1 == book['pdfPages']
            for exercise in (e for e in exercises if e['volume']==vol):
                page = pages[exercise[lang+'Pdf']-1]
                heading = 'EXERCISE' if lang=='en' else 'பயிற்சி'
                assert re.search(heading+r'\s*'+re.escape(exercise['exercise'])+r'(?!\d)',page), exercise
            if vol==1:
                key_page=291 if lang=='en' else 319
                key_heading=r'(?:Exercise|பயிற்சி)\s*1\.8'
                key_table=re.split(key_heading,pages[key_page-1],flags=re.I)[1]
                values=[int(k) for k in re.findall(r'\(([1-4])\)',key_table)[:25]]
                assert len(values)==25
                printed_keys[lang]=values
                complex_key_page = 292 if lang == 'en' else 320
                complex_key = re.split(r'(?:Exercise|பயிற்சி)\s*2\.9', pages[complex_key_page-1], flags=re.I)[1]
                complex_keys[lang] = [int(choice) for choice in re.findall(r'\(([1-4])\)', complex_key)[:25]]
                assert len(complex_keys[lang]) == 25
                polynomial_reference = EX37['printedAnswerKey']
                polynomial_key_page = polynomial_reference[lang+'PdfPage']
                polynomial_key = re.split(r'(?:Exercise|பயிற்சி)\s*3\.7', pages[polynomial_key_page-1], flags=re.I)[1]
                assert [int(choice) for choice in re.findall(r'\(([1-4])\)', polynomial_key)[:10]] == polynomial_reference['choices']
                ch4_key_page = 295 if lang == 'en' else 323
                ch4_key = re.split(r'(?:Exercise|பயிற்சி)\s*4\.6', pages[ch4_key_page-1], flags=re.I)[1]
                assert [int(choice) for choice in re.findall(r'\(([1-4])\)', ch4_key)[:20]] == EX46['printedAnswerKey']
                ch5_key_page = 297 if lang == 'en' else 325
                ch5_key = re.split(r'(?:Exercise|பயிற்சி)\s*5\.6', pages[ch5_key_page-1], flags=re.I)[1]
                assert [int(choice) for choice in re.findall(r'\(([1-4])\)', ch5_key)[:25]] == EX56['printedAnswerKey']
                ch6_key_page = 299 if lang == 'en' else 327
                ch6_key = re.split(r'(?:Exercise|பயிற்சி)\s*6\.10', pages[ch6_key_page-1], flags=re.I)[1]
                assert [int(choice) for choice in re.findall(r'\(([1-4])\)', ch6_key)[:25]] == EX610['printedAnswerKey']
            elif vol==2:
                key_page = 260 if lang == 'en' else 277
                key_table = re.split(r'(?:Exercise|பயிற்சி)\s*7\.10', pages[key_page-1], flags=re.I)[1]
                actual = [int(choice) for choice in re.findall(r'\(([1-4])\)', key_table)[:20]]
                assert actual == [q['printedKey'][lang] for q in EX710['questions'].values()]
                ch8_key_page = 261 if lang == 'en' else 278
                ch8_key = re.split(r'(?:Exercise|பயிற்சி)\s*8\.8', pages[ch8_key_page-1], flags=re.I)[1]
                assert [int(choice) for choice in re.findall(r'\(([1-4])\)', ch8_key)[:15]] == EX88['printedAnswerKey']
                ch9_key_page = 262 if lang == 'en' else 278
                ch9_key = re.split(r'(?:Exercise|பயிற்சி)\s*9\.10', pages[ch9_key_page-1], flags=re.I)[1]
                assert [int(choice) for choice in re.findall(r'\(([1-4])\)', ch9_key)[:20]] == EX910['printedAnswerKey']
                ch10_key_page = 263 if lang == 'en' else 280
                ch10_key = re.split(r'(?:Exercise|பயிற்சி)\s*10\.9', pages[ch10_key_page-1], flags=re.I)[1]
                assert [int(choice) for choice in re.findall(r'\(([1-4])\)', ch10_key)[:25]] == EX109['printedAnswerKey']
                ch11_key_page = 266 if lang == 'en' else 282
                ch11_key = re.split(r'(?:Exercise|பயிற்சி)\s*11\.6', pages[ch11_key_page-1], flags=re.I)[1]
                assert [int(choice) for choice in re.findall(r'\(([1-4])\)', ch11_key)[:20]] == EX116['printedAnswerKey']
                ch12_key_page = 268 if lang == 'en' else 284
                ch12_key = re.split(r'(?:Exercise|பயிற்சி)\s*12\.3', pages[ch12_key_page-1], flags=re.I)[1]
                assert [int(choice) for choice in re.findall(r'\(([1-4])\)', ch12_key)[:20]] == EX123['printedAnswerKey']
            print(f'PASS {path.name}, {book["pdfPages"]} pages, SHA-256 and source exercise headings.')
    all_rows = content()
    assert len({q['id'] for q in all_rows}) == len(all_rows)
    example_pages = {}
    for batch in (1, 2, 3):
        path = REPO / f'docs/curriculum/grade-12/eureka-xii-batch-{batch:02}-ledger.json'
        register = json.loads(path.read_text())
        for entry in register.get('records', register.get('items')):
            assert entry['id'] not in example_pages, entry['id']
            example_pages[entry['id']] = {lang: entry[lang+'PrintedPage'] for lang in ('en', 'ta')}
    examples = [q for q in all_rows if q.get('kind') == 'textbook-example']
    assert len(examples) == len(example_pages) == 467
    assert {q['id']: q['pages'] for q in examples} == example_pages
    rows = [q for q in all_rows if q.get('kind') != 'textbook-example']
    if printed_keys:
        assert printed_keys['en']==printed_keys['ta']
        mcqs=[q for q in rows if q['exercise']=='1.8']
        for q,key in zip(mcqs,printed_keys['en'],strict=True):
            if q['key']=='22':assert key==4 and q['correct']==[2,4]
            else:assert q['correct']==[key],q['id']
        assert complex_keys['en'] == complex_keys['ta']
        complex_mcqs = [q for q in rows if q['exercise'] == '2.9']
        for q, key in zip(complex_mcqs, complex_keys['en'], strict=True):
            assert q['correct'] == [key], q['id']
            if q['key'] == '8':
                assert key == 1 and q['correctByLanguage']['ta'] == [3]
            else:
                assert q.get('correctByLanguage', {}).get('ta', q['correct']) == [key], q['id']
        print('PASS paired printed answer keys for all 12 objective exercises; Exercise 2.9 Q8 retains its Tamil mathematical correction.')
    grouped = Counter(q['exercise'] for q in rows)
    assert grouped == {e['exercise']:e['terminal'] for e in exercises if 'terminal' in e}
    assert len({q['id'] for q in rows}) == len(rows)
    expected_main = {e['exercise']: e['main'] for e in exercises if 'terminal' in e}
    by_number = Counter(ex for ex, _ in {(q['exercise'], q['key'].split('-')[0]) for q in rows})
    assert by_number == expected_main, by_number
    ledger = json.loads((REPO/'docs/curriculum/grade-12/completion-ledger.json').read_text())
    ledger_rows = {}
    for chapter in ledger['chapters'].values():
        for exercise, entry in chapter['exercises'].items():
            assert entry['terminalItems'] == grouped[exercise], exercise
            for question_id, evidence in entry['questions'].items():
                assert question_id not in ledger_rows, question_id
                assert evidence['status'] != 'missing', question_id
                ledger_rows[question_id] = evidence
    assert ledger_rows.keys() == {row['id'] for row in rows}
    offsets = {e['exercise']: (8 if e['volume'] == 1 else 4) for e in exercises}
    for row in rows:
        expected_pages = {lang: row['pages'][lang] + offsets[row['exercise']] for lang in ('en', 'ta')}
        assert ledger_rows[row['id']]['sourcePdf'] == expected_pages, row['id']
    print(f'PASS {len(ledger_rows)} unique ledger IDs and both PDF anchors match the reviewer build.')
    blocks = 0
    inline_drift = set()
    for q in rows:
        assert q['prompt'] and q['quick'] and q['deep'] and q['answer']
        if q['exercise']=='1.8':assert len(q['options'])==4 and q['correct']
        for b in q['prompt']+q['quick']+q['deep']+[q['answer']]+q.get('options',[]):
            if bool(b['en'].strip()) != bool(b['ta'].strip()):
                # The two editions place the words around the shared formula differently.
                assert q['exercise'] == '2.7', q['id']
                assert q['prompt'] == EX27['questions'][q['key']]['prompt'] and b in q['prompt'], q['id']
            assert b['math'] or b['en'].strip() or b['ta'].strip(), q['id']
            if b['ta']:assert re.search('[\u0b80-\u0bff]',b['ta']) or b['ta']==b['en'],q['id']
            if Counter(re.findall('«([^»]+)»', b['en'])) != Counter(re.findall('«([^»]+)»', b['ta'])):
                # The Chapter 2 legacy content uses separately authored prose.
                # Record this signal for semantic review rather than equating it
                # with a mathematical error.
                if q['chapter'] == 2:
                    inline_drift.add(q['id'])
                else:
                    source_differences = {
                        '1.1': TEXTBOOK_EXERCISES[1], '1.3': TEXTBOOK_EXERCISES[3],
                        '3.1': EX31, '3.7': EX37, '7.5': EX75, '8.8': EX88, '10.8': EX108,
                        '11.2': EX112, '11.3': EX113, '11.4': EX114, '11.5': EX115, '11.6': EX116,
                        '12.1': EX121, '12.3': EX123,
                    }
                    assert q['exercise'] in source_differences, q['id']
                    evidence = source_differences[q['exercise']]['questions'][q['key']]
                    source_difference = evidence.get('sourceNotationDifference') or evidence.get('sourceDiscrepancy')
                    assert source_difference and b in evidence['prompt'], q['id']
            blocks += 1
    print(f'REVIEW {len(inline_drift)} Chapter 2 items with different inline expressions.')
    print(f'PASS 92 exercises, 784 numbered questions, 250 MCQs in inventory. {len(rows)} authored terminal items across {len(grouped)} exercises; {blocks} bilingual blocks including shared formulas.')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('source',type=Path,nargs='?',help='Directory containing en1.pdf, ta1.pdf, en2.pdf and ta2.pdf')
    verify(parser.parse_args().source)
