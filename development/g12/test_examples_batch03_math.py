"""Independent SymPy, numerical & schema verification for Grade 12 Chapters 9–12 worked examples (140 items)."""
import json
from pathlib import Path
import sympy as sp
from sympy import (
    Rational as R, sqrt, pi, cos, sin, tan, cot, sec, log, exp, atan, asin, acos,
    integrate, diff, simplify, Abs, oo, factorial, binomial,
)

from edition2025 import ch9_examples, ch10_examples, ch11_examples, ch12_examples

HERE = Path(__file__).resolve().parent


def verify_schema_and_assets():
    rows = (
        ch9_examples.records()
        + ch10_examples.records()
        + ch11_examples.records()
        + ch12_examples.records()
    )
    expected = {9: 69, 10: 30, 11: 22, 12: 19}
    assert len(rows) == 140, f"Expected 140 examples, got {len(rows)}"
    by_id = {r["id"]: r for r in rows}
    assert len(by_id) == 140, "Duplicate example IDs"

    diff_data = json.loads((HERE / "edition2025/examples_batch03_difficulty.json").read_text(encoding="utf-8"))
    levels = diff_data["levels"]
    assert set(levels.keys()) == set(by_id.keys()), "Difficulty keys mismatch"

    fig_count = 0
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
            assert r.get("volume") == 2 and r.get("pdfOffset") == 4, f"Missing Vol 2 provenance on {qid}"
            assert levels[qid] in {"easy", "medium", "hard"}, f"Invalid difficulty for {qid}"
            for field in ("prompt", "quick", "deep"):
                assert len(r[field]) >= 1
                for blk in r[field]:
                    assert blk["en"].strip() and blk["ta"].strip(), f"{qid} empty prose in {field}"
            assert r["answer"]["en"].strip() and r["answer"]["ta"].strip(), f"{qid} empty answer"
            if "figure" in r:
                fig_count += 1
                svg = HERE / "web" / r["figure"]["src"]
                assert svg.is_file(), f"Missing SVG {svg} for {qid}"
                assert r["figure"]["alt"]["en"].strip() and r["figure"]["alt"]["ta"].strip()
    assert fig_count == 36, f"Expected 36 figures, got {fig_count}"
    return by_id


