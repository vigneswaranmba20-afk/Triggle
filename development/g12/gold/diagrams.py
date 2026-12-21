"""Original, offline construction drawings. Coordinates are mathematical (y up).
Use a single scale for both axes, including engineering cross-sections.
"""
from html import escape
from math import atan2, cos, degrees, dist, hypot, pi, radians, sin, sqrt

INK, TEAL, RED, GREY = '#283e52', '#006853', '#982d45', '#65788b'
O = (0, 0)


def polar(a, r=1):
    return r*cos(a), r*sin(a)


def plus(p, d, t=1):
    return p[0]+t*d[0], p[1]+t*d[1]


def samples(lo, hi, count=64):
    return (lo+(hi-lo)*i/count for i in range(count+1))


class Plot:
    def __init__(self, x0, x1, y0, y1, axes=False):
        self.mid = ((x0+x1)/2, (y0+y1)/2)
        self.scale = min(272/(x1-x0), 196/(y1-y0))
        self.geometry = []
        self.ink, self.labels, self.obstacles = [], [], []
        if axes:
            self.line((x0, 0), (x1, 0), GREY, width=1)
            self.line((0, y0), (0, y1), GREY, width=1)
            self.label((x1, 0), 'x')
            self.label((0, y1), 'y')

    def pixel(self, p):
        return (160+(p[0]-self.mid[0])*self.scale, 122-(p[1]-self.mid[1])*self.scale)

    def path(self, pts, color=TEAL, dash=False, width=2, fill='none', *, element='polyline'):
        coords = list(map(self.pixel, pts))
        points = ' '.join(f'{x:.2f},{y:.2f}' for x,y in coords)
        style = ' stroke-dasharray="5 4"' if dash else ''
        attrs = f'stroke="{color}" stroke-width="{width}" fill="{fill}"{style}'
        if element == 'polygon':
            assert coords[0] == coords[-1]
            vertices = ' '.join(f'{x:.5f},{y:.5f}' for x,y in coords[:-1])
            self.geometry.append(f'<polygon points="{vertices}" {attrs} stroke-linejoin="round"/>')
        elif element == 'line':
            (x,y),(u,v) = coords
            self.geometry.append(f'<line x1="{x:.5f}" y1="{y:.5f}" x2="{u:.5f}" y2="{v:.5f}" {attrs}/>')
        else:
            self.ink.append(f'<polyline points="{points}" {attrs}/>')
        for a,b in zip(coords,coords[1:]):
            n = max(1, int(dist(a,b)/6))
            self.obstacles.extend(plus(a, (b[0]-a[0], b[1]-a[1]), i/n) for i in range(n))

    def line(self, a, b, color=INK, dash=False, width=1.7):
        self.path([a,b], color, dash, width)

    def arrow(self, a, b, color=TEAL):
        self.line(a, b, color, width=2.6)
        t = atan2(b[1]-a[1], b[0]-a[0])
        self.path([plus(b, polar(t-2.73, 10/self.scale)), b,
                   plus(b, polar(t+2.73, 10/self.scale))], color, fill=color)

    def arc(self, p, r, lo=0, hi=2*pi, color=TEAL):
        self.path([plus(p,polar(t,r)) for t in samples(lo,hi,96)],color)

    def right(self, p, u, v):
        a, b = (plus(p,d,8/(hypot(*d)*self.scale)) for d in (u,v))
        self.path([a,plus(a,(b[0]-p[0], b[1]-p[1])),b], RED, width=1.5)

    def label(self, p, name, color=INK):
        self.labels.append((self.pixel(p),name,color))

    def point(self, p, name='', color=RED, *, construction=False):
        x,y = self.pixel(p)
        if construction:
            self.geometry.append(f'<circle cx="{x:.5f}" cy="{y:.5f}" r="3.6" fill="{color}"/>')
        else:
            self.ink.append(f'<circle cx="{x:.2f}" cy="{y:.2f}" r="3.6" fill="{color}"/>')
        self.obstacles.extend([(x,y)]*12)
        if name:
            self.label(p,name,color)

    def svg(self):
        # Place short mathematical labels in unoccupied sectors. Cost is in
        # screen coordinates, independent of mathematical scale or language.
        boxes = []
        for (x,y),name,color in self.labels:
            w = 5.2*len(name)+4
            def candidates():
                for gap in (0,9,18,29):
                    for i,j in ((0,-1),(0,1),(1,0),(-1,0),(1,-1),(-1,1),(-1,-1),(1,1)):
                        u,v = x+i*(w+5+gap),y+j*(17+gap)
                        if not (w+2<u<318-w and 12<v<232):
                            continue
                        collision = sum(abs(u-a)<w+c and abs(v-b)<22 for a,b,c in boxes)
                        cost = sum(abs(u-a)<w and abs(v-b)<11 for a,b in self.obstacles)
                        yield collision*10000 + cost*15 + gap + abs(i*j)*4,u,v
            score,u,v = min(candidates(),key=lambda k:k[0])
            if score>=10000:
                raise ValueError(f'Crowded label {name}')
            boxes.append((u,v,w))
            self.ink.append(f'<text x="{u:.1f}" y="{v+5:.1f}" fill="{color}">{escape(name)}</text>')
        return ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 244" role="img">\n'
                '<rect width="320" height="244" rx="8" fill="#fff"/>\n'
                + ''.join(g + '\n' for g in self.geometry)
                + '<g font-family="sans-serif" font-size="16" text-anchor="middle" stroke-linejoin="round">\n'
                + '\n'.join(self.ink) + '\n</g></svg>\n')


def triangle(a,b,side,base,hyp):
    p = Plot(min(0,a),max(0,a),min(0,b),max(0,b))
    p.path([O,(a,0),(a,b),O],TEAL)
    p.arc(O,min(abs(a),abs(b))*.53,0,atan2(b,a),RED)
    p.right((a,0),(-a,0),(0,b))
    p.label((a/2,0),base)
    p.label((a,b/2),side)
    p.label((a/2,b/2),hyp)
    return p


