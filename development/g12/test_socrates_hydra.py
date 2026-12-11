"""HYDRA unit tests using synthetic authoring records."""
import copy
import json
import unittest

from socrates_hydra import collect, make_plan, overlay, parse, PREFIX


class HydraTests(unittest.TestCase):
    def setUp(self):
        self.ids = ['g12-ch9-ex9.1-q1-i', 'g12-ch9-ex9.1-q1-ii'] + [f'g12-ch9-ex9.1-q{i}' for i in range(2, 13)]
        self.registry = {rid: dict(chapter=9, exercise='9.1', example=False, mcq=i > 9,
                                   figure={'src': 'test.svg'} if i < 4 else None, exact=[])
                         for i, rid in enumerate(self.ids)}
        self.rows = [dict(id=rid, prompt=[{'en': 'sample', 'ta': 'மாதிரி'}]) for rid in self.ids]
        self.raw = PREFIX + json.dumps({self.ids[-1]: {'old': True}}) + ';\n'

    def plan(self, workers=4, rows=None, raw=None):
        return make_plan(self.registry, self.rows if rows is None else rows,
                         self.raw if raw is None else raw, 9, 'exercises', workers)

    def fragments(self, plan):
        return {lane['lane']: {rid: {'new': rid} for rid in lane['ids']} for lane in plan['lanes']}

    def test_deterministic_complete_nonoverlapping_assignment(self):
        plan = self.plan()
        self.assertEqual(plan, self.plan(rows=list(reversed(self.rows))))
        ids = [rid for lane in plan['lanes'] for rid in lane['ids']]
        self.assertEqual(len(ids), len(set(ids)))
        self.assertEqual(set(ids), set(self.ids[:-1]))
        self.assertEqual(plan['routes'], 12)
        self.assertTrue(any(set(self.ids[:2]) <= set(lane['ids']) for lane in plan['lanes']))
        self.assertEqual(plan['serial_units'], sum(l['estimated_units'] for l in plan['lanes']))
        self.assertLess(plan['peak_lane_units'], plan['serial_units'])

    def test_source_or_baseline_change_invalidates_plan(self):
        plan = self.plan()
        rows = copy.deepcopy(self.rows)
        rows[0]['prompt'][0]['en'] = 'changed'
        self.assertNotEqual(plan['source_sha256'], self.plan(rows=rows)['source_sha256'])
        raw = PREFIX + '{}' + ';\n'
        self.assertNotEqual(plan['baseline_sha256'], self.plan(raw=raw)['baseline_sha256'])

    def test_reviewed_hold_is_source_bound_and_excluded_from_assignment(self):
        plan = self.plan()
        held = self.ids[0]
        self.registry[held]['assessmentHold'] = ['ta']
        scoped = self.plan()
        self.assertEqual(scoped['assessmentHolds'], {held: ['ta']})
        self.assertEqual(scoped['routes'], plan['routes'] - 1)
        self.assertNotIn(held, {rid for lane in scoped['lanes'] for rid in lane['ids']})
        self.assertNotEqual(scoped['source_sha256'], plan['source_sha256'])
        rows = copy.deepcopy(self.rows)
        rows[0]['prompt'][0]['ta'] = 'மாற்றம்'
        self.assertNotEqual(scoped['source_sha256'], self.plan(rows=rows)['source_sha256'])
        with self.assertRaisesRegex(ValueError, 'held question already has a scored overlay'):
            self.plan(raw=PREFIX + json.dumps({held: {'old': True}}) + ';\n')

    def test_assemble_preserves_existing_and_rejects_bad_fragments(self):
        plan = self.plan()
        existing = overlay(self.raw)
        fragments = self.fragments(plan)
        merged = collect(plan, fragments, existing)
        self.assertEqual(merged[self.ids[-1]], {'old': True})
        self.assertEqual(len(merged), len(self.ids))
        lane = plan['lanes'][0]['lane']
        bad = copy.deepcopy(fragments)
        bad[lane].pop(next(iter(bad[lane])))
        with self.assertRaises(ValueError):
            collect(plan, bad, existing)
        bad = copy.deepcopy(fragments)
        bad[lane][self.ids[-1]] = {'new': True}
        with self.assertRaises(ValueError):
            collect(plan, bad, existing)
        with self.assertRaises(ValueError):
            collect(plan, fragments, {**existing, self.ids[0]: {'old': True}})

    def test_duplicate_keys_and_invalid_scope_fail(self):
        with self.assertRaises(ValueError):
            parse('{"x":1,"x":2}')
        with self.assertRaises(ValueError):
            self.plan(workers=0)
        with self.assertRaises(ValueError):
            make_plan(self.registry, self.rows, self.raw, 8, 'exercises', 4)
        with self.assertRaises(ValueError):
            self.plan(rows=self.rows + [self.rows[0]])

    def test_lane_capacity_and_single_worker(self):
        plan = self.plan(workers=1)
        self.assertEqual(plan['serial_units'], plan['peak_lane_units'])
        self.assertEqual(plan['idealized_ratio'], 1.0)
        self.assertLessEqual(len(self.plan(workers=8)['lanes']), 8)


if __name__ == '__main__':
    unittest.main()
