"""Detailed-only working for the private Volume I reader.

The short authoring key names exactly one existing question, never a range.
One-based stage numbers and zero-based equation offsets follow GURU. Keep
the review evidence out of the reader payload and of the scoring data.
"""
import json
from pathlib import Path
import re

from content import block
from .rasipuram_corrections import corrections
from . import rasipuram_equations, rasipuram_mcq3
from . import rasipuram_trigonometry, rasipuram_mcq4
from . import rasipuram_conics, rasipuram_examples5, rasipuram_mcq5
from . import rasipuram_vectors, rasipuram_examples6, rasipuram_mcq6


CHAPTERS = {
    3: (rasipuram_equations, rasipuram_mcq3),
    4: (rasipuram_trigonometry, rasipuram_mcq4),
    5: (rasipuram_conics, rasipuram_examples5, rasipuram_mcq5),
    6: (rasipuram_vectors, rasipuram_examples6, rasipuram_mcq6),
}


def question_id(key):
    example = re.fullmatch(r'E([3-6])\.(\d+)', key)
    if example:
        return f'g12-ch{example[1]}-example-{key[1:]}'
    exercise, part = key.split('/')
    return f'g12-ch{exercise[0]}-ex{exercise}-q{part}'


def contributions():
    records = {}

    def add(key, step, principles, en, ta, *math, at=0, replace=0, check='', blocker=''):
        rid = question_id(key)
        if not rid.startswith(f'g12-ch{chapter}-') or rid in previous:
            raise ValueError(f'Overlapping or misplaced contribution: {rid}')
        record = records.setdefault(rid, [])
        ids = [int(n) for n in principles.split()]
        if not ids or not all(1 <= n <= 45 for n in ids):
            raise ValueError(f'Unknown principle: {rid}')
        if step and (not en.strip() or not re.search('[஀-௿]', ta) or not math):
            raise ValueError(f'Incomplete bilingual derivation: {rid}')
        note = block(en, ta, *math)
        if at:
            note['at'] = at
        if replace:
            note['replaceCount'] = replace
        record.append(dict(step=step, note=note, principles=ids, check=check, blocker=blocker))

    for chapter, modules in CHAPTERS.items():
        for module in modules:
            previous = set(records)
            module.contribute(add)
    return records


def attach(rows):
    """Fail closed on stale IDs, missing review evidence and invalid offsets."""
    authored = contributions()
    readings = {question_id(key): value for key, value in corrections().items()}
    if not readings.keys() <= authored.keys():
        raise ValueError('Unknown textbook correction route')
    path = Path(__file__).parents[1] / 'web/socrates-ch6-data.js'
    overlays = json.loads(path.read_text().removeprefix('window.SocratesGrade12 = ').strip().removesuffix(';'))
    for q in rows:
        if q['chapter'] not in CHAPTERS:
            continue
        rid = q['id']
        entries = authored.pop(rid, [])
        if not any(entry['check'] for entry in entries):
            raise ValueError(f'Missing mathematical check for {rid}')
        if 'derivations' in q or 'walkthroughs' in q:
            raise ValueError(f'Existing GURU content for {rid}')
        if q['chapter'] == 5:
            rasipuram_examples5.refine(q)
            if rid == 'g12-ch5-ex5.6-q20':
                q['detailWhy'] = block(
                    r'The focus is «(3,4)» and the directrix is the «x»-axis. The coefficient of «y^2» is «e^2», so take its positive square root.',
                    r'குவியம் «(3,4)», இயக்குவரை «x»-அச்சு. «y^2»-இன் கெழு «e^2» என்பதால் அதன் நேர்ம வர்க்கமூலத்தை எடுக்க.')
        if q['chapter'] == 4:
            rasipuram_trigonometry.refine(q)
        if q['chapter'] == 3:
            rasipuram_equations.refine(q)
        if rid == 'g12-ch6-ex6.3-q4-i':
            q['detailWhy'] = block(
                'Inside the brackets on the left, take the cross product of the first two vectors. '
                'On the right the scalar products are ordinary numbers that multiply the indicated '
                'vectors. Compare all three resulting components.', q['deep'][0]['ta'])
        if rid in readings:
            q['detailCorrection'] = readings[rid]
        end = {}
        for entry in entries:
            step, note = entry['step'], entry['note']
            if not step:  # Existing reasoning retained.
                continue
            at, count = note.get('at', 0), note.get('replaceCount', 0)
            if rid not in overlays:
                # Unscored, source-sensitive prompts retain their assessment
                # holds and have only the existing Understand Deeply disclosure.
                if not q.get('assessmentHold') or step != 1 or at or count:
                    raise ValueError(f'Unexpected disclosure: {rid}')
                q.setdefault('detailConditions', []).append(note)
                continue
            steps = overlays[rid]['steps']
            if not (1 <= step <= len(steps) and end.get(step, 0) <= at
                    and 0 <= count <= len(steps[step-1]['math']) - at):
                raise ValueError(f'Invalid insertion: {rid} step {step} at {at}')
            end[step] = at + count
            q.setdefault('derivations', {}).setdefault(step, []).append(note)
    if authored:
        raise ValueError(f'Unmatched Detailed Mode IDs: {list(authored)}')
