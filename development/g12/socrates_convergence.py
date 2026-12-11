"""CONVERGENCE: unified, review-first SOCRATES authoring workflow."""
import argparse
import json
from pathlib import Path
import subprocess
import sys
import time

import socrates_athena as athena
import socrates_daedalus as daedalus
import socrates_hydra as hydra
import socrates_logos as logos
import socrates_mnemosyne as mnemosyne

HERE = Path(__file__).resolve().parent
require = hydra.require


def prepare(registry, rows, raw, manifest, evidence, chapter, kind, workers, exercise=None, pilot=None):
    plan = hydra.make_plan(registry, rows, raw, chapter, kind, workers, exercise, pilot)
    ids = {rid for lane in plan['lanes'] for rid in lane['ids']}
    packet, books = mnemosyne.packets(rows, manifest, chapter, ids=ids, evidence=evidence)
    fingerprints = {row['id']: logos.fingerprint(row) for row in rows if row['id'] in ids}
    return {'plan': plan, 'source': packet, 'logos_sources': fingerprints}, books


def compile_candidate(saved, fresh, raw, rows, inputs, repo, allow_review=False, schema=hydra.checked_candidate):
    require(saved == fresh, 'Stale source, plan or overlay; prepare again')
    plan = fresh['plan']
    require(set(inputs) == {lane['lane'] for lane in plan['lanes']}, 'Lane coverage mismatch')
    fragments, checks, drafts = {}, [], {}
    for lane in plan['lanes']:
        lane_id = lane['lane']
        item = inputs[lane_id]
        logos.fields(item, {'skeletons', 'translations', 'claims', 'diagrams'}, lane_id)
        skeletons = item['skeletons']
        logos.fields(skeletons, lane['ids'], lane_id + ' skeletons')
        logos.fields(item['claims'], lane['ids'], lane_id + ' claims')
        fragments[lane_id] = logos.compile_batch(skeletons, item['translations'], rows)
        for rid in lane['ids']:
            formulas = skeletons[rid]['formulas']
            entries = item['claims'][rid]
            logos.fields(entries, formulas, rid + ' formula coverage')
            for name, formula in formulas.items():
                entry = entries[name]
                logos.fields(entry, {'formula_sha256', 'claims'}, rid + '/' + name)
                require(entry['formula_sha256'] == logos.fingerprint(formula), 'Stale formula claim binding')
                claims = entry['claims']
                require(isinstance(claims, list), 'Claims must be a list')
                result = athena.audit(claims) if claims else None
                require(not result or not result['counts']['failed'], f'Failed mathematical claim: {rid}/{name}')
                status = 'structured_claims_passed' if result and not result['counts']['review_required'] else 'review_required'
                checks.append({'id': rid, 'formula': name, 'status': status, 'audit': result})
        diagrams = item['diagrams']
        require(isinstance(diagrams, dict) and set(diagrams) <= set(lane['ids']), 'Unexpected diagram route')
        for rid, spec in diagrams.items():
            drafts[rid] = daedalus.generate(spec)
    pending = sum(c['status'] == 'review_required' for c in checks)
    require(allow_review or not pending, f'{pending} formulas require review; use --allow-review-required only for a draft')
    merged = hydra.collect(plan, fragments, hydra.overlay(raw))
    candidate = schema(merged, repo)
    require(hydra.overlay(candidate) == merged, 'Schema serializer changed content')
    report = {'authority': 'authoring_draft_only', 'routes': plan['routes'],
              'ids': sorted(rid for lane in plan['lanes'] for rid in lane['ids']),
              'candidate_sha256': mnemosyne.digest(candidate.encode()), 'formula_checks': checks,
              'review_required_formulas': pending, 'diagram_drafts': sorted(drafts),
              'independent_source_to_claim_mapping_review_required': True,
              'human_editorial_and_hosted_validation_required': True}
    if 'assessmentHolds' in plan:
        report['assessmentHolds'] = plan['assessmentHolds']
    return candidate, report, drafts


def outside(path, repo):
    path = path.resolve()
    require(path != repo and repo not in path.parents, 'Use a private workspace outside the repository')
    return path


