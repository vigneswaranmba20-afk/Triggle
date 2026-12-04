"""Build the opt-in Grade 12 concept and practice review."""

import json
from pathlib import Path
import shutil

HERE = Path(__file__).resolve().parent


def bilingual(en, ta):
    return {"en": en, "ta": ta}


def lesson(chapter, slug, sections, exercise, title, intuition, rules, reasoning,
           application, caution, *, scene=None):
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
    from . import algebra, calculus, checkpoints, geometry, probability

    modules = (algebra, geometry, calculus, probability)
    lessons = [lesson for module in modules for lesson in module.LESSONS]
    items = [item for module in (*modules, checkpoints) for item in module.ITEMS]
    return {"lessons": lessons, "items": items}


def build_review(out):
    data = catalogue()
    # Stored as a versioned script so the existing offline worker precaches the
    # bank alongside the renderer. The standard build never copies these files.
    payload = json.dumps(data, ensure_ascii=False, separators=(",", ":"))
    (out / "infinity-content.js").write_text(
        f"window.InfinityContent = {payload};\n", encoding="utf-8"
    )
    for filename in ("infinity.css", "infinity.js", "infinity-models.js"):
        shutil.copyfile(HERE / filename, out / filename)
    path = out / "index.html"
    html = path.read_text(encoding="utf-8")
    html = html.replace("</head>", '<link rel="stylesheet" href="infinity.css"></head>', 1)
    scripts = "".join(
        f'<script src="{name}.js"></script>'
        for name in ("infinity-content", "infinity-models", "infinity")
    )
    hook = '<script src="reader.js"></script>'
    if html.count(hook) != 1:
        raise ValueError("Expected one Grade 12 reader script")
    path.write_text(html.replace(hook, scripts + hook), encoding="utf-8")
