"""Isolated build + Playwright browser verification for Grade 12 Chapters 9–12 worked examples (140 items, EN/TA, 320px & 390px)."""
import functools
from http.server import ThreadingHTTPServer
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import threading

from playwright.sync_api import expect, sync_playwright
from test_browser import Silent

HERE = Path(__file__).resolve().parent
REPO = HERE.parents[1]


def build_isolated_preview(out: Path):
    """Build an isolated Grade 12 preview in `out` combining main's base with Ch 9–12 examples and Batch 01's #examples-{ch} UI."""
    if out.exists():
        shutil.rmtree(out)
    out.mkdir(parents=True, exist_ok=True)
    subprocess.run([sys.executable, str(HERE / "build.py"), str(out)], check=True)

    # Overlay Batch 01's #examples-{ch} reader.js & infinity.js interface in the isolated build only
    for rel, target in (
        ("development/g12/web/reader.js", "reader.js"),
        ("development/g12/infinity/infinity.js", "infinity.js"),
        ("development/g12/infinity/infinity.css", "infinity.css"),
    ):
        blob = subprocess.check_output(["git", "show", f"origin/feat/eureka-xii-batch-01:{rel}"], cwd=REPO)
        (out / target).write_bytes(blob)

    # Append Ch 9–12 examples and difficulty to questions.json in the isolated build
    from edition2025 import ch9_examples, ch10_examples, ch11_examples, ch12_examples
    ex_rows = (
        ch9_examples.records()
        + ch10_examples.records()
        + ch11_examples.records()
        + ch12_examples.records()
    )
    diff_data = json.loads((HERE / "edition2025/examples_batch03_difficulty.json").read_text(encoding="utf-8"))["levels"]
    for r in ex_rows:
        r["difficulty"] = diff_data[r["id"]]

    q_path = out / "questions.json"
    existing = json.loads(q_path.read_text(encoding="utf-8"))
    existing.extend(ex_rows)
    q_path.write_text(json.dumps(existing, ensure_ascii=False), encoding="utf-8")


def run(build: Path):
    build_isolated_preview(build)
    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Silent, directory=str(build)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/"
    questions = json.loads((build / "questions.json").read_text(encoding="utf-8"))
    examples = [q for q in questions if q.get("kind") == "textbook-example" and q["chapter"] in (9, 10, 11, 12)]
    assert len(examples) == 140, len(examples)

    errors, missing = [], []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(
                executable_path=os.environ.get("CHROMIUM_PATH") or "/usr/bin/google-chrome",
                args=["--no-sandbox"],
            )
            # 1. Navigation & UI checks at 320px and 390px
            for width in (320, 390):
                ctx = browser.new_context(viewport={"width": width, "height": 844}, is_mobile=True, has_touch=True, reduced_motion="reduce")
                page = ctx.new_page()
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.on("response", lambda r: missing.append(r.url) if r.status == 404 else None)
                page.goto(url)

                for ch, expected_count in ((9, 69), (10, 30), (11, 22), (12, 19)):
                    page.goto(url + f"#chapter-{ch}")
                    tile = page.locator(f'a[href="#examples-{ch}"]')
                    expect(tile).to_be_visible()
                    tile.tap()
                    expect(page.locator(".exercise-grid a")).to_have_count(expected_count)
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"Overflow at #examples-{ch} ({width}px)"

                    page.locator(".exercise-grid a").first.tap()
                    expect(page.locator("main")).to_have_attribute("data-route", f"g12-ch{ch}-example-{ch}.1")
                    expect(page.locator("h1")).to_contain_text(f"Example {ch}.1")
                    page.locator("#deep summary").tap()
                    expect(page.locator("#deep")).to_have_attribute("open", "")
                    page.locator("#language").tap()
                    expect(page.locator("html")).to_have_attribute("lang", "ta")
                    expect(page.locator("h1")).to_contain_text(f"எடுத்துக்காட்டு {ch}.1")
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"TA overflow at ch{ch} ex1 ({width}px)"
                    page.locator(".nav-top a.next").tap()
                    expect(page.locator("main")).to_have_attribute("data-route", f"g12-ch{ch}-example-{ch}.2")
                    page.locator("#language").tap()
                ctx.close()

            # 2. Sweep all 140 worked examples in EN and TA at 390px for KaTeX, SVG, and overflow
            ctx = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True, has_touch=True, reduced_motion="reduce")
            page = ctx.new_page()
            page.on("pageerror", lambda e: errors.append(str(e)))
            page.on("response", lambda r: missing.append(r.url) if r.status == 404 else None)
            page.goto(url)
            for lang in ("en", "ta"):
                if page.locator("html").get_attribute("lang") != lang:
                    page.locator("#language").tap()
                for q in examples:
                    page.evaluate("(id) => location.hash = id", q["id"])
                    page.wait_for_function('(id) => document.querySelector("main").dataset.route === id', arg=q["id"])
                    page.locator("#deep").evaluate("d => d.open = true")
                    assert page.locator(".katex-error").count() == 0, f"KaTeX error on {q['id']} ({lang})"
                    assert page.locator(".answer").inner_text().strip(), f"Empty answer on {q['id']} ({lang})"
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"Overflow on {q['id']} ({lang})"
                    if "figure" in q:
                        if page.locator(".solution-figure").count():
                            page.locator(".solution-figure").evaluate("d => d.open = true")
                        img = page.locator(".question-figure img")
                        expect(img).to_be_visible()
                        page.wait_for_function('document.querySelector(".question-figure img")?.naturalWidth > 0')
                        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"Figure overflow on {q['id']} ({lang})"
            ctx.close()
            browser.close()
    finally:
        server.shutdown()

    assert not errors, f"Page errors: {errors}"
    assert not missing, f"404 assets: {missing}"
    print("PASS 140/140 Grade 12 worked examples browser check (Ch 9-12, EN & TA, 320px/390px, KaTeX, SVGs, navigation).")


if __name__ == "__main__":
    build_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/eureka-xii-batch03/build")
    run(build_dir)
