"""Exact normalization and real-locus checks for Exercise 5.3."""
from sympy import Rational, expand, symbols

from build import content
from edition2025.ch5_ex5_3 import SOURCE


def verify():
    x,y=symbols('x y',real=True)
    q=Rational
    rows=[row for row in content() if row['exercise']=='5.3']
    cases=[
        (2*x*x-y*y-7, 7*(x*x/q(7,2)-y*y/7-1), 'A hyperbola.'),
        (3*x*x+3*y*y-4*x+3*y+10,3*((x-q(2,3))**2+(y+q(1,2))**2+q(95,36)), 'An empty real locus.'),
        (3*x*x+2*y*y-14,14*(x*x/q(14,3)+y*y/7-1), 'An ellipse.'),
        (x*x+y*y+x-y,(x+q(1,2))**2+(y-q(1,2))**2-q(1,2), 'A circle.'),
        (11*x*x-25*y*y-44*x+50*y-256,11*(x-2)**2-25*(y-1)**2-275, 'A hyperbola.'),
        (y*y+4*x+3*y+4,(y+q(3,2))**2+4*(x+q(7,16)), 'A parabola.'),
    ]
    assert len(rows)==len(cases)==6
    for row,(original,normalized,answer) in zip(rows,cases,strict=True):
        assert row['prompt']==SOURCE['questions'][row['key']]['prompt']
        assert row['pages']=={'en':199,'ta':217}
        assert expand(original-normalized)==0
        assert row['answer']['en']==answer
    assert rows[1]['quick'][0]['math']==[r'\left(x-\dfrac23\right)^2+\left(y+\dfrac12\right)^2=-\dfrac{95}{36}']
    print('PASS six bilingual conic classifications, including the empty real locus.')


if __name__ == '__main__':
    verify()
