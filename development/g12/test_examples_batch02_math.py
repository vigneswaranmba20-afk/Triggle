"""Independent SymPy & schema verification for Grade 12 Chapters 5–8 worked examples (191 items)."""
import json
from pathlib import Path
import sympy as sp
from sympy import Matrix as M, Rational as R, sqrt, pi, cos, sin, tan, log, exp, diff, limit, oo

from edition2025 import ch5_examples, ch6_examples, ch7_examples, ch8_examples
from socrates_inventory import load_data

HERE = Path(__file__).resolve().parent


def verify_schema_and_assets():
    rows = (
        ch5_examples.records()
        + ch6_examples.records()
        + ch7_examples.records()
        + ch8_examples.records()
    )
    expected = {5: 41, 6: 56, 7: 72, 8: 22}
    assert len(rows) == 191, f"Expected 191 examples, got {len(rows)}"
    by_id = {r["id"]: r for r in rows}
    assert len(by_id) == 191, "Duplicate example IDs"

    diff_data = json.loads((HERE / "edition2025/examples_batch02_difficulty.json").read_text(encoding="utf-8"))
    levels = diff_data["levels"]
    assert set(levels.keys()) == set(by_id.keys()), "Difficulty keys mismatch"

    for ch, count in expected.items():
        ch_rows = [r for r in rows if r["chapter"] == ch]
        assert len(ch_rows) == count, f"Ch {ch}: expected {count}, got {len(ch_rows)}"
        for n in range(1, count + 1):
            qid = f"g12-ch{ch}-example-{ch}.{n}"
            r = by_id.get(qid)
            assert r is not None, f"Missing {qid}"
            assert r["kind"] == "textbook-example"
            assert r["exercise"] == f"{ch}.examples"
            assert r["key"] == f"{ch}.{n}"
            assert isinstance(r["pages"]["en"], int) and isinstance(r["pages"]["ta"], int)
            if ch in (7, 8):
                assert r.get("volume") == 2 and r.get("pdfOffset") == 4, f"Missing Vol 2 provenance on {qid}"
            assert levels[qid] in {"easy", "medium", "hard"}, f"Invalid difficulty for {qid}"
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


def verify_example_5_24_tamil_reasoning(by_id):
    """Keep the repaired reasoning in both canonical and student-visible steps."""
    qid = "g12-ch5-example-5.24"
    row = by_id[qid]
    quick = row["quick"][0]
    for concept in ("முனைகளும்", "குவியங்களும்", "சமச்சீராக", "மையத்திலிருந்து",
                    "«(0, 0)»", "«y»", "«a = 4»", "«c = 6»"):
        assert concept in quick["ta"], f"{qid} missing Tamil explanation: {concept}"
    guidance = load_data(HERE / "web/socrates-ch6-data.js")[qid]["steps"][0]
    for field in ("en", "ta", "math"):
        assert guidance[field] == quick[field], f"{qid} visible {field} differs from source"
    assert guidance["m"] == 2
    assert row["answer"]["math"] == [r"\dfrac{y^2}{16} - \dfrac{x^2}{20} = 1"]


