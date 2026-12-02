"""Verify the 49 source tasks against the current Grade 10 reader records."""
import json
import re
import subprocess
from pathlib import Path

import sympy as s
from sympy.parsing.sympy_parser import implicit_multiplication_application, parse_expr, standard_transformations

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[4]
INVENTORY = ROOT / "docs/curriculum/grade-10/trace/g10-ch3-ex3-2-to-3-6-source-audit-20261118.json"
source = json.loads(INVENTORY.read_text())
records = json.loads(subprocess.check_output([
    "node", "-e",
    "console.log(JSON.stringify(require('./site/tools/curriculum_bulk.cjs').loadRuntime().classes[10].items))"
], cwd=ROOT))
records = {r["id"]: r for r in records}
x,y,a,b,c,p,m,n,t,z = s.symbols("x y a b c p m n t z", real=True)
symbols = {str(v):v for v in (x,y,a,b,c,p,m,n,t,z)}
proofs = {}
section = ""

def current(key):
    return records[f"c10-3-ex{section.replace('.', '-')}-q{key}"]

def from_answer(text):
    """Only parse the bounded mathematical alphabet of the source-checked answer."""
    text = text.translate(str.maketrans({"−":"-", "²":"**2", "³":"**3", "⁴":"**4", "[":"(", "]":")"}))
    assert re.fullmatch(r"[xyabcp mntz0-9()+*/.\-]+", text), text
    return parse_expr(text, local_dict=symbols, transformations=standard_transformations+(implicit_multiplication_application,))

def record(key, method, proof):
    row = current(key)
    assert row["id"] not in proofs
    assert row["q"]["ta"] and all(step.get("ta") for step in row["steps"]), row["id"]
    proofs[row["id"]] = {"method":method, "result":str(proof)}

def same(first, second):
    assert s.cancel(first-second)==0, (first, second)

def check(key, expected, method="rational identity on the domain of the source expression"):
    same(from_answer(current(key)["answer"]), expected)
    record(key,method,s.factor(expected))

def integer_poly(values, operation):
    variables = sorted(set.union(*(e.free_symbols for e in values)), key=str)
    polys = [s.Poly(e,*variables,domain=s.ZZ) for e in values]
    result = polys[0]
    for poly in polys[1:]:
        result = getattr(result,operation)(poly)
    return result.as_expr()

section = "3.2"
gcd_cases = [
    (x**4+3*x**3-x-3, x**3+x**2-5*x+3),
    (x**4-1, x**3-11*x**2+x-11),
    (3*x**4+6*x**3-12*x**2-24*x, 4*x**4+14*x**3+8*x**2-8*x),
    (3*x**3+3*x**2+3*x+3, 6*x**3+12*x**2+6*x+12),
]
lcm_cases = [
    (4*x**2*y,8*x**3*y**2), (9*a**3*b**2,12*a**2*b**2*c),
    (16*m,12*m**2*n**2,8*n**2), (p**2-3*p+2,p**2-4),
    (2*x**2-5*x-3,4*x**2-36),
    ((2*x**2-3*x*y)**2,(4*x-6*y)**3,8*x**3-27*y**3),
]
roman = ["i","ii","iii","iv","v","vi"]
for number, operation, cases in [(1,"gcd",gcd_cases),(2,"lcm",lcm_cases)]:
    for part, values in zip(roman,cases):
        check(f"{number}-{part}",integer_poly(values,operation),operation+" over integer polynomials")

section = "3.3"
pairs = [(21*x**2*y,35*x*y**2),((x**3-1)*(x+1),x**3+1),(x**2*y+x*y**2,x**2+x*y)]
for part,(f,g) in zip(roman,pairs):
    key="1-"+part
    gcd,lcm = [integer_poly([f,g],op) for op in ["gcd","lcm"]]
    actual_gcd,actual_lcm = map(from_answer,current(key)["answer"].split(","))
    same(actual_gcd,gcd)
    same(actual_lcm,lcm)
    same(actual_gcd*actual_lcm,f*g)
    record(key,"independent GCD and LCM, then product identity",[s.factor(gcd),s.factor(lcm)])
for key,f,g,op,given in [
    ("2-i",a**2+4*a-12,a**2-5*a+6,"lcm",a-2),
    ("2-ii",x**4-27*a**3*x,(x-3*a)**2,"lcm",x-3*a),
    ("3-i",12*(x**4-x**3),8*(x**4-3*x**3+2*x**2),"gcd",24*x**3*(x-1)*(x-2)),
    ("3-ii",x**3+y**3,x**4+x**2*y**2+y**4,"gcd",(x**3+y**3)*(x**2+x*y+y**2))
]:
    value=integer_poly([f,g],op)
    # Polynomial GCD and LCM are unique up to the unit ±1. Use the source's leading sign.
    if s.expand(value*given+f*g)==0:
        value=-value
    same(value*given,f*g)
    check(key,value,op+" and check with the supplied factor")