def inverse(add):
    p = Plot(-1.45,1.45,-1.1,1.1)
    p.arc(O,1)
    for u,v in [((-1.3,.5),(1.3,.5)),((.6,-1.1),(.6,1.1))]:
        p.line(u,v)
    for pt,l in [((.6,.8),'A'),((.6,-.8),'B'),((-sqrt(.75),.5),'P'),((sqrt(.75),.5),'Q')]:
        p.point(pt,l)
    add('3.14',p,'Each secant meets the circle twice, including the vertical secant AB.',
        'செங்குத்துக் கோடு AB உட்பட இரு வெட்டுக்கோடுகளும் வட்டத்தை இரு புள்ளிகளில் வெட்டுகின்றன.')
    # Ray, its principal representative and their shared projection.
    for key,kind,t in [('4.3','sin',5*pi/6),('4.6','cos',7*pi/6),('4.9','tan',3*pi/5),
                       ('4.17','sin',10),('ex4.2-q2','cos',-pi/6),('ex4.2-q8-ii','cos',4*pi/3),
                       ('ex4.3-q2-i','tan',5*pi/4)]:
        u = {'cos':2*pi-t if t>0 else -t,'sin':pi-t if t<pi else 3*pi-t,'tan':t-pi}[kind]
        p = Plot(-1.15,1.15,-1.15,1.15,True)
        p.arc(O,1,color=GREY)
        lo = 0 if kind=='cos' else -pi/2
        p.arc(O,1,lo,lo+pi)
        if kind=='tan':
            for y in [-1,1]:
                p.arc((0,y),.035,color=RED)
        p.line(polar(t),polar(u),GREY,True)
        for angle,c,l in [(t,RED,'T'),(u,TEAL,'P')]:
            p.arrow(O,polar(angle),c)
            p.label(polar(angle),l,c)
        add(key,p,'T is the given direction. P gives the same '+kind+' on the principal arc.',
            'T கொடுக்கப்பட்ட திசை. முதன்மை வில்லில் அதே '+kind+' மதிப்பை P தருகிறது.')
    # The 1:7 triangle has only 28 drawing units across its base. Reserve
    # separate space for the arc, the square and the label above both.
    base_label_y = -.75
    p = Plot(0, 1, base_label_y / 2, 7 + base_label_y / 2)
    p.path([O, (1, 0), (1, 7), O])
    p.arc(O, .38, 0, atan2(7, 1), RED)
    p.path([(.64, 0), (.64, .36), (1, .36)], INK)
    p.label((1, 3.5), '7')
    p.label((.5, 3.5), '5√2')
    for y_pos, text, color in [(.72, 'θ', RED), (base_label_y, '1', INK)]:
        x, y = p.pixel((.5, y_pos))
        p.ink.append(f'<text x="{x:.1f}" y="{y:.1f}" font-size="18" fill="{color}">{text}</text>')
    add('4.14',p,'Acute θ with opposite side 7 and adjacent side 1.','குறுங்கோணம் θ இன் எதிர்ப்பக்கம் 7, அடுத்துள்ள பக்கம் 1.')
    for key,axis,name in [('4.11','y','x'),('4.19','x','x'),('4.26','y','x'),
                          ('ex4.5-q2-i','x','1−x'),('ex4.5-q2-ii','tan','3x−1'),
                          ('ex4.5-q2-iii','y','x+½'),('ex4.6-q20','tan','x')]:
        p=Plot(-1.2,1.25,-1.12,1.12,True)
        if axis=='x':
            p.arc(O,1,0,pi)
            pts=[(.8,.6),(-.8,.6)]
        else:
            if axis=='y':
                p.arc(O,1,-pi/2,pi/2)
            pts=[(1 if axis=='tan' else .8,y) for y in [.6,-.6]]
        for (x,y),c,sign in zip(pts,[TEAL,RED],['+','−']):
            p.path([O,(x,y),(x,0)],c)
            p.right((x,0),(-x,0),(0,y))
            p.label((x,y),sign,c)
        if axis=='tan':
            p.label((.5,0),'1')
            p.label((1,.3),'|u|' if key.startswith('ex4.5') else '|x|')
        elif key.startswith('ex4.5'):
            p.label((.4,0) if axis=='x' else (.8,.3),'|u|')
            p.label((.4,.3),'1')
        else:
            p.label((.4,.3),'1')
        p.label(O,'O')
        xvar=axis=='x'
        add(key,p,('Horizontal' if xvar else 'Vertical')+' signed component '+name+' shown for both signs.',
            ('கிடைமட்ட' if xvar else 'செங்குத்து')+'க் கூறு '+name+' இன் இரு குறிகளும் காட்டப்பட்டுள்ளன.')
    p=Plot(-1.3,1.3,-.22,1.32)
    p.line((-1.3,0),(1.3,0))
    for x,l,c in [(1,'α',TEAL),(-1,'π−α',RED)]:
        p.path([O,(x,1),(x,0)],c)
        p.right((x,0),(-x,0),(0,1))
        p.arc(O,.32 if x>0 else .57,0,atan2(1,x),c)
        p.label((x*.5,.5),'|x|',c)
        p.label((x,0),str(x))
        p.label((x,1),l,c)
    add('4.15',p,'At equal heights the rays have supplementary angles. The negative secant belongs to the obtuse angle.',
        'ஒரே உயரத்தில் உள்ள கதிர்களின் கோணங்கள் மிகைநிரப்புக் கோணங்கள். விரிகோணத்தின் செக்கன்ட் எதிர்மம்.')
    for key in ['4.20','ex4.5-q9-i','ex4.3-q4-ii','ex4.3-q4-iii']:
        a,b,h=(12,5,13) if 'q9' in key else (4,3,5)
        p=triangle(a,b,str(b),str(a),str(h))
        if 'q4' in key:
            y=2 if key.endswith('-ii') else 16/3
            p=Plot(0,4,0,max(y,3))
            p.path([O,(4,0),(4,3),O])
            p.path([O,(4,y),(4,0)],RED,True)
            p.label((4,3),'3')
            p.label((4,y),'2' if y==2 else '16/3',RED)
            p.label((2,0),'4')
            p.right((4,0),(-1,0),(0,1))
        add(key,p,'The side ratios determine the acute angles.','பக்க விகிதங்களால் குறுங்கோணங்கள் தீர்மானிக்கப்படுகின்றன.')
    for key in ['4.22','ex4.6-q12']:
        p=Plot(0,4,0,3)
        a,b=(1.5,2.6) if key=='4.22' else (2,1)
        c=4 if key=='4.22' else 5
        p=Plot(0,c,0,b)
        p.path([O,(a,b),(c,0),O])
        for pt,l in [(O,'α'),((a,b),'γ'),((c,0),'β')]:p.label(pt,l)
        add(key,p,'The three interior angles sum to π.','மூன்று உட்கோணங்களின் கூடுதல் π.')
    p=Plot(-1.1,1.1,-.15,1.2,True)
    p.arc(O,1,0,pi)
    for x in [.6,-.6]:
        p.line(O,(x,.8))
        p.line((x,.8),(x,0),GREY,True)
        p.label((x,0),'x' if x>0 else '−x')
    add('ex4.2-q3',p,'Reflection in the vertical axis replaces the angle by its supplement.',
        'செங்குத்து அச்சில் எதிரொளிக்கும்போது கோணம் அதன் மிகைநிரப்புக் கோணமாகிறது.')
    from math import asin, acos, atan
    for key in ['4.18','4.25','ex4.1-q5','ex4.2-q7','ex4.5-q5','ex4.6-q1','ex4.6-q5','ex4.6-q16']:
        if key=='4.25':
            p=Plot(-1,1,-pi/2,pi,True)
            for f,c in [(asin,TEAL),(acos,RED)]:p.path([(t,f(t)) for t in samples(-1,1,150)],c)
            p.point((sqrt(.5),pi/4),'P')
            en,ta='Arcsine rises and arccosine falls. P is the equality boundary.','ஏறும் நேர்மாறு சைனும் இறங்கும் நேர்மாறு கொசைனும் P இல் சந்திக்கின்றன.'
        elif key=='ex4.1-q5':
            p=Plot(-1,1,-1.6,1.6,True)
            for f,c in [(asin,TEAL),(sin,RED)]:p.path([(t,f(t)) for t in samples(-1,1,150)],c)
            p.point(O,'O')
            en,ta='Sine and inverse sine meet only at the origin.','சைனும் நேர்மாறு சைனும் ஆதியில் மட்டுமே சந்திக்கின்றன.'
        elif key=='ex4.2-q7':
            p=Plot(-1.1,1.1,0,pi,True)
            p.path([(t,acos(t)) for t in samples(-1,1,120)])
            p.path([(t,acos(t)) for t in samples(-1,0,90)],RED)
            p.label((-1,0),'−1')
            p.label((0,pi/2),'π/2')
            en,ta='The highlighted arc has negative cosine. Both endpoints are excluded.','குறித்த வில்லின் கொசைன் எதிர்மம். இரு எல்லைகளும் நீங்கும்.'
        elif key=='ex4.5-q5':
            p=Plot(-pi,pi,-pi/2,pi/2,True)
            for i in [-1,0,1]:
                lo=max(-pi,i*pi-pi/2)
                hi=min(pi,i*pi+pi/2)
                p.line((lo,lo-i*pi),(hi,hi-i*pi),TEAL if not i else RED)
            for x in [-pi/2,pi/2]:p.line((x,-pi/2),(x,pi/2),GREY,True)
            p.point((3*pi/4,-pi/4),'P')
            en,ta='Principal arctangent of the tangent. At P the sum loses π. Dashed boundaries are excluded.','டேன்ஜென்டின் நேர்மாறு முதன்மை மதிப்பு. P இல் கூடுதலிலிருந்து π கழிகிறது. முறிவுக் கோடுகள் நீங்கும்.'
        elif key in ('ex4.6-q1','ex4.6-q5'):
            p=Plot(-.5,pi+.5,-pi/2,pi/2,True)
            p.line((0,pi/2),(pi,-pi/2),TEAL)
            p.label((pi,0),'π')
            p.label((0,pi/2),'π/2')
            p.label((pi,-pi/2),'−π/2')
            en,ta='The complementary angle stays in the principal sine interval.','நிரப்புக் கோணம் நேர்மாறு சைனின் முதன்மை இடைவெளியில் உள்ளது.'
        elif key=='ex4.6-q16':
            p=Plot(-1,1,-pi/2,pi/2,True)
            p.path([(x,2*atan(x)) for x in samples(-1,1)])
            p.label((-1,-pi/2),'−π/2')
            p.label((1,pi/2),'π/2')
            en,ta='Twice the inverse tangent stays in the principal sine interval.','இரு மடங்கு நேர்மாறு டேன்ஜென்ட் முதன்மை சைன் இடைவெளியில் உள்ளது.'
        else:
            p=Plot(-pi,pi,-pi/2,pi/2,True)
            p.path([(-pi,0),(-pi/2,-pi/2),(pi/2,pi/2),(pi,0)])
            for x,l in [(-pi/2,'−π/2'),(pi/2,'π/2')]:
                p.line((x,x),(x,0),GREY,True)
                p.label((x,x),l)
            en,ta='The principal sine angle folds at the two turning points.','நேர்மாறு சைனின் முதன்மைக் கோணம் இரு திருப்புப் புள்ளிகளிலும் திசை மாறுகிறது.'
        add(key,p,en,ta)


