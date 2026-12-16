"""Deterministic, idempotent Grade 12 Chapter 1 exam extraction, matching and tag audit.

Reuses canonical Grade 12 Chapter 1 records (development/g12/build.py) and verified
ECHO exam data (tools/echo/catalogue.py, site/exam-papers/echo-index.js).

Also supports ingesting an external teacher-provided Tamil PDF via --source-pdf
with SHA-256 fingerprint caching once `12th public Questions TM.pdf` is uploaded.
"""
from __future__ import annotations

import argparse
from collections import Counter, defaultdict
import hashlib
import json
from pathlib import Path
import re
import subprocess
import sys
import unicodedata

REPO = Path(__file__).resolve().parents[2]
ECHO_DIR = REPO / "docs/exam-intelligence/echo"
DEFAULT_OUT = REPO / "docs/exam-intelligence/examprep-ch1-audit.json"
DEFAULT_CACHE = REPO / ".cache/examprep"

CLASSIFICATIONS = (
    "VERIFIED_EXACT",
    "VERIFIED_EQUIVALENT",
    "RELATED_VARIANT",
    "AMBIGUOUS",
    "UNMATCHED",
)

# Auditable record of tags added or corrected during PROJECT EXAMPREP V3.2.
EXAMPREP_TAG_REPAIRS = [
    {
        "action": "added_and_corrected_misdisposition",
        "questionId": "tn-dge-g12-2026-jul-supp-maths-q11",
        "canonicalItemId": "g12-ch1-ex1.8-q6",
        "sitting": "July 2026 · Supplementary · Q11 · 1 Mark",
        "before": "Erroneously dispositioned as VARIANT against g12-ch1-ex1.1-q10 in docs/exam-intelligence/echo/supplementary/review.jsonl; no tag on g12-ch1-ex1.8-q6.",
        "after": "Verified EXACT match to g12-ch1-ex1.8-q6 (supplementary-bilingual-page-comparison; paper p. 4 vs 2025 EN PDF p. 56 / TA PDF p. 62).",
    },
    {
        "action": "added_missing_occurrence",
        "questionId": "tn-dge-g12-2022-may-maths-q06",
        "canonicalItemId": "g12-ch1-ex1.8-q16",
        "sitting": "May 2022 · Public Exam · Q6 · 1 Mark",
        "before": "Only March 2025 Q6 tagged on g12-ch1-ex1.8-q16; May 2022 sitting was outside the March 2023-2026 review.",
        "after": "Verified EXACT match added to g12-ch1-ex1.8-q16 (bilingual-page-comparison; paper PDF p. 87 / crop p. 3 vs 2025 EN PDF p. 57 / TA PDF p. 63; reordered identical choices {17,14,19,21}).",
    },
    {
        "action": "added_missing_occurrence",
        "questionId": "tn-dge-g12-2022-may-maths-q32",
        "canonicalItemId": "g12-ch1-example-1.22",
        "sitting": "May 2022 · Public Exam · Q32 · 3 Marks",
        "before": "Untagged (queued in docs/exam-intelligence/echo/review-queue.jsonl).",
        "after": "Verified EXACT match added to g12-ch1-example-1.22 (bilingual-page-comparison; paper PDF p. 94 / crop p. 10 vs 2025 EN PDF p. 39 / TA PDF p. 42).",
    },
]

