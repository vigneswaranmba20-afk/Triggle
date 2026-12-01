"""Enumerate independent outcomes and check both printed inverse-image tables."""
from collections import Counter
from itertools import combinations, product

from edition2025.ch11_ex11_1 import SOURCE, records


def check():
    expected = [
        {0: 1, 1: 3, 2: 3, 3: 1},
        {0: 10, 1: 40, 2: 30, 3: 4},
        {-20: 28, 5: 48, 30: 15},
        {4: 1, 5: 4, 6: 10, 7: 12, 8: 9},
    ]
    counts = [
        Counter(sum(outcome) for outcome in product((0, 1), repeat=3)),
        Counter(sum(i < 4 for i in selection) for selection in combinations(range(9), 3)),
        Counter(sum(15 if i < 6 else -10 for i in selection) for selection in combinations(range(14), 2)),
        Counter(a+b for a,b in product([2, 3, 3, 4, 4, 4], repeat=2)),
    ]
    assert counts == expected
    assert [sum(count.values()) for count in counts] == [8, 84, 91, 36]
    for row, count in zip(records(), expected, strict=True):
        value, amount = row['answer']['math'][0].split(r'\\\hline')
        assert [int(k) for k in value.split('&')[1:]] == list(count)
        assert [int(k) for k in amount.split(r'\end{array}')[0].split('&')[1:]] == list(count.values())
    assert SOURCE['questions']['2']['sourceDiscrepancy']
    print('PASS Exercise 11.1. Enumerated all 219 elementary outcomes and compared the four inverse-image tables.')


if __name__ == '__main__':
    check()
