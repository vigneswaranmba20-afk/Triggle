"""Regenerate the record completion ledger and machine-verification evidence."""
import argparse
from collections import Counter, defaultdict

from build_catalogue import FIGURES, PUBLIC, read, write
from build_inventory import HERE
from verify_earlier import check_earlier
from verify_pilot import check_pilot


def build(check):
    inventory = read(HERE / "EXAM_SOURCE_INVENTORY.json")
    pilot = read(HERE / "MARCH_2026_WORKING.json")["records"]
    earlier = read(HERE / "EARLIER_PAPERS_WORKING.json")["records"]
    working = pilot | earlier
    exact = read(HERE / "VERIFIED_TEXTBOOK_MAPPINGS.json")["questions"]
    projected = read(PUBLIC / "manifest.json")
    pilot_checks = check_pilot()
    earlier_checks = check_earlier(pilot_checks)
    math_checks = pilot_checks | earlier_checks

    records = {}
    exceptions = {}
    paper_totals = {}
    chapter_totals = defaultdict(Counter)
    for paper in inventory["papers"]:
        session = paper["id"].removeprefix("tn-dge-g12-").removesuffix("-maths")
        public = read(PUBLIC / f"{session}.json")
        assert not public["index"]["solutions"] and not public["prompts"]
        chapter_for = {row["id"]: row["chapter"] for row in public["index"]["questions"]}
        assert set(chapter_for) == {record["id"] for record in paper["records"]}
        paper_totals[paper["id"]] = dict(paper["totals"],
                                       bilingualAuthored=0, mathChecked=0, editorialHeld=0,
                                       sourceException=0, published=0, liveVerified=0, exactMappings=0)
        for src in paper["records"]:
            id = src["id"]
            chapter = f"g12-ch{chapter_for[id]}"
            draft = working.get(id)
            if draft:
                assert id in math_checks and draft["chapterId"] == chapter
            problem = draft and draft.get("sourceException")
            if problem:
                exceptions[id] = problem
            records[id] = {
                "paperId": paper["id"],
                "sourcePages": src["pdfPages"],
                "sourceStatus": "locator_verified_with_wording_exception" if problem else "locator_verified",
                "questionRedistribution": "official_pdf_locator_only",
                "taskIds": src["taskIds"],
                "chapterId": chapter,
                "concept": draft.get("concept") if draft else None,
                "mapping": "verified_exact" if id in exact else "related_primary_chapter",
                "solutionStatus": "bilingual_draft" if draft else "not_authored",
                "working": ("MARCH_2026_WORKING.json" if id in pilot else
                            "EARLIER_PAPERS_WORKING.json" if id in earlier else None),
                "machine": "passed" if draft else "pending",
                "tamilParity": "shared_equations_and_bilingual_prose_editorial_pending" if draft else "pending",
                "diagram": ("original_solution_figure_in_local_draft" if id in FIGURES
                            else "no_supplied_source_figure_seen_review_for_useful_solution_figure"),
                "editorial": "pending" if draft else "not_started",
                "publication": "held" if draft else "not_ready",
                "liveVerified": False,
            }
            row = paper_totals[paper["id"]]
            for key in ("bilingualAuthored", "mathChecked", "editorialHeld"):
                row[key] += bool(draft)
            row["sourceException"] += bool(problem)
            row["exactMappings"] += id in exact
            chapter_totals[chapter].update(records=1, tasks=len(src["taskIds"]),
                                           bilingualAuthored=int(bool(draft)), exactMappings=int(id in exact))
    assert set(math_checks) <= set(records) and set(exact) <= set(records) and not projected["draftPreview"]
    assert sum(row["records"] for row in chapter_totals.values()) == inventory["totals"]["selectableRecords"]
    assert sum(row["tasks"] for row in chapter_totals.values()) == inventory["totals"]["atomicTasks"]
    remaining = [id for id in records if id not in working]
    chapters = {f"g12-ch{n}": dict(chapter_totals[f"g12-ch{n}"]) for n in range(1, 13)}
    digest_evidence = {
        "schemaVersion": 1, "scope": "All selectable records across the five May 2022 and March 2023–2026 papers",
        "machineAssertions": sum(row["assertions"] for row in math_checks.values()),
        "mathCheckedRecords": len(math_checks), "pilotChecks": pilot_checks,
        "earlierBatchChecks": earlier_checks, "sourceExceptions": exceptions,
        "notYetMathChecked": remaining,
        "limitations": "Numerical cross-checks are not proofs. Some universal statements use a "
                       "written derivation plus a symbolic or finite check. Professional Tamil "
                       "editorial review and full solution-figure review are pending.",
    }
    completion = {
        "schemaVersion": 1, "papers": paper_totals, "chapters": chapters, "records": records,
        "notYetAuthored": remaining, "editorialHeld": list(working),
        "publicCandidate": "verified official locators only; working remains in local reviewer build",
    }
    write(HERE / "EXAMGUARD_VALIDATION_REPORT.json", digest_evidence, check)
    write(HERE / "EXAM_COMPLETION_LEDGER.json", completion, check)
    print(f"PASS evidence for {len(records)} locators, {len(math_checks)} math-checked drafts, "
          f"{len(remaining)} remaining and {len(exceptions)} wording or domain exceptions")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--check", action="store_true")
    build(parser.parse_args().check)
