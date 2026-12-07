"""Regression tests for the reviewed evidence boundary and internal locators."""
import copy
import json
from urllib.parse import parse_qs, urlsplit
import unittest

from catalogue import books, exams, features, read
from generate import BOOKS, LEDGER, OUT, bilingual_sources, sitting, verified


class EvidenceTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.items = books()
        cls.papers,cls.questions = exams()
        cls.decisions = [json.loads(s) for s in (OUT/'decisions.jsonl').read_text().splitlines()]
        cls.ledger=read(LEDGER)['questions']
        cls.register=read(BOOKS)['books']

    def inputs(self, qid):
        d=next(r for r in self.decisions if r['question']==qid)
        q=self.questions[d['question']]
        return copy.deepcopy([d,q,self.papers[q['paperId']],self.items[d['item']],self.register,self.ledger])

    def test_all_edges(self):
        for d in self.decisions:
            q=self.questions[d['question']]
            e=verified(d,q,self.papers[q['paperId']],self.items[d['item']],self.register,self.ledger)
            route=parse_qs(urlsplit(e['solution']).query)
            self.assertEqual(route['question'],[q['id']])
            self.assertEqual(route['paper'],[e['slug']])
            self.assertEqual(route['answer'],['1'])
            self.assertEqual(route.get('class',['10']),[str(q['grade'])])
            self.assertTrue(e['books']['ta']['pages'] and e['original']['pages'])

    def test_changed_evidence_requires_review(self):
        for field,value in [('paperId','another-set'),('number','20'),('chapter',6),('pdfPage',1),
                            ('solved',False),('requiredFigure','question')]:
            args=self.inputs('tn-g10-2026-q01')
            args[1][field]=value
            with self.subTest(field=field),self.assertRaises(ValueError):
                verified(*args)
        for ambiguous in ['x≤1','x<1','−x','x in ℤ','find the normal instead','illegible diagram']:
            args=self.inputs('tn-g10-2026-q01')
            args[1]['prompt']['en']=ambiguous
            with self.subTest(changed=ambiguous),self.assertRaises(ValueError):
                verified(*args)
        args=self.inputs('tn-g10-2026-q01')
        args[2]['session']['en']='March 2027'
        with self.assertRaises(ValueError): verified(*args)
        args=self.inputs('tn-g10-2026-q01')
        args[2]['officialSource']['sha256']='0'*64
        with self.assertRaises(ValueError): verified(*args)
        args=self.inputs('tn-g10-2026-q01')
        with self.assertRaises(ValueError): bilingual_sources(args[3],[])

    def test_subpart_scope(self):
        parts=[r for r in self.decisions if r['question'].endswith('2026-mar-maths-q47-a')]
        self.assertEqual({r['task'].split('-')[-1] for r in parts},{'i','ii','iii'})
        self.assertTrue(all(r['item'].endswith(r['task'].split('-')[-1]) for r in parts))
        published={(d['question'],d['item']) for d in self.decisions}
        for r in read(OUT/'rejections.json'):
            self.assertNotIn((r['question'],r['item']),published)

    def test_source_comparisons(self):
        classes={(r['question'],r['item']):r['class'] for r in self.decisions}
        self.assertEqual(classes['tn-dge-g10-2026-jul-supp-maths-q18','c10-2-ex2-9-q1-vii'],'VARIANT')
        self.assertEqual(classes['tn-dge-g12-2023-mar-maths-q29','g12-ch7-example-7.11'],'VARIANT')
        self.assertEqual(classes['tn-g10-2026-q27','c10-8-example-8-22'],'EXACT')
        self.assertNotIn(('tn-g10-2026-q27','c10-8-example-8-18'),classes)
        args=self.inputs('tn-g10-2025-q20')
        self.assertEqual(args[1]['requiredFigure'],'question')
        del args[1]['requiredFigure']
        with self.assertRaises(ValueError): verified(*args)
        for row in read(OUT/'pending-papers.json'):
            if row['paper'] not in self.papers:
                self.assertNotIn((row['question'],row['item']),classes)

    def test_candidate_notation(self):
        for a,b in [('x²',r'x^{2}'), ('√x',r'\sqrt{x}'), ('½',r'\dfrac{1}{2}'), ('v⃗',r'\vec{v}')]:
            self.assertEqual(features(a),features(b))
        for a,b in [('2x','x²'),('−1','1'),('x∈ℝ','x∈ℕ'),('4 cm','4 m'),('x<3','x≤3'),
                    (r'a&b\\c&d',r'a&c\\b&d'),('√(x−1)','√x−1'),('வீடு','விடு')]:
            self.assertNotEqual(features(a),features(b))

    def test_sitting_identity(self):
        base=next(p for p in self.papers.values() if p['session']['code']=='MAR')
        for changes in [{'id':'another-scan'},{'paperCode':'B','series':'B'},{'language':{'code':'ta'}}]:
            self.assertEqual(sitting(base),sitting(dict(base,**changes)))
        self.assertNotEqual(sitting(base),sitting(dict(base,session={'code':'JUL-SUPP'})))


if __name__=='__main__':
    unittest.main()
