"""Estimated difficulty for the maintained Class 12 reader, by stable question ID."""

import json
from pathlib import Path

from infinity import textbook_holds
from infinity.textbook_mcq_meta import MCQ_DIFFICULTIES

HERE = Path(__file__).resolve().parent
LEVELS = frozenset(("easy", "medium", "hard"))
ALIASES = {
    "difficult": "hard", "moderate": "medium", "challenging": "hard",
    "foundation": "easy", "standard": "medium", "challenge": "hard",
}


def level(value):
    return value if value in LEVELS else ALIASES.get(value)


def textbook_difficulty(rows):
    """Combine authored exercise decisions, earlier audits and MCQ metadata."""
    decisions = json.loads((HERE / "edition2025/difficulty.json").read_text(encoding="utf-8"))
    shared = (HERE.parents[1] / "site/data/problem-difficulty.js").read_text(encoding="utf-8")
    previous, _ = json.JSONDecoder().raw_decode(shared.split("const metadata=", 1)[1].lstrip())
    questions = {row["id"]: row for row in rows}
    prior = {
        qid: level(entry["level"])
        for qid, entry in previous["entries"].items()
        if qid in questions and entry["grade"] == 12
    }
    reviewed = decisions["levels"]
    holds = dict(decisions["review"])
    mcq_review_reasons = {
        "language_specific_key": "The English and Tamil questions have different correct options.",
        "no_unique_key": "The printed choices have no unique correct answer.",
        "reviewed_unlisted_solution": "The mathematically valid answer is absent from the printed choices.",
    }
    for qid, reason in textbook_holds(rows).items():
        if reason in mcq_review_reasons:
            holds[qid] = mcq_review_reasons[reason]
        else:
            record = json.loads((HERE.parents[1] / reason).read_text(encoding="utf-8"))
            holds[qid] = record["questions"][questions[qid]["key"]]["sourceDiscrepancy"]
    assert prior.keys().isdisjoint(reviewed), "An earlier reviewed estimate was overwritten"
    assert (reviewed.keys() | holds.keys()) <= questions.keys(), "Unknown question in difficulty decisions"
    assert MCQ_DIFFICULTIES.keys() == {qid for qid, row in questions.items() if "options" in row}
    ratings = {**prior, **reviewed, **{qid: level(value) for qid, value in MCQ_DIFFICULTIES.items()}}
    assert set(ratings.values()) <= LEVELS, "Invalid difficulty estimate"
    assert ratings.keys() | holds.keys() == questions.keys(), "A question needs a difficulty decision"
    return {qid: value for qid, value in ratings.items() if qid not in holds}, holds