def conic(h,k,a,b,vertical=False,hyper=False,direct=False,latus=False):
    """Standard conic in local coordinates along and across the focal axis."""
    c=sqrt(a*a+(1 if hyper else -1)*b*b)
    u=max(a,c,a*a/c if direct else 0)*1.16
    v=max(b,b*b/a if latus else 0)*1.22
    def xy(x,y):
        return (h+y,k+x) if vertical else (h+x,k+y)
    p=Plot(*((h-v,h+v,k-u,k+u) if vertical else (h-u,h+u,k-v,k+v)))
    p.line(xy(-u,0),xy(u,0),GREY,True)
    p.line(xy(0,-v),xy(0,v),GREY,True)
    if not hyper:
        p.path([xy(a*cos(t),b*sin(t)) for t in samples(0,2*pi,144)])
    p.point((h,k),'C',INK)
    for s in [-1,1]:
        if hyper:
            end=min(v,b*sqrt((u/a)**2-1))
            p.path([xy(s*a*sqrt(1+(t/b)**2),t) for t in samples(-end,end)])
        if direct:
            d=s*a*a/c
            p.line(xy(d,-v),xy(d,v),RED,True)
            p.label(xy(d,.85*v),'d')
        p.point(xy(s*a,0),'V',TEAL)
        p.point(xy(s*c,0),'F')
    if latus:
        l=b*b/a
        p.line(xy(c,-l),xy(c,l),RED)
        for s in [-1,1]:p.point(xy(c,s*l),'L' if s>0 else 'L′')
    return p


def parabola(h,k,a,vertical):
    def xy(x,y):
        return (h+y,k+x) if vertical else (h+x,k+y)
    p=Plot(h-3*abs(a),h+3*abs(a),k-3*abs(a),k+3*abs(a))
    p.line(xy(-2*a,0),xy(3*a,0),GREY,True)
    p.line(xy(-a,-3*a),xy(-a,3*a),RED,True)
    p.label(xy(-a,2.5*a),'d')
    p.path([xy(y*y/(4*a),y) for y in samples(-3*a,3*a)])
    p.line(xy(a,-2*a),xy(a,2*a),RED)
    p.point((h,k),'V',INK)
    p.point(xy(a,0),'F')
    return p


CIRCLE_DESCRIPTIONS = {
    '5.2': (
        'The two circles meet at the ends of a common chord. That chord passes through C and is a diameter of the new circle.',
        'இரு வட்டங்களும் பொது நாணின் முனைகளில் சந்திக்கின்றன. C வழியே செல்லும் அந்த நாண் புதிய வட்டத்தின் விட்டம்.'),
    '5.3': (
        'The line through the centre C cuts the circle at opposite ends of a diameter.',
        'மையம் C வழியே செல்லும் கோடு வட்டத்தை ஒரு விட்டத்தின் இரு முனைகளில் வெட்டுகிறது.'),
    '5.6': (
        'A and B are opposite ends of a diameter. Its midpoint is C.',
        'A, B ஆகியவை ஒரு விட்டத்தின் இரு முனைகள். அதன் நடுப்புள்ளி C.'),
    '5.11': (
        'The tangent at P is perpendicular to the radius CP. The normal passes through P and C.',
        'P இல் தொடுகோடு CP என்ற ஆரத்திற்குச் செங்குத்து. செங்கோடு P, C வழியே செல்கிறது.'),
    '5.12': (
        'Two parallel tangents touch opposite sides of the circle. The radii from C to the contact points are perpendicular to the tangents.',
        'இரு இணைத் தொடுகோடுகள் வட்டத்தின் எதிரெதிர்ப் பக்கங்களில் தொடுகின்றன. C இலிருந்து தொடுபுள்ளிகளுக்குச் செல்லும் ஆரங்கள் தொடுகோடுகளுக்குச் செங்குத்து.'),
    'ex5.1-q7': (
        'The two perpendicular diameters intersect at the centre C.',
        'ஒன்றுக்கொன்று செங்குத்தான இரு விட்டங்கள் மையம் C இல் சந்திக்கின்றன.'),
    'ex5.1-q8': (
        'The circle lies between two parallel tangents. The perpendiculars from C to the tangents are equal radii.',
        'இரு இணைத் தொடுகோடுகளுக்கு இடையில் வட்டம் உள்ளது. C இலிருந்து தொடுகோடுகளுக்கு வரையப்பட்ட செங்குத்துகள் சமமான ஆரங்கள்.'),
}


