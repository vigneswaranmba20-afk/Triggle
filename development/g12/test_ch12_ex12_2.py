"""Independently enumerate assignments, checking all displayed truth tables."""
from itertools import product

import sympy as s

from edition2025.ch12_ex12_2 import SOURCE, records


def displayed(tex):
    lines = tex.split(r'\hline ')[1].split(r'\end{array}')[0].split(r'\\')
    return [tuple(c=='T' for c in line.split('&')) for line in lines]


def check():
    rows = {row['key']:row for row in records()}
    assert len(rows)==37 and rows.keys()==SOURCE['questions'].keys()
    two = list(product((True,False),repeat=2))
    three = list(product((True,False),repeat=3))
    for key, expected in [
        ('6-i',[(p,q,not p,not q,not p and not q) for p,q in two]),
        ('6-ii',[(p,q,not q,p and not q,not (p and not q)) for p,q in two]),
        ('6-iii',[(p,q,p or q,not q,p or q or not q) for p,q in two]),
        ('6-iv',[(p,q,r,p or r,p==q,(p or r) and p==q) for p,q,r in three]),
    ]:
        assert displayed(rows[key]['answer']['math'][0])==expected
    assert displayed(rows['13']['deep'][0]['math'][0])==[
        (p,q,not (p or q),(not p) and q,not (p or q) or ((not p) and q),not p)
        for p,q in two]
    assert displayed(rows['15']['deep'][0]['math'][0])==[
        (p,q,r,not q or r,(not p) or (not q or r),not p or not q or r)
        for p,q,r in three]
    p,q,r=s.symbols('p q r')
    imp=s.Implies
    equiv=s.Equivalent
    checks=[
        ((p&q)&~(p|q), s.false),
        (imp((p|q)&~p,q),s.true),
        (equiv(imp(p,q),imp(~p,q)),q),
        (imp(imp(p,q)&imp(q,r),imp(p,r)),s.true),
        (~(p&q),~p|~q),
        (~imp(p,q),p&~q),
        (imp(q,p),imp(~p,~q)),
        (~equiv(p,q),equiv(p,~q)),
        (imp(p,imp(q,p)),s.true),
        (~(p|q)|(~p&q),~p),
        (imp(p,imp(q,r)),imp(p&q,r)),
        (imp(p,~q|r),~p|(~q|r)),
    ]
    for left,right in checks:
        assert s.simplify_logic(s.Xor(left,right)) == s.false
    assert imp(s.true,s.false) != imp(s.false,s.true)
    assert not (False or True) != ((not False) or True)
    assert 3**4<=81<3**5
    assert s.Integer(1)<s.sqrt(3)<s.Integer(2)
    assert all(SOURCE['questions'][key]['sourceDiscrepancy'] for key in ('3-iii','4-iii','6-ii'))
    print('PASS Exercise 12.2 with 37 bilingual items, all displayed table rows, equivalences and source caveats.')


if __name__=='__main__':
    check()