def dump(path, value):
    with path.open('x', encoding='utf-8') as handle:
        json.dump(value, handle, ensure_ascii=False, indent=2, allow_nan=False)
        handle.write('\n')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest='action', required=True)
    prep = sub.add_parser('prepare')
    prep.add_argument('--chapter', type=int, required=True)
    prep.add_argument('--kind', choices=('examples', 'exercises'), default='exercises')
    prep.add_argument('--exercise')
    prep.add_argument('--workers', type=int, default=4)
    prep.add_argument('--workspace', type=Path, required=True)
    prep.add_argument('--pdf-dir', type=Path)
    prep.add_argument('--cache-dir', type=Path)
    ass = sub.add_parser('assemble')
    ass.add_argument('--workspace', type=Path, required=True)
    ass.add_argument('--output', type=Path, required=True)
    ass.add_argument('--allow-review-required', action='store_true')
    pre = sub.add_parser('preflight')
    pre.add_argument('--candidate', type=Path, required=True)
    pre.add_argument('--base', required=True)
    pre.add_argument('--report', type=Path, required=True)
    args = parser.parse_args()
    from build import content, REPO
    from socrates_inventory import inventory, PILOT
    source_path = HERE / 'web/socrates-ch6-data.js'
    raw = source_path.read_text(encoding='utf-8')
    if args.action == 'preflight':
        candidate = outside(args.candidate, REPO)
        report = logos.read_json(candidate / 'review.json')
        require((candidate / 'candidate.js').read_bytes() == raw.encode(), 'Apply the exact reviewed candidate before preflight')
        require(report['candidate_sha256'] == mnemosyne.digest(raw.encode()), 'Candidate receipt mismatch')
        ids = report['ids']
        require(isinstance(ids, list) and ids and len(set(ids)) == len(ids), 'Invalid route scope')
        require(all(rid in hydra.overlay(raw) for rid in ids), 'Unknown candidate route')
        argv = [sys.executable, str(HERE / 'socrates_prometheus.py'), '--base', args.base,
                '--report', str(outside(args.report, REPO))]
        return subprocess.call(argv + [arg for rid in ids for arg in ('--id', rid)])
    rows, registry = content(), inventory()
    manifest = logos.read_json(REPO / 'docs/reference-library/2025-user-textbook-manifest.json')
    evidence = logos.read_json(REPO / 'site/data/textbook-fidelity/g12-euclid-examples.json')
    require(evidence['grade'] == 12 and evidence['edition'] == '2025 revised', 'Unexpected source evidence')
    workspace = outside(args.workspace, REPO)
    start = time.monotonic()
    if args.action == 'prepare':
        require(bool(args.pdf_dir) == bool(args.cache_dir), 'Supply both PDF and cache directories')
        saved, books = prepare(registry, rows, raw, manifest, evidence['records'], args.chapter,
                               args.kind, args.workers, args.exercise, PILOT)
        workspace.mkdir()
        dump(workspace / 'plan.json', saved)
        if args.cache_dir:
            packet = json.loads(json.dumps(saved['source']))
            stats = mnemosyne.render_cache(packet, books, args.pdf_dir.resolve(), outside(args.cache_dir, REPO))
            dump(workspace / 'rendered-sources.json', {'packet': packet, 'cache': stats})
        print(f"Prepared {saved['plan']['routes']} routes in {time.monotonic()-start:.3f}s")
        return 0
    saved = logos.read_json(workspace / 'plan.json')
    plan = saved['plan']
    fresh, _ = prepare(registry, rows, raw, manifest, evidence['records'], plan['chapter'],
                       plan['kind'], plan['workers'], plan['exercise'], PILOT)
    inputs = {p.stem: logos.read_json(p) for p in workspace.glob('lane-*.json')}
    candidate, report, drafts = compile_candidate(saved, fresh, raw, rows, inputs, REPO, args.allow_review_required)
    require(source_path.read_text(encoding='utf-8') == raw, 'Overlay changed during assembly')
    out = outside(args.output, REPO)
    out.mkdir()
    for i, (rid, svg) in enumerate(sorted(drafts.items()), 1):
        name = f'draft-{i:03d}.svg'
        (out / name).write_text(svg, encoding='utf-8')
        report.setdefault('draft_files', {})[rid] = name
    (out / 'candidate.js').write_text(candidate, encoding='utf-8')
    report['seconds'] = round(time.monotonic()-start, 3)
    dump(out / 'review.json', report)
    print(f"Assembled {report['routes']} routes; independent review and mandatory CI still required.")
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
