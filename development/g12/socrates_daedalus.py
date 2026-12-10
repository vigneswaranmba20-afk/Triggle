"""DAEDALUS: deterministic draft SVGs from bounded mathematical coordinates."""
import argparse
import json
import math
from pathlib import Path
import xml.etree.ElementTree as ET

NS = 'http://www.w3.org/2000/svg'
ET.register_namespace('', NS)
WIDTH, HEIGHT, PAD = 360, 260, 24
INK, CURVE, FILL = '#334155', '#166353', '#d7eee5'


def require(condition, message):
    if not condition:
        raise ValueError(message)


def number(value):
    require(type(value) in (int, float) and math.isfinite(value) and abs(value) <= 1e6,
            'Expected finite, bounded number')
    return float(value)


def point(value):
    require(isinstance(value, list) and len(value) == 2, 'Expected [x,y]')
    return tuple(map(number, value))


def fmt(value):
    return f'{value:.3f}'.rstrip('0').rstrip('.') or '0'


def node(parent, tag, **attrs):
    return ET.SubElement(parent, f'{{{NS}}}{tag}', {k.replace('_', '-'): str(v) for k, v in attrs.items()})


def intersects(a, b, box):
    """Liang-Barsky segment/rectangle test, including the boundary."""
    x, y = a
    dx, dy = b[0]-x, b[1]-y
    lo, hi = 0., 1.
    for p, q in [(-dx, x-box[0]), (dx, box[2]-x), (-dy, y-box[1]), (dy, box[3]-y)]:
        if p == 0:
            if q < 0:
                return False
        else:
            t = q/p
            if p < 0:
                lo = max(lo, t)
            else:
                hi = min(hi, t)
            if lo > hi:
                return False
    return True


def overlap(a, b):
    return not (a[2] < b[0] or b[2] < a[0] or a[3] < b[1] or b[3] < a[1])


def curve_points(shape):
    domain = shape['domain']
    require(isinstance(domain, list) and len(domain) == 2, 'Expected curve domain')
    a, b = map(number, domain)
    require(a < b, 'Curve domain must increase')
    critical = []
    if shape['function'] == 'polynomial':
        values = shape['coefficients']
        require(isinstance(values, list) and 1 <= len(values) <= 4, 'Polynomial degree must be <= 3')
        c = list(map(number, values)) + [0.]*(4-len(values))
        def fn(x):
            return ((c[3]*x+c[2])*x+c[1])*x+c[0]
        if c[3]:
            disc = (2*c[2])**2-12*c[3]*c[1]
            if disc >= 0:
                critical = [(-2*c[2]+s*math.sqrt(disc))/(6*c[3]) for s in (-1, 1)]
        elif c[2]:
            critical = [-c[1]/(2*c[2])]
    elif shape['function'] == 'abs_cos':
        require(b-a <= 4*math.pi, 'Absolute cosine domain exceeds supported span')
        def fn(x):
            return abs(math.cos(x))
        critical = [k*math.pi/2 for k in range(math.floor(2*a/math.pi), math.ceil(2*b/math.pi)+1)]
    else:
        raise ValueError('Unsupported curve function; author must supply a reviewed figure')
    xs = sorted({a, b, *(a+(b-a)*i/160 for i in range(1, 160)), *(x for x in critical if a < x < b)})
    return [(x, fn(x)) for x in xs]