for key,lcm,gcd,known in [
    ("4-i",a**3-10*a**2+11*a+70,a-7,a**2-12*a+35),
    ("4-ii",(x**4-y**4)*(x**4+x**2*y**2+y**4),x**2-y**2,(x**4-y**4)*(x**2+y**2-x*y))
]:
    answer=from_answer(current(key)["answer"])
    same(answer*known,gcd*lcm)
    found=integer_poly([answer,known],"gcd")
    assert any(s.expand(found-sign*gcd)==0 for sign in [-1,1])
    record(key,"recover missing table entry and verify actual polynomial GCD",s.factor(answer))

section="3.4"
for part,value in zip(roman,[
    (x**2-1)/(x**2+x),(x**2-11*x+18)/(x**2-4*x+4),
    (9*x**2+81*x)/(x**3+8*x**2-9*x),(p**2-3*p-40)/(2*p**3-24*p**2+64*p)
]):
    check("1-"+part,value)
for part,var,num,den in [
    ("i",y,y,y**2-25),("ii",t,t,t**2-5*t+6),("iii",x,x**2+6*x+8,x**2+x-2),
    ("iv",x,x**3-27,x**3+x**2-6*x)
]:
    original=set(s.solve(den,var))
    reduced=set(s.solve(s.denom(s.cancel(num/den)),var))
    row=current("2-"+part)
    if part=="iii":
        assert original=={-2,1} and reduced=={1}
        for lang in ["en","ta"]:
            sentence=row["answerMath"][lang][0]
            assert re.findall(r"−?\d+",sentence)==["1","−2","1"], sentence
    else:
        assert {int(v.strip().replace("−","-")) for v in row["answer"].split(",")}==original==reduced
    record("2-"+part,"original and lowest-form real denominator roots",{"original":sorted(original),"lowest":sorted(reduced)})

section="3.5"
for key,value in [
    ("1-i",4*x**2*y/(2*z**2)*6*x*z**3/(20*y**4)),
    ("1-ii",(p**2-10*p+21)/(p-7)*(p**2+p-12)/(p-3)**2),
    ("1-iii",5*t**3/(4*t-8)*(6*t-12)/(10*t)),
    ("2-i",(x+4)/(3*x+4*y)*(9*x**2-16*y**2)/(2*x**2+3*x-20)),
    ("2-ii",(x**3-y**3)/(3*x**2+9*x*y+6*y**2)*(x**2+2*x*y+y**2)/(x**2-y**2)),
    ("3-i",(2*a**2+5*a+3)/(2*a**2+7*a+6)/((a**2+6*a+5)/(-5*a**2-35*a-50))),
    ("3-ii",(b**2+3*b-28)/(b**2+4*b+4)/((b**2-49)/(b**2-5*b-14))),
    ("3-iii",(x+2)/(4*y)/((x**2-x-6)/(12*y**2))),
    ("3-iv",(12*t**2-22*t+8)/(3*t)/((3*t**2+2*t-8)/(2*t**2+4*t))),
    ("4",((a**2+3*a-4)/(3*a**2-3))**2/((a**2+2*a-8)/(2*a**2-2*a-4))**2),
    ("5",(x**2-5*x-14)/((x-7)/(x+2)))
]:
    check(key,value)

section="3.6"
A,B=(2*x+1)/(2*x-1),(2*x-1)/(2*x+1)
for key,value in [
    ("1-i",x*(x+1)/(x-2)+x*(1-x)/(x-2)),
    ("1-ii",(x+2)/(x+3)+(x-1)/(x-2)), ("1-iii",x**3/(x-y)+y**3/(y-x)),
    ("2-i",(2*x+1)*(x-2)/(x-4)-(2*x**2-5*x+2)/(x-4)),
    ("2-ii",4*x/(x**2-1)-(x+1)/(x-1)),
    ("3",(2*x**3+x**2+3)/(x**2+2)**2-1/(x**2+2)),
    ("4",(x**2+6*x+8)/(x**3+8)-3/(x**2-2*x+4)), ("5",1/(A-B)-2*B/(A**2-B**2))
]:
    check(key,value)
A,B=x/(x+1),1/(x+1)
same(((A+B)**2+(A-B)**2)/(A/B),from_answer(current("6")["answer"].split("=")[-1]))
record("6","identity after explicit A,B substitution",s.factor(((A+B)**2+(A-B)**2)/(A/B)))
minutes=60/(s.Rational(1,4)+s.Rational(1,6))
assert divmod(int(minutes),60)==(2,24)
for text in [current("7")["answer"],current("7")["answerTa"]]:
    assert list(map(int,re.findall(r"\d+",text)))==[2,24]