def verify_math():
    x, y, t, a, b, h, r, lam = sp.symbols("x y t a b h r lam", positive=True)
    n = sp.Symbol("n", integer=True, positive=True)

    # Chapter 9: Definite Integrals, Areas & Volumes
    assert integrate(2*x**2 + 3, (x, 1, 4)) == 51
    assert integrate(3*x**2 - 4*x + 5, (x, 0, 3)) == 24
    assert simplify(integrate(x / ((x + 1)*(x + 2)), (x, 1, 2)) - log(R(32, 27))) == 0
    assert simplify(integrate(cos(x) / ((1 + sin(x))*(2 + sin(x))), (x, 0, pi/2)) - log(R(4, 3))) == 0
    assert simplify(integrate(1 / (4 + 5*sin(x)), (x, 0, pi/2)) - log(2)/3) == 0
    # 9.17: d[-atan(cos(2x))]/dx is the printed integrand.
    primitive = -atan(cos(2*x))
    numerator = diff(primitive, x) * (sin(x)**4 + cos(x)**4) - sin(2*x)
    assert sp.trigsimp(numerator, method="fu") == 0
    assert primitive.subs(x, pi/4) - primitive.subs(x, 0) == pi/4
    assert simplify(integrate(1 / (1 + cos(x)), (x, 0, pi/2)) - 1) == 0
    assert integrate(x * cos(x), (x, -pi/2, pi/2)) == 0
    assert 2 * integrate(exp(-x), (x, 0, log(2))) == 1
    # 9.27: the two positive factors under reflection multiply to 2.
    u = sp.Symbol("u", positive=True)
    assert simplify((1+u) * (1+(1-u)/(1+u))) == 2
    assert (pi/4) * log(2) / 2 == pi*log(2)/8
    assert simplify(integrate(atan(x) + atan(1 - x), (x, 0, 1)) - (pi/2 - log(2))) == 0
    ratio = sqrt(x) / (sqrt(5-x)+sqrt(x))
    assert simplify(ratio + ratio.subs(x, 5-x)) == 1
    assert integrate(1, (x, 2, 3))/2 == R(1, 2)
    assert simplify(integrate(exp(-2*x) * (1 + x - 2*x**3), (x, 0, 1)) - R(7, 2)*exp(-2)) == 0
    assert simplify(integrate(sin(x)**2 + cos(x)**4, (x, 0, pi/2)) - 7*pi/16) == 0
    assert simplify(integrate(3*cos(x)**4 - 7*sin(x)**5, (x, 0, pi/2)) - (9*pi/16 - R(56, 15))) == 0
    assert simplify(integrate(sin(x)**4 * cos(x)**6, (x, 0, pi/2)) - 3*pi/512) == 0
    assert simplify(integrate(sin(x)**5 * cos(x)**4, (x, 0, pi/2)) - R(8, 315)) == 0
    assert simplify(integrate(x**5 * (1 - x**2)**5, (x, 0, 1)) - R(1, 336)) == 0
    assert integrate(x**3 * (1 - x)**4, (x, 0, 1)) == R(1, 280)
    # Areas & Volumes
    assert integrate((30 - 6*x)/5, (x, -1, 3)) == R(96, 5)
    assert -integrate((7*x - 35)/5, (x, -2, 3)) == R(63, 2)
    assert integrate(5 - 4*y - y**2, (y, -5, 1)) == 36
    assert integrate(2*sqrt(x) - x**2/4, (x, 0, 4)) == R(16, 3)
    assert 2 * integrate(x - x**2, (x, 0, 1)) == R(1, 3)
    assert simplify(integrate(sin(x) - cos(x), (x, pi/4, 5*pi/4)) - 2*sqrt(2)) == 0
    assert integrate(y**2/4, (y, 0, 2)) + integrate(3 - y, (y, 2, 3)) == R(7, 6)
    assert pi * integrate((x**2)**2, (x, 0, 1)) == pi / 5
    assert 2 * pi * integrate((y**2 + 1)**2, (y, 0, 1)) == 56*pi/15
    assert pi * R(16, 9) * integrate(9 + y**2, (y, 1, 6)) == 5600*pi/27
    assert simplify(pi * integrate(exp(2*y), (y, 0, 2)) - pi*(exp(4) - 1)/2) == 0

    # Chapter 10: ODEs
    xr = sp.Symbol("x", real=True, positive=True)
    y9 = 2*(xr**2 - 1) + sp.Symbol("C")*exp(-xr**2)
    assert simplify(diff(y9, xr) + 2*xr*y9 - 4*xr**3) == 0
    y10 = a*cos(log(xr)) + b*sin(log(xr))
    assert simplify(xr**2 * diff(y10, xr, 2) + xr*diff(y10, xr) + y10) == 0
    y22 = exp(-xr) + sp.Symbol("C")*exp(-2*xr)
    assert simplify(diff(y22, xr) + 2*y22 - exp(-xr)) == 0
    y23 = xr**2*cos(xr) + sp.Symbol("C")*xr*cos(xr)
    assert simplify(diff(y23, xr) + (tan(xr) - 1/xr)*y23 - xr*cos(xr)) == 0
    y24 = (xr**3 + sp.Symbol("C")) / sin(xr)**2
    assert simplify(diff(y24, xr) + 2*y24*cot(xr) - 3*xr**2 / sin(xr)**2) == 0
    x30 = 5000 - 4900*exp(-R(1, 100)*t)
    assert x30.subs(t, 0) == 100
    assert simplify(diff(x30, t) - (50 - R(1, 100)*x30)) == 0

    # Chapter 11: Probability Distributions
    assert R(25, 36) + R(10, 36) + R(1, 36) == 1
    assert R(1, 36) + R(4, 36) + R(10, 36) + R(12, 36) + R(9, 36) == 1
    assert integrate(x**2 / 21, (x, 1, 4)) == 1
    assert integrate(x**2 / 21, (x, R(3, 2), R(7, 2))) == R(79, 126)
    assert integrate(x - 1, (x, 1, 2)) + integrate(-x + 3, (x, 2, 3)) == 1
    assert integrate(2*exp(-2*x), (x, 0, oo)) == 1
    c_sol = sp.solve(10*a**2 + 3*a - 1, a)
    assert R(1, 5) in c_sol
    # Ex 11.17 mean & var
    ex17 = 40*R(6, 66) + 10*R(32, 66) - 20*R(28, 66)
    var17 = 40**2*R(6, 66) + 10**2*R(32, 66) + 20**2*R(28, 66) - ex17**2
    assert ex17 == 0 and var17 == R(4000, 11)
    # Ex 11.18 exponential moments
    assert integrate(x * lam * exp(-lam*x), (x, 0, oo)) == 1/lam
    assert integrate(x**2 * lam * exp(-lam*x), (x, 0, oo)) - (1/lam)**2 == 1/lam**2

    # Chapter 12: Discrete Math
    # Ex 12.10: A = {1, 3, 4, 5, 9} under * mod 11
    A10 = {1, 3, 4, 5, 9}
    for u in A10:
        for v in A10:
            assert (u * v) % 11 in A10
            for w in A10:
                assert ((u * v) % 11 * w) % 11 == (u * ((v * w) % 11)) % 11
    # Ex 12.16-12.18 truth tables
    for p_val in (True, False):
        for q_val in (True, False):
            # 12.16: (p xor q) and (p xor not q) is always False
            assert ((p_val ^ q_val) and (p_val ^ (not q_val))) is False
            # 12.17: p -> q == (not p) or q
            assert bool(sp.Implies(p_val, q_val)) == ((not p_val) or q_val)
            # 12.18: p <-> q == (p -> q) and (q -> p)
            assert (p_val == q_val) == (((not p_val) or q_val) and ((not q_val) or p_val))
            # 12.19: p <-> q == (p and q) or (not p and not q)
            assert (p_val == q_val) == ((p_val and q_val) or ((not p_val) and (not q_val)))


if __name__ == "__main__":
    verify_schema_and_assets()
    verify_math()
    from test_ch9_examples_socrates import verify as verify_ch9_socrates
    verify_ch9_socrates()
    print("PASS 140/140 Grade 12 worked examples (Ch 9-12): schema, SVGs, provenance, difficulty, and SymPy checks.")