def geometry(add):
    # Circles: centre, radius, line (A,B,C) and points highlighted.
    for key,x,y,r,lines,pts in [
        ('5.2',-1.5,-.5,sqrt(13.5),[(3,1,5)],[]),
        ('5.3',3,-2,3,[(1,1,-1)],[]),
        ('5.6',2,1.5,2.5,[(3,4,-12)],[(4,0,'A'),(0,3,'B')]),
        ('5.7',2,1,5,[(3,4,10)],[]),
        ('5.11',0,0,5,[(3,-4,25),(4,3,0)],[(-3,4,'P')]),
        ('5.12',0,0,3,[(4,-1,s*3*sqrt(17)) for s in [1,-1]],[]),
        ('ex5.1-q7',3,2,3,[(1,1,-5),(1,-1,-1)],[]),
        ('ex5.1-q8',0,0,4,[(2*sqrt(2),-1,s*12) for s in [1,-1]],[]),
        ('ex5.1-q10',2.5,-1,3.5,[],[(-2,1,'A'),(0,0,'O'),(-4,-3,'B')]),
        ('ex5.6-q3',2,4,5,[(3,-4,10),(3,-4,35),(3,-4,-15)],[])]:
        p=Plot(min(x-1.5*r,*[i[0] for i in pts],x),x+1.5*r,y-1.35*r,y+1.35*r)
        p.arc((x,y),r)
        p.point((x,y),'C',INK)
        if key=='5.2':p.arc(O,4,color=GREY)
        for a,b,c in lines:
            t=(a*x+b*y+c)/(a*a+b*b)
            foot=x-t*a,y-t*b
            u=(b/hypot(a,b),-a/hypot(a,b))
            p.line(plus(foot,u,-1.18*r),plus(foot,u,1.18*r),INK)
            if abs(t)>1e-6:
                p.line((x,y),foot,RED,True)
                p.right(foot,(a*t,b*t),u)
                if key=='5.7':
                    pt=plus(foot,u,3)
                    p.line((x,y),pt)
                    p.label(plus(foot,u,1.5),'3')
                    p.point(foot,'M')
                    p.point(pt,'A')
        for a,b,l in pts:p.point((a,b),l)
        if key=='ex5.1-q10':
            add(key,p,'A and B lie outside. The origin O lies inside.','A, B வெளிப்புள்ளிகள். ஆதி O உட்புள்ளி.')
        elif key=='ex5.6-q3':
            add(key,p,'Two limiting tangents and an intermediate secant.','இரு எல்லைத் தொடுகோடுகளும் இடையில் ஒரு வெட்டுக்கோடும்.')
        elif key=='5.7':
            add(key,p,'CM bisects the chord at right angles. AM is half the chord.','CM நாணைச் செங்குத்தாக இருசமமாகப் பிரிக்கிறது. AM அரைநாண்.')
        else:
            add(key,p,*CIRCLE_DESCRIPTIONS[key])
    for key,circles,pt,bounds in [
        ('ex5.1-q1',[(0,5,5),(0,-5,5)],O,(-7,7,-11,11)),
        ('ex5.1-q3',[(-10,-10,10),(-2,-2,2)],(-4,-2),(-21,2,-21,2)),
        ('ex5.6-q16',[(1,1,1),(0,.25,.25)],O,(-.5,2.2,-.3,2.2))]:
        p=Plot(*bounds,True)
        for j,(x,y,r) in enumerate(circles):
            p.arc((x,y),r,color=TEAL if j else RED)
            p.point((x,y),['C','C′'][j])
        p.point(pt,'O' if pt==O else 'P')
        add(key,p,'Two circles with the required contacts.','குறிப்பிட்ட தொடுநிலைகளை நிறைவு செய்யும் இரு வட்டங்கள்.')
    for key,h,k,a,v in [('5.19',2,-1,1.25,True),('ex5.2-q1-i',0,0,4,False),
                        ('ex5.2-q1-ii',0,0,-1/3,True),('ex5.2-q1-iii',1,-2,3,False),
                        ('ex5.2-q4-iv',1,-2,-2,True),('ex5.2-q4-v',1,2,2,False)]:
        p=parabola(h,k,a,v)
        en,ta=('One case with vertex O. ','முனை ஆதியில் உள்ள ஒரு நிலை. ') if key=='ex5.2-q1-ii' else ('','')
        add(key,p,en+'Vertex V, focus F, directrix d and focal chord perpendicular to the axis.',
            ta+'முனை V, குவியம் F, இயக்குவரை d மற்றும் அச்சுக்குச் செங்குத்தான செவ்வியக்கலம்.')
    p=Plot(-3,11,-10,10)
    for sign in [1,-1]:
        p.path([(4+sign*(y*y/16-4),y) for y in samples(-10,10)],TEAL if sign==1 else INK)
    p.line((4,-8),(4,8),RED)
    p.point((4,0),'F')
    p.point(O,'V')
    p.point((8,0),'V′')
    add('ex5.2-q1-iv',p,'Opposite openings share both endpoints of the focal chord.',
        'எதிர்த்திசைகளில் திறக்கும் இரு பரவளையங்களுக்கும் ஒரே செவ்வியக்கலம்.')
    for key,h,k,a,b,v,hyp in [
        ('5.21',1/3,3,10/3,5/sqrt(3),False,False),('5.22',-5,4,6,2,False,False),
        ('5.23',-3,1,4,2,True,False),('5.24',0,0,4,sqrt(20),True,True),
        ('ex5.2-q2-iii',0,0,6.25,5,False,False),('ex5.2-q2-iv',0,0,4,sqrt(8),True,False),
        ('ex5.2-q3-ii',2,1,sqrt(12),sqrt(24),False,True),('ex5.2-q3-iii',0,0,4,8/3,False,True),
        ('ex5.2-q6',0,0,3,2,False,True),('ex5.2-q7',0,0,3,2,False,True),
        ('ex5.2-q8-i',3,4,17,15,True,False),('ex5.2-q8-ii',-1,2,10,8,False,False),
        ('ex5.2-q8-iii',-3,4,15,8,False,True),('ex5.2-q8-iv',-1,2,5,4,True,True),
        ('ex5.2-q8-v',4,-2,3*sqrt(2),sqrt(12),True,False),('ex5.2-q8-vi',2,-3,1,3,False,True),
        ('ex5.6-q23',0,0,3,sqrt(5),False,False)]:
        direct='q8-' in key or key in ('5.21','ex5.6-q23')
        latus=key in ('5.23','ex5.2-q6','ex5.2-q2-iii')
        p=conic(h,k,a,b,v,hyp,direct,latus)
        if key=='ex5.2-q7':
            for x in [-sqrt(13),sqrt(13)]:p.line((x,0),(3*sqrt(1.25),1),RED)
            p.point((3*sqrt(1.25),1),'P')
        en,ta='Centre C, vertices V and foci F.','மையம் C, முனைகள் V, குவியங்கள் F.'
        if direct:en,ta=en+' Dashed directrices d.',ta+' முறிவுக் கோடுகள் இயக்குவரைகள் d.'
        if latus:en,ta=en+' LL′ is the latus rectum.',ta+' LL′ செவ்வியக்கலம்.'
        if key=='ex5.2-q3-iii':en,ta='Origin-centred case. '+en,'ஆதியை மையமாகக் கொண்ட நிலை. '+ta
        add(key,p,en,ta)
    for key,a,b,lines,point in [
        ('5.30',sqrt(32),sqrt(8),[(1,2,-8),(2,-1,-6)],(4,2)),
        ('ex5.4-q1',sqrt(7),sqrt(2),[(1,-1,-3),(1,-9,13)],(5,2)),
        ('ex5.4-q2',4,-8,[(10,-3,32),(10,-3,-32)],None),
        ('ex5.4-q3',sqrt(12),2,[(1,-1,4)],(-3,1)),
        ('ex5.4-q6',3,-sqrt(12),[(4,-3,-6),(3,4,-42)],(6,6))]:
        span=max(a,abs(b),6 if key in ('ex5.4-q1','ex5.4-q6') else 0)*1.3
        p=Plot(-span,span,-span,span,True)
        if b>0:
            p.path([(a*cos(t),b*sin(t)) for t in samples(0,2*pi,128)])
        else:
            for sign in [1,-1]:
                p.path([(sign*a*sqrt(1+(y/b)**2),y) for y in samples(-span,span)])
        for A,B,C in lines:
            ends=[(x,(-A*x-C)/B) for x in [-span,span]]+[((-B*y-C)/A,y) for y in [-span,span]]
            ends=[pt for pt in ends if max(map(abs,pt))<=span+1e-8]
            p.line(ends[0],ends[-1],RED)
        if point:p.point(point,'P')
        add(key,p,'Contact geometry with the calculated straight lines.','கணக்கிட்ட நேர்க்கோடுகளும் வளைவரையின் தொடுநிலையும்.')
    for key in ('5.29','ex5.4-q4','ex5.4-q7','ex5.4-q8','ex5.6-q11','ex5.6-q21'):
        if key=='5.29':
            p=Plot(-9,3,-7,3,True)
            p.path([(x,1-(x+3)**2/4) for x in samples(-8.5,2.5)])
            p.line((-2,3),(3,-7),RED)
            p.line((-7,-7),(3,-2))
            p.point((1,-3),'P')
        else:
            a=4 if key=='ex5.4-q4' else 1
            p=Plot(-2*a,10*a,-7*a,7*a,True)
            p.path([(a*t*t,2*a*t) for t in samples(-3.15,3.15)])
            for t in ([1] if key in ('ex5.4-q4','ex5.4-q8') else [1,-1]):
                pt=(a*t*t,2*a*t)
                p.point(pt,'P' if t>0 else 'Q')
                if key in ('ex5.4-q8','ex5.6-q11'):
                    p.line((0,3*t),(9, -6*t),RED)
                else:p.line((-1.6*a,-.6*t*a),(5*a,6*t*a),RED)
            if key=='ex5.4-q8':p.point((9,-6),'Q')
            if key=='ex5.6-q11':p.arc((3,-2),sqrt(2),color=INK)
            if key=='ex5.6-q21':p.line((-1,-6),(-1,6),GREY,True)
        add(key,p,'Parabola with the line construction at the indicated points.',
            'பரவளையமும் குறித்த புள்ளிகளில் அமையும் கோடுகளும்.')


