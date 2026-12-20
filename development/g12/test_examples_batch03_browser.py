"""Isolated build + Playwright browser verification for Grade 12 Chapters 9–12 worked examples (140 items, EN/TA, 360/390/412px)."""
from mobile_viewports import viewport_height
import functools
from http.server import ThreadingHTTPServer
import json
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright
from test_browser import Silent
from test_examples_batch02_browser import open_detailed
from test_ch3_browser import SOCRATES_DATA, assert_socrates_paragraph

def run(build: Path):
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
            # 1. Navigation & UI checks at 360/390/412px
            for width in (360, 390, 412):
                ctx = browser.new_context(viewport={"width": width, "height": viewport_height(width, 844)}, is_mobile=True, has_touch=True, reduced_motion="reduce")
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
                    qid = f"g12-ch{ch}-example-{ch}.1"
                    open_detailed(page, qid, "en")
                    page.locator("#language").tap()
                    expect(page.locator("html")).to_have_attribute("lang", "ta")
                    expect(page.locator("h1")).to_contain_text(f"எடுத்துக்காட்டு {ch}.1")
                    if qid in SOCRATES_DATA:
                        expect(page.locator(".vp-panel")).to_have_attribute("data-mode", "detailed")
                        expect(page.locator('.vp-toggle [data-mode="detailed"]')).to_have_attribute("aria-pressed", "true")
                        assert_socrates_paragraph(
                            page, page.locator(".vp-panel .vp-stage").first, SOCRATES_DATA[qid]["planTa"]
                        )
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
                    held = lang in q.get("assessmentHold", [])
                    open_detailed(page, q["id"], lang, touch=False, held=held)
                    expect(page.locator(".assessment-hold")).to_have_count(int(held))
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
    print("PASS 140/140 Grade 12 worked examples browser check (Ch 9-12, EN & TA, 360/390/412px, KaTeX, SVGs, navigation, legacy/SOCRATES readers).")


if __name__ == "__main__":
    build_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/eureka-xii-batch03/build")
    run(build_dir)
