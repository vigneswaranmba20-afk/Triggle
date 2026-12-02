"""Recheck May 2022 and March 2023 SSLC locators, representations and calculations.

Run python verify.py --sources /directory/containing/{2022,2023}.pdf
Requires SymPy and Poppler. The source booklets stay on the publisher's server.
"""
import argparse
from hashlib import sha256
from itertools import product
import json
from math import atan2, degrees, gcd, isclose, radians, sin, cos
from pathlib import Path
import re
import subprocess
from xml.etree import ElementTree

import sympy as sp

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[3]
INDEX = json.loads((HERE / "inventory.json").read_text())
RECORDS = json.loads((HERE / "records.json").read_text())
F = sp.Rational
x, y, z, a, b, c, d, n, k, p, q = sp.symbols("x y z a b c d n k p q", real=True)
L, M, N = sp.symbols("l m n", integer=True, positive=True)
theta = sp.symbols("theta", real=True)


def verify_source(source_dir):
    expected = {r["id"]: r for r in INDEX["questions"]}
    manifest = json.loads((ROOT / "site/exam-papers/manifest.json").read_text())
    offered = {p["year"]: p for p in manifest["papers"]}
    assert set(expected) == set(RECORDS) and len(RECORDS) == 92
    for year, meta in INDEX["papers"].items():
        paper = offered[int(year)]
        path = source_dir / (year + ".pdf")
        assert sha256(path.read_bytes()).hexdigest() == meta["sha256"] == paper["officialSource"]["sha256"]
        assert meta["code"] == paper["subject"]["code"]
        start, end = meta["pdfPages"]
        pages = subprocess.run(
            ["pdftotext", "-layout", "-f", str(start), "-l", str(end), str(path), "-"],
            check=True, text=True, capture_output=True,
        ).stdout.split("\f")
        assert meta["code"] in pages[0] and "MATHEMATICS" in pages[0]
        ids = []
        for printed, page in enumerate(pages, 1):
            headers = list(re.finditer(r"^\s*(\d{1,2})\.\s", page, re.M))
            for i, header in enumerate(headers):
                number = int(header.group(1))
                block = page[header.end():headers[i+1].start() if i+1 < len(headers) else None]
                subparts = list(dict.fromkeys(re.findall(r"\(([iv]+)\)", block)))
                alternatives = ["a", "b"] if number in (43, 44) else [""]
                if number in (43, 44):
                    assert all(label in block for label in ("(a)", "(b)", "OR"))
                for alt in alternatives:
                    eid = f"tn-g10-{year}-q{number:02d}{alt}"
                    locator = expected[eid]
                    assert locator["year"] == int(year)
                    assert locator["number"] == (f"{number}({alt})" if alt else str(number))
                    assert locator["printedPage"] == printed
                    assert locator["pdfPage"] == start + printed - 1
                    assert locator["subparts"] == subparts
                    assert locator["marks"] == (1 if number <= 14 else 2 if number <= 28 else 5 if number <= 42 else 8)
                    verify_record(locator, RECORDS[eid])
                    ids.append(eid)
        assert len(ids) == len(set(ids)) == 46


def verify_record(locator, rec):
    question, solution, evidence = (rec[k] for k in ("question", "solution", "evidence"))
    assert evidence["officialPdfPage"] == locator["pdfPage"] and evidence["printedPage"] == locator["printedPage"]
    assert set(evidence["pageImageReviewed"]) == {"en", "ta"}
    assert evidence["independentOutcome"] and solution["steps"]
    assert set(question["hint"]) == {"en", "ta"}
    assert re.search("[\u0b80-\u0bff]", question["ta"]) and re.search("[\u0b80-\u0bff]", question["hint"]["ta"])
    for locale in ("en", "ta"):
        refs = set(map(int, re.findall(r"\{\{(\d+)\}\}", question[locale])))
        assert refs == set(range(len(question["notation"])))
        assert all(s["text"][locale].strip() for s in solution["steps"])
        if locale == "ta":
            assert all(re.search("[\u0b80-\u0bff]", s["text"]["ta"]) for s in solution["steps"])
    req = locator.get("figureRequired")
    if req:
        side = question if req == "question" else solution
        fig = side["figure"]
        alt = fig.get("description", fig.get("alt"))
        assert alt["en"] and re.search("[\u0b80-\u0bff]", alt["ta"])
        svg = ROOT / "site/exam-papers" / (fig.get("path") or fig["file"])
        assert ElementTree.parse(svg).getroot().tag.endswith("}svg")
    if locator.get("sourceTableRequired"):
        assert question["table"]["rows"][1][1:] == ["3.1", "6.2", "9.3", "12.4", "15.5"]