def generate(spec):
    require(isinstance(spec, dict) and set(spec) <= {'bounds', 'axes', 'shapes', 'labels'}, 'Invalid diagram specification')
    bounds = spec['bounds']
    require(isinstance(bounds, list) and len(bounds) == 4, 'Expected bounds [xmin,xmax,ymin,ymax]')
    xmin, xmax, ymin, ymax = map(number, bounds)
    require(xmax-xmin >= 1e-6 and ymax-ymin >= 1e-6, 'Invalid bounds')
    scale = min((WIDTH-2*PAD)/(xmax-xmin), (HEIGHT-2*PAD)/(ymax-ymin))
    left, top = (WIDTH-scale*(xmax-xmin))/2, (HEIGHT-scale*(ymax-ymin))/2
    def project(p):
        x, y = p
        require(math.isfinite(x) and math.isfinite(y) and xmin-1e-9 <= x <= xmax+1e-9 and ymin-1e-9 <= y <= ymax+1e-9,
                f'Geometry outside bounds: {p}')
        return left+scale*(x-xmin), top+scale*(ymax-y)
    root = ET.Element(f'{{{NS}}}svg', {'viewBox': f'0 0 {WIDTH} {HEIGHT}', 'role': 'img'})
    node(root, 'title').text = 'Mathematical coordinate diagram'
    segments = []
    def line(a, b, color=INK, width=1.7):
        segments.append((a, b))
        node(root, 'line', x1=fmt(a[0]), y1=fmt(a[1]), x2=fmt(b[0]), y2=fmt(b[1]), stroke=color, stroke_width=width)
    def path(points, closed=False, fill='none', color=CURVE):
        segments.extend(zip(points, points[1:]))
        if closed:
            segments.append((points[-1], points[0]))
        node(root, 'polygon' if closed else 'polyline', points=' '.join(f'{fmt(x)},{fmt(y)}' for x,y in points),
             fill=fill, stroke=color, stroke_width=2, stroke_linejoin='round')
    require(type(spec.get('axes', True)) is bool, 'Invalid axes flag')
    if spec.get('axes', True):
        if ymin <= 0 <= ymax:
            line(project((xmin, 0)), project((xmax, 0)), width=1)
        if xmin <= 0 <= xmax:
            line(project((0, ymin)), project((0, ymax)), width=1)
    shapes = spec['shapes']
    require(isinstance(shapes, list) and 1 <= len(shapes) <= 24, 'Expected 1–24 shapes')
    for shape in shapes:
        kind = shape['kind']
        if kind == 'segment':
            a, b = project(point(shape['a'])), project(point(shape['b']))
            require(a != b, 'Zero-length segment')
            line(a, b)
        elif kind == 'triangle':
            raw = shape['points']
            require(isinstance(raw, list) and len(raw) == 3, 'Triangle needs three points')
            a, b, c = map(point, raw)
            cross = (b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0])
            require(abs(cross)*scale*scale > 0.1, 'Degenerate triangle')
            path(list(map(project, (a,b,c))), closed=True)
        elif kind == 'circle':
            x, y = point(shape['center'])
            r = number(shape['radius'])
            require(r > 0 and r*scale >= 1, 'Circle radius too small')
            for p in [(x-r,y),(x+r,y),(x,y-r),(x,y+r)]:
                project(p)
            cx, cy = project((x,y))
            node(root, 'circle', cx=fmt(cx), cy=fmt(cy), r=fmt(r*scale), fill='none', stroke=CURVE, stroke_width=2)
            ps = [project((x+r*math.cos(2*math.pi*i/160), y+r*math.sin(2*math.pi*i/160))) for i in range(161)]
            segments.extend(zip(ps,ps[1:]))
        elif kind == 'curve':
            raw = curve_points(shape)
            ps = list(map(project, raw))
            if 'baseline' in shape:
                baseline = number(shape['baseline'])
                ys = [y-baseline for _,y in raw]
                require(min(ys) >= -1e-9 or max(ys) <= 1e-9, 'Split a shaded region at baseline crossings')
                path([project((raw[0][0],baseline)),*ps,project((raw[-1][0],baseline))], closed=True, fill=FILL, color='none')
            path(ps)
        else:
            raise ValueError(f'Unsupported shape: {kind}')
    labels = spec.get('labels', [])
    require(isinstance(labels, list) and len(labels) <= 20, 'Too many labels')
    anchors = [project(point(label['at'])) for label in labels]
    require(len(set(anchors)) == len(anchors), 'Duplicate label anchor')
    occupied = [(x-4,y-4,x+4,y+4) for x,y in anchors]
    for label, (x,y) in zip(labels, anchors):
        text = label['text']
        require(isinstance(text,str) and 1 <= len(text) <= 20 and text.isprintable() and text.strip(), 'Invalid label')
        # Conservative approximate text boxes; actual font/browser review remains required.
        w, h = 12*len(text)+4, 19
        candidates = [(8,-h-6),(-w-8,-h-6),(8,6),(-w-8,6),(-w/2,-h-8),(-w/2,8),(8,-h/2),(-w-8,-h/2)]
        chosen = None
        for dx,dy in candidates:
            rect = (x+dx,y+dy,x+dx+w,y+dy+h)
            if rect[0] < 3 or rect[1] < 3 or rect[2] > WIDTH-3 or rect[3] > HEIGHT-3:
                continue
            if any(overlap(rect,other) for other in occupied) or any(intersects(a,b,rect) for a,b in segments):
                continue
            chosen = rect
            break
        require(chosen is not None, f'No collision-free estimated label position: {text}')
        occupied.append(chosen)
        node(root,'circle',cx=fmt(x),cy=fmt(y),r=2.7,fill=INK)
        node(root,'text',x=fmt(chosen[0]+2),y=fmt(chosen[1]+14),fill=INK,font_size=13,font_family='sans-serif').text = text
    return ET.tostring(root,encoding='unicode')+'\n'


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('spec', type=Path)
    parser.add_argument('output', type=Path)
    args = parser.parse_args()
    svg = generate(json.loads(args.spec.read_text(encoding='utf-8')))
    require(args.output.suffix == '.svg', 'Output must be an SVG')
    with args.output.open('x',encoding='utf-8') as handle:
        handle.write(svg)
    print('DAEDALUS draft created; source fidelity, mathematical and mobile visual review required.')


if __name__ == '__main__':
    main()
