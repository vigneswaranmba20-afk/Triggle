"""Real-checkout regression for the first SOCRATES V2 exercise pilot."""
import copy
import json
import unittest
from fractions import Fraction as F

import socrates_convergence as cv
import socrates_hydra as hydra
import socrates_logos as logos


class Exercise91PilotTests(unittest.TestCase):
    def test_actual_source_assembly_and_schema(self):
        from build import content, HERE, REPO
        from socrates_inventory import inventory, PILOT
        from edition2025.ch9_ex9_1 import SOURCE

        ids = [f'g12-ch9-ex9.1-q{i}' for i in (1, 2, 3)]
        rows = content()
        registry = inventory()
        original = (HERE / 'web/socrates-ch6-data.js').read_text(encoding='utf-8')
        overlay = hydra.overlay(original)
        self.assertTrue(all(rid in overlay for rid in ids))
        baseline = {k: v for k, v in overlay.items() if k not in ids}
        raw = hydra.PREFIX + json.dumps(baseline, ensure_ascii=False, indent=2) + ';\n'
        manifest = logos.read_json(REPO / 'docs/reference-library/2025-user-textbook-manifest.json')
        evidence = logos.read_json(REPO / 'site/data/textbook-fidelity/g12-euclid-examples.json')
        saved, _ = cv.prepare(registry, rows, raw, manifest, evidence['records'], 9, 'exercises', 4, '9.1', PILOT)
        self.assertEqual(saved['plan']['routes'], 3)
        self.assertEqual(len(saved['source']['pages']), 2)
        self.assertEqual({(p['medium'], p['pdf_page']) for p in saved['source']['pages']}, {('en', 100), ('ta', 104)})
        by_id = {r['id']: r for r in rows}
        points = [F(1) + F(k, 10) for k in range(6)]
        expected = [sum(points[:-1])/10, sum(p*p for p in points[1:])/10,
                    sum(2-(a+b)/2 for a,b in zip(points[:-1], points[1:]))/10]
        self.assertEqual(expected, [F(3,5), F(171,200), F(3,8)])
        width = r'\Delta x=\dfrac{1.5-1}{5}=0.1'
        sums = [r'L_5=0.1(1+1.1+1.2+1.3+1.4)',
                r'\begin{aligned}R_5={}&0.1(1.1^2+1.2^2+1.3^2\\&\qquad+1.4^2+1.5^2)\end{aligned}',
                r'\begin{aligned}M_5={}&0.1(0.95+0.85+0.75\\&\qquad+0.65+0.55)\end{aligned}']
        finals = [r'L_5=0.1(6)=\boxed{0.6}', r'R_5=0.1(8.55)=\boxed{0.855}', r'M_5=0.1(3.75)=\boxed{0.375}']
        exacts = [r'\int_1^{1.5}x\,dx=\dfrac{5}{8}=0.625', r'\int_1^{1.5}x^2\,dx=\dfrac{19}{24}',
                  r'\int_1^{1.5}(2-x)\,dx=\dfrac{3}{8}=0.375']
        sum_expr = ['(1+11/10+12/10+13/10+14/10)/10',
                    '((11/10)**2+(12/10)**2+(13/10)**2+(14/10)**2+(15/10)**2)/10',
                    '(95/100+85/100+75/100+65/100+55/100)/10']
        subtotals = ['6', '171/20', '15/4']
        integrands = ['x', 'x**2', '2-x']
        exact_values = ['5/8', '19/24', '3/8']
        inputs = {}
        for lane in saved['plan']['lanes']:
            data = dict(skeletons={}, translations={}, claims={}, diagrams={})
            for rid in lane['ids']:
                i = ids.index(rid)
                row = by_id[rid]
                source = SOURCE['questions'][str(i+1)]
                self.assertEqual(row['prompt'], source['prompt'])
                self.assertEqual(row['pages'], {'en': source['enPage'], 'ta': source['taPage']})
                self.assertEqual(registry[rid]['exact'], [])
                actual = overlay[rid]
                self.assertEqual([s['math'] for s in actual['steps']], [[width], [sums[i]], [finals[i]]])
                self.assertEqual([s['m'] for s in actual['steps']], [1,1,1])
                formulas = dict(width=width, total=sums[i], answer=finals[i], exact=exacts[i])
                steps = [dict(id=name,m=1,math=[ref]) for name,ref in [('partition','width'),('sum','total'),('result','answer')]]
                data['skeletons'][rid] = dict(source_sha256=saved['logos_sources'][rid], formulas=formulas,
                    plan_refs=['width'], check_refs=['exact'], steps=steps, metadata={'diagram':None})
                languages = {}
                for lang,suffix in [('en','En'),('ta','Ta')]:
                    plan = actual['plan'+suffix]
                    check = actual['check'+suffix]
                    self.assertEqual(plan.count('«'+width+'»'),1)
                    self.assertEqual(check.count('«'+exacts[i]+'»'),1)
                    languages[lang] = dict(plan=plan.replace('«'+width+'»','{{math:width}}'),
                        check=check.replace('«'+exacts[i]+'»','{{math:exact}}'),
                        titles={stage['id']:old[lang] for stage,old in zip(steps,actual['steps'])})
                data['translations'][rid] = languages
                def identity(name,lhs,rhs):
                    return dict(id=rid+'-'+name,kind='identity',lhs=lhs,rhs=rhs)
                claims = dict(width=[identity('width','(3/2-1)/5','1/10')],
                              total=[identity('total',sum_expr[i],str(expected[i]))],
                              answer=[identity('answer',f'({subtotals[i]})/10',str(expected[i]))],
                              exact=[dict(id=rid+'-exact',kind='definite_integral',integrand=integrands[i],lower='1',upper='3/2',expected=exact_values[i])])
                if i == 2:
                    claims['total'] += [identity(f'mid-{k}', f'2-({a}+{b})/2', str(2-(a+b)/2))
                                        for k,(a,b) in enumerate(zip(points[:-1],points[1:]))]
                data['claims'][rid] = {k: dict(formula_sha256=logos.fingerprint(formulas[k]),claims=v) for k,v in claims.items()}
            inputs[lane['lane']] = data
        candidate, report, drafts = cv.compile_candidate(saved, saved, raw, rows, inputs, REPO)
        self.assertEqual(hydra.overlay(candidate), overlay)
        self.assertEqual(report['review_required_formulas'], 0)
        self.assertEqual(len(report['formula_checks']), 12)
        self.assertEqual(sum(r['audit']['counts']['verified'] for r in report['formula_checks']),17)
        self.assertEqual(drafts,{})
        broken = copy.deepcopy(inputs)
        for lane in broken.values():
            if ids[1] in lane['claims']:
                lane['claims'][ids[1]]['answer']['claims'][0]['rhs'] = '107/125'
        with self.assertRaisesRegex(ValueError, 'Failed mathematical claim'):
            cv.compile_candidate(saved,saved,raw,rows,broken,REPO)


if __name__ == '__main__':
    unittest.main()