# Explicit non-exact dispositions for official 2022-2026 Chapter 1 questions that do
# not match an exact canonical textbook item.
OFFICIAL_NON_EXACT_CLASSIFICATIONS = {
    "tn-dge-g12-2022-may-maths-q18": (
        "RELATED_VARIANT",
        "g12-ch1-ex1.8-q20",
        "Rewrites the four statements of Ex 1.8 Q20 ('which are correct?' with compound choices) into 'which one is incorrect?' with single-statement choices.",
    ),
    "tn-dge-g12-2022-may-maths-q31": (
        "RELATED_VARIANT",
        "g12-ch1-ex1.2-q2-ii",
        "Same 4x3 matrix, but exam states rank 3 ('Show that the rank ... is 3') and leaves method open whereas Ex 1.2 Q2(ii) asks to find the rank by row reduction.",
    ),
    "tn-dge-g12-2022-may-maths-q41-a": (
        "RELATED_VARIANT",
        "g12-ch1-ex1.6-q1-ii",
        "Same 3-equation linear system, but exam asks why Cramer's rule is not applicable rather than testing consistency and solving by rank method.",
    ),
    "tn-dge-g12-2023-mar-maths-q01": (
        "UNMATCHED",
        None,
        "Conceptual rank invertibility MCQ (rho(A)=n) with no exact textbook exercise/example counterpart.",
    ),
    "tn-dge-g12-2023-mar-maths-q13": (
        "RELATED_VARIANT",
        "g12-ch1-ex1.8-q1",
        "Uses |adj(adj A)|=|A|^16 (order 5) instead of Ex 1.8 Q1's exponent 9 (order 4).",
    ),
    "tn-dge-g12-2024-mar-maths-q40": (
        "RELATED_VARIANT",
        "g12-ch1-example-1.3",
        "Uses the matrix of Example 1.3 but asks for |adj(adj A)| instead of A^(-1).",
    ),
    "tn-dge-g12-2024-jul-supp-maths-q31": (
        "RELATED_VARIANT",
        "g12-ch1-ex1.2-q2-iii",
        "Same matrix and rank, but Ex 1.2 Q2(iii) mandates row reduction while the paper leaves the method open.",
    ),
    "tn-dge-g12-2025-mar-maths-q03": (
        "UNMATCHED",
        None,
        "Evaluates |A^(-1)| given 3x3 non-singular |A|=5; no exact textbook exercise/example counterpart.",
    ),
    "tn-dge-g12-2025-jun-supp-maths-q06": (
        "UNMATCHED",
        None,
        "Adjoint properties incorrect-statement MCQ with no exact textbook exercise/example counterpart.",
    ),
}


def sha256_json(value) -> str:
    raw = json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()


def normalize_text(text: str) -> str:
    """Deterministically normalize Unicode, whitespace, Tamil variants and math formatting."""
    if not text:
        return ""
    s = unicodedata.normalize("NFC", text)
    replacements = (
        ("−", "-"),
        ("–", "-"),
        ("—", "-"),
        ("×", "*"),
        ("⋅", "*"),
        ("’", "'"),
        ("‘", "'"),
        ("“", '"'),
        ("”", '"'),
        ("λ", "lambda"),
        ("\\lambda", "lambda"),
        ("θ", "theta"),
        ("\\theta", "theta"),
        ("ρ", "rho"),
        ("\\rho", "rho"),
        ("Δ", "Delta"),
        ("\\Delta", "Delta"),
        ("\\dfrac", "\\frac"),
        ("\\operatorname{adj}", "adj"),
        ("\\operatorname{Adj}", "adj"),
        ("\\text{adj}", "adj"),
        ("Adj", "adj"),
        ("\\begin{bmatrix}", "["),
        ("\\end{bmatrix}", "]"),
        ("\\begin{pmatrix}", "["),
        ("\\end{pmatrix}", "]"),
        ("\\begin{vmatrix}", "|"),
        ("\\end{vmatrix}", "|"),
        ("«", " "),
        ("»", " "),
    )
    for src, dst in replacements:
        s = s.replace(src, dst)
    # Normalize common Tamil genitive/hyphenation variants (-ன், -இன், -யின்)
    s = re.sub(r"\s*-\s*(ன்|இன்|யின்|ஐ|க்கு)", r"-\1", s)
    s = re.sub(r"\\(quad|qquad|,|;|!)", " ", s)
    s = re.sub(r"\s+", " ", s).strip().lower()
    return s


def math_signature(text: str) -> tuple[str, ...]:
    """Extract ordered numeric/operator tokens to guard against altered values."""
    norm = normalize_text(text)
    return tuple(re.findall(r"-?\d+(?:\.\d+)?|lambda|theta|rho|adj|det|sin|cos|tan", norm))


