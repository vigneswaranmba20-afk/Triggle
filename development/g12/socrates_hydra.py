"""HYDRA: deterministic authoring assignments and guarded fragment assembly."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import subprocess

HERE = Path(__file__).resolve().parent
SCHEMA = 1
PREFIX = 'window.SocratesGrade12 = '


def require(condition, message):
    if not condition:
        raise ValueError(message)


def unique_object(pairs):
    result = {}
    for key, value in pairs:
        require(key not in result, f'Duplicate JSON key: {key}')
        result[key] = value
    return result


def parse(text):
    return json.loads(text, object_pairs_hook=unique_object)


def fingerprint(value):
    return hashlib.sha256(json.dumps(value, sort_keys=True, ensure_ascii=False,
                                     separators=(',', ':'), allow_nan=False).encode()).hexdigest()


def overlay(raw):
    require(raw.startswith(PREFIX) and raw.endswith(';\n'), 'Invalid overlay wrapper')
    data = parse(raw[len(PREFIX):-2])
    require(isinstance(data, dict), 'Invalid overlay object')
    return data


def group_id(rid):
    match = re.fullmatch(r'(g12-ch\d+-ex\d+\.\d+-q\d+)(?:-[a-z0-9.-]+)?', rid)
    return match.group(1) if match else rid


def weight(meta, row):
    # Ordinal workload units, not measured seconds or correctness estimates.
    units = 1 if meta['mcq'] else 3
    units += 4 if meta.get('figure') or meta.get('requiredFigure') else 0
    units += 1 if meta.get('exact') else 0
    units += min(3, len(json.dumps(row.get('prompt', []), ensure_ascii=False)) // 350)
    return units


def make_plan(registry, rows, raw, chapter, kind, workers, exercise=None, pilot=None):
    require(type(chapter) is int and 1 <= chapter <= 12, 'Invalid chapter')
    require(kind in ('examples', 'exercises'), 'Invalid route kind')
    require(type(workers) is int and 1 <= workers <= 8, 'Workers must be 1–8')
    require(exercise is None or kind == 'exercises', 'Exercise filter requires exercises')
    existing = overlay(raw)
    source = {}
    for row in rows:
        require(row['id'] not in source, f"Duplicate canonical row: {row['id']}")
        source[row['id']] = row
    scoped = {rid: meta for rid, meta in registry.items()
              if meta['chapter'] == chapter and meta['example'] == (kind == 'examples')
              and (exercise is None or meta['exercise'] == exercise) and rid != pilot}
    holds = {rid: meta['assessmentHold'] for rid, meta in scoped.items() if meta.get('assessmentHold')}
    excluded = {rid for rid in holds if not scoped[rid].get('assessmentOverlay')}
    require(not (excluded & existing.keys()), 'A held question already has a scored overlay')
    selected = {rid: meta for rid, meta in scoped.items() if rid not in existing and rid not in excluded}
    require(bool(selected), 'No unprocessed routes in requested scope')
    groups = {}
    weights = {}
    for rid, meta in selected.items():
        require(rid in source, f'Missing canonical row: {rid}')
        weights[rid] = weight(meta, source[rid])
        groups.setdefault(group_id(rid), []).append(rid)
    lanes = [{'lane': f'lane-{i+1:02d}', 'ids': [], 'estimated_units': 0}
             for i in range(min(workers, len(groups)))]
    ordered = sorted(groups.values(), key=lambda ids: (-sum(weights[r] for r in ids), min(ids)))
    for ids in ordered:
        lane = min(lanes, key=lambda x: (x['estimated_units'], x['lane']))
        lane['ids'].extend(sorted(ids))
        lane['estimated_units'] += sum(weights[r] for r in ids)
    for lane in lanes:
        lane['ids'].sort()
    assigned = [rid for lane in lanes for rid in lane['ids']]
    require(len(assigned) == len(set(assigned)) and set(assigned) == set(selected), 'Assignment coverage mismatch')
    total = sum(weights.values())
    peak = max(lane['estimated_units'] for lane in lanes)
    plan = {'schema': SCHEMA, 'authority': 'authoring_plan_only', 'chapter': chapter, 'kind': kind,
            'exercise': exercise, 'workers': workers, 'routes': len(selected),
            'baseline_sha256': hashlib.sha256(raw.encode()).hexdigest(),
            'source_sha256': fingerprint({rid: [scoped[rid], source[rid]] for rid in sorted(selected.keys() | holds.keys())}),
            'serial_units': total, 'peak_lane_units': peak, 'idealized_ratio': round(total / peak, 3),
            'lanes': lanes}
    if holds:
        plan['assessmentHolds'] = holds
    return plan


def collect(plan, fragments, existing):
    require(set(fragments) == {lane['lane'] for lane in plan['lanes']}, 'Missing or extra lane fragments')
    merged = dict(existing)
    for lane in plan['lanes']:
        data = fragments[lane['lane']]
        require(isinstance(data, dict) and set(data) == set(lane['ids']), f"Coverage mismatch: {lane['lane']}")
        for rid in lane['ids']:
            require(rid not in merged, f'Attempted overwrite or duplicate: {rid}')
            require(isinstance(data[rid], dict) and bool(data[rid]), f'Invalid authored record: {rid}')
            merged[rid] = data[rid]
    require(len(merged) == len(existing) + plan['routes'], 'Final coverage mismatch')
    return merged


def checked_candidate(merged, repo):
    # Use the existing authoritative serializer/schema. Never write the live overlay here.
    js = """const fs=require('node:fs');
