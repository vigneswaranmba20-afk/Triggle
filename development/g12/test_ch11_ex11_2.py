"""Check masses and CDF endpoints with exact rational probabilities."""
from collections import Counter
from fractions import Fraction as F
from itertools import accumulate, product

from edition2025.ch11_ex11_2 import SOURCE, records


def compare_table(tex, values, numbers):
    xs, ys = tex.split(r'\\\hline')
    assert list(map(int, xs.split('&')[1:])) == values
    assert list(map(int, ys.split(r'\end{array}')[0].split('&')[1:])) == numbers


def check():
    rows = {row['key']: row for row in records()}
    assert len(rows) == 18
    assert rows.keys() == SOURCE['questions'].keys()
    coins = Counter(sum(sample) for sample in product((0, 1), repeat=3))
    die = Counter(a+b for a,b in product([1,3,3,5,5,5], repeat=2))
    girls = Counter(sum(sample) for sample in product((0, 1), repeat=4))
    for tex, values, counts in [
        (rows['1']['answer']['math'][0], list(range(4)), coins),
        (rows['2-i']['answer']['math'][0], [2,4,6,8,10], die),
        (rows['3']['deep'][0]['math'][0], list(range(5)), girls),
    ]:
        compare_table(tex, values, [counts[v] for v in values])
    assert list(accumulate(die[v] for v in [2,4,6,8,10])) == [1,5,15,27,36]
    assert [F(sum(die[v] for v in die if condition(v)),36)
            for condition in (lambda v: 4<=v<10,lambda v:v>=6)] == [F(13,18),F(31,36)]
    assert [sum(girls[v] for v in range(i+1)) for i in range(5)] == [1,5,11,15,16]
    squared_weights = [x*x+1 for x in range(3)]
    k = sum(squared_weights)
    assert k == 8
    assert list(accumulate(F(v,k) for v in squared_weights)) == [F(1,8),F(3,8),F(1)]
    assert sum(F(v,k) for v in squared_weights[1:]) == F(7,8)
    for row_id, lo, denom, cdf, exact in [
        ('5-i',-1,100,[0,15,35,60,85,100],(F(35,100),F(40,100))),
        ('7-i',0,10,[0,5,6,8,9,10],(F(4,5),F(2,5))),
    ]:
        values = list(range(lo,lo+5))
        jumps = [b-a for a,b in zip(cdf,cdf[1:])]
        compare_table(rows[row_id]['answer']['math'][0], values, jumps)
        masses = {v: F(jump,denom) for v,jump in zip(values,jumps,strict=True)}
        assert sum(masses.values()) == 1
        threshold = 1 if lo == -1 else 3
        assert (sum(p for x,p in masses.items() if x<threshold),
                sum(p for x,p in masses.items() if x>=2)) == exact
    k = F(1,6)
    masses = [k*k,2*k*k,3*k*k,2*k,3*k]
    assert sum(masses) == 1
    assert sum(masses[1:4]) == F(17,36)
    assert sum(masses[3:]) == F(5,6)
    assert 6*(-1)**2+5*(-1)==1 and (2*(-1)<0 and 3*(-1)<0)
    print('PASS 18 bilingual discrete probability items with exact masses, cumulative steps and endpoint checks.')


if __name__ == '__main__':
    check()
