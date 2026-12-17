"""Audit Grade 12 textbook and original practice difficulty coverage."""

from collections import Counter, defaultdict
import json

from build import REPO, content
from difficulty import LEVELS, level, textbook_difficulty
from infinity import catalogue

PAPERS = REPO / "site/exam-papers/g12"


def audit():
    textbook_rows = content()
    textbook, textbook_reviews = textbook_difficulty(textbook_rows)
    original_items = catalogue()["items"]
    original = {row["id"]: level(row["difficulty"]) for row in original_items}
    assert len(original) == len(original_items) and set(original.values()) <= LEVELS
    assert textbook.keys().isdisjoint(original), "Original practice ID collides with a textbook ID"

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
    expected_chapters = set(range(1, 13))
    assert {chapter for chapter, _, _ in coverage} == expected_chapters
    for bank in ("exercise", "textbookMcq", "originalPractice"):
        assert {chapter for chapter, name, _ in coverage if name == bank} == expected_chapters
    return {
        "coverage": [
            {"chapter": chapter, "bank": bank, "level": rating, "count": count}
            for (chapter, bank, rating), count in sorted(coverage.items())
        ],
        "scoredTextbookMcqPracticeIds": 250 - sum("options" in row and row["id"] in textbook_reviews for row in textbook_rows),
        "review": textbook_reviews,
    }


if __name__ == "__main__":
    assert not PAPERS.exists() and not (PAPERS.parent / "spectrum-levels.js").exists()
    print(json.dumps(audit(), indent=2, ensure_ascii=False))
