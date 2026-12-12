"""Build Grade 12 public packs from clearance-verified records and a local-only reviewer preview."""
import argparse
import hashlib
import json
import math
from pathlib import Path

from build_inventory import HERE, ROOT

PUBLIC = ROOT / "site/exam-papers/g12"
CLEARANCE_FILE = ROOT / "docs/exam-intelligence/v3-1/PUBLICATION_CLEARANCE_LEDGER.json"
BADGES = ("numbers", "algebra", "relations", "trigonometry", "coordinates", "geometry",
          "trigonometry", "algebra", "mensuration", "relations", "probability", "sets")


def read(file):
    return json.loads(file.read_text(encoding="utf-8"))


def record_fingerprint(record):
    return hashlib.sha256(
        json.dumps(record, ensure_ascii=False, sort_keys=True).encode("utf-8")
    ).hexdigest()


def is_record_cleared(qid, work, clearance_records):
    entry = clearance_records.get(qid)
    if not entry:
        return False
    return (
        entry.get("canonicalQuestionId") == qid
        and entry.get("englishValidationStatus") == "verified"
        and entry.get("tamilValidationStatus") == "verified"
        and entry.get("mathematicalVerificationStatus") == "verified"
        and entry.get("diagramVerificationStatus") in ("not_required", "verified_original_figure")
        and entry.get("sourceExceptionStatus") != "genuine_unresolved_mathematical_issue"
        and entry.get("publicationEligibility") == "eligible"
        and entry.get("releaseStatus") == "published"
        and entry.get("contentFingerprint") == record_fingerprint(work)
    )


def write(file, data, check):
    content = json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n"
    if check:
        if file.read_text(encoding="utf-8") != content:
            raise ValueError(f"Stale projection: {file}")
    else:
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(content, encoding="utf-8")


def write_text(file, content, check):
    if check:
        if not file.exists() or file.read_text(encoding="utf-8") != content:
            raise ValueError(f"Stale figure asset: {file}")
    else:
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_text(content, encoding="utf-8")


def logarithm_figure():
    # Coordinates follow y=ln(1+x). Keep the asymptote distinct from the y-axis.
    points = " ".join(f"{110+56*x:.2f},{88-35*math.log1p(x):.2f}"
                      for x in (-1+math.exp(-3+4.75*i/64) for i in range(65)))
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 210" role="img">
<title>Graph of the natural logarithm of 1 + x</title>
<rect width="400" height="210" rx="10" fill="#fff"/>
<path d="M26 88H380m-6-4 6 4-6 4M110 193V18m-4 6 4-6 4 6" fill="none" stroke="#53647c" stroke-width="1.4"/>
<path d="M54 20V194" fill="none" stroke="#a95031" stroke-dasharray="5 4" stroke-width="1.5"/>
<polyline points="{points}" fill="none" stroke="#145b98" stroke-width="3"/>
<circle cx="110" cy="88" r="3.8" fill="#145b98"/>
<circle cx="{110+56*(math.e-1):.2f}" cy="53" r="3.8" fill="#145b98"/>
<g fill="#213249" font-family="system-ui, sans-serif" font-size="14">
<text x="370" y="109">x</text><text x="120" y="23">y</text>
<text x="119" y="109">(0, 0)</text><text x="215" y="69">(e − 1, 1)</text>
<text x="13" y="161">x = −1</text><text x="252" y="24">y = ln(1 + x)</text>
</g></svg>
'''


def bounded_area_figure():
    def coordinate(x, y):
        return f"{52+62*x:.2f},{170-59*y:.2f}"

    samples = [j/20 for j in range(-31, 43)]
    parabola = " ".join(coordinate(y*y, y) for y in samples)
    inside = " ".join(coordinate(y*y, y) for y in samples if -1 <= y <= 2)
    lower = coordinate(1, -1)
    upper = coordinate(4, 2)
    line = f"{coordinate(0.45, -1.55)} {coordinate(4.12, 2.12)}"
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 290" role="img">
<title>Area between x = y² and x = y + 2</title>
<rect width="380" height="290" rx="10" fill="#fff"/>
<polygon points="{inside} {upper} {lower}" fill="#e8dff7"/>
<path d="M24 170H350m-5-4 5 4-5 4M52 273V26m-4 5 4-5 4 5" fill="none" stroke="#53647c" stroke-width="1.4"/>
<polyline points="{parabola}" fill="none" stroke="#145b98" stroke-width="3"/>
<polyline points="{line}" fill="none" stroke="#955022" stroke-width="2.6"/>
<circle cx="114" cy="229" r="4" fill="#213249"/>
<circle cx="300" cy="52" r="4" fill="#213249"/>
<g fill="#213249" font-family="system-ui, sans-serif" font-size="15">
<text x="355" y="175">x</text><text x="60" y="26">y</text>
<text x="189" y="49">x = y²</text><text x="16" y="269">x = y + 2</text>
<text x="124" y="244">(1, −1)</text><text x="310" y="52">(4, 2)</text>
</g></svg>
'''