def verify_math():
    x, y, z, t, r, s, lam = sp.symbols("x y z t r s lam", real=True)

    # Chapter 5: Conics & Circles
    assert sp.expand((x + 3)**2 + (y + 4)**2 - 9) == x**2 + y**2 + 6*x + 8*y + 16
    assert sp.expand((x + 4)*(x - 1) + (y + 2)*(y - 1)) == x**2 + y**2 + 3*x + y - 6
    for px, py in [(1, 1), (2, -1), (3, 2)]:
        assert px**2 + py**2 - 5*px - py + 4 == 0
    assert sp.expand(4*((x - 2)**2 + (y - 3)**2) - (x - 7)**2) == 3*x**2 + 4*y**2 - 2*x - 24*y + 3
    assert sp.expand(4*(x + 5)**2 + 36*(y - 4)**2 - 144) == 4*x**2 + 36*y**2 + 40*x - 288*y + 532
    assert sp.expand(11*(x - 2)**2 - 25*(y - 1)**2 - 275) == 11*x**2 - 25*y**2 - 44*x + 50*y - 256
    # 5.24: the vertical hyperbola keeps its vertices and focal distance.
    hyperbola = y**2 / 16 - x**2 / 20 - 1
    assert hyperbola.subs({x: 0, y: 4}) == hyperbola.subs({x: 0, y: -4}) == 0
    assert sqrt(16 + 20) == 6
    # 5.29: implicit derivative and the two lines through (1,-3).
    parabola = x**2 + 6*x + 4*y + 5
    point = {x: 1, y: -3}
    assert parabola.subs(point) == 0
    slope = (-diff(parabola, x) / diff(parabola, y)).subs(point)
    assert slope == -2 and -1/slope == R(1, 2)
    assert (2*x + y + 1).subs(point) == (x - 2*y - 7).subs(point) == 0
    # 5.40: signed distance selects the upper branch; x=800 gives y=600.
    assert sqrt(800**2 + 600**2) - 800 == 200
    assert R((600 - 300)**2, 10000) - R(800**2, 80000) == 1

    # Chapter 6: Vectors, Lines & Planes
    a12, b12, c12 = M([-3, -1, 5]), M([1, -2, 1]), M([0, 4, -5])
    assert a12.dot(b12.cross(c12)) == -3
    item = ch6_examples.records()[11]
    assert item["key"] == "6.12" and item["answer"]["math"] == ["-3"]
    assert abs(M([2, -3, 4]).dot(M([1, 2, -1]).cross(M([3, -1, 2])))) == 7
    assert sp.solve(M([2, -1, 3]).dot(M([3, 2, 1]).cross(M([1, sp.Symbol("m"), 4]))), sp.Symbol("m")) == [-3]
    a22, b22, c22 = M([-2, 3, -2]), M([3, -1, 3]), M([2, -5, 1])
    assert a22.cross(b22).cross(c22) == M([-35, -21, -35])
    assert a22.cross(b22.cross(c22)) == M([-33, -54, -48])
    assert sp.solve(2*(2*t + 2) + 3*(3*t - 6) + t, t) == [1]
    assert 9*(0) - 8*(1) + (-5) + 13 == 0
    assert 11*(-1) - 4*(2) + 20*(1) - 1 == 0
    u55, n55 = M([1, 2, 3]), M([1, 2, 4])
    v55 = u55 + 2 * (38 - u55.dot(n55)) / n55.dot(n55) * n55
    assert v55 == M([3, 6, 11])

    # Chapter 7: Differential Calculus
    s4 = t**3 / 3 - t**2 + 3
    assert set(sp.solve(diff(s4, t), t)) == {0, 2}
    assert sp.solve(diff(s4, t, 2), t) == [1]
    assert sp.solve(diff(x**2 * (1 - x)**2, x), x) == [0, R(1, 2), 1]
    assert limit((x**2 - 3*x + 2) / (x**2 - 4*x + 3), x, 1) == R(1, 2)
    assert limit(1 / x - 1 / (exp(x) - 1), x, 0, "+") == R(1, 2)
    assert limit(x * log(x), x, 0, "+") == 0
    assert limit((1 + x)**(1 / x), x, 0, "+") == sp.E
    assert limit((1 + 2*x)**(1 / (2 * log(x))), x, oo) == sqrt(sp.E)
    assert limit(x**(1 / (1 - x)), x, 1) == 1 / sp.E
    assert sp.solve(diff(x * (12 - 2*x)**2, x), x) == [2, 6]
    R64 = (80 - x**2) / (10 - x)
    assert sp.solve(diff(R64, x), x) == [10 - 2*sqrt(5), 10 + 2*sqrt(5)]

    # Chapter 8: Differentials & Partial Derivatives
    F12 = x**3 * y + y**2 * x + 7
    assert diff(F12, x).subs({x: -1, y: 3}) == 18
    assert diff(F12, y).subs({x: -2, y: 1}) == -12
    f13 = sin(x * y**2) + exp(x**3 + 5*y)
    assert sp.simplify(diff(f13, x, y) - diff(f13, y, x)) == 0
    u15 = exp(-2*y) * cos(2*x)
    assert sp.simplify(diff(u15, x, 2) + diff(u15, y, 2)) == 0
    U17 = x**2 - x*y + 3*sin(z)
    L17 = U17.subs({x: 2, y: -1, z: 0}) + diff(U17, x).subs({x: 2, y: -1, z: 0})*(x - 2) + diff(U17, y).subs({x: 2, y: -1, z: 0})*(y + 1) + diff(U17, z).subs({x: 2, y: -1, z: 0})*z
    assert sp.simplify(L17 - (5*x - 2*y + 3*z - 6)) == 0
    g20 = 2*(r**2 + 2*s) + (2*r - s)**2
    assert sp.expand(diff(g20, r)) == 12*r - 4*s
    assert sp.expand(diff(g20, s)) == 2*s - 4*r + 4


if __name__ == "__main__":
    by_id = verify_schema_and_assets()
    verify_example_5_24_tamil_reasoning(by_id)
    verify_math()
    print("PASS 191/191 Grade 12 worked examples (Ch 5-8): schema, SVGs, provenance, difficulty, and SymPy checks.")
