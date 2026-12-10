"""Source-bound Chapter 9 checks for SOCRATES Batch 11.

The independent inputs below were transcribed from the user's paired 2025
Volume II PDFs (English printed pp. 94--139; Tamil pp. 99--146).  Every one of
the 69 canonical answer displays is bound to an independently checked result.
This is not a claim to formally verify every sentence of the teaching prose.
For identities with an arbitrary integrable function we verify the change of
variable and its interval, rather than treating sample functions as a proof.

Run verify_math() without the overlay while authoring; verify() also checks
the published SOCRATES route, mark, history and figure contracts.
"""
import re
from xml.etree import ElementTree as ET

import mpmath as mp
import sympy as sp
from sympy import (Abs, Rational as R, acos, asin, atan, cos, diff, exp,
                   factorial, integrate, log, oo, pi, simplify, sin, sqrt)

from build import HERE
from edition2025.ch9_examples import records
from socrates_inventory import inventory, load_data


# These are source-derived expected answers, not values read from the module
# under test.  Typography and unit suffixes are normalized, mathematics is not.
ANSWERS = {
    1: (r"0.03", r"0.055", r"0.04125"),
    2: r"\frac{1}{2}", 3: r"\frac{1}{4}", 4: r"51", 5: r"24",
    6: r"\frac{1}{5}\log(\frac{14}{9})+\frac{7}{3\sqrt{5}}\tan^{-1}(\frac{\sqrt{5}}{3})",
    7: r"\frac{1}{2}", 8: r"\tan^{-1}(2)-\frac{\pi}{4}",
    9: r"\log 16", 10: r"\log(\frac{32}{27})", 11: r"\log(\frac{4}{3})",
    12: r"\frac{\pi}{4}-\frac{1}{2}\log 2", 13: r"\pi\sqrt{2}",
    14: r"2-\sqrt{2}", 15: r"25", 16: r"\frac{1}{3}\log_e 2",
    17: r"\frac{\pi}{4}", 18: r"\frac{1}{ab}\tan^{-1}(\frac{a}{b})",
    19: r"\frac{1}{\sqrt{2}}\log(\sqrt{2}+1)",
    20: r"\int_0^{\pi}g(\sin x)\,dx=2\int_0^{\pi/2}g(\sin x)\,dx",
    21: r"\pi",
    22: r"\int_0^{2\pi}g(\cos x)\,dx=2\int_0^{\pi}g(\cos x)\,dx",
    23: r"\int_0^{2a}f(x)\,dx=2\int_0^a f(x)\,dx",
    24: r"0", 25: r"1", 26: r"\frac{a}{2}", 27: r"\frac{\pi}{8}\log 2",
    28: r"\frac{\pi}{2}-\log_e 2", 29: r"\frac{1}{2}", 30: r"\frac{\pi}{2}",
    31: r"\frac{2\pi(-1)^n}{n^2}", 32: r"\frac{7}{2e^2}", 33: r"-\frac{4\pi^2}{n}",
    34: r"\frac{2}{\lambda^2}(e^{\lambda}+e^{-\lambda})-\frac{2}{\lambda^3}(e^{\lambda}-e^{-\lambda})",
    35: r"\frac{1}{a}[\frac{\pi}{2}-\tan^{-1}(\frac{b}{a})]",
    36: r"\frac{\pi}{4\sqrt{5}}", 37: r"\frac{7\pi}{16}",
    38: r"\frac{9\pi}{16}-\frac{56}{15}", 39: (r"\frac{3\pi}{512}", r"\frac{8}{315}"),
    40: r"\frac{5\pi}{8}\,a^3|a|", 41: r"\frac{1}{336}", 42: r"\frac{1}{280}",
    43: r"\int_0^{\infty}e^{-x}x^n\,dx=n!", 44: r"\frac{n!}{a^{n+1}}",
    45: r"2\int_0^{\infty}e^{-x^2}x^{2n-1}\,dx=\Gamma(n)",
    46: r"\frac{n!}{(\log n)^{n+1}}",
    47: r"\frac{96}{5}", 48: r"\frac{63}{2}", 49: r"\pi a b",
    50: r"\frac{8a^2}{3}", 51: r"36", 52: r"4", 53: r"2",
    54: r"\frac{16}{3}", 55: r"\frac{1}{3}", 56: r"2\sqrt{2}",
    57: r"a^2\cos^{-1}(d/a)-d\sqrt{a^2-d^2}", 58: r"\frac{7}{6}",
    59: r"\frac{35}{2}", 60: r"\frac{15}{2}", 61: r"2\sqrt{3}",
    62: r"\frac{4}{3}\pi a^3", 63: r"\frac{1}{3}\pi r^2 h",
    64: r"\frac{1}{3}\pi h^2(3r-h)", 65: r"\frac{\pi}{5}",
    66: r"\frac{4}{3}\pi a b^2", 67: r"\frac{56\pi}{15}",
    68: r"\frac{5600\pi}{27}", 69: r"\frac{\pi}{2}(e^4-1)",
}


