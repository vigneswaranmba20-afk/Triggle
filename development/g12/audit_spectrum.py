"""Audit Grade 12 difficulty coverage and reconcile verified public exam repeats."""

import argparse
from collections import Counter, defaultdict
import json
from pathlib import Path
import re

from build import REPO, content
from difficulty import LEVELS, level, textbook_difficulty
from infinity import catalogue

PAPERS = REPO / "site/exam-papers/g12"
EXAM_LEVELS = PAPERS.parent / "spectrum-levels.js"
EXAM_SOURCE = REPO / "docs/exam-intelligence/v3"
# Both papers ask for λ in λA⁻¹=A. Rewriting as A²=λI and evaluating one
# diagonal entry needs algebraic reformulation followed by a matrix product.
EXAM_REPEAT_REVIEW = {"tn-dge-g12-2022-may-maths-q06": "medium"}


def fingerprint(prompt):
    """Match complete bilingual prompts with identical formulae and choices."""
    def wording(locale):
        text = re.sub(
            r"\{\{(\d+)\}\}",
            lambda match: prompt["notation"][int(match[1])]["fallback"],
            prompt[locale],
        )
        return re.sub(r"\s+", "", text).rstrip(".?:")
    options = tuple(sorted(json.dumps(option, ensure_ascii=False, sort_keys=True)
                           for option in prompt.get("options", [])))
    return wording("en"), wording("ta"), options


def exam_records(textbook, textbook_reviews):
    papers = [json.loads(path.read_text(encoding="utf-8")) for path in sorted(PAPERS.glob("20??-*.json"))]
    source_metadata = json.loads((EXAM_SOURCE / "DIFFICULTY_METADATA.json").read_text(encoding="utf-8"))
    exceptions = {}
    for path in ("EARLIER_PAPERS_WORKING.json", "MARCH_2026_WORKING.json", "SUPPLEMENTARY_PAPERS_WORKING.json"):
        file = EXAM_SOURCE / path
        if not file.exists():
            continue
        exceptions.update({
            qid: row["sourceException"]
            for qid, row in json.loads(file.read_text(encoding="utf-8"))["records"].items()
            if row.get("sourceException")
        })
    rows = {}
    holds = {}
    levels = {}
    duplicates = defaultdict(list)
    exact_matches = {}
    for paper in papers:
        for row in paper["index"]["questions"]:
            qid = row["id"]
            assert qid not in rows, qid
            assert 1 <= row["chapter"] <= 12, qid
            assert row["difficulty"] == source_metadata[qid]["level"] and source_metadata[qid]["rationale"], qid
            prompt = paper["prompts"][qid]
            assert prompt["en"].strip() and prompt["ta"].strip(), qid
            duplicates[fingerprint(prompt)].append(qid)
            rows[qid] = row
            ratings = row.get("textbookParts") or ([row["textbook"]] if "textbook" in row else [])
            if ratings:
                exact_matches[qid] = ratings
                if all(textbook.get(ref) in LEVELS for ref in ratings):
                    # For a whole exam question covering several textbook parts,
                    # use the highest demand a student must meet.
                    levels[qid] = max((textbook[ref] for ref in ratings), key=("easy", "medium", "hard").index)
                else:
                    holds[qid] = " ".join(f"{ref}: {textbook_reviews[ref]}" for ref in ratings if ref not in textbook)
            elif row["answerStatus"] == "published_conditional":
                holds[qid] = exceptions[qid]
            else:
                levels[qid] = level(row["difficulty"])
    for qids in duplicates.values():
        if len(qids) == 1:
            continue
        assert len({rows[qid]["chapter"] for qid in qids}) == 1, qids
        if any(qid in holds for qid in qids):
            reason = next(holds[qid] for qid in qids if qid in holds)
            for qid in qids:
                holds.setdefault(qid, reason)
                levels.pop(qid, None)
            continue
        decisions = {levels[qid] for qid in qids if qid in exact_matches}
        if not decisions:
            decisions = {EXAM_REPEAT_REVIEW[qid] for qid in qids if qid in EXAM_REPEAT_REVIEW}
        if not decisions:
            decisions = {levels[qid] for qid in qids}
        assert len(decisions) == 1, f"Review conflicting levels for {qids}"
        for qid in qids:
            levels[qid] = next(iter(decisions))
    assert set(levels.values()) <= LEVELS
    assert levels.keys() | holds.keys() == rows.keys()
    for qid, refs in exact_matches.items():
        expected = [textbook.get(ref) for ref in refs]
        if None in expected:
            assert qid in holds, qid
        else:
            assert levels[qid] == max(expected, key=("easy", "medium", "hard").index), qid
    for path in PAPERS.glob("ch*.json"):
        bank = json.loads(path.read_text(encoding="utf-8"))
        for variant in bank["index"]["questions"]:
            assert variant == rows[variant["id"]], (path.name, variant["id"])
    return rows, levels, holds, [qids for qids in duplicates.values() if len(qids) > 1], exact_matches


