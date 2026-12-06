"""Independent SymPy & schema verification for Grade 12 Chapters 1–4 worked examples (136 items)."""
import json
from pathlib import Path
import sympy as sp
from sympy import Matrix as M, I, Rational as R, sqrt, pi, cos, sin, tan, asin, acos, atan

from build import content, HERE
from difficulty import textbook_difficulty


def verify_schema_and_assets(rows):
    expected = {1: 40, 2: 36, 3: 31, 4: 29}
    examples = [r for r in rows if r.get("kind") == "textbook-example" and r["chapter"] in expected]
    assert len(examples) == 136, f"Expected 136 examples, got {len(examples)}"
    by_id = {r["id"]: r for r in examples}
    assert len(by_id) == 136, "Duplicate example IDs"

    diff, holds = textbook_difficulty(rows)
    for ch, count in expected.items():
        ch_rows = [r for r in examples if r["chapter"] == ch]
        assert len(ch_rows) == count, f"Ch {ch}: expected {count}, got {len(ch_rows)}"
        for n in range(1, count + 1):
            qid = f"g12-ch{ch}-example-{ch}.{n}"
            r = by_id.get(qid)
            assert r is not None, f"Missing {qid}"
            assert r["exercise"] == f"{ch}.examples"
            assert r["key"] == f"{ch}.{n}"
            assert isinstance(r["pages"]["en"], int) and isinstance(r["pages"]["ta"], int)
            assert qid in diff and diff[qid] in {"easy", "medium", "hard"}, f"Missing difficulty for {qid}"
            for field in ("prompt", "quick", "deep"):
                assert len(r[field]) >= 1
                for blk in r[field]:
                    assert blk["en"].strip() and blk["ta"].strip(), f"{qid} empty prose in {field}"
            assert r["answer"]["en"].strip() and r["answer"]["ta"].strip(), f"{qid} empty answer"
            if "figure" in r:
                svg = HERE / "web" / r["figure"]["src"]
                assert svg.is_file(), f"Missing SVG {svg} for {qid}"
                assert r["figure"]["alt"]["en"].strip() and r["figure"]["alt"]["ta"].strip()
    return by_id