def tex(value):
    value = re.sub(r"\\text\{ (?:sq\. units|square units|cubic units)\}", "", value)
    value = value.replace(r"\dfrac", r"\frac").replace(r"\tfrac", r"\frac")
    value = value.replace(r"\left", "").replace(r"\right", "")
    value = re.sub(r"\\[,;!:]", "", value)
    return re.sub(r"\s+", "", value)


def formula(value):
    """Normalize presentation only; do not delete signs, powers or factors."""
    value = value.replace(r"\begin{aligned}", "").replace(r"\end{aligned}", "")
    value = value.replace(r"\\", "").replace("&", "").replace("{}", "")
    value = value.replace(r"\log_e", r"\log")
    value = tex(value)
    previous = None
    # TeX permits a single token without braces: \frac12 and \frac{1}{2}.
    while value != previous:
        previous = value
        value = re.sub(r"\{([A-Za-z0-9]|\\[A-Za-z]+)\}", r"\1", value)
    return value


# Same independently verified results, with the approved algebraic display
# variants used by the SOCRATES derivations.  These guards bind authored
# output, not just the canonical answer cards, to the verified results.
OVERLAY_RESULTS = dict(ANSWERS)
OVERLAY_RESULTS.update({
    6: r"\frac15\log\frac{14}{9}+\frac7{3\sqrt5}\tan^{-1}\frac{\sqrt5}{3}",
    8: r"\tan^{-1}2-\frac\pi4",
    10: r"\log\frac{32}{27}", 11: r"\log\frac43",
    18: r"\frac1{ab}\tan^{-1}\frac ab",
    43: r"n!", 45: r"\Gamma(n)",
    57: r"a^2\cos^{-1}(\frac da)-d\sqrt{a^2-d^2}",
    64: r"\frac{\pi h^2}{3}(3r-h)",
    66: r"\frac{4\pi ab^2}{3}",
})


def displayed_results(item):
    """Extract equation right-hand sides, including boxed/aligned displays.

    This is an output-expression guard, not a TeX evaluator or a proof of all
    intermediate expressions.  Conditions and units are checked separately.
    """
    values = set()
    for step in item["steps"]:
        for equation in step["math"]:
            if r"\boxed{" in equation:
                start = equation.index(r"\boxed{") + len(r"\boxed{")
                depth, end = 1, start
                while depth:
                    assert end < len(equation), equation
                    depth += (equation[end] == "{") - (equation[end] == "}")
                    end += 1
                equation = equation[start:end-1]
            # Final-case annotations do not form part of the expression.
            equation = equation.split(r"\quad", 1)[0]
            normalized = formula(equation)
            if "=" in normalized:
                values.add(normalized.rsplit("=", 1)[-1])
                # General identities retain both sides in the expected value.
                values.add(normalized)
    return values


