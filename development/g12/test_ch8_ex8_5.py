"""Verify tangent plane values, slopes and total differentials."""
import sympy as s

from edition2025.ch8_ex8_5 import SOURCE, records


def verify():
    x,y,z,dx,dy,dz=s.symbols('x y z dx dy dz')
    for function,point,tangent in [
        (x**3-3*x*y+2*y*y,{x:1,y:-1},6*x-7*y-7),
        (x*x*y+3*x*y**4,{x:2,y:-1},-x-20*y-16),
    ]:
        assert tangent.subs(point)==function.subs(point)
        assert all(s.diff(tangent,v)==s.diff(function,v).subs(point) for v in point)
    v=x*x-x*y+y*y/4+7
    assert s.expand(s.diff(v,x)*dx+s.diff(v,y)*dy-((2*x-y)*dx+(-x+y/2)*dy))==0
    V=x*y+y*z+z*x
    assert s.expand(sum(s.diff(V,v)*d for v,d in zip((x,y,z),(dx,dy,dz),strict=True))
                    -((y+z)*dx+(x+z)*dy+(x+y)*dz))==0
    rows=records()
    assert len(rows)==4 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    assert [r['pages']['en'] for r in rows]==[81,81,81,82]
    assert all(r['pages']['ta']==85 and r['prompt']==SOURCE['questions'][r['key']]['prompt'] for r in rows)
    print('PASS four bilingual linear approximations and total differentials.')


if __name__=='__main__':
    verify()
