"""Draw the authored geometry at one Cartesian scale; check the construction invariants."""
from math import acos, degrees, dist, hypot, isclose, radians, sqrt, tan
from pathlib import Path
from xml.sax.saxutils import escape

OUT = Path(__file__).resolve().parents[4] / "site/exam-papers/figures"
OUT.mkdir(exist_ok=True)

class Drawing:
    def __init__(self, limits):
        self.xmin, self.ymin, self.xmax, self.ymax = limits
        self.scale = 410 / (self.xmax - self.xmin)
        self.height = round((self.ymax - self.ymin) * self.scale + 54)
        self.content = []

    def xy(self, point):
        x, y = point
        return 25 + (x-self.xmin)*self.scale, 25 + (self.ymax-y)*self.scale

    def line(self, *points, style="given"):
        coords = " ".join(f"{x:.3f},{y:.3f}" for x,y in map(self.xy, points))
        self.content.append(f'<polyline class="{style}" points="{coords}"/>')

    def circle(self, p, r, style="guide"):
        x,y = self.xy(p)
        self.content.append(f'<circle class="{style}" cx="{x:.3f}" cy="{y:.3f}" r="{r*self.scale:.3f}"/>')

    def label(self, value, p, offset=(0,0), point=False):
        x,y = self.xy(p)
        if point:
            self.content.append(f'<circle class="dot" cx="{x:.3f}" cy="{y:.3f}" r="3"/>')
        self.content.append(f'<text x="{x+offset[0]:.3f}" y="{y+offset[1]:.3f}">{escape(value)}</text>')

    def name(self, value,p,offset):
        self.label(value,p,offset,True)

    def write(self,name):
        style = ('polyline,circle{fill:none;stroke-linejoin:round}.given{stroke:#28394b;stroke-width:2.2}'
                 '.result{stroke:#155b74;stroke-width:3}.guide{stroke:#546579;stroke-width:1.5;stroke-dasharray:6 4}'
                 '.dot{fill:#1a3441}text{font:17px Arial,sans-serif;text-anchor:middle;fill:#162a37;'
                 'paint-order:stroke;stroke:white;stroke-width:4;stroke-linejoin:round}')
        (OUT / f"{name}.svg").write_text(
            f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 460 {self.height}">\n<style>{style}</style>\n'
            + "\n".join(self.content) + "\n</svg>\n")

def mid(a,b):
    return ((a[0]+b[0])/2,(a[1]+b[1])/2)

def tangent(r,d):
    o,p,m=(0,0),(d,0),(d/2,0)
    a=(r*r/d, r*sqrt(d*d-r*r)/d)
    b=(a[0],-a[1])
    g=Drawing((-r-.1,-d/2,d+.3,d/2))
    g.circle(o,r,"given");g.circle(m,d/2);g.line(o,p,style="guide")
    for t in (a,b):
        assert isclose(dist(o,t),r) and isclose(dist(t,m),d/2)
        assert isclose(t[0]*(p[0]-t[0])+t[1]*(p[1]-t[1]),0,abs_tol=1e-10)
        g.line(o,t);g.line(t,p,style="result")
    for name,v,off in [('O',o,(-10,19)),('P',p,(10,17)),('M',m,(0,21)),('A',a,(0,-10)),('B',b,(-2,21))]:
        g.name(name,v,off)
    g.write(f'tangent-r{r}-d{d}')

def median():
    p,q,g=(-2.25,0),(2.25,0),(0,0)
    h=2.25/tan(radians(35));o=(0,h)
    y=(36-2.25**2)/(2*h);r=(sqrt(36-y*y),y)
    assert isclose(dist(r,g),6) and isclose(dist(r,o),dist(p,o))
    angle=degrees(acos(((p[0]-r[0])*(q[0]-r[0])+r[1]**2)/(dist(r,p)*dist(r,q))))
    assert isclose(angle,35)
    d=Drawing((-6,-6,6,h+dist(o,p)))
    d.circle(o,dist(o,p));d.circle(g,6);d.line(o,g,style='guide');d.line(o,p,style='guide')
    d.line(p,r,q,p,style='result');d.line(g,r)
    for name,v,off in [('P',p,(-11,17)),('Q',q,(10,17)),('G',g,(0,19)),('O',o,(-12,0)),('R',r,(12,0))]:
        d.name(name,v,off)
    d.write('median-45-angle35')

def bisector_construction():
    b,c,d,o,m=(0,0),(8,0),(6,0),(4,4/sqrt(3)),(4,-4/sqrt(3))
    a=(60/7,12*sqrt(3)/7)
    assert isclose(dist(a,o),dist(m,o)) and isclose(dist(a,b)/dist(a,c),3)
    assert isclose((d[0]-m[0])*(a[1]-m[1]),(d[1]-m[1])*(a[0]-m[0]))
    dr=Drawing((-.8,-2.7,9,7))
    dr.circle(o,dist(o,b));dr.line(o,m,style='guide');dr.line(o,b,style='guide')
    dr.line(m,a);dr.line(b,a,c,b,style='result')
    for name,v,off in [('A',a,(11,-6)),('B',b,(-12,13)),('C',c,(13,11)),('D',d,(-2,18)),('O',o,(8,-8)),('M',m,(0,21))]:
        dr.name(name,v,off)
    dr.write('bisector-construction-8')