def line_area_figure():
    # The vertical scale puts the three line heights at -3/2, 0 and 9/2.
    return '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 235" role="img">
<title>Two triangular areas between a line and the x-axis</title>
<rect width="380" height="235" rx="10" fill="#fff"/>
<polygon points="50,162 50,198 118,162" fill="#eddef0"/>
<polygon points="118,162 322,54 322,162" fill="#e0eef7"/>
<path d="M23 162H356m-6-4 6 4-6 4M254 213V22m-4 6 4-6 4 6" fill="none" stroke="#53647c" stroke-width="1.4"/>
<path d="M50 162V198M322 54V162" fill="none" stroke="#53647c" stroke-dasharray="4 3" stroke-width="1.4"/>
<path d="M50 198L322 54" fill="none" stroke="#145b98" stroke-width="3"/>
<g fill="#213249" font-family="system-ui, sans-serif" font-size="15">
<text x="352" y="183">x</text><text x="263" y="23">y</text>
<text x="40" y="148">−3</text><text x="109" y="188">−2</text><text x="318" y="182">1</text>
<text x="34" y="219">(−3, −3/2)</text><text x="280" y="40">(1, 9/2)</text>
<text x="65" y="180">3/4</text><text x="269" y="131">27/4</text>
</g></svg>
'''


def elliptic_segment_figure():
    # The scaled ellipse is a unit circle. Its chord joins (1,0) and (0,1).
    return '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 263" role="img">
<title>Minor segment of a unit circle cut by a chord</title>
<rect width="380" height="263" rx="10" fill="#fff"/>
<path d="M175 40A90 90 0 0 1 265 130L175 40Z" fill="#e0eef7"/>
<path d="M53 130H301m-6-4 6 4-6 4M175 235V19m-4 6 4-6 4 6" fill="none" stroke="#53647c" stroke-width="1.4"/>
<circle cx="175" cy="130" r="90" fill="none" stroke="#145b98" stroke-width="2.8"/>
<path d="M175 40L265 130" fill="none" stroke="#955022" stroke-width="2.5"/>
<g fill="#213249" font-family="system-ui, sans-serif" font-size="15">
<text x="311" y="135">u</text><text x="184" y="25">v</text>
<text x="115" y="42">(0, 1)</text><text x="270" y="151">(1, 0)</text>
<text x="238" y="55">u + v = 1</text><text x="183" y="151">O</text>
</g></svg>
'''


def ellipse_quadrant_figure():
    # Ellipse centred at (190, 125) with semi-axes rx=126 (a) and ry=76 (b); first quadrant shaded.
    return '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 245" role="img">
