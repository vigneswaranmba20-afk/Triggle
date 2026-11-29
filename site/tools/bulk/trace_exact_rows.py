"""Exact, replayable Gaussian row operations for offline curriculum checks."""
from fractions import Fraction


def reduced_rows(rows):
    """Return RREF and an ordered certificate, using zero-based row indices."""
    a = [list(map(Fraction, row)) for row in rows]
    if not a or not a[0] or any(len(row) != len(a[0]) for row in a):
        raise ValueError("Expected a nonempty rectangular matrix")
    trace = []
    def record(op, dst, src=None, scalar=None):
        if op == "swap":
            a[dst], a[src] = a[src], a[dst]
        elif op == "scale":
            a[dst] = [x * scalar for x in a[dst]]
        else:
            a[dst] = [x + scalar * y for x, y in zip(a[dst], a[src])]
        trace.append((op, dst, src, scalar, [r[:] for r in a]))
    pivot = 0
    for col in range(len(a[0])):
        src = next((i for i in range(pivot, len(a)) if a[i][col]), None)
        if src is None:
            continue
        if src != pivot:
            record("swap", pivot, src)
        if a[pivot][col] != 1:
            record("scale", pivot, scalar=1/a[pivot][col])
        for i in range(len(a)):
            if i != pivot and a[i][col]:
                record("add", i, pivot, -a[i][col])
        pivot += 1
        if pivot == len(a):
            break
    return a, trace