def applications(add):
    p=Plot(0,46,-2,13)
    for x in [0,22,44]:
        p.path([(x,0),(x,11),(x+2,11),(x+2,0)],INK,fill='#dce5ea')
        p.label((x+1,12),'2')
    p.line(O,(46,0))
    for x in [12,34]:
        p.arc((x,0),10,0,pi)
        p.point((x,0),str(x))
        p.line((x,0),(x,10),RED,True)
        p.label((x,5),'10')
    p.point(O,'O')
    add('5.13',p,'Metres along the waterline. The centres are 22 m apart.','நீர் மட்டத்தில் மீட்டர் அளவு. மையங்களின் இடைவெளி 22 மீ.')
    for key,a,b,w,h in [('5.31',6,3,1.5,2.7),('ex5.5-q2',40/3,5,8,4)]:
        p=Plot(-a,a,-.8,b*1.25)
        p.path([(a*cos(t),b*sin(t)) for t in samples(0,pi)])
        p.line((-a,0),(a,0))
        p.path([(-w,0),(-w,h),(w,h),(w,0)],RED)
        for x in [-w,w]:
            p.point((x,h))
            p.label((x,0),f'{x:g}')
            p.line((x,h),(x,b*sqrt(1-(x/a)**2)),RED,True)
        p.label((0,b),f'{b:g} m')
        add(key,p,'Top corners and clearance under the upper half of the ellipse.',
            'நீள்வட்டத்தின் மேற்பாதிக்குக் கீழ் இரு மேல் மூலைகளிலும் உள்ள இடைவெளி.')
    p=Plot(-160,160,-130,130)
    a,c=123.25,28.75
    p.path([(a*cos(t),sqrt(a*a-c*c)*sin(t)) for t in samples(0,2*pi,160)])
    p.point((-c,0),'S')
    p.point((c,0),'F')
    p.line((-a,0),(a,0))
    p.label((-85,0),'94.5')
    p.label((78,0),'152')
    add('5.32',p,'Near and far distances from the Sun S, in millions of kilometres.',
        'சூரியன் S இலிருந்து அண்மை, சேய்மைத் தொலைவுகள் மில்லியன் கி.மீ. அளவில்.')
    p=Plot(-910,920,-75,750)
    p.line((0,0),(0,690),GREY,True)
    for y,l in [(0,'A'),(600,'B')]:
        p.line((0,y),(800,600),GREY,True)
        p.point((0,y),l)
    p.path([(x,300+100*sqrt(1+x*x/80000)) for x in samples(-900,900,120)])
    p.point((800,600),'P')
    p.point((0,400),'V')
    add('5.40',p,'Upper branch only. P(800, 600) is 200 km nearer B than A.',
        'மேற்கிளை மட்டும். P(800, 600) இலிருந்து B க்கான தொலைவு A க்கானதை விட 200 கி.மீ. குறைவு.')
    p=Plot(-10,10,-9,9)
    p.path([(x,x*x/56-8) for x in samples(-10,10)])
    p.path([(x,5*sqrt(1+x*x/11)) for x in samples(-3,3)],INK)
    p.line((0,-8),(0,7),GREY,True)
    for y,l in [(-8,'V₁'),(-6,'F₂'),(5,'V₂'),(6,'F₁')]:p.point((0,y),l)
    add('5.41',p,'The two mirrors have a common focus F₁. Heights are measured from the hyperbola centre.',
        'இரு ஆடிகளின் பொதுக் குவியம் F₁. அதிபரவளைய மையத்திலிருந்து உயரங்கள் அளக்கப்படுகின்றன.')
    for n,start,end,f,points in [
        (1,-15,15,lambda x:10-2*x*x/45,[-15,-6,0,6,15]),
        (3,0,1,lambda x:4-16*(x-.5)**2,[0,.5,.75,1]),
        (5,-30,30,lambda x:3+13*x*x/900,[-30,0,6,12,30]),
        (8,0,3*sqrt(3),lambda x:-5*x*x/18,[0,3,3*sqrt(3)]),
        (9,0,12,lambda x:4-(x-6)**2/9,[0,6,12])]:
        ground=-7.5 if n==8 else 0
        p=Plot(start,end,ground,max(f(x) for x in points))
        p.line((start,ground),(end,ground))
        p.path([(x,f(x)) for x in samples(start,end,150)])
        if n==8:
            p.line(O,(end,0),GREY,True)
            p.line((3,0),(3,-2.5),RED)
            p.label((3,-1.25),'2.5')
        if n==9:
            p.line(O,(3,4),RED)
            p.arc(O,1.6,0,atan2(4,3),RED)
            p.label((1.8,.7),'θ')
        for x in points:
            if n!=8 or x!=3:p.line((x,ground),(x,f(x)),GREY,True)
            p.point((x,f(x)))
            if n==3 and x==.75:
                p.label((x,f(x)),'P')
            elif n==8 and x==end:
                p.label((x,ground),'Q')
            else:
                p.label((x,ground),f'{x:g}')
        if n==3:
            p.label((.5,4),'4 m')
        if n==8:
            p.label((0,-3.75),'7.5 m')
        if n==5:
            p.label((0,3),'3 m')
            p.label((30,16),'16 m')
            p.label((-30,16),'16 m')
        en,ta={
            1:('Bridge height at equal offsets of 6 m.','மையத்தின் இருபுறமும் 6 மீ. தொலைவில் பாலத்தின் உயரம்.'),
            3:('Fountain height at P, 0.75 m from the outlet.','நீரூற்றிலிருந்து 0.75 மீ. தொலைவில் P இன் உயரம்.'),
            5:('Road midpoint at zero. The first two cables are at 6 m and 12 m.','சாலையின் நடுப்புள்ளி பூச்சியத்தில். முதல் இரு கம்பிகள் 6 மீ., 12 மீ. தொலைவில்.'),
            8:('Downward from the pipe, 7.5 m to the ground. The stream hits at Q.','குழாயிலிருந்து தரை 7.5 மீ. கீழே. நீர் Q இல் விழுகிறது.'),
            9:('The initial tangent gives the launch angle. Distances in metres.','தொடக்கத் தொடுகோடு எறிகோணத்தைத் தருகிறது. தொலைவுகள் மீட்டரில்.')}[n]
        add('ex5.5-q'+str(n),p,en,ta)
    for part in 'ab':
        p=Plot(-1,2,-2.8,2.8)
        p.path([(y*y/4.8,y) for y in samples(-2.5,2.5)])
        p.line((125/96,-2.5),(125/96,2.5),GREY,True)
        p.point(O,'V')
        p.point((1.2,0),'F')
        p.label((125/96,1.8),'5 m')
        add('ex5.5-q4-'+part,p,'The rim spans 5 m. Depth is measured along the axis from V.',
            'விளிம்பின் அகலம் 5 மீ. V இலிருந்து அச்சின் வழியே ஆழம் அளக்கப்படுகிறது.')
    p=Plot(-95,95,-110,60)
    def radius(y):
        return 30*sqrt(1+(y/44)**2)
    for sign in [1,-1]:
        p.path([(sign*radius(y),y) for y in samples(-100,50)])
    for y,l in [(-100,'D₂'),(50,'D₁')]:
        p.line((-radius(y),y),(radius(y),y))
        p.label((0,y),l)
    p.line((0,-100),(0,50),GREY,True)
    p.point(O,'C')
    p.label((0,25),'50 m')
    p.label((0,-50),'100 m')
    add('ex5.5-q6',p,'Top and base diameters at heights 50 m and −100 m relative to C.',
        'மையம் C இலிருந்து 50 மீ., −100 மீ. நிலைகளில் மேல், கீழ் விட்டங்கள்.')
    p=Plot(-1,1.2,-.6,1.1,True)
    p.path([(.9*cos(t),.3*sin(t)) for t in samples(0,2*pi,120)])
    p.line((.96,0),(0,.72),RED)
    p.point((.72,.18),'P')
    add('ex5.5-q7',p,'P is a quarter of the way from the end on the horizontal axis.',
        'கிடைமட்ட அச்சில் உள்ள முனையிலிருந்து கம்பியின் கால் பங்கு தொலைவில் P உள்ளது.')
    p=Plot(-7,6,-7,7)
    p.path([(-3*sqrt(1+(y/4)**2),y) for y in samples(-7,7)])
    pt=(-3*sqrt(2),4)
    for x,l in [(-5,'A'),(5,'B')]:
        p.line((x,0),pt,GREY,True)
        p.point((x,0),l)
    p.point(pt,'P')
    add('ex5.5-q10',p,'Only the left branch is closer to A.','இடக்கிளை மட்டுமே A க்கு அருகில் உள்ளது.')
    p=Plot(-6,6,-3,3)
    w=2*sqrt(7)
    p.path([(-w,-2),(w,-2),(w,2),(-w,2),(-w,-2)])
    p.point(O,'C')
    p.label((0,2),'4√7')
    p.label((w,0),'4')
    add('ex5.6-q6',p,'The printed rectangle has unequal sides.','அச்சிட்ட செவ்வகத்தின் அடுத்தடுத்த பக்கங்கள் சமமல்ல.')
    for n,a,b in [(10,5,5),(13,3,2),(15,4,3),(17,5,4),(18,5,3),(19,sqrt(2),1)]:
        p=Plot(-a*1.2,a*1.2,-b*1.3,b*1.3)
        if n==15:p=Plot(-5,5,-4,8)
        if n==13:p=Plot(-4,4,-5,5)
        if n!=10:p.path([(a*cos(t),b*sin(t)) for t in samples(0,2*pi,120)])
        if n in (10,17):
            p.path([(a,0),(0,b),(-a,0),(0,-b),(a,0)],RED)
            p.line((-a,0),(a,0))
            p.line((0,-b),(0,b))
            p.label((a,0),'F' if n==10 else 'A')
            p.label((0,b),'G' if n==10 else 'B')
        elif n in (13,18):
            if n==13:p.path([(sqrt(12)*cos(t),4*sin(t)) for t in samples(0,2*pi,120)],INK)
            u,v=(a,b) if n==13 else (a/sqrt(2),b/sqrt(2))
            p.path([(u,v),(-u,v),(-u,-v),(u,-v),(u,v)],RED)
            p.point((u,v),'P')
        else:
            c=sqrt(a*a-b*b)
            pt=(0,b)
            if n==15:p.arc(pt,4,color=INK)
            for sign in (-1,1):
                p.line(pt,(sign*c,0))
                p.point((sign*c,0),'F' if sign>0 else 'F′')
            p.point(pt,'B' if n==19 else 'C')
            if n==19:p.right(pt,(1,-1),(-1,-1))
        en,ta={
            10:('Four foci on two perpendicular axes.','செங்குத்தான இரு அச்சுகளில் நான்கு குவியங்கள்.'),
            13:('The outer ellipse passes through the four corners.','வெளி நீள்வட்டம் நான்கு மூலைகள் வழியாகச் செல்கிறது.'),
            15:('The circle through both foci has centre C.','இரு குவியங்கள் வழியாகச் செல்லும் வட்டத்தின் மையம் C.'),
            17:('The axes form the diagonals.','அச்சுகளே மூலைவிட்டங்கள்.'),
            18:('The maximum rectangle has four symmetric corners.','பெருமப் பரப்புச் செவ்வகத்தின் நான்கு மூலைகளும் சமச்சீராக உள்ளன.'),
            19:('The two focal radii meet at a right angle.','இரு குவிய ஆரங்களும் செங்கோணத்தில் சந்திக்கின்றன.')}[n]
        add('ex5.6-q'+str(n),p,en,ta)