def audit(update=False):
    textbook_rows = content()
    textbook, textbook_reviews = textbook_difficulty(textbook_rows)
    original_items = catalogue()["items"]
    original = {row["id"]: level(row["difficulty"]) for row in original_items}
    exam_rows, exam, exam_reviews, exam_repeats, textbook_matches = exam_records(textbook, textbook_reviews)
    assert len(original) == len(original_items) and set(original.values()) <= LEVELS
    assert textbook.keys().isdisjoint(original), "Original practice ID collides with a textbook ID"
    overrides = {qid: exam.get(qid) for qid, row in sorted(exam_rows.items())
                 if exam.get(qid) != level(row["difficulty"])}
    generated = (
        "// Generated by development/g12/audit_spectrum.py --write-exam-levels.\n"
        f"window.TriggleGrade12ExamLevels = Object.freeze({json.dumps(overrides, indent=2)});\n"
    )
    if update:
        EXAM_LEVELS.write_text(generated, encoding="utf-8")
    assert EXAM_LEVELS.read_text(encoding="utf-8") == generated, "Refresh the exam difficulty overrides"

    coverage = Counter()
    duplicates = defaultdict(list)
    for row in textbook_rows:
        for lang in ("en", "ta"):
            assert any(block[lang] or block.get("math") for block in row["prompt"]), row["id"]
        duplicates[json.dumps([row["prompt"], row.get("options")], sort_keys=True)].append(row["id"])
        set_name = "textbookMcq" if "options" in row else "exercise"
        coverage[row["chapter"], set_name, textbook.get(row["id"], "review")] += 1
    for ids in duplicates.values():
        assert len({textbook.get(qid) for qid in ids}) == 1, ids
    for row in original_items:
        assert row["stem"]["en"].strip() and row["stem"]["ta"].strip(), row["id"]
        coverage[row["chapter"], "originalPractice", original[row["id"]]] += 1
    for qid, row in exam_rows.items():
        coverage[row["chapter"], "publicExam", exam.get(qid, "review")] += 1
    expected_chapters = set(range(1, 13))
    assert {chapter for chapter, _, _ in coverage} == expected_chapters
    for bank in ("exercise", "textbookMcq", "originalPractice", "publicExam"):
        assert {chapter for chapter, name, _ in coverage if name == bank} == expected_chapters
    return {
        "coverage": [
            {"chapter": chapter, "bank": bank, "level": rating, "count": count}
            for (chapter, bank, rating), count in sorted(coverage.items())
        ],
        "scoredTextbookMcqPracticeIds": 250 - sum("options" in row and row["id"] in textbook_reviews for row in textbook_rows),
        "verifiedTextbookMatches": len(textbook_matches),
        "exactExamRepeats": exam_repeats,
        "review": {**textbook_reviews, **exam_reviews},
    }


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--write-exam-levels", action="store_true")
    args = parser.parse_args()
    print(json.dumps(audit(args.write_exam_levels), indent=2, ensure_ascii=False))
