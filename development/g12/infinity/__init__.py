"""Build the opt-in Grade 12 concept and practice review."""

import json
from pathlib import Path
import shutil

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[2]


def bilingual(en, ta):
    return {"en": en, "ta": ta}


def lesson(chapter, slug, sections, exercise, title, intuition, rules, reasoning,
           application, caution, *, scene=None, extra_scene=None):
    return {
        "id": f"g12-ch{chapter}-{slug}",
        "chapter": chapter,
        "sections": sections.split(),
        "exercise": exercise,
        "title": bilingual(*title),
        "intuition": bilingual(*intuition),
        "rules": rules,
        "reasoning": bilingual(*reasoning),
        "application": bilingual(*application),
        "caution": bilingual(*caution),
        "scene": scene,
        **({"extraScene": extra_scene} if extra_scene else {}),
    }


def item(concept, slug, difficulty, stem, hint, solution, correct, options):
    question_id = f"{concept['id']}-{slug}"
    return {
        "id": question_id,
        "concept": concept["id"],
        "chapter": concept["chapter"],
        "difficulty": difficulty,
        "stem": bilingual(*stem),
        "hint": bilingual(*hint),
        "solution": bilingual(*solution),
        "correct": f"{question_id}-{correct}",
        "options": [
            {"id": f"{question_id}-{i}", "math": tex, "feedback": bilingual(en, ta)}
            for i, (tex, en, ta) in enumerate(options, 1)
        ],
    }


def catalogue():
    from . import algebra, calculus, checkpoints, checkpoints_v12, geometry, legacy_checkpoints, probability

    modules = (algebra, geometry, calculus, probability)
    lessons = [lesson for module in modules for lesson in module.LESSONS]
    items = [item for module in (*modules, checkpoints, checkpoints_v12, legacy_checkpoints) for item in module.ITEMS]
    return {
        "lessons": lessons,
        "legacyConcepts": legacy_checkpoints.LEGACY_CONCEPTS,
        "items": items,
    }


def textbook_holds(rows):
    questions = {row["id"]: row for row in rows if "options" in row}
    holds = {}
    for qid, row in questions.items():
        if row.get("correctByLanguage"):
            holds[qid] = "language_specific_key"
        elif len(row["correct"]) != 1:
            holds[qid] = "no_unique_key"
    sources = REPO / "site/data/textbook-fidelity"
    for path in sorted(sources.glob("g12*.json")):
        data = json.loads(path.read_text(encoding="utf-8"))
        if not isinstance(data.get("questions"), dict):
            continue
        for key, source in data["questions"].items():
            qid = f"g12-ch{data.get('chapter')}-ex{data.get('exercise')}-q{key}"
            if qid in questions and isinstance(source, dict) and source.get("sourceDiscrepancy"):
                holds.setdefault(qid, str(path.relative_to(REPO)))
    for qid in ("g12-ch7-ex7.10-q5", "g12-ch11-ex11.6-q11"):
        if qid in questions:
            holds.setdefault(qid, "reviewed_unlisted_solution")
    # Exercise 1.8 Q22 has two proven roots in the printed interval. This
    # exception applies only while the canonical bilingual key is exactly [2, 4].
    q22 = "g12-ch1-ex1.8-q22"
    row = questions.get(q22, {})
    if row.get("correct") == [2, 4] and not row.get("correctByLanguage") and not row.get("assessmentHold"):
        holds.pop(q22, None)
    return holds


def build_review(out, rows):
    from .revision import revision_index
    from .textbook_mcq_meta import build_textbook_meta, concept_checks

    data = catalogue()
    holds = textbook_holds(rows)
    data["textbookHolds"] = list(holds)
    data["textbookMeta"] = build_textbook_meta(rows, holds)
    data["conceptChecks"] = concept_checks()
    data["revision"] = revision_index(data, rows)
    # Stored as a versioned script so the existing offline worker precaches the
    # bank alongside the renderer. The standard build never copies these files.
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    (out / "infinity-content.js").write_text(
        f"window.InfinityContent = {payload};\n", encoding="utf-8"
    )
    for filename in ("infinity.css", "infinity.js", "infinity-models.js", "infinity-spatial.js"):
        shutil.copyfile(HERE / filename, out / filename)
    for filename in ("origami.css", "origami.js", "ver-glyph.js"):
        shutil.copyfile(REPO / "site" / "assets" / filename, out / filename)
    path = out / "index.html"
    html = path.read_text(encoding="utf-8")
    html = html.replace("</head>", '<link rel="stylesheet" href="origami.css"><link rel="stylesheet" href="infinity.css"></head>', 1)
    scripts = "".join(
        f'<script src="{name}.js"></script>'
        for name in ("ver-glyph", "origami", "infinity-content", "infinity-models", "infinity")
    )
    hook = '<script src="reader.js"></script>'
    if html.count(hook) != 1:
        raise ValueError("Expected one Grade 12 reader script")
    path.write_text(html.replace(hook, scripts + hook), encoding="utf-8")
