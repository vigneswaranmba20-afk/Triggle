"""Browser checks for the opt-in lessons. Start the review build on port 3000."""

import argparse
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

VIEWPORTS = [(320,568), (360,800), (390,844), (412,915), (768,1024), (1280,900), (844,390)]


def check(url, screenshots):
    screenshots.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH", "/usr/bin/chromium"))
        context = browser.new_context(viewport={"width": 390, "height": 844},
                                      is_mobile=True, has_touch=True, reduced_motion="reduce")
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))

        def go(route):
            page.goto(url + "#" + route)
            page.wait_for_function("hash => document.querySelector('main').dataset.route === hash", arg=route)
            page.locator("h1").wait_for()
            assert page.locator("main h1").count() == 1, route

        def no_overflow(route):
            page.evaluate("document.fonts.ready")
            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), route
            assert not page.locator(".katex-error").count(), (route, page.locator(".katex-error").all_text_contents())

        go("chapter-1")
        page.locator('a[href="#practice/1"]').tap()
        page.get_by_label("Mode").select_option("exam")
        page.get_by_label("Question source").select_option("original")
        page.get_by_role("button", name="Start practice").tap()
        assert page.locator("input[type=radio]").count() == 4
        assert not page.get_by_text("Hint", exact=True).count()
        assert not page.get_by_text("Worked reasoning").count()
        page.locator(".infinity-option").nth(0).tap()
        page.get_by_role("button", name="Next →").tap()
        page.get_by_role("button", name="← Previous").tap()
        assert page.locator("input[type=radio]").nth(0).is_checked()
        page.locator("#language").tap()
        assert page.locator("input[type=radio]").nth(0).is_checked()
        page.reload()
        page.locator("input:checked").wait_for()
        page.locator("#language").tap()
        page.get_by_text("Finish session", exact=True).tap()
        page.get_by_role("button", name="Submit answers").tap()
        assert "0 correct" in page.locator(".infinity-summary").inner_text()
        page.get_by_role("button", name="Retry missed questions").tap()
        assert not page.locator("input:checked").count()
        assert not page.get_by_text("Worked reasoning").count()

        go("concept/g12-ch7-secant-to-tangent")
        range_input = page.get_by_role("slider")
        range_input.focus()
        range_input.press("Home")
        range_input.press("ArrowRight")
        assert range_input.input_value() == "-0.75"
        page.get_by_role("button", name="Reset").tap()
        assert range_input.input_value() == "1"
        for _ in range(4):
            range_input.press("ArrowLeft")
        assert range_input.input_value() == "0"
        assert page.get_by_text("The tangent uses the limit.", exact=False).count()
        page.get_by_role("link", name="Try it").tap()
        page.get_by_role("button", name="Start practice").tap()
        page.get_by_text("Hint", exact=True).tap()
        assert not page.get_by_text("Worked reasoning").count()
        page.locator(".infinity-option").nth(0).tap()
        page.get_by_role("button", name="Check answer").tap()
        assert "Correct" in page.locator(".infinity-result").inner_text()
        page.get_by_text("Worked reasoning").tap()
        assert "Differentiate" in page.locator(".infinity-result").inner_text()

        go("practice/1")
        page.evaluate("localStorage.removeItem('g12-infinity-practice-v1:1')")
        page.reload()
        page.get_by_text("Textbook questions with a source discrepancy").tap()
        assert page.locator('a[href="#g12-ch1-ex1.8-q22"]').is_visible()

        data = page.evaluate("window.InfinityContent")
        by_chapter = {entry["chapter"]: entry for entry in reversed(data["lessons"])}
        chapter_routes = [f"concept/{by_chapter[chapter]['id']}" for chapter in sorted(by_chapter)]
        original_page = page
        for width, height in VIEWPORTS:
            device = browser.new_context(viewport={"width": width, "height": height},
                                         is_mobile=width < 1000, has_touch=True, reduced_motion="reduce")
            page = device.new_page()
            page.on("pageerror", lambda error: errors.append(str(error)))
            go("home")
            for lang in ("en", "ta"):
                if page.locator("html").get_attribute("lang") != lang:
                    page.locator("#language").tap()
                for route in chapter_routes:
                    go(route)
                    no_overflow(route)
                    if width == 390:
                        page.screenshot(path=screenshots / f"{route.split('/')[-1]}-{lang}-390.png", full_page=True)
                for chapter in (1, 7, 12):
                    route = f"practice/{chapter}"
                    go(route)
                    no_overflow(route)
                    if width == 390:
                        page.screenshot(path=screenshots / f"practice-{chapter}-{lang}-390.png", full_page=True)
            device.close()
        page = original_page
        for lang in ("en", "ta"):
            if page.locator("html").get_attribute("lang") != lang:
                page.locator("#language").tap()
            for entry in data["lessons"]:
                route = "concept/" + entry["id"]
                go(route)
                no_overflow(route)
                if entry["scene"]:
                    for slider in page.get_by_role("slider").all():
                        slider.press("Home")
                        no_overflow(route)
                        slider.press("End")
                        no_overflow(route)

        worker = page.evaluate("navigator.serviceWorker.ready.then(r => Boolean(r.active))")
        assert worker
        context.set_offline(True)
        go("concept/g12-ch9-signed-area-and-definite-integral")
        assert page.get_by_role("slider").count() == 1
        go("practice/10")
        assert page.get_by_role("button", name="பயிற்சியைத் தொடங்குக").count() == 1
        assert not errors, errors
        print(json.dumps({"lessonCount": len(data["lessons"]), "originalCount": len(data["items"]),
                          "representativeChapterRoutes": len(chapter_routes), "checkedViewports": VIEWPORTS}))
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", default="http://127.0.0.1:3000/")
    parser.add_argument("--screenshots", type=Path, required=True)
    args = parser.parse_args()
    check(args.url, args.screenshots)