def vectors(add):
    # Plane sections and orthographic projections. Distances along a normal
    # are shown in the section containing it, never measured on an oblique view.
    for key in ('6.2','6.7'):
        a,b,c=(2,4),O,(6,0)
        p=Plot(-.5,6.5,-.5,4.5)
        # Keep ABC, the three ordered altitudes and H individually measurable
        # at the SVG root. Labels and right angle marks belong in the group.
        orthocentre = key == '6.7'
        p.path([a,b,c,a], element='polygon' if orthocentre else 'polyline')
        for point,name in zip([a,b,c],'ABC'):p.point(point,name)
        for x,y,z in [(a,b,c),(b,c,a),(c,a,b)]:
            d=z[0]-y[0],z[1]-y[1]
            f=plus(y,d,sum((i-j)*k for i,j,k in zip(x,y,d))/hypot(*d)**2)
            p.path([x,f], INK, True, 1.7, element='line' if orthocentre else 'polyline')
            p.right(f,d,(x[0]-f[0],x[1]-f[1]))
            if key=='6.2':p.arrow(y,z)
        if key=='6.7':
            p.point((2,2),'O',construction=True)
            add(key,p,'The three altitudes meet at O.','மூன்று குத்துக்கோடுகளும் O இல் சந்திக்கின்றன.')
        else:
            add(key,p,'The perpendicular feet divide each side into two projections.',
                'செங்குத்துகளின் அடிகள் ஒவ்வொரு பக்கத்தையும் இரு வீழல்களாகப் பிரிக்கின்றன.')
    p=Plot(-.2,1.4,-1,1)
    p.line(O,(1.3,0),GREY,True)
    p.arrow(O,polar(-pi/6))
    p.arrow(O,polar(pi/4))
    p.arc(O,.65,-pi/6,pi/4,RED)
    p.label((.65,.1),'α+β',RED)
    p.label(polar(-pi/6),'a')
    p.label(polar(pi/4),'b')
    p.label(O,'O')
    add('6.3',p,'The unit rays at −α and β enclose α + β.','−α, β கோணங்களில் உள்ள அலகுக் கதிர்களுக்கு இடைப்பட்ட கோணம் α + β.')
    p=Plot(0,4,0,3)
    p.path([O,(4,0),(4,3),(0,3),O])
    p.line(O,(4,3),RED)
    p.line((0,3),(4,0),RED)
    p.right(O,(1,0),(0,1))
    for pt,l in zip([O,(4,0),(4,3),(0,3)],'ABCD'):p.label(pt,l)
    add('ex6.1-q5',p,'The two diagonals are the sum and difference of the side vectors.',
        'பக்க வெக்டர்களின் கூடுதலும் வித்தியாசமும் இரு மூலைவிட்டங்களைத் தருகின்றன.')
    for key,r,f in [('6.11',(-2,0,1),(2,1,-1)),('ex6.1-q13',(2,5,-7),(3,4,-5)),
                    ('ex6.1-q14',(-10,-9,5),(5,3,9))]:
        # Right-handed local frame: e1 along force, e2 chosen so r × F
        # points out of the page. Normalise the force arrow independently.
        x=sum(a*b for a,b in zip(r,f))/hypot(*f)
        y=-sqrt(sum(a*a for a in r)-x*x)
        length=hypot(*r)
        p=Plot(min(x,0)-.3*length,max(0,x+length),y-.3*length,.35*length)
        p.line((min(x,0)-.2*length,y),(x+length,y),GREY,True)
        p.arrow(O,(x,y))
        p.arrow((x,y),(x+.75*length,y),RED)
        p.line(O,(0,y),INK,True)
        p.right((0,y),(1,0),(0,1))
        p.label((0,y/2),'d')
        p.label((x/2,y/2),'r')
        p.label((x+.6*length,y),'F',RED)
        p.point(O,'A')
        p.label((x,y),'O' if key=='6.11' else 'P')
        p.label((0,.28*length),'⊙ τ')
        add(key,p,'In the plane of r and F the lever arm is d. Torque points out of the page.',
            'r, F அமைக்கும் தளத்தில் நெம்புகோல் கரம் d. திருப்புவிசைத் திசை தாளிலிருந்து வெளியே.')
    for key,u,v in [('6.34',(2,3,2),(1,2,4)),('6.35',(2,3,4),(1,2,3)),
                    ('6.43',(2,3,6),(1,1,-1)),('6.46',(3,5,7),(1,4,7)),
                    ('ex6.5-q1',(2,-2,1),(1,2,2)),('ex6.7-q5',(2,-1,4),(1,2,1)),
                    ('ex6.7-q6',(-4,-8,8),(3,-2,0))]:
        # View normal to the span. Preserve the angle and relative lengths.
        x=sum(a*b for a,b in zip(u,v))/hypot(*u)
        y=sqrt(max(0,hypot(*v)**2-x*x))
        a,b=(hypot(*u),0),(x,y)
        k=max(hypot(*a),hypot(*b))
        p=Plot(-.45*k,1.25*k,-.45*k,1.2*k)
        for d,l,c in [(a,'u',TEAL),(b,'v',RED)]:
            p.line(plus(O,d,-.35),O,c,True)
            p.arrow(O,d,c)
            p.label(d,l,c)
        p.point(O,'P')
        p.label((0,-.36*k),'⊙ n')
        add(key,p,'Directions u and v translated to P. Their cross product points out of this view.',
            'u, v திசைகள் P க்கு நகர்த்தப்பட்டுள்ளன. அவற்றின் குறுக்குப் பெருக்கல் தாளிலிருந்து வெளியே நோக்குகிறது.')
    for key,angle,line in [('6.47',sqrt(2)/3,False),('ex6.9-q4',2/(3*sqrt(6)),False),
                           ('6.48',2*sqrt(2)/3,True),('ex6.9-q3',8/21,True),
                           ('ex6.9-q7',2/(3*sqrt(6)),True),('ex6.10-q17',sqrt(.5),True)]:
        from math import acos,asin
        t=asin(angle) if line else acos(angle)
        p=Plot(-1.15,1.3,-1,1.2)
        p.line((-1,0),(1.2,0),INK)
        p.arrow(O,(0,1.05),INK)
        p.label((0,1.05),'n')
        p.line(polar(t,-.85),polar(t),TEAL)
        p.arc(O,.45,0,t,RED)
        p.label(polar(t/2,.67),'θ',RED)
        p.label(polar(t),'d' if line else 'π₂')
        if line:
            p.line(polar(t),(cos(t),0),GREY,True)
            p.right((cos(t),0),(-1,0),(0,1))
            add(key,p,'Section through the line and normal. θ is measured from the plane.',
                'கோடும் செங்குத்தும் அமையும் வெட்டு. θ தளத்திலிருந்து அளக்கப்படுகிறது.')
        else:
            p.arrow(O,polar(pi/2+t),TEAL)
            p.label(polar(pi/2+t),'n₂')
            add(key,p,'Section perpendicular to the intersection. The acute angle also occurs between normals.',
                'வெட்டுக்கோட்டுக்குச் செங்குத்தான வெட்டு. செங்குத்துகளுக்கும் அதே குறுங்கோணம் அமையும்.')
    p=Plot(-3,3,-2,2)
    p.line((-2.8,0),(2.8,0))
    p.line((-2,-1.2),(2,1.2),TEAL)
    p.line(O,(1.5,-1.7),RED,True)
    p.point(O,'A')
    p.point((1.5,-1.7),'P')
    add('6.50',p,'The line meets the plane at A. The required distance is PA. Schematic.',
        'கோடு தளத்தை A இல் சந்திக்கிறது. தேவையான தொலைவு PA. விளக்கப்படம்.')
    for key,h in [('6.38','12'),('6.49','d'),('6.51','½'),('6.55',''),('ex6.5-q7','d'),
                  ('ex6.6-q1','7'),('ex6.6-q2','5'),('ex6.9-q5','d'),('ex6.9-q6','d'),
                  ('ex6.9-q8','d'),('ex6.10-q23','2√3'),('ex6.10-q12','')]:
        p=Plot(-2,2,-1.65,1.85)
        parallel=key in ('6.51','ex6.9-q5','ex6.10-q12')
        image=key=='6.55'
        paired=key in ('ex6.6-q1','6.38','ex6.10-q23')
        origin=key in ('ex6.6-q1','ex6.6-q2','6.38')
        base=0 if image else -1.25
        p.line((-2,base),(2,base),TEAL,width=2.6)
        if parallel or paired:p.line((-2,1.25),(2,1.25),TEAL,width=2.6)
        top=0 if paired else 1.25
        p.line((0,-1.25),(0,1.25),RED,True)
        p.point((0,top),'O' if origin else 'P')
        p.point((0,base),'M' if image else 'H')
        if paired or image:p.point((0,1.25 if paired else -1.25),'H′' if paired else 'P′')
        if h:p.label((0,(top+base)/2),h)
        if key!='ex6.5-q7':
            p.arrow((-1.45,base),(-1.45,base+.85))
            p.label((-1.45,base+.85),'n')
        p.right((0,base),(1,0),(0,1))
        if image:
            for y in [-.625,.625]:p.line((-.12,y),(.12,y))
            add(key,p,'M is the midpoint of the normal segment PP′.','செங்குத்துத் துண்டு PP′ இன் நடுப்புள்ளி M.')
        elif paired:
            add(key,p,'Two parallel positions at equal unsigned distance.','சமமான குறியற்ற தொலைவில் இரு இணையான நிலைகள்.')
        else:
            add(key,p,'In this section the shortest segment meets the line or plane at H.',
                'இவ்வெட்டில் மிகக் குறுகிய துண்டு H இல் செங்குத்தாகச் சந்திக்கிறது.')
    for key in ('6.36','ex6.5-q6','ex6.5-q2','ex6.5-q5'):
        skew=key in ('ex6.5-q2','ex6.5-q5')
        p=Plot(-2,2,-1.5,1.5)
        p.line((-2,-.75),(2,-.75),TEAL,width=2.6)
        d=.6 if skew else 0
        p.line((-2,.75-d),(2,.75+d),INK,width=2.6)
        p.line((0,-.75),(0,.75),RED,True)
        p.right((0,-.75),(1,0),(0,1))
        p.label((0,0),'d')
        p.label((-1.6,-.75),'L₁')
        p.label((-1.6,.75-.8*d),'L₂')
        add(key,p,('Skew lines. ' if skew else 'Parallel lines. ')+'Schematic projection with common perpendicular d.',
            ('ஒன்றுவிட்ட கோடுகள். ' if skew else 'இணை கோடுகள். ')+'பொதுச் செங்குத்து d இன் விளக்கப்படம்.')
    for key in ('6.53','6.54','ex6.9-q1','ex6.9-q2'):
        p=Plot(-2,2,-1.45,1.45)
        for t,c,l in [(0,INK,'π₁'),(1.08,TEAL,'π₂'),(-.62,RED,'π')]:
            p.line(polar(t,-1.55),polar(t,1.55),c)
            p.label(polar(t,1.55),l,c)
        p.point(O,'L')
        add(key,p,'Plane pencil in cross section. The common line L is seen end-on. Schematic.',
            'ஒரே கோடு வழிச் செல்லும் தளங்களின் குறுக்குவெட்டு. வெட்டுக்கோடு L புள்ளியாகத் தெரிகிறது.')
    p=Plot(-2,2,-1.55,1.55)
    p.line((-2,0),(2,0),TEAL)
    p.line(O,(0,1.45),RED)
    p.line(O,(0,-1.45),RED)
    p.right(O,(1,0),(0,1))
    p.arrow((-.9,0),(-.9,1.05),INK)
    p.point((-.9,0),'P')
    p.label((-.9,1.05),'n')
    p.label((0,1.45),'π₁')
    p.label((2,0),'π')
    add('ex6.7-q4',p,'Section perpendicular to the intersection. Plane π through P is perpendicular to π₁. Its normal n is parallel to π₁.',
        'வெட்டுக்கோட்டிற்குச் செங்குத்தான வெட்டு. P வழிச் செல்லும் π தளம் π₁ க்குச் செங்குத்தானது. அதன் செங்குத்து n, π₁ க்கு இணையானது.')
    p=Plot(-2,13,-2,19,True)
    p.line((0,16),(32/3,0),TEAL)
    for a,l in [((0,16),'Q′'),((32/3,0),'P′'),((6,7),'A′'),((8,4),'B′')]:p.point(a,l)
    add('ex6.4-q3',p,'Projection onto xy. P′ has y = 0 (xz plane), Q′ has x = 0 (yz plane).',
        'xy தளத்தில் வீழல். P′ இல் y = 0 (xz தளம்), Q′ இல் x = 0 (yz தளம்).')
    for key in ('6.42','ex6.6-q5','ex6.6-q6'):
        p=Plot(-2,2,-1.65,1.9)
        pts=[(-1.5,-.9),(1.75,-.4),(0,-1.65 if key=='ex6.6-q5' else 1.65)]
        for d,l in zip(pts,'xyz'):
            p.arrow(O,plus(O,d,1.14))
            p.label(plus(O,d,1.14),('−' if l=='z' and d[1]<0 else '')+l)
        p.path(pts+[pts[0]],RED)
        for d,l in zip(pts,'ABC'):p.point(d,l)
        if key=='ex6.6-q6':p.point(tuple(sum(a)/3 for a in zip(*pts)),'G')
        add(key,p,'Schematic intercept triangle ABC on the coordinate axes.',
            'ஆய அச்சுகளில் வெட்டுத்துண்டுகள் அமைக்கும் முக்கோணம் ABC இன் விளக்கப்படம்.')
    p=triangle(3,3,'3','3','3√2')
    for a,l in [(O,'A'),((3,0),'B'),((3,3),'C')]:p.label(a,l)
    add('ex6.4-q6',p,'View in the plane of ABC. The right angle is at B.','ABC தளத்தில் B இல் செங்கோணம் அமைகிறது.')
    for key in ['ex6.10-q3','ex6.10-q4','ex6.10-q14']:
        p=Plot(-1.35,1.35,-1.32,1.32)
        if key=='ex6.10-q14':
            p.path([(-1,-.6),(.8,-.6),(1.15,.5),(-.65,.5),(-1,-.6)],GREY,fill='#e2f0ee')
            p.arrow(O,(1,0))
            p.label((1,0),'v')
            p.arrow(O,(0,1.1),RED)
            p.label((0,1.1),'a')
            p.right(O,(1,0),(0,1))
            add(key,p,'The required direction v lies in the shaded span and is perpendicular to a. Schematic.',
                'தேவையான v நிறமிட்ட தளத்தில் உள்ளது. இது a க்குச் செங்குத்து. விளக்கப்படம்.')
        else:
            p.arrow(O,(1,0))
            p.arrow(O,(0,1))
            p.right(O,(1,0),(0,1))
            p.label((0,1),'b')
            p.label((1,0),'a')
            if key.endswith('q4'):
                p.arrow(O,(-1,0),RED)
                p.label((-1,0),'−a')
                p.label((0,-.8),'c = ±a')
            else:
                p.label((0,-.8),'⊙ c   /   ⊗ c')
            add(key,p,'Both directions of c satisfy the data. Reversal changes the sign.',
                'c இன் இரு திசைகளும் பொருந்தும். திசையை மாற்றினால் குறி மாறும்.')


