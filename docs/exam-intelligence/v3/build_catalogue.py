"""Build Grade 12 locator packs and a local-only March 2026 reviewer preview."""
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


def figure():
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

    sketch_id = "tn-dge-g12-2026-mar-maths-q43-b"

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
                if id == sketch_id:
                    solution["figure"] = {"path": "./g12/logarithm.svg", "description": {
                        "en": "The logarithm rises from just right of x = −1 through (0, 0) and (e − 1, 1), flattening toward the right.",
                        "ta": "மடக்கை வளைவரை x = −1-க்கு வலப்புறத்தில் தொடங்கி (0, 0), (e − 1, 1) வழியாக ஏறுகிறது. வலப்புறம் செல்லச் செல்ல சாய்வு குறைகிறது."}}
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
        (output / "logarithm.svg").write_text(figure(), encoding="utf-8")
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
