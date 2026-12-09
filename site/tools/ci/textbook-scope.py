"""Static proof of presentation-only edits in literal Grade 12 worked-example modules.

Never imports or evaluates the candidate source. Any ambiguity is rejected.
This is a deliberately small TeX equivalence language, not a CAS.
"""
import ast
import copy
import io
import json
import re
import sys
import tokenize

MAX_BYTES = 2 * 1024 * 1024
MAX_CHANGED = 80
# Only commands with known mathematical meanings and no text-mode, macro,
# HTML, color, environment, or expansion semantics qualify for normalization.
COMMANDS = frozenset(r"""
\frac \dfrac \tfrac \sqrt \vec \hat \widehat \overrightarrow
\bar \overline \mathbb \mathbf \mathrm \mathcal
\alpha \beta \gamma \delta \theta \phi \pi \lambda \mu \rho \sigma \omega
\sin \cos \tan \cot \sec \csc \log \ln \exp \lim \infty
\pm \mp \times \cdot \div \le \leq \ge \geq \ne \neq \approx \equiv
\in \notin \subset \subseteq \cup \cap \to \rightarrow \implies
\partial \sum \int \iint \prod \nabla \Delta \Omega
\left \right \langle \rangle \lvert \rvert \mid \vert
\quad \qquad \, \; \: \! \% \{ \}
""".split())
TOKENS = re.compile(r"\\[A-Za-z]+|\\[^\w\s]|[A-Za-z0-9{}()[\]+\-*/=.,:;!?|^_<>]")
RELATIONS = {"=", r"\le", r"\leq", r"\ge", r"\geq", r"\ne", r"\neq", r"\approx"}
LAYOUT = {r"\dfrac": r"\frac", r"\tfrac": r"\frac", r"\qquad": r"\quad"}
UNARY = {r"\vec", r"\hat", r"\widehat", r"\overrightarrow", r"\bar",
         r"\overline", r"\mathbb", r"\mathbf", r"\mathrm", r"\mathcal"}
BINARY = {r"\frac"}


def require(ok, reason):
    if not ok:
        raise ValueError(reason)


def dump(node):
    return ast.dump(node, include_attributes=False)


def literal(node, kind):
    require(isinstance(node, ast.Constant) and type(node.value) is kind, "nonliteral record")
    return node.value


def tokens(text):
    require(0 < len(text) <= 12000 and text.isascii(), "unsupported TeX")
    result = []
    i = 0
    while i < len(text):
        if text[i] in " \t\r\n":
            i += 1
            continue
        m = TOKENS.match(text, i)
        require(m is not None, "unrecognized TeX token")
        t = m.group()
        require(not t.startswith("\\") or t in COMMANDS, "unrecognized TeX command")
        result.append(LAYOUT.get(t, t))
        i = m.end()
    require(bool(result), "empty math")
    return result


def normalize(text):
    ts = tokens(text)
    # Canonicalize only the mandatory arguments of known math macros:
    # e.g. \vec r and \vec{r}, \dfrac23 and \frac{2}{3}.
    # All other grouping, operators, signs and digits remain literal.
    def arg(i):
        require(i < len(ts), "missing macro argument")
        if ts[i] == "{":
            depth = 1
            j = i + 1
            while j < len(ts) and depth:
                depth += (ts[j] == "{") - (ts[j] == "}")
                j += 1
            require(depth == 0 and j > i + 2, "unbalanced or empty argument")
            return ["{", *walk(i + 1, j - 1), "}"], j
        require(re.fullmatch(r"[A-Za-z0-9]", ts[i]) is not None, "unsupported short argument")
        return ["{", ts[i], "}"], i + 1

    def walk(start, end):
        out = []
        i = start
        while i < end:
            t = ts[i]
            i += 1
            out.append(t)
            if t in UNARY or t in BINARY:
                for _ in range(2 if t in BINARY else 1):
                    a, i = arg(i)
                    require(i <= end, "macro argument crosses group boundary")
                    out.extend(a)
        return out
    return tuple(walk(0, len(ts)))


def split_display(text):
    # Split only explicit top-level comma+quad separators between equations.
    # Parentheses, brackets, braces, and \left/\right are tracked. Never split
    # a tuple, matrix, conditional, text-mode command, or ambiguous expression.
    ts = normalize(text)
    require(not any(t in {"|", r"\vert", r"\mid", r"\lvert", r"\rvert",
                         r"\langle", r"\rangle", r"\{", r"\}"} for t in ts),
            "ambiguous display delimiters")
    stack = []
    scalable = 0
    start = 0
    parts = []
    for i, t in enumerate(ts):
        if t == r"\left":
            scalable += 1
        elif t == r"\right":
            scalable -= 1
            require(scalable >= 0, "unbalanced scalable delimiters")
        elif t in ("{", "(", "["):
            stack.append(t)
        elif t in ("}", ")", "]"):
            require(stack and stack.pop() == {"}": "{", ")": "(", "]": "["}[t], "unbalanced delimiters")
        if not stack and not scalable and t == "," and i + 1 < len(ts) and ts[i + 1] == r"\quad":
            parts.append(ts[start:i])
            start = i + 2
    require(not stack and not scalable, "unbalanced delimiters")
    parts.append(ts[start:])
    if len(parts) > 1:
        require(all(p and any(t in RELATIONS for t in p) for p in parts), "ambiguous display split")
    return parts


