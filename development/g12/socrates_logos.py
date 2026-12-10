"""LOGOS: compile one mathematical skeleton into the existing bilingual overlay."""
import argparse
from collections import Counter
import hashlib
import json
from pathlib import Path
import re

LANGS = ('en', 'ta')
TOKEN = re.compile(r'\{\{math:([a-z][a-z0-9_-]{0,63})\}\}')
KEY = re.compile(r'[a-z][a-z0-9_-]{0,63}')
META = {'diagram', 'diagramPlacement', 'figureRequired', 'historical', 'key'}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def unique(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, f'Duplicate JSON key: {key}')
        result[key] = value
    return result


def read_json(path):
    return json.loads(path.read_text(encoding='utf-8'), object_pairs_hook=unique)


def fingerprint(value):
    raw = json.dumps(value, sort_keys=True, ensure_ascii=False, separators=(',', ':'), allow_nan=False)
    return hashlib.sha256(raw.encode('utf-8')).hexdigest()


def fields(value, expected, label):
    require(isinstance(value, dict) and set(value) == set(expected), f'Unexpected or missing fields: {label}')


def prose(value, label):
    require(isinstance(value, str) and 0 < len(value.strip()) <= 12000, f'Invalid text: {label}')
    require('«' not in value and '»' not in value, f'Use shared math tokens: {label}')
    return value


def clean_tokens(value, label):
    require('{{' not in value and '}}' not in value, f'Unknown or malformed token: {label}')
    return value


def refs(value, formulas, label):
    require(isinstance(value, list) and all(isinstance(r, str) and r in formulas for r in value),
            f'Unknown formula reference: {label}')
    return value


def render(text, expected, formulas, label):
    text = prose(text, label)
    require(Counter(TOKEN.findall(text)) == Counter(expected), f'Mathematical references differ: {label}')
    clean_tokens(TOKEN.sub('', text), label)
    result = TOKEN.sub(lambda m: '«' + formulas[m.group(1)] + '»', text)
    require(len(result) <= 12000, f'Expanded text too long: {label}')
    return result


def compile_record(skeleton, languages, row):
    fields(skeleton, {'source_sha256', 'formulas', 'plan_refs', 'check_refs', 'steps', 'metadata'}, 'skeleton')
    require(skeleton['source_sha256'] == fingerprint(row), 'Canonical source changed; regenerate skeleton')
    formulas = skeleton['formulas']
    require(isinstance(formulas, dict) and formulas, 'Missing shared formulas')
    for name, formula in formulas.items():
        require(KEY.fullmatch(name) is not None, 'Invalid formula ID')
        require(isinstance(formula, str) and 0 < len(formula.strip()) <= 12000, 'Invalid formula')
        require('«' not in formula and '»' not in formula and not TOKEN.search(formula), 'Nested markup in formula')
    plan = refs(skeleton['plan_refs'], formulas, 'plan')
    check = refs(skeleton['check_refs'], formulas, 'check')
    steps = skeleton['steps']
    require(isinstance(steps, list) and 1 <= len(steps) <= 5, 'Expected 1–5 scored stages')
    seen = set()
    used = set(plan + check)
    total = 0
    for step in steps:
        fields(step, {'id', 'm', 'math'}, 'stage')
        name, mark = step['id'], step['m']
        require(isinstance(name, str) and KEY.fullmatch(name) and name not in seen, 'Invalid or repeated stage ID')
        require(type(mark) is int and 1 <= mark <= 5, 'Invalid stage marks')
        used.update(refs(step['math'], formulas, name))
        require(len(step['math']) <= 12, 'Too many mathematical displays in stage')
        seen.add(name)
        total += mark
    require(used == set(formulas), 'Unused shared formula')
    require(any(step['math'] for step in steps), 'No shared mathematical displays')
    require(total in (1, 2, 3, 5), 'Invalid total marks')
    require(not row.get('options') or total == 1, 'MCQ must carry one mark')
    meta = skeleton['metadata']
    require(isinstance(meta, dict) and set(meta) <= META and 'diagram' in meta, 'Invalid overlay metadata')
    fields(languages, LANGS, 'languages')
    result = dict(meta)
    for lang in LANGS:
        entry = languages[lang]
        fields(entry, {'plan', 'check', 'titles'}, lang)
        fields(entry['titles'], seen, f'{lang} titles')
        result['plan' + lang.title()] = render(entry['plan'], plan, formulas, f'{lang} plan')
        result['check' + lang.title()] = render(entry['check'], check, formulas, f'{lang} check')
    result['steps'] = [dict(m=s['m'], en=clean_tokens(prose(languages['en']['titles'][s['id']], 'en title'), 'en title'),
                            ta=clean_tokens(prose(languages['ta']['titles'][s['id']], 'ta title'), 'ta title'),
                            math=[formulas[r] for r in s['math']]) for s in steps]
    return result


def compile_batch(skeletons, translations, rows):
    require(isinstance(skeletons, dict) and skeletons, 'Missing skeletons')
    fields(translations, skeletons, 'translation route coverage')
    by_id = {}
    for row in rows:
        require(row['id'] not in by_id, 'Duplicate canonical route')
        by_id[row['id']] = row
    output = {}
    for rid in sorted(skeletons):
        require(rid in by_id, f'Unknown canonical route: {rid}')
        require(rid != 'g12-ch6-ex6.1-q9', 'Dedicated pilot is outside LOGOS')
        output[rid] = compile_record(skeletons[rid], translations[rid], by_id[rid])
    return output


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest='action', required=True)
    info = sub.add_parser('fingerprints')
    info.add_argument('--chapter', type=int, required=True, choices=range(1, 13))
    compile_cmd = sub.add_parser('compile')
    compile_cmd.add_argument('--skeletons', type=Path, required=True)
    compile_cmd.add_argument('--translations', type=Path, required=True)
    compile_cmd.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    from build import content, REPO
    rows = content()
    if args.action == 'fingerprints':
        selected = {r['id']: fingerprint(r) for r in rows if r['id'].startswith(f'g12-ch{args.chapter}-')}
        print(json.dumps(selected, indent=2, sort_keys=True))
        return
    output = compile_batch(read_json(args.skeletons), read_json(args.translations), rows)
    destination = args.output.resolve()
    require(destination != REPO and REPO not in destination.parents, 'Write a new fragment outside the checkout')
    with destination.open('x', encoding='utf-8') as handle:
        json.dump(output, handle, ensure_ascii=False, indent=2, allow_nan=False)
        handle.write('\n')
    print(f'LOGOS compiled {len(output)} bilingual routes; independent review and existing schema/CI checks required.')


if __name__ == '__main__':
    main()