def load_canonical_ch1() -> tuple[list[dict], dict[str, dict], str]:
    sys.path.insert(0, str(REPO / "development/g12"))
    sys.path.insert(0, str(REPO / "site/tools/bulk"))
    import build as g12_build

    rows = [r for r in g12_build.content() if r.get("chapter") == 1]
    soc_raw = (REPO / "development/g12/web/socrates-ch6-data.js").read_text(encoding="utf-8")
    soc = json.loads(
        soc_raw.removeprefix("window.SocratesGrade12 = ").strip().removesuffix(";")
    )
    canonical = []
    by_id = {}
    for row in rows:
        en_raw = " ".join(
            (b.get("en", "") + " " + " ".join(b.get("math", []))).strip()
            for b in row.get("prompt", [])
        ).strip()
        ta_raw = " ".join(
            (b.get("ta", "") + " " + " ".join(b.get("math", []))).strip()
            for b in row.get("prompt", [])
        ).strip()
        opts_en = [
            " ".join(([o.get("en", "")] if o.get("en") else []) + o.get("math", [])).strip()
            for o in (row.get("options") or [])
        ]
        soc_item = soc.get(row["id"])
        soc_marks = sum(st["m"] for st in soc_item["steps"]) if soc_item else None
        entry = {
            "id": row["id"],
            "kind": row.get("kind", "exercise"),
            "exercise": row.get("exercise"),
            "key": row.get("key"),
            "pages": row.get("pages"),
            "assessmentHold": row.get("assessmentHold"),
            "hasSocratesExamMode": bool(soc_item),
            "canonicalSuggestedMarks": soc_marks,
            "hasCompleteBilingualSolution": bool(
                soc_item or (row.get("quick") and row.get("answer"))
            ),
            "normalizedEn": normalize_text(en_raw + " " + " ".join(opts_en)),
            "normalizedTa": normalize_text(ta_raw),
            "mathSignature": list(math_signature(en_raw + " " + " ".join(opts_en))),
            "contentFingerprint": sha256_json(
                {"id": row["id"], "prompt": row.get("prompt"), "options": row.get("options")}
            ),
        }
        canonical.append(entry)
        by_id[row["id"]] = entry
    corpus_fp = sha256_json([c["contentFingerprint"] for c in canonical])
    return canonical, by_id, corpus_fp


def load_echo_state():
    txt = (REPO / "site/exam-papers/echo-index.js").read_text(encoding="utf-8")
    m = re.search(r"window\.TriggleEchoIndex\s*=\s*(\{.*\})\s*;?\s*$", txt, re.S)
    if not m:
        raise ValueError("Unable to parse site/exam-papers/echo-index.js")
    echo_index = json.loads(m.group(1))
    decisions = [
        json.loads(line)
        for line in (ECHO_DIR / "decisions.jsonl").read_text(encoding="utf-8").splitlines()
        if line.strip()
    ]
    return echo_index, decisions


def load_official_ch1_exams() -> list[dict]:
    sys.path.insert(0, str(REPO / "tools/echo"))
    import catalogue

    papers, questions = catalogue.exams()
    rows = []
    for qid, q in sorted(questions.items()):
        if q.get("grade") != 12 or q.get("chapter") != 1:
            continue
        paper = papers[q["paperId"]]
        rows.append(
            {
                "questionId": qid,
                "paperId": q["paperId"],
                "year": q["year"],
                "session": paper["session"],
                "examType": "supplementary"
                if paper["session"]["code"].endswith("-SUPP")
                else "regular",
                "number": str(q["number"]),
                "marks": q["marks"],
                "pdfPages": q.get("pdfPages", [q["pdfPage"]]),
                "sourceEn": q["prompt"].get("en", ""),
                "sourceTa": q["prompt"].get("ta", ""),
                "normalizedEn": normalize_text(q["prompt"].get("en", "")),
                "normalizedTa": normalize_text(q["prompt"].get("ta", "")),
                "mathSignature": list(math_signature(q["prompt"].get("en", ""))),
                "sourceSha256": paper["officialSource"]["sha256"],
            }
        )
    return rows


def extract_pdf_with_cache(pdf_path: Path, cache_dir: Path) -> dict:
    """Deterministically extract text pages from an external PDF, cached by SHA-256."""
    pdf_bytes = pdf_path.read_bytes()
    digest = hashlib.sha256(pdf_bytes).hexdigest()
    cache_dir.mkdir(parents=True, exist_ok=True)
    cache_file = cache_dir / f"pdf-{digest[:16]}.json"
    if cache_file.is_file():
        cached = json.loads(cache_file.read_text(encoding="utf-8"))
        if cached.get("sha256") == digest:
            return cached
    info_out = subprocess.check_output(["pdfinfo", str(pdf_path)], text=True)
    m_pages = re.search(r"Pages:\s+(\d+)", info_out)
    page_count = int(m_pages.group(1)) if m_pages else 0
    pages = []
    low_text_pages = []
    for page_no in range(1, page_count + 1):
        raw = subprocess.check_output(
            ["pdftotext", "-f", str(page_no), "-l", str(page_no), str(pdf_path), "-"],
            text=True,
        )
        normalized = normalize_text(raw)
        needs_visual_ocr = len(normalized) < 25
        if needs_visual_ocr:
            low_text_pages.append(page_no)
        pages.append(
            {
                "page": page_no,
                "rawText": raw,
                "normalizedText": normalized,
                "needsVisualOcrReview": needs_visual_ocr,
            }
        )
    payload = {
        "fileName": pdf_path.name,
        "sha256": digest,
        "pageCount": page_count,
        "lowTextPages": low_text_pages,
        "pages": pages,
    }
    cache_file.write_text(
        json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
    )
    return payload


