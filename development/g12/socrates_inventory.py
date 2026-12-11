"""Canonical SOCRATES route registry; generated from the release question bank.

No manually maintained exercise counts or route IDs. Exam history comes from the
versioned ECHO index. A parent exam question's total is not a subpart allocation.
"""
import json
from pathlib import Path
import re

from build import content, REPO

PILOT = "g12-ch6-ex6.1-q9"
PREFIX = "window.SocratesGrade12 = "


def load_data(path):
    text = Path(path).read_text(encoding="utf-8")
    assert text.startswith(PREFIX) and text.endswith(";\n"), "Invalid SOCRATES data wrapper"
    return json.loads(text[len(PREFIX):-2])


def required_figures():
    directory = REPO / "docs/curriculum/grade-12"
    required = {}
    for path in sorted(directory.glob("eureka-xii-batch-*-ledger.json")):
        ledger = json.loads(path.read_text(encoding="utf-8"))
        for row in ledger["records"] if "records" in ledger else ledger["items"]:
            # The first EUREKA ledger stored asset names in diagramStatus.
            status = row.get("diagramStatus", "")
            asset = row.get("diagramAsset") or (status if status.endswith(".svg") else None)
            if asset:
                rid = row["id"]
                assert rid not in required, f"Duplicate figure evidence for {rid}"
                required[rid] = asset
    return required


def inventory():
    rows = content()
    diagrams = required_figures()
    raw = (REPO / "site/exam-papers/echo-index.js").read_text(encoding="utf-8").strip()
    prefix = "window.TriggleEchoIndex="
    assert raw.startswith(prefix) and raw.endswith(";"), "Invalid ECHO index"
    echo = json.loads(raw[len(prefix):-1])
    records = {}
    for row in rows:
        rid = row["id"]
        chapter = int(row.get("chapter") or row["exercise"].split(".")[0])
        assert re.fullmatch(r"g12-ch(?:[1-9]|1[0-2])-[a-z0-9.-]+", rid), rid
        assert 1 <= chapter <= 12 and rid.startswith(f"g12-ch{chapter}-"), rid
        assert rid not in records
        exact = []
        for match in echo["byItem"].get(rid, []):
            # A whole-question exact match supplies total marks. An exam
            # subpart may instead repeat the entire parent's mark total.
            if match[2] == "EXACT" and not match[4] and not any(match[6:]):
                session = echo["sessions"]["12/" + match[1]]
                marks = match[5]
                if type(marks) is int and marks in (1, 2, 3, 5):
                    item = {"session": session[1], "question": str(match[3]), "marks": marks}
                    if item not in exact:
                        exact.append(item)
        records[rid] = {
            "id": rid,
            "chapter": chapter,
            "exercise": row["exercise"],
            "example": row.get("kind") == "textbook-example",
            "mcq": bool(row.get("options")),
            "exact": exact,
        }
        if "assessmentHold" in row:
            records[rid]["assessmentHold"] = row["assessmentHold"]
        if row.get("assessmentOverlay"):
            records[rid]["assessmentOverlay"] = True
        if "figure" in row:
            figure = row["figure"]
            records[rid]["figure"] = {key: figure[key] for key in ("src", "placement") if key in figure}
        if rid in diagrams:
            records[rid]["requiredFigure"] = diagrams[rid]
    assert len(records) == 1563, ("Unexpected canonical bank size", len(records))
    assert sum(r["example"] for r in records.values()) == 467
    assert {r["chapter"] for r in records.values()} == set(range(1, 13))
    assert PILOT in records
    return records


if __name__ == "__main__":
    print(json.dumps(inventory(), ensure_ascii=False, separators=(",", ":")))
