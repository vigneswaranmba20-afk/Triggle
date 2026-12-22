"""Isolated build + Playwright browser verification for Grade 12 Chapters 5–8 worked examples (191 items, EN/TA, 360px & 390px)."""
import functools
from http.server import ThreadingHTTPServer
import json
import os
from pathlib import Path
import sys
import threading

from playwright.sync_api import expect, sync_playwright
from test_browser import Silent
from test_ch3_browser import SOCRATES_DATA, assert_socrates_paragraph


def open_detailed(page, qid, language, *, touch=True, held=False):
    """Exercise the reader expected by the authored route registry, not a DOM fallback."""
    if held or qid not in SOCRATES_DATA:
        expect(page.locator(".vp-toggle")).to_have_count(0)
        deep = page.locator("#deep")
        expect(deep).to_have_count(1)
        if deep.get_attribute("open") is None:
            if touch:
                deep.locator("summary").tap()
            else:
                deep.evaluate("d => d.open = true")
        expect(deep).to_have_attribute("open", "")
        return

    item = SOCRATES_DATA[qid]
    toggle = page.locator(".vp-toggle")
    panel = page.locator(".vp-panel")
    exam = toggle.locator('[data-mode="exam"]')
    detailed = toggle.locator('[data-mode="detailed"]')
    expect(page.locator("#deep")).to_have_count(0)
    expect(toggle).to_be_visible()
    expect(panel).to_be_visible()
    expect(exam).to_be_visible()
    expect(detailed).to_be_visible()

    # Mode is shared across SOCRATES routes; explicitly verify both states.
    if panel.get_attribute("data-mode") != "exam":
        exam.tap()
    expect(panel).to_have_attribute("data-mode", "exam")
    expect(exam).to_have_attribute("aria-pressed", "true")
    expect(detailed).to_have_attribute("aria-pressed", "false")
    marks = [step["m"] for step in item["steps"]]
    expect(panel).to_have_attribute("data-total", str(sum(marks)))
    expect(panel.locator(".vp-stage")).to_have_count(len(marks))
    assert [int(m.get_attribute("data-marks")) for m in panel.locator(".vp-mark").all()] == marks, qid
    expect(page.locator(".katex-error")).to_have_count(0)
    expect(page.locator(".answer")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (qid, language, "exam")

    detailed.tap()
    expect(panel).to_have_attribute("data-mode", "detailed")
    expect(detailed).to_have_attribute("aria-pressed", "true")
    expect(exam).to_have_attribute("aria-pressed", "false")
    expect(panel.locator(".vp-mark")).to_have_count(0)
    expect(panel.locator(".vp-stage")).to_have_count(len(marks) + 3)
    expect(panel.locator(".vp-stage").first).to_be_visible()
    suffix = "En" if language == "en" else "Ta"
    assert_socrates_paragraph(page, panel.locator(".vp-stage").first, item["plan" + suffix])
    assert_socrates_paragraph(page, panel.locator(".vp-stage").last, item["check" + suffix])
    expect(page.locator(".katex-error")).to_have_count(0)
    expect(page.locator(".answer")).to_be_visible()
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (qid, language, "detailed")


def run(build: Path):
    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Silent, directory=str(build)))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/"
    questions = json.loads((build / "questions.json").read_text(encoding="utf-8"))
    examples = [q for q in questions if q.get("kind") == "textbook-example" and q["chapter"] in (5, 6, 7, 8)]
    assert len(examples) == 191, len(examples)

    errors, missing = [], []
    try:
        with sync_playwright() as pw:
            browser = pw.chromium.launch(
                executable_path=os.environ.get("CHROMIUM_PATH") or None,
                args=["--no-sandbox"],
            )
            # 1. Navigation & UI checks at 360px and 390px
            for width in (360, 390):
                ctx = browser.new_context(viewport={"width": width, "height": 844}, is_mobile=True, has_touch=True, reduced_motion="reduce")
                page = ctx.new_page()
                page.on("pageerror", lambda e: errors.append(str(e)))
                page.on("response", lambda r: missing.append(r.url) if r.status == 404 else None)
                page.goto(url)

                for ch, expected_count in ((5, 41), (6, 56), (7, 72), (8, 22)):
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

            # 2. Sweep all 191 worked examples in EN and TA at 390px for KaTeX, SVG, and overflow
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
                    open_detailed(page, q["id"], lang, touch=False)
                    assert page.locator(".katex-error").count() == 0, f"KaTeX error on {q['id']} ({lang})"
                    assert page.locator(".answer").inner_text().strip(), f"Empty answer on {q['id']} ({lang})"
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), f"Overflow on {q['id']} ({lang})"
                    if q["chapter"] in (5, 6):
                        expect(page.locator(".nav-top .question-position")).to_have_count(1)
                        expect(page.locator("main > .breadcrumb")).to_have_count(1)
                        assert page.locator(".nav-top").evaluate("n => n.offsetHeight <= 48"), q["id"]
                        headings = page.locator(".vp-panel .vp-stage-heading").count()
                        assert page.locator(".vp-panel .platinum-number").count() == headings, q["id"]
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
    print("PASS 191/191 Grade 12 worked examples browser check (Ch 5-8, EN & TA, 360px/390px, KaTeX, SVGs, navigation, legacy/SOCRATES readers).")


if __name__ == "__main__":
    build_dir = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("/tmp/eureka-xii-batch02/build")
    run(build_dir)