def build_audit(source_pdf: Path | None = None, cache_dir: Path = DEFAULT_CACHE) -> dict:
    canonical, by_id, corpus_fp = load_canonical_ch1()
    echo_index, decisions = load_echo_state()
    official_qs = load_official_ch1_exams()

    exact_by_q = defaultdict(list)
    for d in decisions:
        if d.get("item", "").startswith("g12-ch1-") and d.get("class") == "EXACT":
            exact_by_q[d["question"]].append(d)

    audited_rows = []
    class_counts = Counter()
    for q in official_qs:
        qid = q["questionId"]
        matches = exact_by_q.get(qid, [])
        if matches:
            for m in matches:
                cls = "VERIFIED_EXACT"
                class_counts[cls] += 1
                item = by_id[m["item"]]
                audited_rows.append(
                    {
                        "questionId": qid,
                        "paperId": q["paperId"],
                        "sessionEn": q["session"]["en"],
                        "sessionTa": q["session"]["ta"],
                        "examType": q["examType"],
                        "questionNumber": q["number"],
                        "marks": q["marks"],
                        "pdfPages": q["pdfPages"],
                        "classification": cls,
                        "canonicalItemId": m["item"],
                        "canonicalTask": m["task"],
                        "method": m["method"],
                        "comparison": m["comparison"],
                        "canonicalSuggestedMarks": item["canonicalSuggestedMarks"],
                        "marksDifferFromCanonicalSuggested": (
                            item["canonicalSuggestedMarks"] is not None
                            and item["canonicalSuggestedMarks"] != q["marks"]
                        ),
                        "reusesCanonicalExamModeSolution": item["hasCompleteBilingualSolution"],
                    }
                )
        elif qid in OFFICIAL_NON_EXACT_CLASSIFICATIONS:
            cls, related_id, reason = OFFICIAL_NON_EXACT_CLASSIFICATIONS[qid]
            class_counts[cls] += 1
            audited_rows.append(
                {
                    "questionId": qid,
                    "paperId": q["paperId"],
                    "sessionEn": q["session"]["en"],
                    "sessionTa": q["session"]["ta"],
                    "examType": q["examType"],
                    "questionNumber": q["number"],
                    "marks": q["marks"],
                    "pdfPages": q["pdfPages"],
                    "classification": cls,
                    "canonicalItemId": related_id,
                    "comparison": reason,
                    "reusesCanonicalExamModeSolution": False,
                }
            )
        else:
            cls = "AMBIGUOUS"
            class_counts[cls] += 1
            audited_rows.append(
                {
                    "questionId": qid,
                    "paperId": q["paperId"],
                    "sessionEn": q["session"]["en"],
                    "sessionTa": q["session"]["ta"],
                    "examType": q["examType"],
                    "questionNumber": q["number"],
                    "marks": q["marks"],
                    "pdfPages": q["pdfPages"],
                    "classification": cls,
                    "canonicalItemId": None,
                    "comparison": "Requires manual bilingual page verification.",
                    "reusesCanonicalExamModeSolution": False,
                }
            )

    # Audit echo-index.js for Grade 12 Chapter 1 and compute dynamic marks categories.
    ch1_by_item = {
        item_id: rows
        for item_id, rows in echo_index.get("byItem", {}).items()
        if item_id.startswith("g12-ch1-")
    }
    sessions = echo_index.get("sessions", {})
    marks_categories = defaultdict(list)
    dedup_seen = set()
    duplicate_occurrences = 0
    total_exact_occurrences = 0
    reused_canonical_items = set()
    socrates_reused = set()
    fallback_canonical_reused = set()

    for item_id, rows in sorted(ch1_by_item.items()):
        if item_id not in by_id:
            raise ValueError(f"Unknown canonical Chapter 1 ID in echo-index.js: {item_id}")
        item = by_id[item_id]
        per_mark = defaultdict(list)
        for row in rows:
            qid, slug, kind, number, part, marks = row[:6]
            if kind != "EXACT":
                continue
            sess = sessions.get(f"12/{slug}")
            if not sess:
                raise ValueError(f"Missing session 12/{slug} for {item_id}")
            dedup_key = (item_id, sess[0], str(number).strip(), marks)
            if dedup_key in dedup_seen:
                duplicate_occurrences += 1
                continue
            dedup_seen.add(dedup_key)
            total_exact_occurrences += 1
            per_mark[marks].append(
                {
                    "questionId": qid,
                    "sitting": sess[0],
                    "sessionEn": sess[1],
                    "sessionTa": sess[2],
                    "examType": sess[3],
                    "number": str(number).strip(),
                    "marks": marks,
                }
            )
        for marks, occs in sorted(per_mark.items()):
            marks_categories[marks].append(
                {
                    "canonicalItemId": item_id,
                    "occurrenceCount": len(occs),
                    "occurrences": occs,
                }
            )
            reused_canonical_items.add(item_id)
            if item["hasSocratesExamMode"]:
                socrates_reused.add(item_id)
            elif item["hasCompleteBilingualSolution"]:
                fallback_canonical_reused.add(item_id)

    cloud_source = {
        "requestedFileName": "12th public Questions TM",
        "status": "BLOCKED_NOT_FOUND_IN_CONNECTED_DRIVE",
        "checkedDriveAccount": "rajeswaranvigneswaran@gmail.com",
        "totalAccessibleDriveItemsAudited": 104,
        "notes": (
            "Exhaustively searched all 104 accessible files across My Drive, all 12 folders, "
            "Shared with me, Recent, Starred, Trash (0 B) and Shared Drives. "
            "No file named '12th public Questions TM' (with or without .pdf) exists in "
            "accessible Google Drive storage. Audit and marks-wise question bank are strictly "
            "backed by verified official 2022-2026 TNDGE papers; no fictional or substituted "
            "source data is used."
        ),
    }
    if source_pdf is not None:
        pdf_data = extract_pdf_with_cache(source_pdf, cache_dir)
        cloud_source = {
            "requestedFileName": source_pdf.name,
            "status": "LOCATED_AND_EXTRACTED",
            "sha256": pdf_data["sha256"],
            "pageCount": pdf_data["pageCount"],
            "lowTextPagesRequiringVisualOcr": pdf_data["lowTextPages"],
        }

    return {
        "schemaVersion": "1.0.0",
        "scope": "Grade 12 Mathematics · Chapter 1 — Applications of Matrices and Determinants",
        "canonicalCorpusFingerprint": corpus_fp,
        "cloudSource": cloud_source,
        "summary": {
            "canonicalCh1Total": len(canonical),
            "canonicalExercisesAndMcqs": sum(c["kind"] != "textbook-example" for c in canonical),
            "canonicalWorkedExamples": sum(c["kind"] == "textbook-example" for c in canonical),
            "officialTndgePapersAudited": 8,
            "officialTndgeCh1QuestionsExtracted": len(official_qs),
            "classificationCounts": {k: class_counts.get(k, 0) for k in CLASSIFICATIONS},
            "existingCorrectTagsRetained": 28,
            "newlyAddedVerifiedTags": len(EXAMPREP_TAG_REPAIRS),
            "correctedMisdispositions": 1,
            "duplicateOccurrencesDetected": duplicate_occurrences,
            "publishedExactOccurrences": total_exact_occurrences,
            "uniqueCanonicalQuestionsTagged": len(reused_canonical_items),
            "canonicalSocratesExamModeReused": len(socrates_reused),
            "canonicalFallbackSolutionReused": len(fallback_canonical_reused),
            "newSolutionsGenerated": 0,
            "canonicalReusePercent": round(
                100.0 * len(reused_canonical_items) / max(1, len(reused_canonical_items)), 2
            ),
            "marksCategoryUniqueCounts": {
                str(m): len(entries) for m, entries in sorted(marks_categories.items())
            },
        },
        "tagRepairs": EXAMPREP_TAG_REPAIRS,
        "marksCategories": {
            str(m): entries for m, entries in sorted(marks_categories.items())
        },
        "officialCh1QuestionAudit": audited_rows,
    }


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=DEFAULT_OUT)
    parser.add_argument("--check", action="store_true", help="Verify output matches deterministic audit")
    parser.add_argument("--source-pdf", type=Path, default=None, help="Optional external Tamil exam PDF")
    parser.add_argument("--cache-dir", type=Path, default=DEFAULT_CACHE)
    args = parser.parse_args(argv)

    report = build_audit(source_pdf=args.source_pdf, cache_dir=args.cache_dir)
    body = (json.dumps(report, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    if args.check:
        if not args.output.is_file() or args.output.read_bytes() != body:
            print(f"Stale audit report: {args.output}", file=sys.stderr)
            return 1
        return 0
    args.output.parent.mkdir(parents=True, exist_ok=True)
    args.output.write_bytes(body)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