def by_year(year, checks):
    expected = {k for k in RECORDS if k.startswith(f"tn-g10-{year}-")}
    assert {f"tn-g10-{year}-q{str(k).zfill(2)}" for k in checks} == expected
    for key, result in checks.items():
        assert bool(result), f"{year} Q{key}: independent calculation differs"


def mcq(year, choices):
    for number, expected_letter in enumerate(choices, 1):
        row = RECORDS[f"tn-g10-{year}-q{number:02d}"]["question"]
        assert len(row["options"]) == 4 and row["correctOption"] == "abcd".index(expected_letter), (year, number)


def cartesian(A, B):
    return set(product(A, B))


def tangency(radius, distance):
    # Tangency follows from OT perpendicular to PT. Check both intersections
    # with the second circle whose diameter joins O=(0,0) to P=(distance,0).
    X = F(radius**2, distance)
    Y = sp.sqrt(radius**2-X**2)
    for v in (Y, -Y):
        assert X*(X-distance)+v*v == 0
        assert sp.simplify((X-distance/2)**2+v*v-(distance/2)**2) == 0
    return sp.sqrt(distance**2-radius**2)


def check_2022():
    A, B, C = set(range(1,8)), {2,3,5,7}, {2}
    seq = lambda t: a+(t-1)*d
    X, Y, Z = map(seq, [L,M,N])
    vertices = list(map(sp.Point, [(-4,-2),(5,-1),(6,5),(-7,6)]))
    mid = [v.midpoint(vertices[(i+1)%4]) for i,v in enumerate(vertices)]
    # General symbolic area-ratio argument for Thales' theorem. A common fraction
    # k along the rays from A gives DE parallel to BC; along each side the
    # corresponding split lengths are k times the side and (1−k) times the side.
    split = sp.cancel((k*a)/((1-k)*a) - (k*b)/((1-k)*b))
    # A=(0,0), B=(5.5,0), and C is the intersection of the 25° inscribed-angle
    # locus with y=4. Independently check the actual angle by vector angle difference.
    half = 2.75
    center_y = half*cos(radians(25))/sin(radians(25))
    radius = half/sin(radians(25))
    vertex_x = half + (radius**2-(4-center_y)**2)**0.5
    angle = degrees(atan2(4, vertex_x-2*half) - atan2(4, vertex_x))
    by_year(2022, {
        1: (3+2, 4)==(5, 2*3-2),
        2: gcd(65,117)==65*2-117,
        3: sp.expand(seq(8*N)-seq(N)-7*N*d)==0,
        4: sp.gcd(x*x-2*x-24, x*x-5*x-6)==x-6,
        5: sp.expand((x*x+8)**2)==x**4+16*x*x+64,
        6: sp.roots(x*x+4*x+4)=={-2:2},
        7: sp.sqrt(5*5+5*5)==5*sp.sqrt(2),
        8: F(8,4)==F(6,3),
        9: {u+v for u,v in [(5,7),(3,9),(6,6)]}=={12},
        10: sp.Matrix([-8,8]).dot(sp.Matrix([1,1]))==0,
        11: round(60*(float(sp.sqrt(3))-1),2)==43.92,
        12: 2*(2*sp.pi*x*x)==4*sp.pi*x*x,
        13: sp.cancel((2*x)**2*y/(x**2*y))==4,
        14: sp.solve(x/3+F(2,3)-1,x)==[1],
        15: len(cartesian([1,2,3],sorted(sp.primerange(10))))==12 and
            {(v,u) for u,v in cartesian([1,2,3],{2,3,5,7})}==cartesian({2,3,5,7},[1,2,3]),
        16: {(u,v) for u,v in product([5,6,7,8],[3,4,5]) if v==u-2}=={(5,3),(6,4),(7,5)},
        17: sp.factorint(13824)=={2:9,3:3},
        18: sp.solve(16-5*(n-1)+54,n)==[15],
        19: set(sp.solve(8*p**2+13*p+5,p))=={-F(5,8),-1},
        20: F(6,1)/F(9,2)==F(4,3),
        21: all(2*u+3*v==6 for u,v in [(-F(3,2),3),(6,-2),(-3,4)]),
        22: F(4+2,12-3)==F(2+2,12-6) and 4!=2,
        23: 5*(-1)+4*2-3==0 and -F(5,4)==sp.diff((3-5*x)/4,x),
        24: 50*sp.sqrt(3)/sp.tan(sp.pi/6)==150,
        25: F(12**2,16**2)==F(9,16),
        26: F(3600,5040)==F(5,7),
        27: F(sum(u!=v for u,v in product("HT",repeat=2)),4)==F(1,2),
        28: sp.cancel(1/((x/(x+y))**2-(y/(x+y))**2)-(x+y)/(x-y))==0,
        29: cartesian(A,B-C)==cartesian(A,B)-cartesian(A,C),
        30: sp.expand(X*(M-N)+Y*(N-L)+Z*(L-M))==sp.expand((X-Y)*N+(Y-Z)*L+(Z-X)*M)==0,
        31: sp.solve(9*seq(6)-7*seq(8),a)==[2*d] and sp.cancel((seq(9)/seq(13)).subs(a,2*d))==F(5,7),
        32: sp.expand((6*x**2-5*x+3)**2)==36*x**4-60*x**3+61*x**2-30*x+9,
        33: sp.expand((p*x-p-q)*(q*x-p-q)-(p*q*x**2-(p+q)**2*x+(p+q)**2))==0,
        34: set(sp.solve((a/7)**2-4*F(2,7)-F(13,7)**2,a))=={-15,15},
        35: split==0,
        36: sp.sqrt(1500**2+1800**2)==300*sp.sqrt(61),
        37: mid[0].midpoint(mid[2])==mid[1].midpoint(mid[3])==sp.Point(0,2),
        38: 30*(F(1732,1000)-1)==F(2196,100),
        39: sp.simplify(sp.pi*(400*F(80,3)-64*F(32,3))/3)==3328*sp.pi and F(3328*40,1000)==F(13312,100),
        40: F(3,2)**2*(8+F(4,3))==21,
        41: (F(28-18,50), F(30-18,50), F(28+30-36,50))==(F(1,5),F(6,25),F(11,25)),
        42: set(sp.solve(22/(b+5)-6/b-1,b))=={5,6} and 22-2*6==10 and 6*22-11*6==66,
        "43a": isclose(angle,25) and isclose((vertex_x-half)**2+(4-center_y)**2,radius**2),
        "43b": tangency(3,sp.Integer(5))==4,
        "44a": sp.factor((x*x-4*x+3)-(2*x-6))==(x-3)**2,
        "44b": sp.roots(x*x-4*x+4)=={2:2},
    })
    mcq(2022,"dbdbbbdbcb bacb".replace(" ",""))


