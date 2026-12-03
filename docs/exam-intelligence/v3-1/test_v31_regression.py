"""Independent V3.1 regression tests for Tamil validation, mathematical QA, DiagramGuard,
source exceptions, and per-record publication clearance safeguards."""
import json
import re
import sys
import tempfile
import xml.etree.ElementTree as ET
from pathlib import Path

import sympy as sp

ROOT = Path(__file__).resolve().parents[3]
V3 = ROOT / "docs/exam-intelligence/v3"
V31 = ROOT / "docs/exam-intelligence/v3-1"
PUBLIC = ROOT / "site/exam-papers/g12"
sys.path.insert(0, str(V3))

from build_catalogue import FIGURES, approved_statement, record_fingerprint, build as build_catalogue  # noqa: E402


def test_question_reproduction_guard():
    """A solution fingerprint alone cannot authorize the statement."""
    prompt = {"en": "Find the missing number in {{0}}.", "ta": "{{0}} இல் விடுபட்ட எண்ணைக் காண்க.",
              "notation": [{"latex": "1+2=x", "fallback": "1 + 2 = x"}], "taskIds": ["fixture"]}
    work = {"question": prompt}
    record = {"id": "fixture", "pdfPages": [1], "answerChoices": [], "taskIds": ["fixture"]}
    paper = {"id": "paper-fixture", "officialSource": {"sha256": "fixture-source-hash"}}
    approval = {"publicationBasis": "test fixture", "evidenceReference": "test fixture",
                "paperId": paper["id"], "sourceSha256": paper["officialSource"]["sha256"],
                "pdfPages": [1], "visualComparison": ["en", "ta"],
                "questionFingerprint": record_fingerprint(prompt)}
    assert approved_statement(work, record, paper, None) is None
    assert approved_statement(work, record, paper, approval) == prompt
    for change in ({"questionFingerprint": "changed"}, {"visualComparison": ["en"]}, {"pdfPages": [2]}):
        try:
            approved_statement(work, record, paper, approval | change)
        except ValueError:
            continue
        raise AssertionError(f"Unverified question reproduction passed: {change}")


def test_clearance_safeguard():
    """Tampered fingerprints or held records must NEVER leak into public packs."""
    ledger = json.loads((V31 / "PUBLICATION_CLEARANCE_LEDGER.json").read_text(encoding="utf-8"))
    tampered_id = "tn-dge-g12-2026-mar-maths-q01"
    held_id = "tn-dge-g12-2026-mar-maths-q02"
    ledger["records"][tampered_id]["contentFingerprint"] = "0" * 64
    ledger["records"][held_id]["releaseStatus"] = "held"
    ledger["records"][held_id]["publicationEligibility"] = "blocked"
    with tempfile.TemporaryDirectory(prefix="triggle-v31-guard-") as tmp:
        tmp_path = Path(tmp)
        cl_file = tmp_path / "clearance.json"
        out_dir = tmp_path / "g12"
        cl_file.write_text(json.dumps(ledger, ensure_ascii=False), encoding="utf-8")
        papers, chapters = build_catalogue(out_dir, preview=False, check=False, clearance_path=cl_file)
        assert sum(p["worked"] for p in papers) == 268
        assert sum(c["worked"] for c in chapters) == 268
        pack26 = json.loads((out_dir / "2026-mar.json").read_text(encoding="utf-8"))
        assert tampered_id not in pack26["index"]["solutions"]
        assert tampered_id not in pack26["prompts"]
        assert held_id not in pack26["index"]["solutions"]
        assert held_id not in pack26["prompts"]
        by_id = {q["id"]: q for q in pack26["index"]["questions"]}
        assert by_id[tampered_id]["answerStatus"] == "editorial_hold"
        assert by_id[held_id]["answerStatus"] == "editorial_hold"
        assert by_id["tn-dge-g12-2026-mar-maths-q03"]["answerStatus"] == "published_ai_validated"