def verify_math():
    # Chapter 1 checks
    A1 = M([[8, -6, 2], [-6, 7, -4], [2, -4, 3]])
    assert A1.det() == 0 and A1 * A1.adjugate() == M.zeros(3)
    A3 = M([[2, -1, 3], [-5, 3, 1], [-3, 2, 3]])
    assert A3.inv() == M([[-7, -9, 10], [-12, -15, 17], [1, 1, -1]])
    adj5 = M([[7, 7, -7], [-1, 11, 7], [11, 5, 7]])
    A5 = M([[1, -2, 3], [2, 3, -1], [-3, 1, 2]])
    assert A5.adjugate() == adj5
    A9, B9 = M([[0, -3], [1, 4]]), M([[-2, -3], [0, -1]])
    assert (A9 * B9).inv() == B9.inv() * A9.inv() == M([[-7, -3], [2, 0]]) / 6
    A10 = M([[4, 3], [2, 5]])
    assert A10**2 - 9 * A10 + 14 * sp.eye(2) == M.zeros(2)
    A12 = M([[6, -3, 2], [-3, -2, 6], [2, 6, 3]]) / 7
    assert A12 * A12.T == sp.eye(3)
    assert M([[3, 2, 5], [1, 1, 2], [3, 3, 6]]).rank() == 2
    assert M([[4, 3, 1, -2], [-3, -1, -2, 4], [6, 7, -1, 2]]).rank() == 2
    assert M([[1, 2, 3], [2, 1, 4], [3, 0, 5]]).rank() == 2
    assert M([[2, -2, 4, 3], [-3, 4, -2, -1], [6, 2, -1, 7]]).rank() == 3
    A21 = M([[2, 1, 1], [3, 2, 1], [2, 1, 2]])
    assert A21.inv() == M([[3, -1, -1], [-4, 2, 1], [-1, 0, 1]])
    assert M([[5, 2], [3, 2]]).solve(M([3, 5])) == M([-1, 4])
    assert M([[2, 3, 3], [1, -2, 1], [3, -1, -2]]).solve(M([5, -4, 3])) == M([1, 2, -1])
    A24, B24 = M([[-4, 4, 4], [-7, 1, 3], [5, -3, -1]]), M([[1, -1, 1], [1, -2, -2], [2, 1, 3]])
    assert A24 * B24 == B24 * A24 == 8 * sp.eye(3) and B24.solve(M([4, 9, 1])) == M([3, -2, -1])
    assert M([[1, -1, 0], [2, 3, 4], [0, 1, 2]]).solve(M([3, 17, 7])) == M([2, -1, 4])
    assert M([[100, 10, 1], [400, 20, 1], [1600, 40, 1]]).solve(M([8, 16, 22])) == M([R(-1, 60), R(13, 10), R(-10, 3)])
    assert M([[4, 3, 6], [1, 5, 7], [2, 9, 1]]).solve(M([25, 13, 1])) == M([4, -1, 2])
    assert M([[9, 3, 1], [36, 6, 1], [81, 9, 1]]).solve(M([64, 133, 208])) == M([R(1, 3), 20, 1])
    lam = sp.Symbol("lam")
    D38 = M([[3 * lam - 8, 3, 3], [3, 3 * lam - 8, 3], [3, 3, 3 * lam - 8]]).det()
    assert set(sp.solve(D38, lam)) == {R(2, 3), R(11, 3)}

    # Chapter 2 checks
    assert sum(I**n for n in range(1, 103)) == -1 + I
    assert sp.prod(I**n for n in range(1, 41)) == 1
    assert sp.simplify((3 + 4 * I) / (5 - 12 * I)) == R(-33, 169) + R(56, 169) * I
    assert sp.simplify(((1 + I) / (1 - I))**3 - ((1 - I) / (1 + I))**3) == -2 * I
    z5 = sp.Symbol("z")
    assert sp.solve((z5 + 3) / (z5 - 5 * I) - (1 + 4 * I) / 2, z5)[0] == 2 + 3 * I
    assert sp.expand((2 * sqrt(2) - I * sqrt(2))**2) == 6 - 8 * I
    assert sp.simplify((1 + I)**18) == 512 * I
    assert sp.expand((sqrt(3) - I)**3 + 8 * I) == 0 and (2 * I)**3 + 8 * I == 0

    # Chapter 3 checks
    x = sp.Symbol("x")
    assert sp.Poly(17 * x**2 - 25 * x - 91, x).coeffs() == [17, -25, -91]
    assert set(sp.solve(x**4 - 9 * x**2 + 20, x)) == {2, -2, sqrt(5), -sqrt(5)}
    assert set(sp.solve(x**3 - 3 * x**2 - 33 * x + 35, x)) == {1, 7, -5}
    assert set(sp.solve(2 * x**3 + 11 * x**2 - 9 * x - 18, x)) == {-6, -1, R(3, 2)}
    assert set(sp.solve(x**3 - 6 * x**2 - 4 * x + 24, x)) == {-2, 2, 6}
    assert set(sp.solve(7 * x**3 - 43 * x**2 - 43 * x + 7, x)) == {-1, R(1, 7), 7}
    assert set(sp.solve(x**4 - 10 * x**3 + 26 * x**2 - 10 * x + 1, x)) == {
        3 + 2 * sqrt(2), 3 - 2 * sqrt(2), 2 + sqrt(3), 2 - sqrt(3)
    }

    # Chapter 4 checks
    assert asin(R(-1, 2)) == -pi / 6
    assert atan(-1) + acos(R(1, 2)) + asin(R(-1, 2)) == -pi / 12
    assert sin(pi / 3 - asin(R(-1, 2))) == 1
    assert abs(float(cos(acos(R(1, 8)) / 2)) - 0.75) < 1e-12
    assert sp.expand_trig(sin(asin(R(3, 5)) + acos(R(4, 5)))) == R(24, 25)
    assert sp.expand_trig(tan(atan(R(1, 2)) + atan(R(1, 3)))) == 1
    assert sp.expand_trig(tan(2 * atan(R(1, 2)) + atan(R(1, 7)))) == R(31, 17)
    assert sp.expand_trig(tan(atan(2 * R(1, 6)) + atan(3 * R(1, 6)))) == 1


if __name__ == "__main__":
    rows = content()
    verify_schema_and_assets(rows)
    verify_math()
    print("PASS 136/136 Grade 12 worked examples (Ch 1-4): schema, SVGs, difficulty, and SymPy checks.")
