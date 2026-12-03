"""Regenerate the Grade 12 exam locator inventory using publisher PDFs.

Requires Poppler (pdfinfo and pdftotext). No exam wording is emitted.
"""
import argparse
import hashlib
import json
import re
import subprocess
from collections import Counter
from pathlib import Path
from urllib.request import urlretrieve

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[2]
MANIFEST = ROOT / "development/g12/exam-papers/manifest.json"
NUMBER = re.compile(r"^ {0,7}(\d{1,2})\.(?=\s)", re.M)
PARTS = (
    ("I", 1, 20, 1, 20, []),
    ("II", 21, 30, 2, 7, [30]),
    ("III", 31, 40, 3, 7, [40]),
    ("IV", 41, 47, 5, 7, []),
)


def require(condition, message):
    if not condition:
        raise ValueError(message)


def extract(pdf, start, end):
    return subprocess.check_output(
        ["pdftotext", "-layout", "-f", str(start), "-l", str(end), str(pdf), "-"],
        text=True,
    ).removesuffix("\f").split("\f")


def verified_pdf(path, identity, page_count):
    require(path.stat().st_size == identity["fileSizeBytes"], f"Byte count: {path}")
    with path.open("rb") as source:
        require(hashlib.file_digest(source, "sha256").hexdigest() == identity["sha256"],
                f"SHA-256: {path}")
    info = subprocess.check_output(["pdfinfo", str(path)], text=True)
    require(re.search(rf"^Pages:\s+{page_count}$", info, re.M), f"Page count: {path}")


