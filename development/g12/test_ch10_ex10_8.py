"""Check differential models, exponential factors, and observation values."""
import sympy as s

from edition2025.ch10_ex10_8 import SOURCE, records


def verify():
    t=s.Symbol('t',real=True)
    R=s.Rational
    assert 3**(R(10,5))==9
    P=300000*R(4,3)**(t/40)
    assert P.subs(t,0)==300000 and P.subs(t,40)==400000
    resistance,L,I=s.symbols('R L I',positive=True)
    i=I*s.exp(-resistance*t/L)
    assert L*s.diff(i,t)+resistance*i==0
    v=10*s.exp(-t)
    assert v.subs(t,0)==10 and s.diff(v,t)+v==0
    balance=10000*s.exp(t/20)
    assert balance.subs(t,0)==10000 and balance.subs(t,R(3,2))==10000*s.exp(R(3,40))
    assert 100*R(9,10)**10==R(3486784401,100000000)
    water=25+75*R(11,15)**(t/10)
    assert [water.subs(t,value) for value in (0,10,20)]==[100,80,R(196,3)]
    assert s.expand_log(s.log(R(1,5)))==-s.log(5)
    coffee=70+110*R(9,11)**(t/10)
    assert [coffee.subs(t,value) for value in (0,10)]==[180,160]
    assert s.diff(coffee,t).is_negative
    assert coffee.subs(t,15)==70+110*R(9,11)**R(3,2)
    for target,delta in [(140,R(7,11)),(130,R(6,11))]:
        assert 70+110*delta==target
    room=s.Symbol('room',real=True)
    assert s.solve((80-room)**2-(100-room)*(65-room),room)==[20]
    salt=100*(1-s.exp(-3*t/50))
    assert salt.subs(t,0)==0 and s.simplify(s.diff(salt,t)-(6-3*salt/50))==0
    assert s.limit(salt,t,s.oo)==100
    rows=records()
    assert len(rows)==12 and {r['key'] for r in rows}==SOURCE['questions'].keys()
    for row in rows:
        evidence=SOURCE['questions'][row['key']]
        assert row['pages']=={'en':evidence['enPage'],'ta':evidence['taPage']}
        assert row['prompt']==evidence['prompt']
    print('PASS 12 bilingual ODE applications with exact models, conditions and rates.')


if __name__=='__main__':
    verify()