record("7","sum of individual work rates",f"{minutes} minutes")
banana_price=s.solve(1800/(2*x)+600/x-50,x)[0]
apple,banana=1800/(2*banana_price),600/banana_price
assert (apple,banana)==(30,20)
for text in [current("8")["answer"],current("8")["answerTa"]]:
    assert list(map(int,re.findall(r"\d+",text)))==[apple,banana]
record("8","recover weights from two costs, double unit price, total weight",[int(apple),int(banana)])

# Check the restrictions as sets: compare square-free products of every excluded
# factor. Include the numerator of a fraction used as a divisor. Globally positive
# factors such as x² + 2 and 4x² + 1 have no real roots.
domain_cases = {
    "3.4": {
        "1-i":x**2+x, "1-ii":x**2-4*x+4, "1-iii":x**3+8*x**2-9*x,
        "1-iv":2*p**3-24*p**2+64*p,
    },
    "3.5": {
        "1-i":2*z**2*20*y**4, "1-ii":(p-7)*(p-3)**2, "1-iii":(4*t-8)*10*t,
        "2-i":(3*x+4*y)*(2*x**2+3*x-20),
        "2-ii":(3*x**2+9*x*y+6*y**2)*(x**2-y**2),
        "3-i":(2*a**2+7*a+6)*(-5*a**2-35*a-50)*(a**2+6*a+5),
        "3-ii":(b**2+4*b+4)*(b**2-5*b-14)*(b**2-49),
        "3-iii":4*y*12*y**2*(x**2-x-6),
        "3-iv":3*t*(2*t**2+4*t)*(3*t**2+2*t-8),
        "4":(3*a**2-3)*(2*a**2-2*a-4)*(a**2+2*a-8),
    },
    "3.6": {
        "1-i":x-2,"1-ii":(x+3)*(x-2),"1-iii":(x-y)*(y-x),
        "2-i":x-4,"2-ii":(x**2-1)*(x-1),"4":x+2,
        "5":(2*x-1)*(2*x+1)*x,"6":x*(x+1),
    },
}
for section, cases in domain_cases.items():
    for key, denominators in cases.items():
        row=current(key)
        restrictions=re.search(r"([^.]*(?:≠)[^.]*)\.$", row["steps"][0]["en"])[1]
        conditions=restrictions.split("require")[-1].lstrip("s ")
        assert conditions in row["steps"][0]["ta"], row["id"]
        originally_excluded=s.prod([factor for factor, exponent in s.factor_list(denominators)[1]])
        excluded=s.Integer(1)
        for clause in conditions.split(", "):
            if "≠" in clause:
                lhs,rhs=clause.split("≠")
            else:
                rhs=clause
            excluded *= from_answer(lhs.strip())-from_answer(rhs.strip())
        ratio=s.cancel(excluded/originally_excluded)
        assert ratio!=0 and not ratio.free_symbols, (row["id"],ratio)
        proofs[row["id"]]["domain"]=conditions

assert set(proofs)=={task["id"] for task in source["tasks"]}
for task in source["tasks"]:
    row=records[task["id"]]
    question, answer = task["question"], task["answer"]
    # Both scanned editions show positive monomials here. The old trace inserted a minus.
    if row["id"] in {"c10-3-ex3-2-q2-ii","c10-3-ex3-2-q2-iii"}:
        question = question.replace("−9a³", "9a³").replace("−12m²", "12m²")
        answer = answer.removeprefix("−")
        proofs[row["id"]]["priorTraceCorrection"]="The two source pages show positive monomials."
    assert row["q"]["en"]==question, task["id"]
    if row["id"]!="c10-3-ex3-4-q2-iii":
        assert row["answer"]==answer, task["id"]
    ex=task["exercise"]
    key=task["id"].split("-q")[-1]
    pagenums={"3.2":(102 if key.startswith("1") else 103,104),
        "3.3":(103 if key[0] in "12" else 104,105),"3.4":(105,107),"3.5":(107,109),"3.6":(109,111)}[ex]
    proofs[row["id"]]["pdf"]={"en":pagenums[0],"ta":pagenums[1]}
report={"source":INVENTORY.name,"pdfSha256":{"en":source["originalPdfSha256"],"ta":source["tamilPdfSha256"]},
        "tasks":len(proofs),"results":proofs}
(HERE/"coverage.json").write_text(json.dumps(report,indent=2,ensure_ascii=False)+"\n")
print(f"PASS {len(proofs)} source tasks. Every current final answer agrees with its exact polynomial, rational, set or word-problem result.")