def same_math(old, new):
    if old == new:
        return True
    # Preserve display order. Only normalize changed displays; unknown commands
    # in unchanged displays are harmless but never normalized.
    if len(old) == len(new):
        try:
            if all(a == b or normalize(a) == normalize(b) for a, b in zip(old, new)):
                return True
        except ValueError:
            pass
    try:
        # A changed display count must correspond exactly to explicit equation
        # separators. No merging or rearranging unrelated math expressions.
        if len(new) <= len(old):
            return False
        old_parts = [p for t in old for p in split_display(t)]
        return old_parts == [normalize(t) for t in new]
    except ValueError:
        return False


def block(old, new):
    if dump(old) == dump(new):
        return
    for node in (old, new):
        require(isinstance(node, ast.Call) and isinstance(node.func, ast.Name)
                and node.func.id == "b" and not node.keywords and len(node.args) >= 2,
                "unsupported block")
    a, b = ([literal(arg, str) for arg in n.args] for n in (old, new))
    require(a[:2] == b[:2], "bilingual prose or inline math changed")
    require(same_math(a[2:], b[2:]), "mathematical equivalence not proven")


def record(old, new):
    if dump(old) == dump(new):
        return False
    require(dump(old.args[1]) == dump(new.args[1]), "original question changed")
    require([dump(k) for k in old.keywords] == [dump(k) for k in new.keywords],
            "figure, provenance or metadata changed")
    for a, b in zip(old.args[2:4], new.args[2:4]):
        require(isinstance(a, ast.List) and isinstance(b, ast.List)
                and len(a.elts) == len(b.elts), "solution structure changed")
        for x, y in zip(a.elts, b.elts):
            block(x, y)
    block(old.args[4], new.args[4])
    return True


def module(text):
    require(isinstance(text, str) and len(text.encode("utf-8")) <= MAX_BYTES,
            "unsupported source size")
    enc, _ = tokenize.detect_encoding(io.BytesIO(text.encode("utf-8")).readline)
    require(enc == "utf-8", "noncanonical source encoding")
    tree = ast.parse(text, type_comments=True)
    skeleton = copy.deepcopy(tree)
    funcs = [n for n in skeleton.body if isinstance(n, ast.FunctionDef) and n.name == "records"]
    require(len(funcs) == 1, "ambiguous records function")
    f = funcs[0]
    require(len(f.body) == 1 and isinstance(f.body[0], ast.Return)
            and isinstance(f.body[0].value, ast.List), "nonliteral records function")
    calls = f.body[0].value.elts
    f.body[0].value = ast.List(elts=[], ctx=ast.Load())
    result = {}
    for c in calls:
        require(isinstance(c, ast.Call) and isinstance(c.func, ast.Name)
                and c.func.id == "ex" and len(c.args) == 5
                and not any(isinstance(x, ast.Starred) for x in c.args)
                and all(k.arg is not None for k in c.keywords), "nonliteral example record")
        n = literal(c.args[0], int)
        require(1 <= n <= 500 and n not in result, "invalid or duplicate example ID")
        result[n] = c
    require(bool(result), "empty record registry")
    return dump(skeleton), result


def proof(chapter, before, after):
    require(type(chapter) is int and 5 <= chapter <= 12, "unaudited chapter")
    old_skeleton, old = module(before)
    new_skeleton, new = module(after)
    require(old_skeleton == new_skeleton, "code, helpers, or inventory changed")
    require(list(old) == list(new), "record identity or order changed")
    ids = [f"g12-ch{chapter}-example-{chapter}.{n}" for n in old if record(old[n], new[n])]
    require(0 < len(ids) <= MAX_CHANGED, "empty or oversized formatting change")
    return sorted(ids)


if __name__ == "__main__":
    try:
        request = json.load(sys.stdin)
        print(json.dumps(proof(request["chapter"], request["before"], request["after"])))
    except (ValueError, SyntaxError, UnicodeError, KeyError, TypeError, RecursionError, OverflowError):
        # An unsupported change is not a test failure; the planner uses FORTRESS.
        print("[]")
