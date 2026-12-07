"""Regenerate the record completion ledger and machine-verification evidence."""
import argparse
from collections import Counter, defaultdict

from build_catalogue import CLEARANCE_FILE, FIGURES, PUBLIC, is_record_cleared, load_transcribed_questions, read, write
from build_inventory import HERE
from verify_earlier import check_earlier
from verify_pilot import check_pilot
from verify_supplementary import check_supplementary


def build(check):
    inventory = read(HERE / "EXAM_SOURCE_INVENTORY.json")
    pilot = read(HERE / "MARCH_2026_WORKING.json")["records"]
    earlier = read(HERE / "EARLIER_PAPERS_WORKING.json")["records"]
    supp_path = HERE / "SUPPLEMENTARY_PAPERS_WORKING.json"
    supplementary = read(supp_path)["records"] if supp_path.exists() else {}
    working = pilot | earlier | supplementary
    transcribed, _ = load_transcribed_questions()
    mappings = read(HERE / "VERIFIED_TEXTBOOK_MAPPINGS.json")["questions"]
    reordered = {qid for qid, match in mappings.items()
                 if match["mappings"][0]["relation"] == "same_question_reordered_options"}
    exact = mappings.keys() - reordered
    projected = read(PUBLIC / "manifest.json")
    clearance_records = read(CLEARANCE_FILE)["records"] if CLEARANCE_FILE.exists() else {}
    pilot_checks = check_pilot()
    earlier_checks = check_earlier(pilot_checks)
    supp_checks = check_supplementary() if supplementary else {}
    math_checks = pilot_checks | earlier_checks | supp_checks

    cleared_ids = {
        qid for qid, work in working.items()
        if is_record_cleared(qid, work, clearance_records)
    }

    records = {}
    exceptions = {}
    paper_totals = {}
    chapter_totals = defaultdict(Counter)
    for paper in inventory["papers"]:
        session = paper["id"].removeprefix("tn-dge-g12-").removesuffix("-maths")
        public = read(PUBLIC / f"{session}.json")
        paper_ids = {record["id"] for record in paper["records"]}
        expected_public = paper_ids & cleared_ids
        assert set(public["index"]["solutions"]) == expected_public, (
            f"Public solution set mismatch for {paper['id']}"
        )
        assert set(public["prompts"]) == expected_public, (
            f"Public prompt set mismatch for {paper['id']}"
        )
        chapter_for = {row["id"]: row["chapter"] for row in public["index"]["questions"]}
        assert set(chapter_for) == paper_ids
        paper_totals[paper["id"]] = dict(paper["totals"],
                                       bilingualAuthored=0, mathChecked=0, editorialHeld=0,
                                       sourceException=0, published=0, liveVerified=0, exactMappings=0,
                                       reorderedOptionMappings=0)
        for src in paper["records"]:
            qid = src["id"]
            chapter = f"g12-ch{chapter_for[qid]}"
            draft = working.get(qid)
            is_cleared = qid in cleared_ids
            if draft:
                assert qid in math_checks and draft["chapterId"] == chapter
            problem = draft and draft.get("sourceException")
            if problem:
                exceptions[qid] = problem
            qdata = transcribed.get(qid)
            records[qid] = {
                "paperId": paper["id"],
                "sourcePages": src["pdfPages"],
                "sourceStatus": "locator_verified_with_wording_exception" if problem else "locator_verified",
                "questionRedistribution": "bilingual_transcribed_image_verified" if (qdata and qdata.get("verifiedAgainstImage")) else "official_pdf_locator_only",
                "difficulty": qdata["difficulty"]["level"] if qdata else None,
                "taskIds": src["taskIds"],
                "chapterId": chapter,
                "concept": draft.get("concept") if draft else None,
                "mapping": ("verified_exact" if qid in exact else
                            "verified_reordered_options" if qid in reordered else "related_primary_chapter"),
                "solutionStatus": ("bilingual_ai_validated" if is_cleared else
                                   "bilingual_draft" if draft else "not_authored"),
                "working": ("MARCH_2026_WORKING.json" if qid in pilot else
                            "EARLIER_PAPERS_WORKING.json" if qid in earlier else
                            "SUPPLEMENTARY_PAPERS_WORKING.json" if qid in supplementary else None),
                "machine": "passed" if draft else "pending",
                "tamilParity": ("verified_v3_1_scert_aligned" if is_cleared else
                                "shared_equations_and_bilingual_prose_editorial_pending" if draft else "pending"),
                "diagram": ("original_solution_figure_published" if (is_cleared and qid in FIGURES) else
                            "original_solution_figure_in_local_draft" if qid in FIGURES else
                            "no_supplied_source_figure_seen_review_completed" if is_cleared else
                            "no_supplied_source_figure_seen_review_for_useful_solution_figure"),
                "editorial": ("ai_validated_human_review_pending" if is_cleared else
                              "pending" if draft else "not_started"),
                "publication": ("published_conditional" if (is_cleared and problem) else
                                "published" if is_cleared else
                                "held" if draft else "not_ready"),
                "liveVerified": False,
            }
            row = paper_totals[paper["id"]]
            row["bilingualAuthored"] += int(bool(draft))
            row["mathChecked"] += int(bool(draft))
            row["editorialHeld"] += int(bool(draft) and not is_cleared)
            row["published"] += int(is_cleared)
            row["sourceException"] += int(bool(problem))
            row["exactMappings"] += int(qid in exact)
            row["reorderedOptionMappings"] += int(qid in reordered)
            chapter_totals[chapter].update(records=1, tasks=len(src["taskIds"]),
                                           bilingualAuthored=int(bool(draft)),
                                           published=int(is_cleared),
                                           exactMappings=int(qid in exact),
                                           reorderedOptionMappings=int(qid in reordered))
    assert set(math_checks) <= set(records) and set(mappings) <= set(records) and not projected["draftPreview"]
    assert sum(row["records"] for row in chapter_totals.values()) == inventory["totals"]["selectableRecords"]
    assert sum(row["tasks"] for row in chapter_totals.values()) == inventory["totals"]["atomicTasks"]
    remaining = [qid for qid in records if qid not in working]
    held = [qid for qid in working if qid not in cleared_ids]
    chapters = {f"g12-ch{n}": dict(chapter_totals[f"g12-ch{n}"]) for n in range(1, 13)}
    digest_evidence = {
        "schemaVersion": 1, "scope": "All selectable records across the five May 2022 and March 2023–2026 papers and July 2026 supplementary paper",
        "machineAssertions": sum(row["assertions"] for row in math_checks.values()),
        "mathCheckedRecords": len(math_checks), "pilotChecks": pilot_checks,
        "earlierBatchChecks": earlier_checks, "supplementaryBatchChecks": supp_checks,
        "sourceExceptions": exceptions,
        "notYetMathChecked": remaining,
        "limitations": "Numerical cross-checks are not proofs. Some universal statements use a "
                       "written derivation plus a symbolic or finite check. Independent AI "
                       "validation (V3.1) is complete and distinct from human teacher certification.",
    }
    completion = {
        "schemaVersion": 1, "papers": paper_totals, "chapters": chapters, "records": records,
        "notYetAuthored": remaining, "editorialHeld": held,
        "publishedRecords": len(cleared_ids),
        "clearanceLedger": "docs/exam-intelligence/v3-1/PUBLICATION_CLEARANCE_LEDGER.json",
        "publicCandidate": (
            f"verified official locators with {len(cleared_ids)}/{len(records)} independently "
            f"AI-validated worked solutions and {len(set(f[0] for f in FIGURES.values()))} original figures"
        ),
    }
    write(HERE / "EXAMGUARD_VALIDATION_REPORT.json", digest_evidence, check)
    write(HERE / "EXAM_COMPLETION_LEDGER.json", completion, check)
    print(f"PASS evidence for {len(records)} locators, {len(math_checks)} math-checked drafts, "
          f"{len(cleared_ids)} cleared for public release, {len(held)} held, and {len(exceptions)} wording or domain exceptions")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    build(parser.parse_args().check)

