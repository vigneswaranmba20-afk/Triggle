"""ATHENA: independent exact checks for a bounded univariate polynomial subset."""
import argparse
import ast
from fractions import Fraction as F
import json
from pathlib import Path
import time

MAX_DEGREE = 12
MAX_BITS = 512


class ReviewRequired(ValueError):
    """Unsupported or over-budget input; never interpreted as a proof."""


def normalize(values):
    values = list(values)
    while len(values) > 1 and values[-1] == 0:
        values.pop()
    if len(values) > MAX_DEGREE + 1 or any(max(v.numerator.bit_length(), v.denominator.bit_length()) > MAX_BITS for v in values):
        raise ReviewRequired('Polynomial complexity exceeds supported bounds')
    return tuple(values)


def add(a, b):
    return normalize((a[i] if i < len(a) else F(0)) + (b[i] if i < len(b) else F(0)) for i in range(max(len(a), len(b))))


def neg(a):
    return normalize(-v for v in a)


def mul(a, b):
    if len(a) + len(b) - 2 > MAX_DEGREE:
        raise ReviewRequired('Degree exceeds supported bounds')
    result = [F(0)] * (len(a) + len(b) - 1)
    for i, x in enumerate(a):
        for j, y in enumerate(b):
            result[i+j] += x*y
    return normalize(result)


def polynomial(text):
    if not isinstance(text, str) or not 0 < len(text) <= 512:
        raise ReviewRequired('Expected a bounded expression string')
    try:
        tree = ast.parse(text.strip(), mode='eval')
    except (SyntaxError, ValueError, RecursionError) as exc:
        raise ReviewRequired('Unsupported expression syntax') from exc
    if sum(1 for _ in ast.walk(tree)) > 96:
        raise ReviewRequired('Expression too complex')

    def visit(n):
        if isinstance(n, ast.Constant) and type(n.value) is int and abs(n.value) <= 10**12:
            return (F(n.value),)
        if isinstance(n, ast.Name) and n.id == 'x':
            return (F(0), F(1))
        if isinstance(n, ast.UnaryOp) and isinstance(n.op, (ast.UAdd, ast.USub)):
            a = visit(n.operand)
            return neg(a) if isinstance(n.op, ast.USub) else a
        if isinstance(n, ast.BinOp):
            a, b = visit(n.left), visit(n.right)
            if isinstance(n.op, ast.Add):
                return add(a, b)
            if isinstance(n.op, ast.Sub):
                return add(a, neg(b))
            if isinstance(n.op, ast.Mult):
                return mul(a, b)
            if isinstance(n.op, ast.Div) and len(b) == 1 and b[0]:
                return normalize(v/b[0] for v in a)
            if isinstance(n.op, ast.Pow) and len(b) == 1 and b[0].denominator == 1 and 0 <= b[0] <= MAX_DEGREE:
                result = (F(1),)
                for _ in range(int(b[0])):
                    result = mul(result, a)
                return result
        raise ReviewRequired('Unsupported expression; only rational polynomials in x are accepted')

    return visit(tree.body)


def scalar(text):
    p = polynomial(text)
    if len(p) != 1:
        raise ReviewRequired('Expected a rational constant')
    return p[0]


def derivative(p):
    return normalize([p[i]*i for i in range(1, len(p))] or [F(0)])


def evaluate(p, x):
    total = F(0)
    for v in reversed(p):
        total = total*x+v
        if max(total.numerator.bit_length(), total.denominator.bit_length()) > MAX_BITS:
            raise ReviewRequired('Evaluation exceeds supported bounds')
    return total


def integral(p, lo, hi):
    if len(p) > MAX_DEGREE:
        raise ReviewRequired('Integral degree exceeds supported bounds')
    primitive = normalize([F(0)] + [v/F(i+1) for i,v in enumerate(p)])
    return evaluate(primitive, hi) - evaluate(primitive, lo)


FIELDS = {'identity': {'lhs','rhs'}, 'derivative': {'expression','expected'},
          'antiderivative': {'integrand','primitive'},
          'definite_integral': {'integrand','lower','upper','expected'},
          'value': {'expression','at','expected'}, 'roots': {'expression','roots'}}


def verify(claim):
    kind = claim.get('kind') if isinstance(claim, dict) else None
    if not isinstance(kind, str) or kind not in FIELDS:
        raise ReviewRequired('Unsupported claim kind')
    if set(claim) != FIELDS[kind] | {'kind','id'}:
        raise ReviewRequired('Unexpected or missing claim fields')
    if kind == 'identity':
        return polynomial(claim['lhs']) == polynomial(claim['rhs'])
    if kind == 'derivative':
        return derivative(polynomial(claim['expression'])) == polynomial(claim['expected'])
    if kind == 'antiderivative':
        return derivative(polynomial(claim['primitive'])) == polynomial(claim['integrand'])
    if kind == 'definite_integral':
        return integral(polynomial(claim['integrand']), scalar(claim['lower']), scalar(claim['upper'])) == scalar(claim['expected'])
    if kind == 'value':
        return evaluate(polynomial(claim['expression']), scalar(claim['at'])) == scalar(claim['expected'])
    p = polynomial(claim['expression'])
    if len(p) == 1:
        raise ReviewRequired('Constant equation requires separate solution-set review')
    roots = claim['roots']
    if not isinstance(roots, list) or len(roots) > MAX_DEGREE:
        raise ReviewRequired('Expected a bounded list of roots with multiplicities')
    product = (p[-1],)
    for root in roots:
        product = mul(product, (-scalar(root), F(1)))
    return product == p


def audit(claims):
    if not isinstance(claims, list) or not 1 <= len(claims) <= 1000:
        raise ValueError('Expected 1–1000 claims')
    ids = [c.get('id') if isinstance(c, dict) else None for c in claims]
    if any(not isinstance(i, str) or not i.strip() or len(i)>150 for i in ids) or len(set(ids)) != len(ids):
        raise ValueError('Claim IDs must be unique nonempty strings')
    start = time.monotonic()
    results = []
    for claim in claims:
        try:
            status = 'verified' if verify(claim) else 'failed'
            results.append({'id': claim['id'], 'status': status})
        except ReviewRequired as exc:
            results.append({'id': claim['id'], 'status': 'review_required', 'reason': str(exc)})
    counts = {s: sum(r['status']==s for r in results) for s in ('verified','failed','review_required')}
    return {'authority':'structured_claims_only_not_release_approval', 'counts':counts,
            'results':results, 'seconds':round(time.monotonic()-start,6)}


def unique(pairs):
    result = {}
    for k,v in pairs:
        if k in result:
            raise ValueError('Duplicate JSON key: '+k)
        result[k]=v
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('claims', type=Path)
    args = parser.parse_args()
    if args.claims.stat().st_size > 2_000_000:
        parser.error('Claim document too large')
    report = audit(json.loads(args.claims.read_text(encoding='utf-8'), object_pairs_hook=unique))
    print(json.dumps(report, indent=2))
    return 1 if report['counts']['failed'] or report['counts']['review_required'] else 0


if __name__ == '__main__':
    raise SystemExit(main())