<title>Ellipse with first quadrant shaded for area integration</title>
<rect width="380" height="245" rx="10" fill="#fff"/>
<path d="M190 125H316A126 76 0 0 0 190 49Z" fill="#e0eef7"/>
<path d="M30 125H354m-6-4 6 4-6 4M190 226V20m-4 6 4-6 4 6" fill="none" stroke="#53647c" stroke-width="1.4"/>
<ellipse cx="190" cy="125" rx="126" ry="76" fill="none" stroke="#145b98" stroke-width="2.8"/>
<circle cx="316" cy="125" r="3.8" fill="#145b98"/>
<circle cx="190" cy="49" r="3.8" fill="#145b98"/>
<g fill="#213249" font-family="system-ui, sans-serif" font-size="14">
<text x="358" y="130">x</text><text x="198" y="26">y</text>
<text x="174" y="143">O</text><text x="318" y="144">(a, 0)</text><text x="198" y="44">(0, b)</text>
<text x="225" y="96">A = 4 × Q₁</text>
</g></svg>
'''


def parabola_latus_rectum_figure():
    # Parabola y^2 = 4x (x = y^2/4) and latus rectum x = 1; origin at (84, 125), sx=160, sy=40.
    def coord(x, y):
        return f"{84+160*x:.2f},{125-40*y:.2f}"

    samples = [j/20 for j in range(-48, 49)]
    curve = " ".join(coord(y*y/4, y) for y in samples)
    inside = " ".join(coord(y*y/4, y) for y in samples if -2 <= y <= 2)
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 250" role="img">
<title>Area bounded by the parabola y² = 4x and its latus rectum x = 1</title>
<rect width="380" height="250" rx="10" fill="#fff"/>
<polygon points="{inside} {coord(1, 2)} {coord(1, -2)}" fill="#e8dff7"/>
<path d="M36 125H350m-6-4 6 4-6 4M84 234V18m-4 6 4-6 4 6" fill="none" stroke="#53647c" stroke-width="1.4"/>
<polyline points="{curve}" fill="none" stroke="#145b98" stroke-width="3"/>
<path d="M244 26V224" fill="none" stroke="#955022" stroke-width="2.4" stroke-dasharray="6 4"/>
<circle cx="244" cy="125" r="3.8" fill="#955022"/>
<circle cx="244" cy="45" r="3.8" fill="#213249"/>
<circle cx="244" cy="205" r="3.8" fill="#213249"/>
<g fill="#213249" font-family="system-ui, sans-serif" font-size="14">
<text x="354" y="130">x</text><text x="93" y="24">y</text>
<text x="66" y="143">O</text><text x="252" y="143">F(1, 0)</text>
<text x="252" y="48">(1, 2)</text><text x="252" y="210">(1, −2)</text>
<text x="252" y="88">x = 1</text><text x="148" y="34">y² = 4x</text>
</g></svg>
'''


def cone_cylinder_figure():
    # Axial cross-section of right circular cone (radius a, height b) with inscribed cylinder (radius R, height h).
    # Apex (190, 28), base y=214, base left (74, 214), base right (306, 214) -> a=116, b=186.
    # Cylinder at h = b/3 -> y = 214 - 62 = 152, R = (2/3)*116 = 77.33 -> x from 112.67 to 267.33.
    return '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 250" role="img">
