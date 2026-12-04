"""Browser checks for the opt-in lessons. Start the review build on port 3000."""

import argparse
import json
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

VIEWPORTS = [(320,568), (360,800), (390,844), (412,915), (768,1024), (1280,900), (844,390)]


def check(url, screenshots, axe=None):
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

        def check_accessibility(route):
            if not axe:
                return
            if not page.evaluate("Boolean(window.axe)"):
                page.add_script_tag(path=axe)
            failures = page.evaluate("""async () => {
                const result = await axe.run(document, {runOnly:{type:'tag',
                    values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});
                return result.violations.map(entry => [entry.id, entry.nodes.map(node => node.target)]);
            }""")
            assert not failures, (route, failures)

        go("chapter-1")
        page.locator('a[href="#practice/1"]').tap()
        page.get_by_label("Mode").select_option("exam")
        page.get_by_label("Question source").select_option("original")
        page.get_by_role("button", name="Start practice").tap()
        assert page.locator("input[type=radio]").count() == 4
        check_accessibility("exam-question")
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
        check_accessibility("learn-feedback")

        go("practice/1")
        page.evaluate("localStorage.removeItem('g12-infinity-practice-v1:1')")
        page.reload()
        page.get_by_text("Textbook questions with a source discrepancy").tap()
        assert page.locator('a[href="#g12-ch1-ex1.8-q22"]').is_visible()
        # V1.2: Verify textbook MCQ Learn-mode hint disclosure and concept-specific choice feedback
        page.get_by_label("Question source").select_option("textbook")
        page.get_by_role("button", name="Start practice").tap()
        assert page.locator("input[type=radio]").count() == 4
        page.get_by_text("Hint", exact=True).tap()
        page.locator(".infinity-option").nth(0).tap()
        page.get_by_role("button", name="Check answer").tap()
        assert page.locator(".infinity-result").inner_text().strip()
        # V1.2: Verify legacy Ch 1 & Ch 2 concept routes inject scoped practice links and load MCQs
        for legacy_route, expected_target in [("lab-7", "practice/lab-7"), ("workshop/7", "practice/lab-7"),
                                              ("complex-lab-5", "practice/complex-lab-5"), ("complex-lab-8", "practice/complex-lab-8")]:
            go(legacy_route)
            no_overflow(legacy_route)
            btn = page.locator(f'a[href="#{expected_target}"]')
            assert btn.count() >= 1, (legacy_route, expected_target)
            btn.first.tap()
            page.wait_for_function("hash => document.querySelector('main').dataset.route === hash", arg=expected_target)
            no_overflow(expected_target)
            start_btn = page.get_by_role("button", name="Start practice")
            if start_btn.count():
                start_btn.tap()
            assert page.locator("input[type=radio]").count() == 4
            no_overflow(expected_target)

        data = page.evaluate("window.InfinityContent")
        by_chapter = {entry["chapter"]: entry for entry in reversed(data["lessons"])}
        new_v12_scenes = [
            "concept/g12-ch4-reciprocal-trig-inverses",
            "concept/g12-ch5-ellipse-hyperbola-parameters",
            "concept/g12-ch7-extrema-and-curve-sketching",
            "concept/g12-ch8-differentials-and-linearization",
            "concept/g12-ch10-first-order-ode-methods",
        ]
        chapter_routes = list(dict.fromkeys(
            [f"concept/{by_chapter[chapter]['id']}" for chapter in sorted(by_chapter)] + new_v12_scenes
        ))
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
                        check_accessibility(route)
                        page.screenshot(path=screenshots / f"{route.split('/')[-1]}-{lang}-390.png", full_page=True)
                for chapter in range(1, 13):
                    route = f"practice/{chapter}"
                    go(route)
                    no_overflow(route)
                    if width == 390 and chapter in (1, 7, 12):
                        check_accessibility(route)
                        page.screenshot(path=screenshots / f"practice-{chapter}-{lang}-390.png", full_page=True)
                    if width == 390:
                        start = page.locator('form:has(.infinity-form) button[type="submit"]')
                        if start.count():
                            page.locator('.infinity-form select').first.select_option('original')
                            start.tap()
                        assert page.locator('input[type="radio"]').count() == 4
                        no_overflow(route)
                        page.screenshot(path=screenshots / f"question-{chapter}-{lang}-390.png", full_page=True)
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
    parser.add_argument("--axe", type=Path)
    args = parser.parse_args()
    check(args.url, args.screenshots, args.axe)
