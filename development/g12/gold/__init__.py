"""Compile the bilingual reference notes. Shared TeX is authored once, never inferred."""
from pathlib import Path
import re

HERE = Path(__file__).parent
CHAPTERS = (3, 4, 5, 6)
GROUPS = {'D': 'definitions', 'F': 'formulas', 'T': 'theorems'}
NUMBERS = {3: (2, 7), 4: (8, 10), 5: (5, 6), 6: (8, 23)}
PAGES = {3: (97, 103), 4: (129, 142), 5: (172, 189), 6: (221, 241), 7: (282, 310)}


def bilingual(line):
    en, ta = line.split('|')
    if not re.search('[a-zA-Z]', en) or not re.search('[அ-ஹ]', ta):
        raise ValueError(line)
    return dict(en=en, ta=ta)


def chapter(n, rows):
    items = []
    ids = {q['id'] for q in rows if q['chapter'] == n and q.get('kind') == 'textbook-example'}
    exercises = {str(q['exercise']) for q in rows if q['chapter'] == n and not q.get('options')
                 and q.get('kind') != 'textbook-example'}
    for raw in (HERE / f'{n}.txt').read_text().strip().split('\n\n'):
        header, title, *lines = raw.strip().splitlines()
        flags, slug, en, ta, example, exercise, *diagram = header.split()
        link = f'g12-ch{n}-example-{n}.{example}'
        if exercise not in exercises or link not in ids or any(x['id'] == slug for x in items):
            raise ValueError(header)
        for i, pages in enumerate((en, ta)):
            if not all(PAGES[n][i] <= int(p) < PAGES[n+1][i] for p in pages.split('-')):
                raise ValueError(header)
        groups = {GROUPS[g]: number for g, number in re.findall(r'([DFT])(\d*)', flags)}
        item = dict(id=slug, groups=groups, title=bilingual(title), pages=dict(en=en, ta=ta),
                    example=link, exercise=exercise, diagram=diagram[0] if diagram else None)
        mode = 'main'
        for line in lines:
            if line.startswith('='):
                item[mode].extend({'tex': tex} for tex in line[1:].split(';;'))
            else:
                mode = {'!': 'exam', '>': 'detail', '+': 'apply', '?': 'why'}.get(line[0], 'main')
                item.setdefault(mode, []).append(bilingual(line if mode == 'main' else line[1:]))
        if not item.get('apply') or not any('tex' in b for b in item['main']):
            raise ValueError(header)
        if 'theorems' in groups and (not item.get('exam') or len(item.get('detail', [])) < 3):
            raise ValueError(header)
        items.append(item)
    for group, count in zip(('definitions', 'theorems'), NUMBERS[n]):
        numbered = [int(i['groups'][group]) for i in items if i['groups'].get(group)]
        if sorted(numbered) != list(range(1, count+1)):
            raise ValueError(f'Chapter {n} {group}: {numbered}')
    return items
