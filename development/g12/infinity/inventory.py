"""Reconcile Infinity's section and MCQ coverage with the maintained reader."""

import json
from collections import Counter
from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from build import content
from infinity import REPO, catalogue, textbook_holds

DOCS = REPO / "docs/infinity"
LEGACY_ROUTES = {
    "1.2": ["lab-0", "lab-1", "lab-2", "lab-3", "lab-4"],
    "1.3": ["lab-5", "lab-6", "workshop/5", "workshop/6"],
    "1.4": ["workshop/7"],
    "1.5": ["lab-7", "lab-8", "lab-9", "workshop/8"],
    "2.1": ["complex-lab-0"],
    "2.2": ["complex-lab-1"],
    "2.3": ["complex-lab-2"],
    "2.4": ["complex-lab-3"],
    "2.5": ["complex-lab-4"],
    "2.6": ["complex-lab-5"],
    "2.7": ["complex-lab-6", "complex-lab-7"],
    "2.8": ["complex-lab-8"],
}
LEGACY_NAVIGATION = {
    "grade12": "/site/g12-preview/",
    "exercise": "ex-",
    "question": "",
    "originalPractice": "practice/",
    "concept": "concept/",
}
PRINTED_KEY_PDF = {
    "1.8": (291, 319), "2.9": (292, 320), "3.7": (293, 321),
    "4.6": (295, 323), "5.6": (297, 325), "6.10": (299, 327),
    "7.10": (260, 277), "8.8": (261, 278), "9.10": (262, 278),
    "10.9": (263, 280), "11.6": (266, 282), "12.3": (268, 284),
}