def test_tamil_and_semantic_regressions():
    m26 = json.loads((V3 / "MARCH_2026_WORKING.json").read_text(encoding="utf-8"))["records"]
    ear = json.loads((V3 / "EARLIER_PAPERS_WORKING.json").read_text(encoding="utf-8"))["records"]
    working = {**m26, **ear}
    assert len(working) == 270

    banned_tamil = [
        "மூலவகைக்கெழு", "அளவெண்", "தொகையம்", "சமனிலை", "சமனிலி",
        "முன்னுரை", "வட்டமிட்ட", "குடியிருப்பு எண்ணிக்கை", "ஆதரவு இடைவெளி",
        "மற்ற முழுவே", "மறைகிறது", "மெய்ம்மை", "முன்னோடி", "இரண்டாமதைக்", "மூன்றாமதைக்",
    ]
    animate_re = re.compile(r"(?:கிறார்கள்|கின்றனர்|ள்ளார்கள்|ள்ளனர்|ஆனார்கள்|ஆயினர்)\b")
    opt_en_re = re.compile(r"Option\s*\(([a-d])\)", re.I)
    opt_ta_re = re.compile(r"விடை\s*\(([அஆஇஈ])\)")
    opt_map = {"a": "அ", "b": "ஆ", "c": "இ", "d": "ஈ"}
    text_macro_re = re.compile(r"\\(?:text|mathrm|rm)\s*\{?[A-Za-z0-9 ()\[\],.:-]+\}?")

    for qid, rec in sorted(working.items()):
        for obj in [rec["hint"], rec["answer"], *rec["steps"]]:
            ta = obj["ta"]
            for bad in banned_tamil:
                assert bad not in ta, f"Banned Tamil term '{bad}' found in {qid}: {ta}"
            assert not animate_re.search(ta), f"Animate agreement defect in {qid}: {ta}"
            math_str = obj.get("math", "")
            if math_str:
                for hit in text_macro_re.findall(math_str):
                    if not re.fullmatch(r"\\(?:text|mathrm)\{(?:\([ivx]+\)\s*|m|s|cm|mm|km|yr|m/min|Bin|min|max)\}", hit):
                        if hit not in (r"\mathrm{m", r"\mathrm m"):
                            raise AssertionError(f"English text macro '{hit}' in shared LaTeX for {qid}: {math_str}")
        # Verify 2025-q39 factorial terminology fix
        if qid == "tn-dge-g12-2025-mar-maths-q39":
            assert "தொடர் பெருக்கல்" in rec["steps"][1]["ta"] or "தொடர் பெருக்கலால்" in rec["steps"][1]["ta"]
        # Verify 2024-q42-a directional fix ('above'/'மேலே', not 'below'/'கீழே')
        if qid == "tn-dge-g12-2024-mar-maths-q42-a":
            assert "above" in rec["answer"]["en"] and "below" not in rec["answer"]["en"]
            assert "மேலே" in rec["answer"]["ta"] and "கீழே" not in rec["answer"]["ta"]
        # Verify MCQ option parity
        m_en = opt_en_re.search(rec["answer"]["en"])
        m_ta = opt_ta_re.search(rec["answer"]["ta"])
        assert bool(m_en) == bool(m_ta), qid
        if m_en and m_ta:
            assert opt_map[m_en.group(1).lower()] == m_ta.group(1), qid


