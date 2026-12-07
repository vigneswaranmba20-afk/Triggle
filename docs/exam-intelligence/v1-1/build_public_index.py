#!/usr/bin/env python3
"""Project the reviewed evidence into the public Grade 10 index.

With --sources, verify the publisher PDF digests and question locations again.
The source directory must contain the official combined PDFs named YEAR.pdf.
"""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import re
import subprocess

ROOT = Path(__file__).resolve().parents[3]
HERE = Path(__file__).resolve().parent
PUBLIC = ROOT / "site/exam-papers"
CANONICAL = HERE.parent / "v0-6/canonical-exam-dataset-g10-v0-6.json"

# Reviewed examination PDF page locations, including the page containing both
# alternatives for each of Q43 and Q44. These are combined DGE PDF page numbers.
PRACTICE = HERE.parent / "g10-practice"
PAGE_GROUPS = {
    2022: (82, [5, 10, 14, 18, 22, 28, 33, 38, 42, 44]),
    2023: (18, [4, 7, 12, 17, 20, 26, 29, 33, 38, 42, 44]),
    2024: (18, [5, 9, 13, 18, 23, 29, 34, 39, 43, 44]),
    2025: (84, [5, 10, 14, 19, 23, 28, 32, 38, 42, 44]),
    2026: (78, [4, 7, 11, 14, 21, 28, 33, 39, 43, 44]),
}


def official_pages(baselines, sources):
    for year, (start, ends) in PAGE_GROUPS.items():
        path = sources / f"{year}.pdf"
        assert sha256(path.read_bytes()).hexdigest() == baselines[year]["officialSource"]["sha256"]
        pdf = subprocess.run(
            ["pdftotext", "-layout", "-f", str(start), "-l", str(start + len(ends) - 1), path, "-"],
            check=True, capture_output=True, text=True,
        ).stdout
        assert all(re.search(rf"Question No\. {number} is compulsory\.", pdf, re.I)
                   for number in (28, 42)), year
        for page, first, last in zip(pdf.split("\f"), [0, *ends], ends):
            observed = [int(q) for q in re.findall(r"^\s*(\d{1,2})\.\s", page, re.M)]
            assert observed == list(range(first + 1, last + 1)), (year, first, observed)
            for q in (43, 44):
                if first < q <= last:
                    block = re.split(rf"^\s*{q}\.\s", page, flags=re.M)[1]
                    assert re.search(r"\(a\)", block) and re.search(r"\(b\)", block)