def verify_authored_results(number, item):
    expected = OVERLAY_RESULTS[number]
    expected = expected if isinstance(expected, tuple) else (expected,)
    actual = displayed_results(item)
    assert all(formula(result) in actual for result in expected), (number, expected, actual)
    if number == 34:
        assert formula(r"\frac43") in actual, "9.34 zero-parameter result missing"

    # Domain guards use displayed mathematical conditions, including inline
    # formulae in either plan/check. Shared stage math is visible in both media.
    conditions = {
        30: (r"a>0",),
        31: (r"n\in\mathbb Z", r"n>0"),
        33: (r"n\in\mathbb Z", r"n>0"),
        34: (r"\lambda=0", r"\lambda\ne0"),
        35: (r"a>0", r"b\in\mathbb R"),
        40: (r"a>0", r"a\in\mathbb R"),
        44: (r"a>0", r"n=0,1,2"),
        45: (r"n>0",),
        46: (r"n\ge2",),
        49: (r"a,b>0",),
        50: (r"a>0",),
        57: (r"a>0", r"d=|h|", r"0\le d<a"),
        64: (r"r>0", r"0\le h\le2r"),
        66: (r"a>b>0",),
        69: (r"H\ge0",),
    }
    shared_math = " ".join(eq for step in item["steps"] for eq in step["math"])
    for medium, suffix in (("en", "En"), ("ta", "Ta")):
        prose = " ".join([item["plan"+suffix], item["check"+suffix]]
                         + [step[medium] for step in item["steps"]])
        visible = formula(shared_math + " " + prose)
        for condition in conditions.get(number, ()):
            assert formula(condition) in visible, (number, medium, "missing domain", condition)
    if 47 <= number <= 69:
        kind = "square" if number <= 61 else "cubic"
        final = item["steps"][-1]
        shared_units = any(kind+" units" in equation for equation in final["math"])
        assert shared_units or kind+" units" in final["en"], (number, "English final units")
        tamil_kind = "சதுர" if kind == "square" else "கன"
        assert shared_units or (tamil_kind in final["ta"] and "அலக" in final["ta"]), (number, "Tamil final units")


def zero(value, label):
    reduced = simplify(value)
    if reduced != 0:
        reduced = sp.trigsimp(reduced, method="fu")
    assert reduced == 0, (label, reduced)