<title>Axial cross-section of a cylinder inscribed in a right circular cone</title>
<rect width="380" height="250" rx="10" fill="#fff"/>
<rect x="112.67" y="152" width="154.66" height="62" fill="#e0eef7" stroke="#955022" stroke-width="2.4"/>
<polygon points="190,28 74,214 306,214" fill="none" stroke="#145b98" stroke-width="2.8"/>
<path d="M190 28V214" fill="none" stroke="#53647c" stroke-dasharray="5 4" stroke-width="1.5"/>
<g fill="#213249" font-family="system-ui, sans-serif" font-size="14">
<text x="197" y="100">b − h</text><text x="197" y="188">h</text>
<text x="225" y="146">R</text><text x="244" y="232">a</text>
<text x="275" y="188">R / a = (b − h) / b</text>
</g></svg>
'''


FIGURES = {
    "tn-dge-g12-2026-mar-maths-q43-b": (
        "logarithm.svg", logarithm_figure, {
            "en": "The logarithm rises from just right of x = −1 through (0, 0) and (e − 1, 1), flattening toward the right.",
            "ta": "மடக்கை வளைவரை x = −1-க்கு வலப்புறத்தில் தொடங்கி (0, 0), (e − 1, 1) வழியாக ஏறுகிறது. வலப்புறம் செல்லச் செல்ல சாய்வு குறைகிறது.",
        }),
    "tn-dge-g12-2025-mar-maths-q42-b": (
        "bounded-area.svg", bounded_area_figure, {
            "en": "The shaded region has x = y² on the left and x = y + 2 on the right, between (1, −1) and (4, 2).",
            "ta": "நிறமிட்ட அரங்கத்தின் இட எல்லை x = y², வல எல்லை x = y + 2. சந்திப்புப் புள்ளிகள் (1, −1), (4, 2).",
        }),
    "tn-dge-g12-2022-may-maths-q46-b": (
        "line-area.svg", line_area_figure, {
            "en": "The line crosses the x-axis at −2. The left triangle is below the axis and has area 3/4. The right triangle is above the axis and has area 27/4.",
            "ta": "கோடு x-அச்சை −2 இல் வெட்டுகிறது. அச்சுக்குக் கீழே உள்ள இடது முக்கோணத்தின் பரப்பு 3/4. அச்சுக்கு மேலே உள்ள வலது முக்கோணத்தின் பரப்பு 27/4.",
        }),
    "tn-dge-g12-2023-mar-maths-q47-b": (
        "elliptic-segment.svg", elliptic_segment_figure, {
            "en": "After scaling to a unit circle, the chord joins (0, 1) and (1, 0). The shaded minor segment lies between that chord and the quarter-circle arc.",
            "ta": "அலகு வட்டமாக அளவுமாற்றிய பின் நாண் (0, 1), (1, 0) ஆகியவற்றை இணைக்கிறது. நிறமிட்ட சிறு துண்டு நாணுக்கும் கால் வட்ட வில்லுக்கும் இடையே உள்ளது.",
        }),
    "tn-dge-g12-2024-mar-maths-q46-a": (
        "ellipse-quadrant.svg", ellipse_quadrant_figure, {
            "en": "An ellipse centred at the origin with horizontal semiaxis a and vertical semiaxis b has its first quadrant shaded; total area is four times this quadrant.",
            "ta": "ஆதியை மையமாகக் கொண்ட நீள்வட்டத்தின் கிடைமட்ட அரையச்சு a, செங்குத்து அரையச்சு b. முதல் காற்பகுதி நிறமிடப்பட்டுள்ளது; முழுப் பரப்பு அதன் நான்கு மடங்கு.",
        }),
    "tn-dge-g12-2024-mar-maths-q01": (
        "parabola-latus-rectum.svg", parabola_latus_rectum_figure, {
            "en": "The shaded region lies between the parabola y² = 4x on the left and its latus rectum x = 1 on the right, meeting at (1, 2) and (1, −2).",
            "ta": "நிறமிட்ட அரங்கம் இடப்புறம் y² = 4x என்ற பரவளையத்திற்கும் வலப்புறம் x = 1 என்ற செவ்வகலத்திற்கும் இடையே (1, 2) மற்றும் (1, −2) புள்ளிகளுக்குள் உள்ளது.",
        }),
    "tn-dge-g12-2023-mar-maths-q11": (
        "parabola-latus-rectum.svg", parabola_latus_rectum_figure, {
            "en": "The shaded region lies between the parabola y² = 4x on the left and its latus rectum x = 1 on the right, meeting at (1, 2) and (1, −2).",
            "ta": "நிறமிட்ட அரங்கம் இடப்புறம் y² = 4x என்ற பரவளையத்திற்கும் வலப்புறம் x = 1 என்ற செவ்வகலத்திற்கும் இடையே (1, 2) மற்றும் (1, −2) புள்ளிகளுக்குள் உள்ளது.",
        }),
    "tn-dge-g12-2025-mar-maths-q47-a": (
        "cone-cylinder.svg", cone_cylinder_figure, {
            "en": "An axial cross-section of a right circular cone of radius a and height b contains an inscribed cylinder of radius R and height h, giving similar triangles with R/a = (b − h)/b.",
            "ta": "ஆரம் a, உயரம் b உடைய நேர் வட்டக் கூம்பின் அச்சுக் குறுக்குவெட்டில் ஆரம் R, உயரம் h உடைய உள்ளமைந்த உருளை காட்டப்பட்டுள்ளது; ஒத்த முக்கோணங்களால் R/a = (b − h)/b.",
        }),
    "tn-dge-g12-2026-jul-supp-maths-q42-b": (
        "parabolas-area.svg", lambda: '''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 380 265" role="img">
