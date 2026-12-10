"""Exercise the actual six-module interfaces without the full curriculum checkout."""
import copy
import json
from pathlib import Path
import unittest

import socrates_convergence as cv
import socrates_hydra as hydra
import socrates_logos as logos
import socrates_mnemosyne as mn
import socrates_prometheus as pm


class ConvergenceTests(unittest.TestCase):
    def setUp(self):
        self.rows = [dict(id=f'g12-ch9-ex9.1-q{i}', chapter=9, exercise='9.1', volume=2, pdfOffset=4,
                          pages={'en': 101, 'ta': 106}, prompt=[{'en': 'x', 'ta': 'x'}], answer={'math': ['x']}) for i in (1, 2)]
        self.registry = {r['id']: dict(chapter=9, exercise='9.1', example=False, mcq=False, exact=[]) for r in self.rows}
        self.manifest = {'books': [dict(grade=12, volume=2, medium=lang, chapterNumbers=[9],
                                       editionClaim={'latestRevised': 2025}, sha256=mn.digest(lang.encode()),
                                       fileName=lang+'.pdf', pdfPages=272) for lang in ('en', 'ta')]}
        self.raw = hydra.PREFIX + json.dumps({'existing': {'keep': True}}) + ';\n'
        self.saved, _ = cv.prepare(self.registry, self.rows, self.raw, self.manifest, [], 9, 'exercises', 2)
        self.inputs = {}
        for lane in self.saved['plan']['lanes']:
            data = dict(skeletons={}, translations={}, claims={}, diagrams={})
            for rid in lane['ids']:
                formula = '1+1=2'
                data['skeletons'][rid] = dict(source_sha256=self.saved['logos_sources'][rid], formulas={'f': formula},
                    plan_refs=['f'], check_refs=['f'], steps=[dict(id='solve', m=2, math=['f'])], metadata={'diagram': None})
                data['translations'][rid] = {lang: dict(plan='{{math:f}}', check='{{math:f}}', titles={'solve': lang}) for lang in ('en','ta')}
                data['claims'][rid] = {'f': dict(formula_sha256=logos.fingerprint(formula), claims=[dict(id=rid, kind='identity', lhs='1+1', rhs='2')])}
                data['diagrams'][rid] = dict(bounds=[-2,2,-2,2], shapes=[dict(kind='circle',center=[0,0],radius=1)])
            self.inputs[lane['lane']] = data

    def assemble(self, inputs=None, fresh=None, allow=False):
        return cv.compile_candidate(self.saved, self.saved if fresh is None else fresh, self.raw, self.rows,
            self.inputs if inputs is None else inputs, Path('/tmp'), allow,
            schema=lambda merged, repo: hydra.PREFIX + json.dumps(merged) + ';\n')

    def test_source_planning_compile_math_drafts_and_preflight_scope(self):
        self.assertEqual(len(self.saved['source']['pages']), 2)
        candidate, report, drafts = self.assemble()
        self.assertEqual(hydra.overlay(candidate)['existing'], {'keep': True})
        self.assertEqual(report['routes'], 2)
        self.assertEqual(report['review_required_formulas'], 0)
        self.assertTrue(report['independent_source_to_claim_mapping_review_required'])
        self.assertEqual(len(drafts), 2)
        self.assertTrue(all('<circle' in svg for svg in drafts.values()))
        self.assertEqual(pm.commands(Path('/tmp/bundle'), ids=report['ids'])[-1][1][-4:],
                         [arg for rid in report['ids'] for arg in ('--id', rid)])

    def test_stale_plan_and_missing_coverage(self):
        fresh = copy.deepcopy(self.saved)
        fresh['plan']['routes'] = 7
        with self.assertRaises(ValueError):
            self.assemble(fresh=fresh)
        inputs = copy.deepcopy(self.inputs)
        inputs.pop(next(iter(inputs)))
        with self.assertRaises(ValueError):
            self.assemble(inputs)

    def test_bad_math_blocks_and_uncovered_is_explicit(self):
        inputs = copy.deepcopy(self.inputs)
        lane = next(iter(inputs.values()))
        entry = next(iter(lane['claims'].values()))['f']
        entry['claims'][0]['rhs'] = '3'
        with self.assertRaises(ValueError):
            self.assemble(inputs, allow=True)
        entry['claims'] = []
        with self.assertRaises(ValueError):
            self.assemble(inputs)
        _, report, _ = self.assemble(inputs, allow=True)
        self.assertEqual(report['review_required_formulas'], 1)
        entry['formula_sha256'] = 'stale'
        with self.assertRaises(ValueError):
            self.assemble(inputs, allow=True)


if __name__ == '__main__':
    unittest.main()