def verify_math():
    rows = {int(row["key"].split(".")[1]): row for row in records()}
    assert set(rows) == set(ANSWERS) == set(range(1, 70))
    checked = set()

    def bind(number):
        answer = rows[number]["answer"]
        expected = ANSWERS[number]
        expected = expected if isinstance(expected, tuple) else (expected,)
        for medium in ("en", "ta"):
            actual = answer["math"] or re.findall(r"«([^»]+)»", answer[medium])
            assert tuple(map(tex, actual)) == tuple(map(tex, expected)), (number, medium, actual)
        checked.add(number)

    def exact(number, actual, expected):
        zero(actual - expected, f"9.{number}")
        bind(number)

    def primitive(number, integrand, antiderivative, lower, upper, expected):
        zero(diff(antiderivative, x) - integrand, f"9.{number} derivative")
        exact(number, antiderivative.subs(x, upper) - antiderivative.subs(x, lower), expected)

    x, y, t = sp.symbols("x y t", real=True)
    a, b, r, h = sp.symbols("a b r h", positive=True)
    n = sp.Symbol("n", integer=True, positive=True)
    lam = sp.Symbol("lambda", real=True, nonzero=True)

    # Finite Riemann sums, including all three printed parts of 9.1.
    width = R(1, 10)
    sums = tuple(width * sum((width*(k+shift))**2 for k in range(5))
                 for shift in (0, 1, R(1, 2)))
    assert sums == (R(3, 100), R(11, 200), R(33, 800))
    bind(1)
    k, N = sp.symbols("k N", integer=True, positive=True)
    exact(2, sp.limit(sp.summation(k/N**2, (k, 1, N)), N, oo), R(1, 2))
    exact(3, sp.limit(sp.summation(k**3/N**4, (k, 1, N)), N, oo), R(1, 4))
    exact(4, sp.limit(3/N * sp.summation(2*(1+3*k/N)**2+3, (k, 1, N)), N, oo), 51)
    exact(5, integrate(3*x**2-4*x+5, (x, 0, 3)), 24)
    primitive(6, (2*x+7)/(5*x**2+9), log(5*x**2+9)/5 + 7*atan(sqrt(5)*x/3)/(3*sqrt(5)),
              0, 1, log(R(14, 9))/5 + 7*atan(sqrt(5)/3)/(3*sqrt(5)))
    # Endpoints have measure zero in the two greatest-integer examples.
    exact(7, 0*R(1, 2)+1*R(1, 2), R(1, 2))
    primitive(8, sp.sec(x)*sp.tan(x)/(1+sp.sec(x)**2), atan(sp.sec(x)), 0, pi/3, atan(2)-pi/4)
    # The original integrand is singular at zero, with a finite right limit integral.
    positive_x = sp.Symbol("positive_x", positive=True)
    zero(diff(2*log(1+sqrt(positive_x)), positive_x) - 1/(positive_x+sqrt(positive_x)), "9.9 derivative")
    exact(9, 2*log(4)-sp.limit(2*log(1+sqrt(positive_x)), positive_x, 0, dir="+"), log(16))
    primitive(10, x/((x+1)*(x+2)), -log(x+1)+2*log(x+2), 1, 2, log(R(32, 27)))
    primitive(11, cos(x)/((1+sin(x))*(2+sin(x))), log(1+sin(x))-log(2+sin(x)), 0, pi/2, log(R(4, 3)))
    primitive(12, asin(x)/(1-x**2)**R(3, 2), x*asin(x)/sqrt(1-x**2)+log(1-x**2)/2,
              0, 1/sqrt(2), pi/4-log(2)/2)
    # u=sin(x)-cos(x): 1-u²=2sin(x)cos(x), u'=sin(x)+cos(x).
    zero(1-(sin(x)-cos(x))**2-2*sin(x)*cos(x), "9.13 substitution")
    exact(13, sqrt(2)*(asin(1)-asin(-1)), pi*sqrt(2))
    exact(14, (sqrt(2)-1)+2*(R(3, 2)-sqrt(2)), 2-sqrt(2))
    exact(15, integrate(-(x+3), (x, -4, -3))+integrate(x+3, (x, -3, 4)), 25)
    # tan(x/2)=t gives 2/(4t²+10t+4), t in [0,1].
    half_angle_integrand = 2/(4*(1+t**2)+10*t)
    half_angle_primitive = log((2*t+1)/(t+2))/3
    zero(diff(half_angle_primitive, t)-half_angle_integrand, "9.16 substitution")
    exact(16, half_angle_primitive.subs(t, 1)-half_angle_primitive.subs(t, 0), log(2)/3)
    primitive(17, sin(2*x)/(sin(x)**4+cos(x)**4), -atan(cos(2*x)), 0, pi/4, pi/4)
    # tan(x)=t cancels the Jacobian and leaves 1/(a²t²+b²).
    zero(diff(atan(a*t/b)/(a*b), t)-1/(a*a*t*t+b*b), "9.18 substitution")
    exact(18, atan(a/b)/(a*b), atan(a/b)/(a*b))
    # The same half-angle substitution avoids endpoint trig branch assumptions.
    rational19 = 2/(1+2*t-t*t)
    primitive19 = sp.atanh((t-1)/sqrt(2))*sqrt(2)
    zero(diff(primitive19, t)-rational19, "9.19 substitution")
    # Direct high precision quadrature supplies an independent endpoint value.
    with mp.workdps(50):
        got19 = mp.quad(lambda z: 1/(mp.sin(z)+mp.cos(z)), [0, mp.pi/4])
        assert abs(got19-mp.log(mp.sqrt(2)+1)/mp.sqrt(2)) < mp.mpf("1e-45")
    bind(19)

    # Change-of-variable proofs: equal arguments imply equality for ANY
    # integrable g, with the displayed interval and reversed differential.
    for number, length, midpoint, inner in ((20, pi, pi/2, sin), (22, 2*pi, pi, cos)):
        reflected = length-t
        zero(inner(reflected)-inner(t), f"9.{number} reflection")
        assert reflected.subs(t, midpoint) == midpoint and reflected.subs(t, 0) == length
        assert diff(reflected, t) == -1
        bind(number)
    # I and its pi-x reflection add to pi*J; J=2 by a half-angle integral.
    paired21 = x/(1+sin(x))+(pi-x)/(1+sin(pi-x))
    zero(paired21-pi/(1+sin(x)), "9.21 paired numerator")
    exact(21, pi*integrate(2/(1+t)**2, (t, 0, oo))/2, pi)
    # 9.23 assumes f(t+a)=f(t).  Translation maps [a,2a] to [0,a].
    shifted = t+a
    assert shifted.subs(t, 0) == a and shifted.subs(t, a) == 2*a and diff(shifted, t) == 1
    bind(23)
    exact(24, integrate(x*cos(x), (x, -pi/2, pi/2)), 0)
    exact(25, 2*integrate(exp(-x), (x, 0, log(2))), 1)
    # For integrable f/(f+f_reflected) with nonzero denominator, the two
    # reflected values sum to one, so twice the integral equals interval length.
    u, v = sp.symbols("u v")
    zero(u/(u+v)+v/(u+v)-1, "9.26 reflection algebra (u+v != 0)")
    exact(26, integrate(1, (x, 0, a))/2, a/2)
    # tan(pi/4-x)=(1-t)/(1+t), 0<=t<=1; both log arguments positive.
    zero((1+t)*(1+(1-t)/(1+t))-2, "9.27 logarithm product")
    exact(27, (pi/4)*log(2)/2, pi*log(2)/8)
    primitive(28, 2*atan(x), 2*x*atan(x)-log(1+x*x), 0, 1, pi/2-log(2))
    f29 = sqrt(x)/(sqrt(x)+sqrt(5-x))
    zero(f29+f29.subs(x, 5-x)-1, "9.29 reflection")
    exact(29, integrate(1, (x, 2, 3))/2, R(1, 2))
    zero(1/(1+a**x)+1/(1+a**(-x))-1, "9.30 positive-base reflection")
    exact(30, integrate(cos(x)**2, (x, -pi, pi))/2, pi/2)
    primitive31 = x*x*sin(n*x)/n+2*x*cos(n*x)/n**2-2*sin(n*x)/n**3
    primitive(31, x*x*cos(n*x), primitive31, 0, pi, 2*pi*(-1)**n/n**2)
    primitive(32, exp(-2*x)*(1+x-2*x**3), exp(-2*x)*(x**3+R(3, 2)*x*x+x+R(0)),
              0, 1, R(7, 2)/exp(2))
    primitive33 = -x*x*cos(n*x)/n+2*x*sin(n*x)/n**2+2*cos(n*x)/n**3
    primitive(33, x*x*sin(n*x), primitive33, 0, 2*pi, -4*pi*pi/n)
    result34 = 2*(exp(lam)+exp(-lam))/lam**2-2*(exp(lam)-exp(-lam))/lam**3
    primitive34 = exp(-lam*x)*((x*x-1)/lam+2*x/lam**2+2/lam**3)
    primitive(34, exp(-lam*x)*(1-x*x), primitive34, -1, 1, result34)
    zero(sp.limit(result34, lam, 0)-R(4, 3), "9.34 removable limit")
    zero(integrate(1-x*x, (x, -1, 1))-R(4, 3), "9.34 lambda=0")
    zero(result34.subs(lam, -lam)-result34, "9.34 even parameter")
    for medium in ("en", "ta"):
        assert [tex(s) for s in re.findall(r"«([^»]+)»", rows[34]["answer"][medium])] == [r"\lambda=0", "4/3", r"\lambda\ne0"]
    bound = sp.Symbol("bound", real=True)
    zero(diff(atan(x/a)/a, x)-1/(a*a+x*x), "9.35 derivative")
    exact(35, sp.limit(atan(x/a)/a, x, oo)-atan(bound/a)/a, (pi/2-atan(bound/a))/a)
    exact(36, integrate(1/(4*t*t+5), (t, 0, oo)), pi/(4*sqrt(5)))
    exact(37, integrate(sin(x)**2+cos(x)**4, (x, 0, pi/2)), 7*pi/16)
    exact(38, integrate(sp.det(sp.Matrix([[cos(x)**4, 7], [sin(x)**5, 3]])), (x, 0, pi/2)), 9*pi/16-R(56, 15))
    zero(integrate(sin(x)**4*cos(x)**6, (x, 0, pi/2))-3*pi/512, "9.39(i)")
    zero(integrate(sin(x)**5*cos(x)**4, (x, 0, pi/2))-R(8, 315), "9.39(ii)")
    bind(39)
    # x=a(1+t) maps 0..2a to -1..1 for either sign of a; dx=a dt
    # while sqrt(a²(1-t²))=|a|sqrt(1-t²).  This retains orientation.
    real_a = sp.Symbol("real_a", real=True)
    unit40 = integrate((1+t)**2*sqrt(1-t*t), (t, -1, 1))
    exact(40, real_a**3*Abs(real_a)*unit40, 5*pi*real_a**3*Abs(real_a)/8)
    for av in (-2, 0, 3):
        zero((real_a**3*Abs(real_a)*unit40).subs(real_a, av)-R(5, 8)*pi*av**3*abs(av), "9.40 sign/zero")
    exact(41, integrate(x**5*(1-x*x)**5, (x, 0, 1)), R(1, 336))
    exact(42, integrate(x**3*(1-x)**4, (x, 0, 1)), R(1, 280))
    # Gamma integrals: the exact symbolic integral has a positive integer n;
    # the extension in 9.44 also includes n=0.  9.45 permits every real n>0.
    exact(43, integrate(exp(-x)*x**n, (x, 0, oo)), factorial(n))
    n0 = sp.Symbol("n0", integer=True, nonnegative=True)
    exact(44, integrate(exp(-a*x)*x**n0, (x, 0, oo)), factorial(n0)/a**(n0+1))
    positive_n = sp.Symbol("positive_n", positive=True)
    exact(45, 2*integrate(exp(-x*x)*x**(2*positive_n-1), (x, 0, oo)), sp.gamma(positive_n))
    # x=u/log(n), n>=2 gives the positive scale log(n).
    scale = sp.Symbol("scale", positive=True)
    scaled_gamma = integrate(exp(-scale*x)*x**n0, (x, 0, oo))
    zero(scaled_gamma-factorial(n0)/scale**(n0+1), "9.46 positive scaling")
    exact(46, scaled_gamma.subs({n0: n, scale: log(n)}), factorial(n)/log(n)**(n+1))
    for nv in (2, 3, 6):
        assert log(nv).is_positive
    assert integrate(x, (x, 0, oo)) == oo  # n=1 is excluded, not a finite gamma value.

    # Plane regions: derive signed heights/widths from the printed boundaries.
    exact(47, integrate((30-6*x)/5, (x, -1, 3)), R(96, 5))
    exact(48, -integrate((7*x-35)/5, (x, -2, 3)), R(63, 2))
    exact(49, 4*a*b*integrate(sqrt(1-t*t), (t, 0, 1)), pi*a*b)
    exact(50, integrate(a-y*y/(4*a), (y, -2*a, 2*a)), 8*a*a/3)
    assert set(sp.solve(5-4*y-y*y, y)) == {-5, 1}
    exact(51, integrate(5-4*y-y*y, (y, -5, 1)), 36)
    exact(52, integrate(sin(x), (x, 0, pi))-integrate(sin(x), (x, pi, 2*pi)), 4)
    exact(53, integrate(cos(x), (x, 0, pi/2))-integrate(cos(x), (x, pi/2, pi)), 2)
    assert set(sp.solve(x*x/4-2*sqrt(x), x)) == {0, 4}
    exact(54, integrate(2*sqrt(x)-x*x/4, (x, 0, 4)), R(16, 3))
    exact(55, 2*integrate(x-x*x, (x, 0, 1)), R(1, 3))
    exact(56, integrate(sin(x)-cos(x), (x, pi/4, 5*pi/4)), 2*sqrt(2))
    # Smaller circular segment: d=|h|, 0<=d<=a.  Its derivative is minus
    # the chord length and its value at d=a is zero, characterizing the area.
    d = sp.Symbol("d", nonnegative=True)
    segment = a*a*acos(d/a)-d*sqrt(a*a-d*d)
    zero(diff(segment, d)+2*sqrt(a*a-d*d), "9.57 chord derivative")
    zero(segment.subs(d, a), "9.57 tangent boundary")
    zero(segment.subs(d, 0)-pi*a*a/2, "9.57 diameter boundary")
    for hv in (-R(3, 5), R(3, 5)):
        zero(segment.subs({a: 1, d: abs(hv)})-(acos(R(3, 5))-R(12, 25)), "9.57 either side")
    bind(57)
    exact(58, integrate(y*y/4, (y, 0, 2))+integrate(3-y, (y, 2, 3)), R(7, 6))
    # Cross-check triangular regions by determinants, independently of the
    # piecewise vertical slices used by the textbook solution.
    def triangle(points):
        return Abs(sp.det(sp.Matrix([[px, py, 1] for px, py in points])))/2
    assert sp.solve([5*x-2*y-15, x+y+4], (x, y)) == {x: 1, y: -5}
    exact(59, triangle([(-4, 0), (3, 0), (1, -5)]), R(35, 2))
    exact(60, triangle([(-1, 1), (3, 2), (0, 5)]), R(15, 2))
    # At (1,sqrt(3)), tangent x+sqrt(3)y=4; radial normal y=sqrt(3)x.
    exact(61, triangle([(0, 0), (4, 0), (1, sqrt(3))]), 2*sqrt(3))
    exact(62, pi*integrate(a*a-x*x, (x, -a, a)), 4*pi*a**3/3)
    exact(63, pi*integrate((r*x/h)**2, (x, 0, h)), pi*r*r*h/3)
    cap = pi*integrate(r*r-x*x, (x, r-h, r))
    exact(64, cap, pi*h*h*(3*r-h)/3)
    for height, volume in ((0, 0), (r, 2*pi*r**3/3), (2*r, 4*pi*r**3/3)):
        zero(cap.subs(h, height)-volume, "9.64 cap boundary")
    exact(65, pi*integrate((x*x)**2, (x, 0, 1)), pi/5)
    exact(66, pi*integrate(b*b*(1-x*x/(a*a)), (x, -a, a)), 4*pi*a*b*b/3)
    exact(67, pi*integrate((y*y+1)**2, (y, -1, 1)), 56*pi/15)
    exact(68, pi*integrate(16+16*y*y/9, (y, 1, 6)), 5600*pi/27)
    exact(69, pi*integrate(exp(y)**2, (y, 0, 2)), pi*(exp(4)-1)/2)
    assert checked == set(range(1, 70)), sorted(set(range(1, 70))-checked)
    return rows


