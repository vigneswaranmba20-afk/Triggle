"""Exact checks for inverse trigonometric identities and their branch restrictions."""
import re
from xml.etree import ElementTree

from sympy import Interval, Rational, acos, asin, atan, cos, cot, expand, expand_trig, pi, reduce_inequalities, simplify, sin, solveset, sqrt, symbols, tan

from build import HERE, content
from edition2025.ch4_ex4_5 import SOURCE


def verify():
    x, y, z = symbols('x y z', real=True)
    u = symbols('u', real=True)
    q = Rational
    rows = {row['key']:row for row in content() if row['exercise']=='4.5'}
    answers = {
        '1-i':[r'-\dfrac\pi2'],'1-ii':[r'-\dfrac\pi4'],'1-iii':[r'5-2\pi'],
        '2-i':[r'\sqrt{x(2-x)},\quad 0\le x\le2'],'2-ii':[r'\dfrac1{\sqrt{1+(3x-1)^2}}'],
        '2-iii':[r'\dfrac{x+\frac12}{\sqrt{1-(x+\frac12)^2}}',r'-\dfrac32<x<\dfrac12'],
        '3-i':[r'\dfrac\pi6'],'3-ii':['0'],'3-iii':[r'\dfrac{17}6'],
        '4-i':[r'\tan^{-1}\dfrac12'],'4-ii':[r'A-B=\sin^{-1}\dfrac{16}{65}'],
        '5':[r'S=\tan^{-1}\left(\dfrac ND\right)\quad(D>0)'],'6':['x+y+z=xyz'],'7':[],'8':[],
        '9-i':['x=13'],'9-ii':[r'x=\dfrac{a-b}{1+ab}'],'9-iii':[r'x=\dfrac\pi4+k\pi,\quad k\in\mathbb Z'],
        '9-iv':[r'x=\sqrt3'],'10':[r'x=0,\quad x=\pm\dfrac12'],
    }
    assert list(rows) == list(answers) == list(SOURCE['questions'])
    for key,row in rows.items():
        source=SOURCE['questions'][key]
        assert row['prompt'] == source['prompt']
        assert row['pages'] == {'en':166,'ta':source['taPage']}
        assert row['answer']['math'] == answers[key]
    # Correct the displayed instruction/labels without losing printed evidence.
    for key in ('2-i', '2-ii', '2-iii'):
        row, source = rows[key], SOURCE['questions'][key]
        printed = source['printedPrompt']
        label = '(' + key.split('-')[1] + ')'
        for lang in ('en', 'ta'):
            assert re.findall(r'\((?:i|ii|iii)\)', row['prompt'][0][lang]) == [label]
            assert re.findall(r'«([^»]+)»', row['prompt'][0][lang]) == re.findall(
                r'«([^»]+)»', printed[0][lang]
            ), (key, lang)
        assert 'கொடுக்கப்பட்ட கோவையின் மதிப்பை «x»-ன் சார்பில் காண்க.' in row['prompt'][0]['ta']
        assert '«x»-ன் மதிப்பு காண்க.' in printed[0]['ta']
        assert [block['math'] for block in row['prompt']] == [block['math'] for block in printed]
        assert 'editorial clarification' in source['sourceDiscrepancy']
    assert SOURCE['questions']['2-ii']['printedPrompt'][0]['en'].endswith('(iii)')
    assert asin(cos(pi)) == -pi/2
    assert atan(sin(-5*pi/2)) == -pi/4
    assert -pi/2 < 5-2*pi < 0 and sin(5-2*pi)==sin(5)
    assert expand(1-(1-x)**2-x*(2-x)) == 0
    assert simplify(cos(atan(u))-1/sqrt(1+u**2)) == 0
    assert simplify(tan(asin(u))-u/sqrt(1-u**2)) == 0
    assert reduce_inequalities([x+q(1,2)>-1,x+q(1,2)<1],x).as_set() == Interval.open(-q(3,2),q(1,2))
    assert asin(cos(asin(sqrt(3)/2))) == pi/6
    assert simplify(expand_trig(cot(asin(q(3,5))+asin(q(4,5))))) == 0
    assert simplify(expand_trig(tan(asin(q(3,5))+atan(q(2,3))))) == q(17,6)
    assert simplify(expand_trig(tan(atan(q(2,11))+atan(q(7,24))))) == q(1,2)
    assert simplify(expand_trig(sin(asin(q(3,5))-acos(q(12,13))))) == q(16,65)
    s=atan(x)+atan(y)+atan(z)
    k=cos(atan(x))*cos(atan(y))*cos(atan(z))
    n=x+y+z-x*y*z
    d=1-x*y-y*z-z*x
    assert simplify(expand_trig(cos(s))/k-d) == 0
    assert simplify(expand_trig(sin(s))/k-n) == 0
    assert s.subs({x:1,y:1,z:1}) == 3*pi/4 and atan((n/d).subs({x:1,y:1,z:1})) == -pi/4
    assert simplify(expand_trig(tan(3*atan(x)))-(3*x-x**3)/(1-3*x*x)) == 0
    a,b=x/y,(x-y)/(x+y)
    assert simplify(a-b-(1+a*b)) == 0
    assert simplify((1+a*b)-(x*x+y*y)/(y*(x+y))) == 0
    assert simplify(expand_trig(cos(asin(q(5,13))+asin(q(12,13))))) == 0
    assert simplify(expand_trig(cos(2*atan(x)))-(1-x*x)/(1+x*x)) == 0
    assert simplify(2*cos(x)*sin(x)-2*(1-cos(x)**2)-2*sin(x)*(cos(x)-sin(x))) == 0
    assert simplify((1/x-1/(x+2))/(1+1/(x*(x+2)))-2/(x+1)**2) == 0
    assert simplify(2/(sqrt(3)+1)**2-tan(pi/12)) == 0
    substitution={x:x-1,y:x,z:x+1}
    numerator=n.subs(substitution,simultaneous=True)
    denominator=d.subs(substitution,simultaneous=True)
    roots=solveset(numerator-3*x*denominator,x)
    assert roots == {-q(1,2),0,q(1,2)}
    assert all(denominator.subs(x,root)>0 for root in roots)
    for key,terms in [('2-i',['|u|','√(1−u²)','1']),('2-ii',['1','|u|','√(1+u²)']),('2-iii',['√(1−u²)','|u|','1'])]:
        figure=rows[key]['figure']
        svg=ElementTree.parse(HERE/'web'/figure['src']).getroot()
        assert [label.text for label in svg.findall('.//{*}text')] == terms
    print('PASS 20 paired Exercise 4.5 records, branch algebra, domains, roots and diagram labels.')


if __name__ == '__main__':
    verify()
