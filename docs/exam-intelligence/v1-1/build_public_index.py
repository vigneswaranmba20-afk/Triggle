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
PAGE_GROUPS = {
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
    papers = {p["year"]: p for p in json.loads((PUBLIC / "manifest.json").read_text())["papers"]}
    review = json.loads((HERE / "reviewed-content.json").read_text(encoding="utf-8"))
    if args.sources:
        official_pages(papers, args.sources)
    questions = list(question_metadata(canonical, papers, review["relationships"]))
    assert Counter(q["year"] for q in questions) == {y: 46 for y in PAGE_GROUPS}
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
    output = {
        "version": "1.1",
        "chapters": [{"id": i, **chapter} for i, chapter in enumerate(review["chapters"], 1)],
        "questions": questions,
        "practice": review["practice"],
        "solutions": review["solutions"],
    }
    rendered = json.dumps(output, ensure_ascii=False, indent=2) + "\n"
    dest = PUBLIC / "intelligence.json"
    if args.check:
        assert dest.read_text(encoding="utf-8") == rendered, "Public projection is stale"
    else:
        dest.write_text(rendered, encoding="utf-8")
    print(f"PASS: {len(questions)} tags, {len(review['relationships'])} reviewed mappings, "
          f"{len(review['solutions'])} bilingual solutions, {len(review['practice'])} original practice records")


if __name__ == "__main__":
    main()