const scope=require('./site/tools/ci/socrates-scope.cjs');
const data=JSON.parse(fs.readFileSync(0,'utf8'));
const raw='window.SocratesGrade12 = '+JSON.stringify(data,null,2)+';\\n';
scope.dataDocument(raw);process.stdout.write(raw);"""
    return subprocess.check_output(['node', '-e', js], cwd=repo,
                                   input=json.dumps(merged, ensure_ascii=False, allow_nan=False).encode()).decode()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest='action', required=True)
    plan = sub.add_parser('plan')
    plan.add_argument('--chapter', type=int, required=True)
    plan.add_argument('--kind', choices=('examples', 'exercises'), default='exercises')
    plan.add_argument('--workers', type=int, default=4)
    plan.add_argument('--exercise')
    assemble = sub.add_parser('assemble')
    assemble.add_argument('--plan', type=Path, required=True)
    assemble.add_argument('--fragments', type=Path, required=True)
    assemble.add_argument('--output', type=Path, required=True)
    args = parser.parse_args()
    from build import content, REPO
    from socrates_inventory import inventory, PILOT
    source_path = HERE / 'web/socrates-ch6-data.js'
    raw = source_path.read_text(encoding='utf-8')
    registry, rows = inventory(), content()
    if args.action == 'plan':
        result = make_plan(registry, rows, raw, args.chapter, args.kind, args.workers, args.exercise, PILOT)
        print(json.dumps(result, ensure_ascii=False, indent=2))
        return
    saved = parse(args.plan.read_text(encoding='utf-8'))
    fresh = make_plan(registry, rows, raw, saved['chapter'], saved['kind'], saved['workers'], saved['exercise'], PILOT)
    require(saved == fresh, 'Stale, modified or incompatible plan; regenerate before assembly')
    fragments = {p.stem: parse(p.read_text(encoding='utf-8')) for p in sorted(args.fragments.glob('lane-*.json'))}
    merged = collect(fresh, fragments, overlay(raw))
    candidate = checked_candidate(merged, REPO)
    require(source_path.read_text(encoding='utf-8') == raw, 'Overlay changed during assembly')
    out = args.output.resolve()
    require(out != REPO and REPO not in out.parents, 'Write candidate outside the checkout for review')
    with out.open('x', encoding='utf-8') as handle:
        handle.write(candidate)
    print(f"HYDRA assembled {fresh['routes']} new routes; existing records preserved; candidate: {out}")
    print('Author review, PROMETHEUS/preflight and mandatory hosted CI are still required.')


if __name__ == '__main__':
    main()