def question_metadata(records, papers, review):
    seen = set()
    for entry in records:
        year = entry["examination_year"]
        question = int(entry["base_question_number"])
        number = entry["question_number"]
        exam_id = entry["exam_question_id"]
        start, ends = PAGE_GROUPS[year]
        page = start + next(i for i, last in enumerate(ends) if question <= last)
        marks = 1 if question <= 14 else 2 if question <= 28 else 5 if question <= 42 else 8
        assert (page, marks) == (entry["source_pdf_page"], entry["marks"]), exam_id
        assert papers[year]["subject"]["code"] == entry["paper_code"], exam_id
        assert exam_id not in seen and entry["chapter"] in range(1, 9), exam_id
        assert re.fullmatch(r"(?:[1-9]|[1-3][0-9]|4[0-2]|4[34]\([ab]\))", number), number
        seen.add(exam_id)
        result = {
            "id": exam_id, "year": year, "number": number, "marks": marks,
            "chapter": entry["chapter"], "pdfPage": page,
        }
        mapping = review.get(exam_id)
        if mapping:
            assert mapping["kind"] in {"exact", "partial", "pattern"}
            if mapping["kind"] != "pattern":
                assert mapping["id"] in entry["referenced_triggle_ids"], exam_id
            result["relationship"] = {k: v for k, v in mapping.items() if k != "evidence"}
        yield result
    assert len(seen) == 138 and set(review) <= seen


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sources", type=Path)
    parser.add_argument("--check", action="store_true")
    args = parser.parse_args()
    canonical = json.loads(CANONICAL.read_text(encoding="utf-8"))["records"]
    manifest_papers = json.loads((PUBLIC / "manifest.json").read_text())["papers"]
    papers = {p["year"]: p for p in manifest_papers if not p["id"].endswith("-supp-maths")}
    review = json.loads((HERE / "reviewed-content.json").read_text(encoding="utf-8"))
    if args.sources:
        official_pages(papers, args.sources)
    questions = list(question_metadata(canonical, papers, review["relationships"]))
    assert Counter(q["year"] for q in questions) == {y: 46 for y in (2024, 2025, 2026)}
    assert len({item["id"] for item in review["practice"]}) == len(review["practice"])
    for item in review["practice"]:
        assert set(item["references"]) <= {q["id"] for q in questions}
        assert item["isVerbatim"] is False and item["aiVerified"] is True
        assert item["humanApproved"] is False and item["publication"] == "original-practice"
    matched = {key for key, row in review["relationships"].items() if row["kind"] != "pattern"}
    standalone = review["standaloneSolutionEvidence"]
    assert set(review["solutions"]) == matched | standalone.keys()
    source_pages = {question["id"]: question["pdfPage"] for question in questions}
    assert all(source_pages[eid] == entry["officialPdfPage"] for eid, entry in standalone.items())
    older = json.loads((PRACTICE / "2022-23/inventory.json").read_text())["questions"]
    for row in older:
        year, number = row["year"], int(re.match(r"\d+", row["number"])[0])
        start, ends = PAGE_GROUPS[year]
        assert row["pdfPage"] == start + next(i for i, last in enumerate(ends) if number <= last)
        assert row["printedPage"] == row["pdfPage"] - papers[year]["pageRange"]["start"] + 1
        questions.append({k: row[k] for k in ("id", "year", "number", "marks", "chapter", "pdfPage")})
    older_by_id = {row["id"]: row for row in older}
    for row in questions:
        old = older_by_id.get(row["id"], {})
        figure = old.get("figureRequired")
        if row["year"] >= 2024:
            if row["id"] == "tn-g10-2025-q20":
                figure = "question"
            elif row["number"].startswith(("43(", "44(")) or row["number"] == "34" or (
                    row["number"] == "30" and row["year"] in (2024, 2025)):
                figure = "solution"
        if figure:
            row["requiredFigure"] = figure
        if old.get("sourceTableRequired") or row["id"] == "tn-g10-2025-q26":
            row["requiredTable"] = "question"
    supp_papers = {p["id"]: p for p in manifest_papers if p["id"].endswith("-supp-maths")}
    for inv_path in sorted(PRACTICE.glob("*-supp/inventory.json")):
        for row in json.loads(inv_path.read_text(encoding="utf-8"))["questions"]:
            paper = supp_papers[row["paperId"]]
            assert paper["pageRange"]["start"] <= row["pdfPage"] <= paper["pageRange"]["end"], row["id"]
            item = {k: row[k] for k in ("id", "paperId", "year", "number", "marks", "chapter", "pdfPage")}
            if row.get("requiredFigure"):
                item["requiredFigure"] = row["requiredFigure"]
            questions.append(item)
    by_id = {row["id"]: row for row in questions}
    for path in sorted(PRACTICE.glob("*/relationships.json")):
        for eid, match in json.loads(path.read_text()).items():
            assert match["kind"] == "exact" and "relationship" not in by_id[eid]
            assert all(match["evidence"][k] > 0 for k in ("englishPdfPage", "tamilPdfPage"))
            by_id[eid]["relationship"] = {k: v for k, v in match.items() if k != "evidence"}
    expected = [str(i) for i in range(1, 43)] + ["43(a)", "43(b)", "44(a)", "44(b)"]
    indexed_papers = [paper for paper in manifest_papers if not paper.get("pdfOnly")]
    for paper in indexed_papers:
        pid = paper["id"]
        assert {r["number"] for r in questions if (r.get("paperId") or papers[r["year"]]["id"]) == pid} == set(expected), pid
    assert len(by_id) == len(questions) == 46 * len(indexed_papers)
    difficulty = json.loads((PRACTICE / "difficulty.json").read_text(encoding="utf-8"))
    assert set(difficulty) == set(by_id)
    for row in questions:
        rating = difficulty[row["id"]]
        assert rating["level"] in {"easy", "moderate", "challenging"} and rating["rationale"].strip()
        expected_paper_id = row.get("paperId") or papers[row["year"]]["id"]
        assert rating["source"] == {"paperId": expected_paper_id, "pdfPage": row["pdfPage"]}
        row["difficulty"] = rating["level"]
        number = int(re.match(r"\d+", row["number"])[0])
        row["requirement"] = ("choose_one_alternative" if number > 42 else "compulsory"
                              if number <= 14 or number in (28, 42) else "optional_within_part")
    prompts = json.loads((PRACTICE / "v2-prompts.json").read_text())
    for batch in sorted(PRACTICE.glob("*/records.json")):
        for eid, content in json.loads(batch.read_text()).items():
            row = by_id[eid]
            assert eid not in prompts, f"duplicate {eid} in {batch}"
            evidence = content["evidence"]
            assert evidence["officialPdfPage"] == row["pdfPage"], eid
            assert set(evidence["pageImageReviewed"]) == {"en", "ta"}, eid
            assert evidence["independentOutcome"], eid
            prompts[eid] = content["question"]
            review["solutions"][eid] = content["solution"]
    contract = json.loads(subprocess.run(
        ["node", PRACTICE / "reader-contract.cjs"], check=True, text=True, capture_output=True,
        input=json.dumps(dict(rows=questions, prompts=prompts, solutions=review["solutions"])),
    ).stdout)
    assert set(contract["available"]) == set(prompts) == set(review["solutions"]), (
        "Incomplete publishable entries", sorted(set(prompts) - set(contract["available"])))
    for eid, hint in contract["hints"].items():
        prompts[eid].setdefault("hint", hint)

    output = {
        "version": "1.1",
        "chapters": [{"id": i, **chapter} for i, chapter in enumerate(review["chapters"], 1)],
        "questions": questions,
        "practice": review["practice"],
        "solutions": review["solutions"],
    }
    payloads = {"intelligence.json": output, "questions.json": prompts}

    def pack(group, practice):
        ids = {q["id"] for q in group}
        return {"index": {"version": output["version"], "chapters": output["chapters"],
                          "questions": group, "practice": practice,
                          "solutions": {eid: output["solutions"][eid] for eid in sorted(ids) if eid in output["solutions"]}},
                "prompts": {eid: prompts[eid] for eid in sorted(ids) if eid in prompts}}

    overview = []
    for chapter in output["chapters"]:
        num = chapter["id"]
        group = [q for q in questions if q["chapter"] == num]
        ids = {q["id"] for q in group}
        overview.append(dict(chapter, total=len(ids), worked=len(ids.intersection(contract["available"]))))
        payloads[f"chapters/{num}.json"] = pack(group, [r for r in review["practice"] if r["references"][0] in ids])
    questions_by_paper = {}
    for row in questions:
        paper_id = row["paperId"] if "paperId" in row else papers[row["year"]]["id"]
        questions_by_paper.setdefault(paper_id, []).append(row)
    paper_counts = {}
    for paper in sorted(manifest_papers, key=lambda row: row["year"]):
        paper_id = paper["id"]
        key = (paper_id.removeprefix("tn-dge-g10-").removesuffix("-maths")
               if paper_id.endswith("-supp-maths") else paper["year"])
        if paper.get("pdfOnly"):
            payloads[f"papers/{key}.json"] = {**pack([], []), "pdfOnly": True}
            paper_counts[key] = {"total": 0, "worked": 0, "pdfOnly": True}
            continue
        group = questions_by_paper[paper_id]
        payloads[f"papers/{key}.json"] = pack(group, [])
        paper_counts[key] = {"total": len(group), "worked": sum(q["id"] in contract["available"] for q in group)}
    payloads["chapters/overview.json"] = dict(chapters=overview, papers=paper_counts)
    for name, data in payloads.items():
        rendered = json.dumps(data, ensure_ascii=False, indent=2) + "\n"
        if name.startswith(("chapters/", "papers/")):
            rendered = json.dumps(data, ensure_ascii=False, separators=(",", ":")) + "\n"
        dest = PUBLIC / name
        if args.check:
            assert dest.read_text(encoding="utf-8") == rendered, f"Stale {name}"
        else:
            dest.parent.mkdir(parents=True, exist_ok=True)
            dest.write_text(rendered, encoding="utf-8")
    print(f"PASS: {len(questions)} source records, {len(prompts)} bilingual worked questions, "
          f"{len(review['practice'])} separately authored practice records")


if __name__ == "__main__":
    main()