def similar():
    q,p,r=(0,0),(2,3.5),(5,0)
    e,f=(1.2,2.1),(3,0)
    ds=[(.88*i,-.35*i) for i in range(1,6)]
    d=Drawing((-.12,-2.1,5.15,3.6))
    d.line(q,p,r,q);d.line(q,ds[-1],style='guide');d.line(ds[-1],r,style='guide')
    d.line(ds[2],f,style='guide');d.line(q,e,f,q,style='result')
    assert isclose(dist(q,e)/dist(q,p),.6) and isclose(dist(e,f)/dist(p,r),.6) and isclose(dist(q,f)/dist(q,r),.6)
    for i,v in enumerate(ds,1): d.name('X'+str(i),v,(-2,20))
    for name,v,off in [('Q',q,(-10,0)),('P',p,(0,-9)),('R',r,(11,3)),('P′',e,(-13,-5)),('R′',f,(6,-8))]:d.name(name,v,off)
    d.write('similar-three-fifths')

def bisector_with_data():
    b,c,d=(0,0),(7,0),(4,0)
    a=(4.625,sqrt(36-4.625**2))
    assert isclose(dist(a,b),6) and isclose(dist(a,c),4.5)
    g=Drawing((-.2,-.48,7.2,4.25))
    g.line(b,a,c,b);g.line(a,d,style="result")
    for name,v,off in [('A',a,(0,-10)),('B',b,(-10,8)),('D',d,(0,20)),('C',c,(10,8))]:g.name(name,v,off)
    for label,p,off in [('6 cm',mid(b,a),(-22,-4)),('4 cm',mid(b,d),(0,23)),('3 cm',mid(d,c),(0,23))]:g.label(label,p,off)
    g.write('angle-bisector-data')

def proportionality():
    a,b,c=(2,4),(0,0),(6,0)
    d,e=mid(a,b),mid(a,c)
    g=Drawing((-.1,-.1,6.1,4.1))
    g.line(a,b,c,a);g.line(d,e,style='result')
    g.line(b,e,style='guide');g.line(c,d,style='guide')
    for name,v,off in [('A',a,(0,-8)),('B',b,(-8,15)),('C',c,(10,12)),('D',d,(-14,-2)),('E',e,(13,-1))]:g.name(name,v,off)
    g.write('thales-proportions')

def incenter():
    a,b,c=(2,4.5),(0,0),(6,0)
    vertices=[a,b,c]
    w=[dist(b,c),dist(c,a),dist(a,b)]
    i=tuple(sum(ww*p[k] for ww,p in zip(w,vertices))/sum(w) for k in [0,1])
    def foot(p,q):
        dx,dy=q[0]-p[0],q[1]-p[1]
        t=((i[0]-p[0])*dx+(i[1]-p[1])*dy)/(dx*dx+dy*dy)
        return (p[0]+t*dx,p[1]+t*dy)
    u,v,z=foot(a,b),foot(b,c),foot(c,a)
    assert isclose(dist(i,u),dist(i,v)) and isclose(dist(i,u),dist(i,z))
    g=Drawing((-.2,-.1,6.2,4.7));g.line(a,b,c,a)
    for p in vertices:g.line(p,i,style='result')
    for p in [u,v,z]:g.line(i,p,style='guide')
    for name,p,off in [('A',a,(0,-8)),('B',b,(-10,12)),('C',c,(10,12)),('I',i,(6,-7)),('U',u,(-13,-1)),('V',v,(0,18)),('W',z,(12,-2))]:g.name(name,p,off)
    g.write('concurrent-bisectors')

if __name__ == '__main__':
    tangent(3,8);tangent(4,11);median();bisector_construction();similar();bisector_with_data();proportionality();incenter()

def bisector_proof():
    a,b,c=(2,4.5),(0,0),(6,0)
    ab,ac=dist(a,b),dist(a,c)
    d=(6*ab/(ab+ac),0)
    g=Drawing((-.15,-.15,6.15,4.6))
    g.line(a,b,c,a);g.line(a,d,style="result")
    for name,p,off in [('A',a,(0,-8)),('B',b,(-10,12)),('C',c,(10,12)),('D',d,(0,18))]:
        g.name(name,p,off)
    assert isclose(dist(b,d)/dist(d,c),ab/ac)
    g.write('interior-angle-bisector')

if __name__ == '__main__':
    bisector_proof()