EXAM_SKETCHES = {'ex5.5-q1','ex5.5-q3','ex5.5-q8'}


def attach(rows, out):
    by_key={q['id'][8:]:q for q in rows if q['chapter'] in (3,4,5,6)}
    done=set()

    def add(key,plot,en,ta):
        if key[0].isdigit():
            key='example-'+key
        q=by_key[key]
        old=q.get('figure')
        if key in done or not en or not ta:
            raise ValueError(key)
        done.add(key)
        name='construction-'+key.replace('.','-')+'.svg'
        if old and key!='example-6.2':
            name=old['src']
        try:
            (out/name).write_text(plot.svg(),encoding='utf-8')
        except ValueError as e:
            raise ValueError(key) from e
        figure=dict(src=name,placement='deep',alt=dict(en=en,ta=ta),caption=dict(en=en,ta=ta,math=[]))
        if old:
            # Retain the dimensional and source references in the caption.
            figure['placement']=old.get('placement','deep')
            if key.startswith('ex4.5-q2-'):
                figure['alt']=old['alt']
                for lang in ('en','ta'):
                    figure['caption'][lang]+=' '+old['alt'][lang]
            if key.startswith('example-5.') or key in ('ex5.5-q5','ex5.5-q6','example-6.11'):
                figure['caption']=old['caption']
                figure['alt']=old['alt']
        if key=='example-5.31':
            figure['examCaption']=dict(en='Half-width of truck 1.5 m.',ta='வண்டியின் அரை அகலம் 1.5 மீ.',math=[])
        q['figure']=figure

    inverse(add)
    geometry(add)
    applications(add)
    vectors(add)
    # The construction is part of the written proof on these routes.
    # Other teaching sketches stay in the plan in Detailed Mode. Figures
    # supplied in the question itself must be present in both modes.
    proofs = {'ex3.2-q5','ex3.6-q2','ex4.1-q3','ex4.5-q2-i','ex4.5-q2-ii','ex4.5-q2-iii',
              'example-5.13','example-5.31','example-5.41'}
    proofs.update('example-6.'+str(i) for i in (1,2,3,4,5,6,7,8,11))
    for key,q in by_key.items():
        fig=q.get('figure')
        if fig and fig.get('placement')!='prompt' and key not in EXAM_SKETCHES | proofs:
            fig['detailOnly']=True
    if len(done)!=153:
        raise ValueError(f'Expected 153 external diagrams, got {len(done)}')