def verify_overlay(rows):
    registry = inventory()
    overlay = load_data(HERE / "web" / "socrates-ch6-data.js")
    route_ids = {row["id"] for row in rows.values()}
    assert route_ids == {rid for rid in overlay if rid.startswith("g12-ch9-example-")}
    figure_numbers, history_numbers = set(), set()
    for number, row in rows.items():
        rid, item = row["id"], overlay[row["id"]]
        verify_authored_results(number, item)
        assert item["diagram"] is None, rid
        assert all(isinstance(item.get(key), str) and item[key].strip()
                   for key in ("planEn", "planTa", "checkEn", "checkTa")), rid
        assert 2 <= len(item["steps"]) <= 8, rid
        for step in item["steps"]:
            assert isinstance(step["m"], int) and step["m"] > 0, rid
            assert step["en"].strip() and step["ta"].strip(), rid
            assert isinstance(step["math"], list), rid
            assert all(isinstance(equation, str) and equation.strip() for equation in step["math"]), rid
        assert any(step["math"] for step in item["steps"]), rid
        marks = sum(step["m"] for step in item["steps"])
        exact_history = registry[rid]["exact"]
        if exact_history:
            assert item.get("historical") in exact_history, rid
            assert item["historical"]["marks"] == marks, rid
            history_numbers.add(number)
        else:
            assert "historical" not in item, rid
            assert marks in (2, 3, 5), rid
        assert bool(row.get("figure")) == item.get("figureRequired", False), rid
        if row.get("figure"):
            figure_numbers.add(number)
            figure = row["figure"]
            assert figure["alt"]["en"].strip() and figure["alt"]["ta"].strip(), rid
            svg = ET.parse(HERE / "web" / figure["src"]).getroot()
            assert svg.tag.endswith("}svg") and svg.get("viewBox"), rid
            if number == 47:
                # Both printed source figures reverse the y-intercept label.
                # Preserve the mathematically correct authored label (0,6).
                labels = re.sub(r"\s+", "", " ".join(svg.itertext()))
                assert "(0,6)" in labels and "(6,0)" not in labels, rid
            placement = item.get("diagramPlacement", {}).get("examStep")
            if placement is not None:
                assert 1 <= placement <= len(item["steps"]), rid
    assert figure_numbers == {14, 15, *range(47, 70)}, figure_numbers
    assert history_numbers == {5, 15, 27, 29, 35, 49, 54, 58}, history_numbers
    return len(figure_numbers), len(history_numbers)


def verify():
    rows = verify_math()
    figures, history = verify_overlay(rows)
    print(f"PASS 69 Chapter 9 worked examples: 72 canonical answer parts bound to source-derived "
          f"symbolic/arithmetic checks (9.19 numerical), 69 authored final-result guards, "
          f"parameter/geometry-unit guards, 69 bilingual SOCRATES route "
          f"contracts, {figures} figure routes and {history} exact exam matches. "
          "Arbitrary-function identities are checked by substitution algebra; prose is not formally proved.")


if __name__ == "__main__":
    verify()
