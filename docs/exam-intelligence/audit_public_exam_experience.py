"""Inventory the student release without counting English and Tamil as separate questions."""
import argparse
from collections import Counter
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
DOCS = Path(__file__).resolve().parent
SITE = ROOT / "site/exam-papers"
MEDIA = ("en", "ta")


def read(path):
    return json.loads(path.read_text(encoding="utf-8"))


def enumerate_papers():
    for paper in read(SITE / "manifest.json")["papers"]:
        pack = read(SITE / f"papers/{paper['year']}.json")
        yield paper, pack
    for paper in read(SITE / "g12/manifest.json")["papers"]:
        slug = paper["id"].removeprefix("tn-dge-g12-").removesuffix("-maths")
        yield paper, read(SITE / f"g12/{slug}.json")


def totals(records):
    return {
        "printedQuestions": len({(r["paperId"], r["printedNumber"]) for r in records}),
        "selectableEntries": len(records),
        "labelledTasks": sum(r["taskCount"] for r in records),
        "questionStatements": {m: sum(r["questionStatement"][m] for r in records) for m in MEDIA},
        "workedSolutions": {m: sum(r["workedSolution"][m] for r in records) for m in MEDIA},
        "conditionalSolutions": sum(r["conditional"] for r in records),
        "estimatedDifficulty": dict(sorted(Counter(r["difficulty"] for r in records if r["difficulty"]).items())),
    }


def collect():
    g10 = {r["id"]: r for r in read(DOCS / "g10-practice/exam-coverage.json")["records"]}
    g12 = {r["id"]: r for p in read(DOCS / "v3/EXAM_SOURCE_INVENTORY.json")["papers"] for r in p["records"]}
    g12_approval = read(DOCS / "v3/QUESTION_PUBLICATION.json")["records"]
    records, chapters, papers = {}, {}, {}
    for paper, pack in enumerate_papers():
        index = pack["index"]
        grade = paper["grade"]
        chapters[grade] = {str(c["id"]): {m: c[m] for m in MEDIA} for c in index["chapters"]}
        for row in index["questions"]:
            qid = row["id"]
            assert qid not in records and row["year"] == paper["year"], qid
            prompt = pack["prompts"].get(qid, {})
            solution = index["solutions"].get(qid, {})
            source = (g10 if grade == 10 else g12)[qid]
            pages = row.get("pdfPages", [row["pdfPage"]])
            assert all(paper["pageRange"]["start"] <= page <= paper["pageRange"]["end"] for page in pages), qid
            assert row["difficulty"] in {"easy", "moderate", "challenging"}, qid
            conditional = bool(solution.get("conditional") or source.get("printedQualification"))
            if grade == 12 and any(prompt.get(m) for m in MEDIA):
                assert qid in g12_approval, qid
            if grade == 12 and conditional:
                assert solution.get("autoGradable") is False, qid
            if solution:
                assert solution.get("answer") and solution.get("steps"), qid
            records[qid] = {
                "grade": grade, "subject": "Mathematics", "paperId": paper["id"],
                "year": paper["year"], "session": paper["session"]["code"],
                "paperCode": paper["subject"]["code"], "series": paper.get("series"),
                "chapter": row["chapter"], "number": row["number"],
                "printedNumber": source["printedNumber"] if grade == 12 else int(row["number"].split("(")[0]),
                "alternative": source.get("alternative") if grade == 12 else row["number"][3:4] or None,
                "marks": row["marks"], "requirement": row["requirement"],
                "pdfPages": pages, "officialPdf": paper["officialSource"]["pdfUrl"],
                "taskCount": row["taskCount"] if grade == 12 else source["atomicTasks"],
                "subparts": source.get("subparts", [task.removeprefix(qid + "-") for task in source.get("taskIds", []) if task != qid]),
                "questionStatement": {m: bool(prompt.get(m)) for m in MEDIA},
                "workedSolution": {m: bool(solution and all(s["text"].get(m) for s in solution["steps"])) for m in MEDIA},
                "difficulty": row["difficulty"], "conditional": conditional,
                "hasDeeperExplanation": bool(solution.get("deep")),
            }
        papers[paper["id"]] = totals([r for r in records.values() if r["paperId"] == paper["id"]])

    assert set(records) == set(g10) | set(g12)
    groups = {}
    for grade, titles in chapters.items():
        subset = [r for r in records.values() if r["grade"] == grade]
        groups[grade] = {
            **totals(subset),
            "chapters": {c: {"title": title, **totals([r for r in subset if str(r["chapter"]) == c])}
                         for c, title in titles.items()},
        }
    return {"grades": groups, "papers": papers, "questions": records,
            "missingStatements": {m: sorted(qid for qid, r in records.items() if not r["questionStatement"][m]) for m in MEDIA},
            "unratedIds": sorted(qid for qid, r in records.items() if not r["difficulty"])}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, help="Write per-paper, chapter, language and question evidence")
    parser.add_argument("--require-complete", action="store_true", help="Fail the V1.0 release check for missing statements")
    args = parser.parse_args()
    audit = collect()
    if args.output:
        args.output.write_text(json.dumps(audit, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    for grade, counts in audit["grades"].items():
        print(f"Class {grade}: {counts['selectableEntries']} selectable, {counts['labelledTasks']} tasks, "
              f"question statements {counts['questionStatements']}, solutions {counts['workedSolutions']}")
    if args.require_complete and any(audit["missingStatements"].values()):
        raise SystemExit("V1.0 release blocked by missing question statements")


if __name__ == "__main__":
    main()
