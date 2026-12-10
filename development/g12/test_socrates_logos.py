"""LOGOS regression tests with synthetic mathematical skeletons."""
import copy
import unittest

from socrates_logos import compile_batch, fingerprint, unique


class LogosTests(unittest.TestCase):
    def setUp(self):
        self.rid = 'g12-ch9-ex9.1-q1'
        self.row = {'id': self.rid, 'prompt': [{'math': ['1+1']}], 'answer': {'math': ['2']}}
        self.s = {self.rid: {'source_sha256': fingerprint(self.row), 'formulas': {'expr': '1+1', 'result': '1+1=2'},
                             'plan_refs': ['expr'], 'check_refs': ['result'],
                             'steps': [{'id': 'solve', 'm': 2, 'math': ['result']}], 'metadata': {'diagram': None}}}
        self.t = {self.rid: {'en': {'plan': 'Add {{math:expr}}.', 'check': 'Verify {{math:result}}.', 'titles': {'solve': 'Add'}},
                             'ta': {'plan': '{{math:expr}} கூட்டுக.', 'check': '{{math:result}} சரிபார்க்கவும்.', 'titles': {'solve': 'கூட்டுக'}}}}

    def compile(self):
        return compile_batch(self.s, self.t, [self.row])[self.rid]

    def test_shared_display_and_inline_math(self):
        actual = self.compile()
        self.assertEqual(actual['steps'], [{'m': 2, 'en': 'Add', 'ta': 'கூட்டுக', 'math': ['1+1=2']}])
        self.assertEqual(actual['planEn'], 'Add «1+1».')
        self.assertEqual(actual['planTa'], '«1+1» கூட்டுக.')
        self.assertEqual(actual['checkTa'], '«1+1=2» சரிபார்க்கவும்.')
        self.assertIsNone(actual['diagram'])

    def test_localization_reference_mutations_rejected(self):
        original = copy.deepcopy(self.t)
        for bad in ['No formula', '{{math:result}}', '{{math:expr}} {{math:expr}}', '{{math:expr}} {{typo}}', '«1+2» {{math:expr}}']:
            self.t[self.rid]['ta']['plan'] = bad
            with self.subTest(bad=bad), self.assertRaises(ValueError):
                self.compile()
        self.t = original
        self.t[self.rid]['en']['titles']['solve'] = '{{math:expr}}'
        with self.assertRaises(ValueError):
            self.compile()

    def test_stale_source_and_missing_language(self):
        original = copy.deepcopy(self.row)
        self.row['answer']['math'] = ['3']
        with self.assertRaises(ValueError):
            self.compile()
        self.row = original
        self.t[self.rid].pop('ta')
        with self.assertRaises(ValueError):
            self.compile()

    def test_stage_marks_metadata_and_unused_formula(self):
        original = copy.deepcopy(self.s)
        self.s[self.rid]['steps'][0]['m'] = True
        with self.assertRaises(ValueError):
            self.compile()
        self.s = copy.deepcopy(original)
        self.s[self.rid]['metadata']['planEn'] = 'override'
        with self.assertRaises(ValueError):
            self.compile()
        self.s = copy.deepcopy(original)
        self.s[self.rid]['formulas']['extra'] = '2+2'
        with self.assertRaises(ValueError):
            self.compile()

    def test_route_coverage_and_duplicate_keys(self):
        with self.assertRaises(ValueError):
            compile_batch(self.s, {}, [self.row])
        with self.assertRaises(ValueError):
            compile_batch(self.s, self.t, [self.row, self.row])
        with self.assertRaises(ValueError):
            unique([('x', 1), ('x', 2)])

    def test_shared_formula_change_updates_both_languages(self):
        self.s[self.rid]['formulas']['result'] = '2=1+1'
        result = self.compile()
        self.assertEqual(result['steps'][0]['math'], ['2=1+1'])
        self.assertIn('«2=1+1»', result['checkEn'])
        self.assertIn('«2=1+1»', result['checkTa'])


if __name__ == '__main__':
    unittest.main()
