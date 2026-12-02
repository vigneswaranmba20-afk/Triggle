"""Project only cleared Grade 12 content from the reviewer build onto the public site."""
from hashlib import sha256
from html import escape
import json
from pathlib import Path
import re
import shutil

HERE = Path(__file__).resolve().parent
MANIFEST = HERE / "public-release.json"
LEDGER = HERE.parents[1] / "docs/curriculum/grade-12/completion-ledger.json"
BASE = "/site/grade-12/"
ORIGIN = "https://samacheermaths.in"
LANGUAGES = ("en", "ta")
CONCEPTS = {
    "matrix": (1, {"labs.js", "glossary.json", "matrix-core.js"}, ["labs", *[f"lab-{i}" for i in range(10)]]),
    "complex": (2, {"complex-labs.js", "ch2_glossary.json"}, ["complex-labs", "complex-glossary",
                                                              *[f"complex-lab-{i}" for i in range(9)]]),
    "workshop": (1, {"workshop.js", "matrix-core.js", "matrix-concepts.js"},
                 ["workshop", *[f"workshop/{i}" for i in range(9)]]),
}
SHELL = {"reader.css", "reader.js", "matrix-concepts.css", "tamil.woff2", "Tamil-font-license.txt", "icon-192.png"}


def encoded(value):
    return json.dumps(value, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode()


def exercise_digest(rows, figures, preview):
    return sha256(encoded([rows, file_digests(figures, preview)])).hexdigest()


def file_digests(names, preview):
    return {name: sha256((preview / name).read_bytes()).hexdigest() for name in sorted(names)}


def bilingual(row):
    blocks = [*row["prompt"], *row["quick"], *row["deep"], row["answer"], *row.get("options", [])]
    if not all(row[key] for key in ("prompt", "quick", "deep")):
        return False
    return all(all(isinstance(block.get(lang), str) for lang in LANGUAGES)
               and (bool(block["en"].strip()) == bool(block["ta"].strip())
                    and (block["en"].strip() or block.get("math")))
               for block in blocks)


def approval_matches(approval, digest, label):
    if (not isinstance(approval, dict) or approval.get("sha256") != digest
            or not isinstance(approval.get("evidence"), str) or not approval["evidence"].strip()):
        raise ValueError(f"Grade 12 public clearance does not match {label}")


def project(preview, manifest):
    ledger = json.loads(LEDGER.read_text(encoding="utf-8"))["chapters"]
    inventory = {int(key.removeprefix("g12-ch")): tuple(chapter["exercises"]) for key, chapter in ledger.items()}
    if manifest.keys() != {"exercises", "concepts"} or not all(isinstance(v, dict) for v in manifest.values()):
        raise ValueError("Invalid Grade 12 public release manifest")
    by_exercise = {}
    for row in json.loads((preview / "questions.json").read_bytes()):
        by_exercise.setdefault(row["exercise"], []).append(row)
    public_rows, content_files, concepts = [], set(), {}
    for exercise, approval in manifest["exercises"].items():
        if not re.fullmatch(r"[1-9]\d*\.[1-9]\d*", exercise):
            raise ValueError(f"Invalid Grade 12 exercise: {exercise}")
        chapter = exercise.split(".")[0]
        expected = ledger.get(f"g12-ch{chapter}", {}).get("exercises", {}).get(exercise, {})
        rows = by_exercise.get(exercise, [])
        if (not rows or len(rows) != expected.get("terminalItems")
                or {row["id"] for row in rows} != expected["questions"].keys()
                or not all(bilingual(row) for row in rows)):
            raise ValueError(f"Grade 12 public exercise is incomplete: {exercise}")
        figures = {row["figure"]["src"] for row in rows if "figure" in row}
        if not all(re.fullmatch(r"[a-z0-9-]+\.svg", name) for name in figures):
            raise ValueError(f"Invalid Grade 12 figure path in {exercise}")
        approval_matches(approval, exercise_digest(rows, figures, preview), exercise)
        content_files.update(figures)
        public_rows.extend(rows)
    for name, approval in manifest["concepts"].items():
        if name not in CONCEPTS:
            raise ValueError(f"Unknown Grade 12 concept group: {name}")
        chapter, files, routes = CONCEPTS[name]
        approval_matches(approval, sha256(encoded(file_digests(files, preview))).hexdigest(), name)
        content_files.update(files)
        concepts[name] = (chapter, routes)
    return inventory, public_rows, content_files, concepts


def route_path(route, lang):
    if route == "home" and lang == "en":
        return BASE
    return BASE + ("ta-" if lang == "ta" else "") + route.replace("/", "-") + "/"


def titles(route):
    if route == "home":
        return "Class 12 Mathematics", "12 ஆம் வகுப்பு கணிதம்"
    if route.startswith("chapter-"):
        number = route.removeprefix("chapter-")
        return f"Chapter {number}", f"அத்தியாயம் {number}"
    if route.startswith("ex-"):
        exercise = route.removeprefix("ex-")
        return f"Exercise {exercise}", f"பயிற்சி {exercise}"
    if route.startswith("g12-"):
        exercise, question = re.fullmatch(r"g12-ch\d+-ex([\d.]+)-q(.+)", route).groups()
        return f"Exercise {exercise}, Question {question}", f"பயிற்சி {exercise}, வினா {question}"
    if route in ("labs", "complex-labs"):
        return ("Matrix concepts", "அணி கருத்துகள்") if route == "labs" else ("Complex number concepts", "கலப்பெண் கருத்துகள்")
    if route == "complex-glossary":
        return "Complex number symbol guide", "கலப்பெண் குறியீட்டு வழிகாட்டி"
    if route.startswith("workshop"):
        suffix = f" {int(route.split('/')[1]) + 1}" if "/" in route else ""
        return "Matrix workshop" + suffix, "அணிப் பயிற்சிக்கூடம்" + suffix
    number = int(route.rsplit("-", 1)[1]) + 1
    return f"Concept {number}", f"கருத்து {number}"


def site_routes(inventory, rows, concepts):
    by_chapter = {ch: [] for ch in inventory}
    by_exercise = {}
    routes = {"home": []}
    for row in rows:
        chapter = row["chapter"]
        exercise = "ex-" + row["exercise"]
        if exercise not in by_exercise:
            by_chapter[chapter].append(exercise)
            by_exercise[exercise] = []
        by_exercise[exercise].append(row["id"])
        routes[row["id"]] = [exercise]
    routes.update(by_exercise)
    for chapter, group_routes in concepts.values():
        by_chapter[chapter].append(group_routes[0])
        routes[group_routes[0]] = group_routes[1:]
        for route in group_routes[1:]:
            routes[route] = [group_routes[0]]
    for chapter, children in by_chapter.items():
        route = f"chapter-{chapter}"
        if children:
            routes["home"].append(route)
            routes[route] = children
    return routes


def page(template, route, lang, routes, revision, scripts, chapter_titles):
    path = route_path(route, lang)
    level = 0 if path == BASE else 1
    prefix = "../" * level
    index = LANGUAGES.index(lang)
    label = lambda key: escape((chapter_titles.get(key) or titles(key))[index])
    title = label(route)
    alternate_links = "".join(
        f'<link rel="alternate" hreflang="{language}" href="{ORIGIN}{route_path(route, target)}">'
        for language, target in (("en", "en"), ("ta", "ta"), ("x-default", "en"))
    )
    template = template.replace('<html lang="en">', f'<html lang="{lang}" data-public-route="{route}" data-release="{revision}">', 1)
    template = template.replace('<meta name="robots" content="noindex,nofollow">', '')
    template = template.replace('<title>Class 12 · Samacheer Maths</title>',
                                f'<title>{title} · Samacheer Maths</title><link rel="canonical" href="{ORIGIN}{path}">{alternate_links}', 1)
    template = re.sub(r'<div id="preview-bar".*?(?=<main id="main")', '', template, flags=re.S)
    template = re.sub(r'<link rel="manifest"[^>]*>|<script src="([^"]+)"></script>',
                      lambda m: m[0] if m[1] in scripts else '', template)
    template = template.replace('<script src="reader.js">', '<script src="public-routes.js"></script><script src="reader.js">', 1)
    template = re.sub(r'((?:src|href)=")([^"#?]+\.(?:css|js|png))"',
                      lambda m: f'{m[1]}{prefix}{m[2]}?v={revision}"', template)
    links = "".join(f'<li><a href="{route_path(child, lang)}">{label(child)}</a></li>' for child in routes[route])
    home = route_path("home", lang)
    other = "ta" if lang == "en" else "en"
    template = template.replace('class="brand" href="#home"', f'class="brand" href="{home}"', 1)
    template = template.replace('id="site-home" class="home-icon" href="#home"', f'id="site-home" class="home-icon" href="/site/"', 1)
    return template.replace('tabindex="-1"></main>',
                            f'tabindex="-1"><h1>{title}</h1><ul>{links}</ul>'
                            f'<a hreflang="{other}" href="{route_path(route, other)}">{"தமிழ்" if lang == "en" else "English"}</a></main>', 1)


def build_public(site, manifest_path=MANIFEST):
    manifest = json.loads(Path(manifest_path).read_text(encoding="utf-8"))
    out = site / "grade-12"
    if out.exists():
        raise ValueError("Build Grade 12 public materials in a fresh staging directory")
    if manifest == {"exercises": {}, "concepts": {}}:
        return [], []
    preview = site / "g12-preview"
    inventory, rows, files, concepts = project(preview, manifest)
    routes = site_routes(inventory, rows, concepts)
    urls = {route: {lang: route_path(route, lang) for lang in LANGUAGES} for route in routes}
    files.update(SHELL)
    files.update(p.relative_to(preview).as_posix() for p in (preview / "vendor/katex").rglob("*") if p.is_file())
    scripts = {name for name in files if name.endswith(".js")}
    for name in sorted(files):
        target = out / name
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(preview / name, target)
    (out / "questions.json").write_bytes(encoded(rows))
    for name in ("glossary.json", "ch2_glossary.json"):
        if name not in files:
            (out / name).write_text("[]", encoding="utf-8")
    published = {"links": urls, "exercises": inventory}
    (out / "public-routes.js").write_bytes(b"window.TriggleGrade12Public=" + encoded(published) + b";\n")
    source = (HERE / "web/index.html").read_text(encoding="utf-8")
    revision = sha256(encoded([source, file_digests(
        [p.relative_to(out).as_posix() for p in out.rglob("*") if p.is_file()], out
    )])).hexdigest()[:16]
    chapter_titles = {
        key.replace("g12-ch", "chapter-"): (entry["title"], titles(key.replace("g12-ch", "chapter-"))[1])
        for key, entry in json.loads(LEDGER.read_text(encoding="utf-8"))["chapters"].items()
    }
    for route, variants in urls.items():
        for lang, url in variants.items():
            directory = out / url.removeprefix(BASE)
            directory.mkdir(parents=True, exist_ok=True)
            (directory / "index.html").write_text(page(source, route, lang, routes, revision, scripts, chapter_titles), encoding="utf-8")
    files = [BASE + p.relative_to(out).as_posix() for p in out.rglob("*") if p.is_file() and p.name != "index.html"]
    return sorted([*files, *(url for variants in urls.values() for url in variants.values())]), list(urls.values())
