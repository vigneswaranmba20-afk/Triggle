"""Build Grade 12 locator packs and a local-only reviewer preview."""
import argparse
import json
import math
from pathlib import Path

from build_inventory import HERE, ROOT

PUBLIC = ROOT / "site/exam-papers/g12"
BADGES = ("numbers", "algebra", "relations", "trigonometry", "coordinates", "geometry",
          "trigonometry", "algebra", "mensuration", "relations", "probability", "sets")


def read(file):
    return json.loads(file.read_text(encoding="utf-8"))


def write(file, data, check):
    content = json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n"
    if check:
        if file.read_text(encoding="utf-8") != content:
            raise ValueError(f"Stale projection: {file}")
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
<text x="119" y="109">(0, 0)</text><text x="215" y="67">(e − 1, 1)</text>
<text x="13" y="161">x = −1</text><text x="271" y="46">y = ln(1 + x)</text>
</g></svg>
'''


def bounded_area_figure():
    def coordinate(x, y):
        return f"{52+62*x:.2f},{170-59*y:.2f}"

    samples = [j/20 for j in range(-31,43)]
    parabola = " ".join(coordinate(y*y,y) for y in samples)
    inside = " ".join(coordinate(y*y,y) for y in samples if -1 <= y <= 2)
    lower = coordinate(1,-1)
    upper = coordinate(4,2)
    line = f"{coordinate(0.45,-1.55)} {coordinate(4.12,2.12)}"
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


FIGURES = {
    "tn-dge-g12-2026-mar-maths-q43-b": (
        "logarithm.svg", logarithm_figure, {
            "en": "The logarithm rises from just right of x = −1 through (0, 0) and (e − 1, 1), flattening toward the right.",
            "ta": "மடக்கை வளைவரை x = −1-க்கு வலப்புறத்தில் தொடங்கி (0, 0), (e − 1, 1) வழியாக ஏறுகிறது. வலப்புறம் செல்லச் செல்ல சாய்வு குறைகிறது.",
        }),
    "tn-dge-g12-2025-mar-maths-q42-b": (
        "bounded-area.svg", bounded_area_figure, {
            "en": "The shaded region has x = y² on the left and x = y + 2 on the right, between (1, −1) and (4, 2).",
            "ta": "நிறமிட்ட அரங்கத்தின் இட எல்லை x = y², வல எல்லை x = y + 2. சந்திப்புகள் (1, −1), (4, 2).",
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
}


def build(output, preview=False, check=False):
    source = read(HERE / "EXAM_SOURCE_INVENTORY.json")
    manifest = read(ROOT / "development/g12/exam-papers/manifest.json")
    working = read(HERE / "MARCH_2026_WORKING.json")["records"]
    working.update(read(HERE / "EARLIER_PAPERS_WORKING.json")["records"])
    primary_chapters = read(HERE / "CHAPTER_INDEX.json")["papers"]
    curriculum_source = (ROOT / "site/data/curriculum.js").read_text(encoding="utf-8")
    curriculum = json.JSONDecoder().raw_decode(curriculum_source.split(
        "window.TRIGGLE_CURRICULUM =", 1)[1].lstrip())[0]
    syllabus = next(item["chapters"] for item in curriculum["grades"] if item["grade"] == 12)
    chapters = [{"id": i, **chapter["title"], "icon": icon}
                for i, (chapter, icon) in enumerate(zip(syllabus, BADGES, strict=True), 1)]
    matches = read(HERE / "VERIFIED_TEXTBOOK_MAPPINGS.json")["questions"]
    questions = []
    for paper in source["papers"]:
        numbers = primary_chapters.get(str(paper["year"]))
        if numbers and len(numbers) != len(paper["records"]):
            raise ValueError(f"Chapter index length differs for {paper['id']}")
        for i, record in enumerate(paper["records"]):
            key = record["id"]
            ch = numbers[i] if numbers else int(working[key]["chapterId"].removeprefix("g12-ch"))
            if ch not in range(1, 13):
                raise ValueError(f"Invalid chapter for {key}")
            row = {"id": key, "number": str(record["printedNumber"]) + (record["alternative"] or "").upper(),
                   "year": paper["year"], "chapter": ch, "pdfPage": record["pdfPages"][0],
                   "pdfPages": record["pdfPages"], "marks": record["marks"], "taskCount": len(record["taskIds"]),
                   "requirement": record["requirement"],
                   "answerStatus": "editorial_hold" if key in working else "not_authored"}
            if key in working and working[key]["chapterId"] != f"g12-ch{ch}":
                raise ValueError(f"Draft chapter differs for {key}")
            if key in matches:
                assert matches[key]["mappings"][0]["chapterId"] == f"g12-ch{ch}"
                row["textbook"] = matches[key]["mappings"][0]["textbookQuestionId"]
                row["exercise"] = matches[key]["mappings"][0]["exerciseId"]
            questions.append(row)

    def count(rows):
        return {"total": len(rows), "tasks": sum(row["taskCount"] for row in rows),
                "worked": sum(preview and row["id"] in working for row in rows)}

    def formula(math, fallback):
        return {"latex": math, "fallback": fallback}

    def pack(rows):
        prompts, solutions = {}, {}
        if preview:
            for row in rows:
                id = row["id"]
                if id not in working:
                    continue
                work = working[id]
                prompts[id] = {"hint": work["hint"]}
                steps = [{"text": {"en": step["en"], "ta": step["ta"]},
                          **({"math": formula(step["math"], step["en"])} if step.get("math") else {})}
                         for step in work["steps"]]
                answer = work["answer"]
                solution = {"steps": steps,
                            "answer": {**formula(answer["math"], answer["en"]),
                                       "en": answer["en"], "ta": answer["ta"]},
                            "conditional": bool(work.get("sourceException"))}
                if id in FIGURES:
                    filename, _, description = FIGURES[id]
                    solution["figure"] = {"path": f"./g12/{filename}", "description": description}
                solutions[id] = solution
        return {"index": {"questions": rows, "chapters": chapters, "practice": [], "solutions": solutions},
                "prompts": prompts}

    projected = []
    for paper in manifest["papers"]:
        rows = [q for q in questions if q["year"] == paper["year"]]
        public_fields = ("id", "grade", "year", "session", "examination", "language", "pageRange",
                         "officialSource", "verification", "marks", "durationMinutes", "durationLabel")
        projected.append({**{key: paper[key] for key in public_fields}, **count(rows)})
    for chapter in chapters:
        rows = [q for q in questions if q["chapter"] == chapter["id"]]
        chapter.update(count(rows))
    for item in projected:
        session = item["id"].removeprefix("tn-dge-g12-").removesuffix("-maths")
        write(output / f"{session}.json", pack([q for q in questions if q["year"] == item["year"]]), check)
    for chapter in chapters:
        write(output / f"ch{chapter['id']}.json", pack([q for q in questions if q["chapter"] == chapter["id"]]), check)
    write(output / "manifest.json", {"papers": projected, "chapters": chapters, "draftPreview": preview}, check)
    if preview:
        for filename, render_figure, _ in FIGURES.values():
            (output / filename).write_text(render_figure(), encoding="utf-8")
    return projected, chapters


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    parser.add_argument("--preview-output", type=Path,
                        help="Write reviewer-only bilingual drafts into a staged site outside this checkout")
    args = parser.parse_args()
    if args.preview_output and (args.preview_output.resolve().is_relative_to(ROOT) or args.check):
        parser.error("Use a separate directory for reviewer drafts. --check validates public files only.")
    papers, chapters = build(args.preview_output or PUBLIC, bool(args.preview_output), args.check)
    print(f"PASS {len(papers)} paper packs and {len(chapters)} chapter packs")


if __name__ == "__main__":
    main()