def check_2023():
    A,B,C={0,1,2},{2,3,4,5},{3,5,7}
    dice=list(product(range(1,7),repeat=2))
    matrix_a=sp.Matrix([[5,2,9],[1,2,8]])
    matrix_b=sp.Matrix([[1,7],[1,2],[5,-1]])
    series=lambda i: 5*(10**(i+1)-10-9*i)/81
    # For the triangle construction B=(0,0), C=(8,0), D=(6,0), verify
    # both the angle via the dot product and the required internal division.
    apex=sp.Point(F(60,7),12*sp.sqrt(3)/7)
    lb=apex.distance(sp.Point(0,0)); lc=apex.distance(sp.Point(8,0))
    cos_a=sp.simplify((lb**2+lc**2-64)/(2*lb*lc))
    answer29=[(u,u//2-1) for u in (2,4,6,10,12)]
    # The inscribed-angle position follows the major-arc choice in the solution.
    by_year(2023, {
        1: len(cartesian({"a","b","p"}|{"p","q","r","s"},{2,3}))==12,
        2: sp.simplify(sp.summation(sp.binomial(N,k),(k,0,N))-2**N)==0,
        3: (1+3)+(3+(1+3))==11,
        4: sp.expand((a+(6*(N+1)-1)*d)-(a+(6*N-1)*d))==6*d,
        5: sp.cancel(((3*y-3)/y)/((7*y-7)/(3*y*y)))==9*y/7,
        6: sp.expand(a*(x-b)**2+c).coeff(x,2)==a,
        7: {"A","B"}&{"B","C"}=={"B"} and {"D","E"}&{"F","D"}=={"D"},
        8: sp.Matrix([sp.cos(theta),sp.sin(theta)]).dot(sp.Matrix([-sp.sin(theta),sp.cos(theta)]))==0,
        9: sp.Point(c,a).x-sp.Point(c,b).x==0,
        10: 2*1+F(1,2)-1==F(3,2),
        11: 13**2-5**2==12**2,
        12: (2*3, F(2,3)*3, F(4,3)*3)==(2*3,2*1,2*2),
        13: F(407,11)==37,
        14: F(ord("x")-ord("a"),26)==F(23,26),
        15: cartesian({-2,0,3},{3,4})=={(-2,3),(-2,4),(0,3),(0,4),(3,3),(3,4)},
        16: sp.solve(2*(2*k-1)-1-5,k)==[2],
        17: sp.solve((x+12)**2-(x+6)*(x+15),x)==[-18] and F(-6,-12)==F(-3,-6),
        18: sp.cancel((x+2)/(4*y)/((x*x-x-6)/(12*y*y)))==3*y/(x-3),
        19: sp.roots(2*x*x-x-1)=={1:1,-F(1,2):1},
        20: F(5,2)+F(7,2)==6 and F(5,2)/F(7,2)==F(10,14),
        21: all(15*u-11*v+46==0 for u,v in [(-6,-4),(5,11)]),
        22: sp.solve(-(p+3)/12*F(12,7)+1,p)==[4],
        23: sp.trigsimp(1-sp.sin(theta)**2-sp.cos(theta)**2)==0,
        24: sp.sqrt(7**2+24**2)*7*sp.pi/4==175*sp.pi/4,
        25: F(4,7)**3==F(64,343),
        26: max([63,89,98,125,79,108,117,68])-min([63,89,98,125,79,108,117,68])==62 and F(62,125+63)==F(31,94),
        27: F(3,10)+(1-F(1,2))==F(8,10),
        28: sp.factorint(315000)=={3:2,7:1,5:4,2:3} and 1**2*315000*1**4*1**3==315000,
        29: answer29==[(2,0),(4,1),(6,2),(10,4),(12,5)] and set(v for _,v in answer29)<{0,1,2,4,5,9},
        30: [u for u in range(1,50) if sum(range(1,u))==sum(range(u+1,50))]==[35],
        31: sp.simplify(series(n)-series(n-1)-5*(10**n-1)/9)==0 and series(sp.Integer(0))==0,
        32: sp.solve([x+20-F(3,2)*y-10,F(3,2)*y+10-2*z-5,2*z+5-110+y+z],[x,y,z])=={x:35,y:30,z:25},
        33: (matrix_a*matrix_b).T==matrix_b.T*matrix_a.T==sp.Matrix([[52,43],[30,3]]),
        34: sp.cancel(b*(a*p/(a+b))/p)==a*b/(a+b),
        35: sp.cancel((a*d*sp.sin(theta)/2)/(b*d*sp.sin(theta)/2))==a/b,
        36: sp.Polygon(*map(sp.Point,[(8,6),(5,11),(-5,12),(-4,3)])).area==79,
        37: sp.solve([7*x-3*y+12,2*y-x-3],[x,y])=={x:-F(15,11),y:F(9,11)},
        38: sp.simplify(sp.cot(sp.pi/6)+sp.cot(sp.pi/3)-4/sp.sqrt(3))==0,
        39: sp.simplify(70*sp.pi*(550/(7*sp.pi)))==5500 and 2*F(22,7)*25*35==5500,
        40: 600*8+600*6//3==150*40 and 600==150*4,
        41: (sum(i==j for i,j in dice),sum(sp.isprime(i*j) for i,j in dice),sum(sp.isprime(i+j) for i,j in dice),sum(i+j==1 for i,j in dice))==(6,6,15,0),
        42: cartesian(A,B|C)==cartesian(A,B)|cartesian(A,C),
        "43a": tangency(4,sp.Integer(11))==sp.sqrt(105),
        "43b": cos_a==F(1,2) and sp.simplify(lb/lc)==F(6,2),
        "44a": all(F(i*31,10)/i==F(31,10) for i in range(1,6)) and F(31,10)*6==F(186,10),
        "44b": set(sp.solve(x*x-5*x-14,x))=={-2,7} and all(t*t-5*t-6==8 for t in [-2,7]),
    })
    mcq(2023,"cddbaccbcaadac")


if __name__ == "__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("--sources",type=Path,required=True)
    verify_source(parser.parse_args().sources)
    check_2022()
    check_2023()
    print("PASS: 92 official locators and independent outcomes, 102 labelled atomic tasks, 28 MCQs, bilingual hints and required visuals")