<title>Area bounded between y² = 4x and x² = 4y</title>
<rect width="380" height="265" rx="10" fill="#fff"/>
<path d="M58 224C92 150 154 90 250 48C210 138 148 192 58 224Z" fill="#e0eef7"/>
<path d="M30 224H350m-6-4 6 4-6 4M58 248V18m-4 6 4-6 4 6" fill="none" stroke="#53647c" stroke-width="1.4"/>
<polyline points="''' + " ".join(f"{58+48*x:.1f},{224-44*(2*(x**0.5)):.1f}" for x in (j/20 for j in range(95))) + '''" fill="none" stroke="#145b98" stroke-width="2.8"/>
<polyline points="''' + " ".join(f"{58+48*x:.1f},{224-44*(x*x/4):.1f}" for x in (j/20 for j in range(95))) + '''" fill="none" stroke="#955022" stroke-width="2.8"/>
<circle cx="58" cy="224" r="3.8" fill="#213249"/>
<circle cx="250" cy="48" r="3.8" fill="#213249"/>
<g fill="#213249" font-family="system-ui, sans-serif" font-size="14">
<text x="354" y="229">x</text><text x="66" y="24">y</text>
<text x="34" y="242">(0, 0)</text><text x="258" y="52">(4, 4)</text>
<text x="275" y="102">y² = 4x</text><text x="198" y="196">x² = 4y</text>
</g></svg>
''', {
            "en": "The shaded lens-shaped region lies between y² = 4x above and x² = 4y below from (0, 0) to (4, 4).",
            "ta": "நிறமிட்ட அரங்கம் (0, 0) முதல் (4, 4) வரை மேலே y² = 4x மற்றும் கீழே x² = 4y வளைவரைகளுக்கு இடையே உள்ளது.",
        }),
}


QUESTIONS_DIR = HERE / "questions"


def load_transcribed_questions():
    transcribed = {}
    paper_meta = {}
    if not QUESTIONS_DIR.is_dir():
        return transcribed, paper_meta
    for path in sorted(QUESTIONS_DIR.glob("*.json")):
        bundle = read(path)
        pid = bundle["paperId"]
        paper_meta[pid] = {
            "paperCode": bundle.get("paperCode", ""),
            "series": bundle.get("series", ""),
        }
        for qid, qdata in bundle.get("questions", {}).items():
            if qid in transcribed:
                raise ValueError(f"Duplicate transcribed question ID: {qid}")
            transcribed[qid] = qdata
    return transcribed, paper_meta


def build(output, preview=False, check=False, clearance_path=None):
    source = read(HERE / "EXAM_SOURCE_INVENTORY.json")
    manifest = read(ROOT / "development/g12/exam-papers/manifest.json")
    working = read(HERE / "MARCH_2026_WORKING.json")["records"]
    working.update(read(HERE / "EARLIER_PAPERS_WORKING.json")["records"])
    supp_working = HERE / "SUPPLEMENTARY_PAPERS_WORKING.json"
    if supp_working.exists():
        working.update(read(supp_working)["records"])
    transcribed, paper_meta = load_transcribed_questions()
    primary_chapters = read(HERE / "CHAPTER_INDEX.json")["papers"]
    clearance_file = clearance_path or CLEARANCE_FILE
    clearance_records = read(clearance_file)["records"] if clearance_file.exists() else {}
    curriculum_source = (ROOT / "site/data/curriculum.js").read_text(encoding="utf-8")
    curriculum = json.JSONDecoder().raw_decode(curriculum_source.split(
        "window.TRIGGLE_CURRICULUM =", 1)[1].lstrip())[0]
    syllabus = next(item["chapters"] for item in curriculum["grades"] if item["grade"] == 12)
    chapters = [{"id": i, **chapter["title"], "icon": icon}
                for i, (chapter, icon) in enumerate(zip(syllabus, BADGES, strict=True), 1)]
    matches = read(HERE / "VERIFIED_TEXTBOOK_MAPPINGS.json")["questions"]

    cleared_ids = {
        qid for qid, work in working.items()
        if is_record_cleared(qid, work, clearance_records)
    }

    def included(qid):
        return (qid in working) if preview else (qid in cleared_ids)

    questions = []
    questions_by_paper = {}
    for paper in source["papers"]:
        if paper["id"] in questions_by_paper:
            raise ValueError(f"Duplicate paper in source inventory: {paper['id']}")
        paper_questions = questions_by_paper[paper["id"]] = []
        supplementary = paper["id"].endswith("-supp-maths")
        numbers = primary_chapters.get(paper["id"] if supplementary else str(paper["year"]))
        if numbers and len(numbers) != len(paper["records"]):
            raise ValueError(f"Chapter index length differs for {paper['id']}")
        for i, record in enumerate(paper["records"]):
            key = record["id"]
            ch = numbers[i] if numbers else int(working[key]["chapterId"].removeprefix("g12-ch"))
            if ch not in range(1, 13):
                raise ValueError(f"Invalid chapter for {key}")
            if key in cleared_ids:
                ans_status = "published_conditional" if working[key].get("sourceException") else "published_ai_validated"
            elif key in working:
                ans_status = "editorial_hold"
            else:
                ans_status = "not_authored"
            row = {"id": key, "number": str(record["printedNumber"]) + (record["alternative"] or "").upper(),
                   "year": paper["year"], "chapter": ch, "pdfPage": record["pdfPages"][0],
                   "pdfPages": record["pdfPages"], "marks": record["marks"], "taskCount": len(record["taskIds"]),
                   "requirement": record["requirement"],
                   "answerStatus": ans_status}
            if supplementary:
                if not key.startswith(paper["id"] + "-q"):
                    raise ValueError(f"Wrong supplementary paper for {key}")
                if not preview and key not in cleared_ids:
                    raise ValueError(f"Supplementary answer awaits publication clearance: {key}")
                row["paperId"] = paper["id"]
            qdata = transcribed.get(key)
            if qdata:
                level = qdata["difficulty"]["level"]
                if level not in {"easy", "moderate", "challenging"}:
                    raise ValueError(f"Invalid difficulty {level} for {key}")
                row["difficulty"] = level
            if key in working and working[key]["chapterId"] != f"g12-ch{ch}":
                raise ValueError(f"Draft chapter differs for {key}")
            if key in matches:
                match = matches[key]
                mappings = match["mappings"]
                first = mappings[0]
                relation = first["relation"]
                assert match["verificationStatus"] == "verified" and match["paperId"] == paper["id"]
                assert match["officialSource"]["pdfPage"] == row["pdfPage"] and match["marks"] == row["marks"]
                assert relation in {"exact_textbook_question", "same_question_reordered_options"}
                assert all(m["chapterId"] == f"g12-ch{ch}" and m["exerciseId"] == first["exerciseId"]
                           and m["relation"] == relation and m["verificationStatus"] == "verified"
                           and m["evidenceRef"].strip() for m in mappings)
                row["textbook"] = first["textbookQuestionId"]
                row["exercise"] = first["exerciseId"]
                if relation == "same_question_reordered_options":
                    assert len(mappings) == 1 and row["marks"] == 1
                    row["textbookOptionsReordered"] = True
                if len(mappings) > 1:
                    assert [m["examTaskId"] for m in mappings] == record["taskIds"]
                    row["textbookParts"] = [m["textbookQuestionId"] for m in mappings]
            paper_questions.append(row)
            questions.append(row)
    assert set(matches) <= {row["id"] for row in questions}

    def count(rows):
        return {"total": len(rows), "tasks": sum(row["taskCount"] for row in rows),
                "worked": sum(included(row["id"]) for row in rows)}

    def formula(math_str, fallback):
        return {"latex": math_str, "fallback": fallback}

    emitted_figures = {}

    def pack(rows):
        prompts, solutions = {}, {}
        for row in rows:
            qid = row["id"]
            if not included(qid):
                continue
            work = working[qid]
            clearance = clearance_records.get(qid, {})
            qdata = transcribed.get(qid)
            if qdata:
                prompt = {
                    "en": qdata["en"],
                    "ta": qdata["ta"],
                    "notation": qdata["notation"],
                    "hint": work["hint"],
                }
                if "options" in qdata:
                    prompt["options"] = qdata["options"]
                if "correctOption" in qdata:
                    prompt["correctOption"] = qdata["correctOption"]
                if "table" in qdata:
                    prompt["table"] = qdata["table"]
                if "figure" in qdata:
                    prompt["figure"] = qdata["figure"]
                prompts[qid] = prompt
            else:
                prompts[qid] = {"hint": work["hint"]}
            steps = [{"text": {"en": step["en"], "ta": step["ta"]},
                      **({"math": formula(step["math"], step["en"])} if step.get("math") else {})}
                     for step in work["steps"]]
            answer = work["answer"]
            conditional = bool(work.get("sourceException"))
            solution = {"steps": steps,
                        "answer": {**formula(answer["math"], answer["en"]),
                                   "en": answer["en"], "ta": answer["ta"]},
                        "conditional": conditional,
                        "autoGradable": bool(clearance.get("autoGradable", not conditional)),
                        "reviewBasis": "draft_preview" if preview else "ai_validated_human_review_pending"}
            if qid in FIGURES:
                filename, render_figure, description = FIGURES[qid]
                solution["figure"] = {"path": f"./g12/{filename}", "description": description}
                emitted_figures[filename] = render_figure
            solutions[qid] = solution
        return {"index": {"questions": rows, "chapters": chapters, "practice": [], "solutions": solutions},
                "prompts": prompts}

    projected = []
    for paper in manifest["papers"]:
        public_fields = ("id", "grade", "year", "session", "examination", "language", "pageRange",
                         "officialSource", "mathsOnlyPdf", "verification", "marks", "durationMinutes", "durationLabel")
        answer_key = {"answerKey": paper["answerKey"]} if paper.get("answerKey") else {}
        if paper.get("pdfOnly"):
            projected.append({
                **{key: paper[key] for key in public_fields},
                **answer_key,
                "paperCode": paper["subject"]["code"],
                "pdfOnly": True,
                "total": 0,
                "tasks": 0,
                "worked": 0,
            })
            continue
        rows = questions_by_paper[paper["id"]]
        meta = paper_meta.get(paper["id"], {})
        extra = {k: v for k, v in meta.items() if v}
        projected.append({**{key: paper[key] for key in public_fields}, **answer_key, **extra, **count(rows)})
    for chapter in chapters:
        rows = [q for q in questions if q["chapter"] == chapter["id"]]
        chapter.update(count(rows))
    for item in projected:
        session = item["id"].removeprefix("tn-dge-g12-").removesuffix("-maths")
        if item.get("pdfOnly"):
            write(output / f"{session}.json", {**pack([]), "pdfOnly": True}, check)
        else:
            write(output / f"{session}.json", pack(questions_by_paper[item["id"]]), check)
    for chapter in chapters:
        write(output / f"ch{chapter['id']}.json", pack([q for q in questions if q["chapter"] == chapter["id"]]), check)
    write(output / "manifest.json", {"papers": projected, "chapters": chapters, "draftPreview": preview}, check)
    for filename, render_figure in sorted(emitted_figures.items()):
        write_text(output / filename, render_figure(), check)
    return projected, chapters


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--preview-output", type=Path,
                        help="Write reviewer-only bilingual drafts into a staged site outside this checkout")
    parser.add_argument("--clearance", type=Path, default=None,
                        help="Optional path to a publication clearance ledger JSON")
    args = parser.parse_args()
    if args.preview_output and (args.preview_output.resolve().is_relative_to(ROOT) or args.check):
        parser.error("Use a separate directory for reviewer drafts. --check validates public files only.")
    papers, chapters = build(args.preview_output or PUBLIC, bool(args.preview_output), args.check, args.clearance)
    worked = sum(p["worked"] for p in papers)
    print(f"PASS {len(papers)} paper packs, {len(chapters)} chapter packs, {worked} worked solutions projected")


if __name__ == "__main__":
    main()