def test_independent_math_and_diagrams():
    x, y, t, a, b, h = sp.symbols("x y t a b h", real=True)
    matrix = sp.Matrix([[2, 3, 3], [1, -2, 1], [3, -1, -2]])
    cofactors = sp.Matrix([[5, 5, 5], [3, -13, 11], [9, 1, -7]])
    assert matrix * cofactors.T == 40 * sp.eye(3)
    assert matrix * sp.Matrix([1, 2, -1]) == sp.Matrix([5, -4, 3])
    assert sp.simplify((1 + t) * (1 + (1 - t) / (1 + t))) == 2
    midpoint = sp.tan(sp.pi / 8) + 1
    assert sp.simplify(midpoint - sp.sqrt(2)) == 0
    axis = sp.Matrix([3, -1, 1])
    plane_normal = sp.Matrix([1, 2, -3])
    normal = axis.cross(plane_normal)
    assert normal == sp.Matrix([1, 10, 7])
    assert normal.dot(sp.Matrix([1, -2, 4])) == 9
    assert normal.dot(axis) == normal.dot(plane_normal) == 0
    assert normal.dot(sp.Matrix([-7, -3, 0])) == -37
    assert sp.integrate(sp.sqrt(1 - x**2) - (1 - x), (x, 0, 1)) == sp.pi / 4 - sp.Rational(1, 2)
    assert sp.cos(3 * sp.pi / 2) == 0 and sp.sin(3 * sp.pi / 2) == -1
    assert 4 * (5**3 - 3**3) == 7**2 * 8
    # 2023-mar-q43-b: boundary points x=1 or y=1 satisfy identity with sin >= 0
    for xv, yv in [(1, sp.Rational(1, 2)), (0, 1), (-1, 1)]:
        th3 = sp.pi - sp.acos(xv) - sp.acos(yv)
        zv = sp.cos(th3)
        assert sp.simplify(xv**2 + yv**2 + zv**2 + 2 * xv * yv * zv - 1) == 0
    # 2023-mar-q31: vertex (-1, -2), point (3, 6) => k = 8/16 = 1/2 => (x+1)^2 = 2(y+2)
    assert sp.Rational(6 - (-2), (3 - (-1)) ** 2) == sp.Rational(1, 2)
    # 2025-mar-q27: exterior branch derivative positive on both y > 1 and y < -1
    d_pos = sp.diff(sp.acosh(y), y)
    d_neg = sp.diff(-sp.acosh(-y), y)
    for v in (2, 3, sp.Rational(5, 4)):
        assert sp.simplify(d_pos.subs(y, v) - 1 / sp.sqrt(v**2 - 1)) == 0
        assert sp.simplify(d_neg.subs(y, -v) - 1 / sp.sqrt((-v) ** 2 - 1)) == 0
    # 2026-mar-q27: f_y sign on y > 0 vs y < 0
    fy = sp.diff(sp.acos(x / y), y)
    assert fy.subs({x: 1, y: 2}) == 1 / (2 * sp.sqrt(3))
    assert fy.subs({x: 1, y: -2}) == 1 / (2 * sp.sqrt(3))
    # 2024-mar-q31: counterexample x = -2
    assert sp.simplify(sp.acot(1 / sp.sqrt(4 - 1)) - sp.pi / 3) == 0
    assert sp.simplify(sp.asec(-2) - 2 * sp.pi / 3) == 0
    # 2022-may-q47-a: atan derivative vs tan derivative
    assert sp.diff(sp.atan(y), y) == 1 / (1 + y**2)
    assert sp.diff(sp.tan(y), y) != 1 / (1 + y**2)
    # 2026-mar-q45-b: both ±e*sqrt(3) satisfy x^2 = y^2(1 + 2 ln y) at y = e
    for sx in (1, -1):
        assert sp.simplify((sx * sp.E * sp.sqrt(3)) ** 2 - sp.E**2 * (1 + 2 * sp.log(sp.E))) == 0
    # Diagram 5: ellipse-quadrant.svg -> 4 * b * int_0^a sqrt(1 - x^2/a^2) dx = pi*a*b
    ap, bp = sp.symbols("ap bp", positive=True)
    assert sp.integrate(4 * bp * sp.sqrt(1 - x**2 / ap**2), (x, 0, ap)) == sp.pi * ap * bp
    # Diagram 6: parabola-latus-rectum.svg -> int_-2^2 (1 - y^2/4) dy = 8/3
    assert sp.integrate(1 - y**2 / 4, (y, -2, 2)) == sp.Rational(8, 3)
    # Diagram 7: cone-cylinder.svg -> max V(h) = pi a^2 h (1 - h/b)^2 at h = b/3 gives 4/9 V_cone
    V = sp.pi * ap**2 * h * (1 - h / bp) ** 2
    crit = [r for r in sp.solve(sp.diff(V, h), h) if r != bp]
    assert crit == [bp / 3]
    assert sp.simplify(V.subs(h, bp / 3) / (sp.pi * ap**2 * bp / 3)) == sp.Rational(4, 9)

    # Validate all 7 published SVGs are well-formed XML with accessible titles
    svg_files = sorted({fname for fname, _, _ in FIGURES.values()})
    assert len(svg_files) == 7
    for fname in svg_files:
        path = PUBLIC / fname
        assert path.is_file(), f"Missing published SVG figure: {path}"
        tree = ET.fromstring(path.read_text(encoding="utf-8"))
        assert tree.attrib.get("role") == "img", fname
        assert tree.attrib.get("viewBox"), fname
        title = tree.find("{http://www.w3.org/2000/svg}title")
        assert title is not None and title.text.strip(), fname


def test_public_release_compliance():
    manifest = json.loads((PUBLIC / "manifest.json").read_text(encoding="utf-8"))
    assert manifest["draftPreview"] is False
    assert sum(p["worked"] for p in manifest["papers"]) == 270
    assert sum(c["worked"] for c in manifest["chapters"]) == 270
    # Zero PDF files in public g12 directory
    assert not list(PUBLIC.glob("*.pdf"))
    # Verify transparent AI vs human review distinction in public packs
    pack26 = json.loads((PUBLIC / "2026-mar.json").read_text(encoding="utf-8"))
    for qid, sol in pack26["index"]["solutions"].items():
        assert sol["reviewBasis"] == "ai_validated_human_review_pending", qid
        if sol["conditional"]:
            assert sol["autoGradable"] is False, qid
    # Verify clearance ledger never claims human teacher certification
    ledger = json.loads((V31 / "PUBLICATION_CLEARANCE_LEDGER.json").read_text(encoding="utf-8"))
    assert ledger["totals"]["humanEditorialReviewed"] == 0
    assert all(r["humanEditorialReviewed"] is False for r in ledger["records"].values())


if __name__ == "__main__":
    test_clearance_safeguard()
    test_question_reproduction_guard()
    test_tamil_and_semantic_regressions()
    test_independent_math_and_diagrams()
    test_public_release_compliance()
    print("PASS V3.1 independent regression suite (clearance guard, Tamil/semantic, SymPy math, 7 SVGs, release compliance)")