def write_json(name, data):
    (DOCS / name).write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def main():
    from infinity.textbook_mcq_meta import build_textbook_meta

    source = json.loads((DOCS / "sections-2025.json").read_text(encoding="utf-8"))["sections"]
    sections = {row["section"]: row for row in source}
    rows = content()
    data = catalogue()
    lessons, legacy_concepts, items = data["lessons"], data["legacyConcepts"], data["items"]
    holds = textbook_holds(rows)
    tb_meta = build_textbook_meta(rows, holds)
    lesson_evidence = []
    for lesson in lessons:
        assert all(section in sections for section in lesson["sections"]), lesson["id"]
        lesson_evidence.append({
            "id": lesson["id"],
            "chapter": lesson["chapter"],
            "title": lesson["title"],
            "sections": lesson["sections"],
            "exerciseRoute": "#ex-" + lesson["exercise"],
            "previewRoute": "#concept/" + lesson["id"],
            "checkpointRoute": "#practice/" + lesson["id"],
            "originalMcqs": [item["id"] for item in items if item["concept"] == lesson["id"]],
            "interactiveScene": lesson["scene"],
            "accessibility": "keyboard, emulated touch, and automated axe audit checked; physical device and human screen-reader sign-off pending",
            "language": {
                "en": "ai_validated_human_review_pending",
                "ta": "scert_2025_terminology_and_token_parity_validated_human_review_pending",
            },
            "math": {
                "prose": "independently_validated_v1_2",
                "checkpoints": "sympy_exact_checks",
                "scene": "bounded_model_invariants_tested" if lesson["scene"] else None,
            },
            "independentReview": "ai_validated_human_review_pending",
            "production": False,
        })
    legacy_evidence = []
    for route in legacy_concepts:
        legacy_evidence.append({
            "id": route["id"],
            "chapter": route["chapter"],
            "title": route["title"],
            "productionRoute": "#" + route["route"],
            "checkpointRoute": "#practice/" + route["route"],
            "originalMcqs": [item["id"] for item in items if item["concept"] == route["id"]],
            "independentReview": "ai_validated_human_review_pending",
            "production": False,
        })
    coverage = []
    for number, section in sections.items():
        targets = [lesson["id"] for lesson in lessons if number in lesson["sections"]]
        previous = LEGACY_ROUTES.get(number, [])
        status = "mapped_for_review" if targets or previous else "introductory_context" if number.endswith(".1") else "unmapped"
        coverage.append({
            "id": "g12-section-" + number,
            "section": number,
            "chapter": int(number.split(".")[0]),
            "title": section["heading"],
            "volume": section["volume"],
            "sourcePdf": section["sourcePdf"],
            "sourcePrinted": section["sourcePrinted"],
            "conceptIds": targets,
            "productionRoutes": ["#" + route for route in previous],
            "status": status,
            "subsectionCompleteness": (
                "2025_edition_objectives_covered_2026_27_imprint_pending"
                if status == "mapped_for_review"
                else "introductory_context"
            ),
        })
    write_json("coverage-registry.json", {
        "edition": 2025,
        "editionLimitation": "Reconciled against verified 2025 TN SCERT Grade 12 textbooks. 2026-27 print-edition parity cannot be certified without official 2026-27 publisher imprints.",
        "editionManifest": "docs/reference-library/2025-user-textbook-manifest.json",
        "subsections": "docs/infinity/sections-2025.json",
        "exerciseEvidence": "docs/curriculum/grade-12/completion-ledger.json",
        "countingUnit": "A textbook top-level section. All named 2025 subsection gaps are closed in review; human editorial sign-off and 2026-27 print comparison remain pending.",
        "sections": coverage,
        "newConcepts": lesson_evidence,
        "legacyConcepts": legacy_evidence,
    })
    mcqs = []
    for question in rows:
        if "options" not in question:
            continue
        qid = question["id"]
        offset = question.get("pdfOffset", 8)
        meta = tb_meta[qid]
        mcqs.append({
            "id": qid,
            "chapter": question["chapter"],
            "exercise": question["exercise"],
            "concept": meta["concept"],
            "difficulty": meta["difficulty"],
            "hasHint": True,
            "hasConceptFeedback": True,
            "sourcePdf": {language: page + offset for language, page in question["pages"].items()},
            "optionIdsInSourceOrder": [f"{qid}-source-{i}" for i in range(1, 5)],
            "sourceLanguage": ["en", "ta"],
            "solutionRoute": "#" + qid,
            "practiceDisposition": holds.get(qid, "eligible"),
        })
    assert len(mcqs) == len({row["id"] for row in mcqs}) == 250
    write_json("mcq-coverage.json", {
        "edition": 2025,
        "sourceAudit": "development/g12/audit_sources.py",
        "rights": "Existing reader records reused. No new textbook transcription introduced.",
        "textbookCanonicalCount": len(mcqs),
        "textbookLanguageCount": 2 * len(mcqs),
        "textbookScoredInReview": len(mcqs) - len(holds),
        "textbookHeldFromScoring": len(holds),
        "textbookWithConceptAndDifficultyTags": len(tb_meta),
        "originalCount": len(items),
        "originalNewConceptCount": sum(1 for item in items if not item.get("legacyRoute")),
        "originalLegacyRouteCount": sum(1 for item in items if item.get("legacyRoute")),
        "originalOptionCount": sum(len(item["options"]) for item in items),
        "chapterPracticeCount": len({row["chapter"] for row in mcqs}),
        "objectiveExerciseKeyPdf": {exercise: dict(zip(("en", "ta"), pages, strict=True))
                                    for exercise, pages in PRINTED_KEY_PDF.items()},
        "routes": LEGACY_NAVIGATION,
        "textbook": mcqs,
        "original": [{"id": item["id"], "chapter": item["chapter"], "concept": item["concept"],
                      "difficulty": item["difficulty"], "legacyRoute": bool(item.get("legacyRoute")),
                      "languages": ["en", "ta"], "mathCheck": "test_content.py",
                      "correct": item["correct"], "independentReview": "ai_validated_human_review_pending"} for item in items],
    })
    introduced = Counter(lesson["chapter"] for lesson in lessons)
    original = Counter(item["chapter"] for item in items)
    visual = Counter(lesson["chapter"] for lesson in lessons if lesson["scene"])
    scored = Counter(q["chapter"] for q in mcqs if q["id"] not in holds)
    total_mcq = Counter(q["chapter"] for q in mcqs)
    terminal = Counter(q["chapter"] for q in rows)
    mapped = Counter(row["chapter"] for row in coverage if row["status"] == "mapped_for_review")
    all_sections = Counter(row["chapter"] for row in coverage)
    for ch in range(1, 13):
        print(ch, mapped[ch], all_sections[ch], introduced[ch], visual[ch], total_mcq[ch], scored[ch], original[ch], terminal[ch])


if __name__ == "__main__":
    main()
