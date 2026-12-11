"""Shared preview representation; each medium uses the same authored formulas."""
from fractions import Fraction
import json
from pathlib import Path
import re


def pair(en, ta):
    return {"en": en, "ta": ta}


def block(en="", ta="", *math):
    return {"en": en, "ta": ta, "math": list(math)}


def number(x):
    x = Fraction(x)
    if x.denominator == 1:
        return str(x.numerator)
    sign = "-" if x < 0 else ""
    return sign + r"\frac{%d}{%d}" % (abs(x.numerator), x.denominator)


def matrix(rows, augmented=False):
    body = r"\\".join("&".join(str(n) if isinstance(n,str) else number(n) for n in row) for row in rows)
    if augmented:
        return r"\left[\begin{array}{" + "r"*(len(rows[0])-1) + "|r}" + body + r"\end{array}\right]"
    return r"\begin{bmatrix}" + body + r"\end{bmatrix}"


def item(ex, key, en_page, ta_page, prompt, quick, deep, answer, **extra):
    return dict(id=f"g12-ch1-ex1.{ex}-q{key}", chapter=1, exercise=f"1.{ex}", key=key,
                pages=pair(en_page,ta_page), prompt=prompt, quick=quick, deep=deep,
                answer=answer, **extra)


def ch2_item(ex, key, en_page, ta_page, prompt, quick, deep, answer, **extra):
    return dict(id=f"g12-ch2-ex2.{ex}-q{key}", chapter=2, exercise=f"2.{ex}", key=key,
                pages=pair(en_page,ta_page), prompt=prompt, quick=quick, deep=deep,
                answer=answer, **extra)


def textbook_source(filename):
    path = Path(__file__).parents[2] / 'site/data/textbook-fidelity' / filename
    return json.loads(path.read_text(encoding='utf-8'))


def textbook_item(source, key, quick, deep, answer, **extra):
    chapter, exercise = source['chapter'], source['exercise']
    row = source['questions'][key]
    provenance = {'volume': source['volume'], 'pdfOffset': source['pdfOffset']} if source['volume'] != 1 else {}
    if 'figure' in row:
        extra.setdefault('figure', row['figure'])
    if 'assessmentHold' in row:
        hold = row['assessmentHold']
        reason = row.get('sourceDiscrepancy')
        if hold not in (['en'], ['ta'], ['en', 'ta']) or not isinstance(reason, str) or not reason.strip():
            raise ValueError(f'Invalid source assessment hold for exercise {exercise}, question {key}')
        extra['assessmentHold'] = hold
    if row.get('assessmentOverlay'):
        if len(row.get('assessmentHold', [])) != 1 or 'options' in row:
            raise ValueError(f'A language-limited rubric needs one held language and a written answer: {exercise}, {key}')
        extra['assessmentOverlay'] = True
    if 'assessmentNote' in row:
        note = row['assessmentNote']
        if (not isinstance(note, dict) or set(note) != {'en', 'ta'}
                or not all(isinstance(value, str) for value in note.values()) or not any(note.values())):
            raise ValueError(f'Invalid assessment note: {exercise}, {key}')
        extra['assessmentNote'] = note
    return dict(
        id=f'g12-ch{chapter}-ex{exercise}-q{key}', chapter=chapter, exercise=exercise, key=key,
        pages=pair(row['enPage'], row['taPage']), prompt=row['prompt'],
        quick=quick, deep=deep, answer=answer, **provenance, **extra,
    )