def inventory(paper, sources, fetch):
    paper_id = paper["id"]
    official = paper["officialSource"]
    bounds = paper["pageRange"]
    source = sources / f"{paper_id}.pdf"
    if fetch and not source.exists():
        partial = source.with_suffix(".download")
        urlretrieve(official["pdfUrl"], partial)
        verified_pdf(partial, official, bounds["officialTotalPages"])
        partial.replace(source)
    verified_pdf(source, official, bounds["officialTotalPages"])
    local = paper["mathsOnlyPdf"]
    extract_path = MANIFEST.parent / local["path"]
    verified_pdf(extract_path, local, bounds["count"])
    pages = extract(source, bounds["start"], bounds["end"])
    require([page.split() for page in pages] ==
            [page.split() for page in extract(extract_path, 1, bounds["count"])],
            f"Page text: {paper_id}")
    header = pages[0]
    booklet = paper["subject"]["code"]
    series = re.search(r"^\s*([A-Z])[ \t]+Register Number", header, re.M)
    require(series, f"Paper series: {paper_id}")
    require(f"!{booklet}Mathematics!" in header and "PART - III" in header
            and "Tamil & English Version" in header and "Maximum Marks : 90" in header
            and "Time Allowed : 3.00 Hours" in header, f"Cover: {paper_id}")
    require(re.search(r"No\. of Printed Pages\s*:\s*" + str(bounds["count"]) + r"\b", header),
            f"Printed boundaries: {paper_id}")
    require(all(re.search(rf"^\s*{booklet}\s+{n}\s*$|^\s*{n}\s+{booklet}\s*$", page, re.M)
                for n, page in enumerate(pages[1:], 2)), f"Running headers: {paper_id}")

    # Preserve offsets while locating question starts, choices, and subparts.
    joined = "\f".join(pages)
    starts = tuple(NUMBER.finditer(joined))
    require([int(match[1]) for match in starts] == list(range(1, 48)), f"Numbering: {paper_id}")
    require(all(re.search(rf"\b{attempt}\s*[x×]\s*{marks}\s*=\s*{attempt * marks}\b", joined)
                for _, _, _, marks, attempt, _ in PARTS), f"Marks: {paper_id}")
    require(all(re.search(rf"Question No\. {number} is compulsory\.", joined, re.I)
                for number in (30, 40)), f"Compulsory labels: {paper_id}")

    records = []
    for i, start in enumerate(starts):
        number = int(start[1])
        end = starts[i + 1].start() if i + 1 < len(starts) else len(joined)
        block = joined[start.end():end]
        part, _, _, marks, _, compulsory = next(row for row in PARTS if row[1] <= number <= row[2])
        choices = [None]
        if part == "IV":
            markers = list(re.finditer(r"(?m)^[ \t]*\(([ABab])\)", block))
            require("".join(marker[1] for marker in markers).lower() == "abab"
                    and re.search(r"^[ \t]*OR[ \t]*$", block, re.M),
                    f"Printed alternatives: {paper_id} Q{number}")
            choices = ["a", "b"]
        elif part == "I":
            for option in "abcd":
                require(f"({option})" in block and f"({option.upper()})" in block,
                        f"MCQ choices: {paper_id} Q{number} ({option})")

        for choice in choices:
            # Start at the Tamil alternative where it is separate. Some booklets
            # interleave media within each alternative. The source locator includes
            # all starts so that both passages can be found even across a page break.
            segment = block
            source_starts = [start.start()]
            if choice:
                spans = [(marker.end(),
                          markers[j + 1].start() if j + 1 < len(markers) else len(block))
                         for j, marker in enumerate(markers) if marker[1].lower() == choice]
                segment = "\n".join(block[a:b] for a, b in spans)
                source_starts = [start.end() + a for a, _ in spans]
            # End-of-section instructions belong to the next section, even when
            # printed on the same page as the preceding question.
            segment = re.split(r"(?m)^.* / PART -", segment, maxsplit=1)[0]
            anchor = f"{paper_id}-q{number:02d}" + (f"-{choice}" if choice else "")
            subparts = list(dict.fromkeys(re.findall(r"\((i{1,3}|iv)\)", segment)))
            source_pages = sorted({bounds["start"] + joined.count("\f", 0, offset)
                                   for offset in source_starts})
            records.append({
                "id": anchor,
                "printedNumber": number,
                "alternative": choice,
                "part": part,
                "marks": marks,
                "requirement": ("choose_one_alternative" if choice else
                                "compulsory" if part == "I" or number in compulsory else
                                "optional_within_part"),
                "answerChoices": list("abcd") if part == "I" else [],
                "pdfPages": source_pages,
                "taskIds": [f"{anchor}-{label}" for label in subparts] or [anchor],
            })

    return {
        "id": paper_id, "grade": paper["grade"], "year": paper["year"],
        "session": paper["session"], "language": paper["language"],
        "subject": paper["subject"], "series": series[1], "marks": paper["marks"],
        "durationMinutes": paper["durationMinutes"], "pageRange": bounds,
        "officialSource": official, "repositoryExtract": local,
        "parts": [{"part": part, "start": first, "end": last, "marksEach": marks,
                   "answerCount": attempt, "compulsory": compulsory or (
                        list(range(first, last + 1)) if part in ("I", "IV") else [])}
                  for part, first, last, marks, attempt, compulsory in PARTS],
        "totals": {"printedNumbers": len(starts), "selectableRecords": len(records),
                   "atomicTasks": sum(len(record["taskIds"]) for record in records)},
        "records": records,
    }


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--sources", required=True, type=Path)
    parser.add_argument("--fetch", action="store_true", help="Download missing publisher packs")
    parser.add_argument("--check", action="store_true", help="Check the committed inventory")
    options = parser.parse_args()
    options.sources.mkdir(parents=True, exist_ok=True)
    manifest = json.loads(MANIFEST.read_text(encoding="utf-8"))
    papers = [inventory(paper, options.sources, options.fetch) for paper in manifest["papers"]]
    actual_subparts = {paper["year"]: {
        record["id"].split("-q")[-1]: len(record["taskIds"])
        for record in paper["records"] if len(record["taskIds"]) > 1
    } for paper in papers}
    expected_subparts = {2026: {"39": 3, "46-a": 4, "47-a": 3}, 2025: {"45-a": 2},
                         2024: {"42-a": 3}, 2023: {"42-b": 3}, 2022: {"46-a": 3}}
    require(actual_subparts == expected_subparts, f"Printed subparts: {actual_subparts}")
    totals = Counter()
    for paper in papers:
        totals.update(paper["totals"])
    output = {
        "schemaVersion": 1,
        "scope": "DGE Higher Secondary Second Year Part III Mathematics, main sessions only",
        "countingRule": "A/B alternatives are separate selectable records. MCQ distractors share one task. "
                        "Printed subparts are counted individually. Unlabelled compound instructions share a task ID.",
        "sourcePolicy": "Publisher URLs and locators only. No redistribution permission established.",
        "totals": dict(totals), "papers": papers,
    }
    file = HERE / "EXAM_SOURCE_INVENTORY.json"
    content = json.dumps(output, ensure_ascii=False, indent=2) + "\n"
    if options.check:
        require(file.read_text(encoding="utf-8") == content, "Committed inventory differs")
    else:
        file.write_text(content, encoding="utf-8")
    print(json.dumps(output["totals"]))


if __name__ == "__main__":
    main()
