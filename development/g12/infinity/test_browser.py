"""Full-bank, responsive layout, accessibility and persistence checks for Grade 12 Infinity."""

import argparse
import json
import os
from pathlib import Path

from playwright.sync_api import expect, sync_playwright

VIEWPORTS = [(320, 568), (360, 800), (390, 844), (412, 915), (430, 932),
             (768, 1024), (1280, 900), (844, 390)]


def check(url, screenshots, axe=None):
    screenshots.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH", "/usr/bin/chromium"))
        errors, audited_routes = [], set()

        def open_page(width=390, height=844):
            context = browser.new_context(viewport={"width": width, "height": height},
                                          is_mobile=width < 1000, has_touch=True, reduced_motion="reduce")
            page = context.new_page()
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(url + "#home")
            page.locator("h1").wait_for()
            return context, page

        def wait_route(route):
            expect(page.locator("main")).to_have_attribute("data-route", route)
            expect(page.locator("main h1")).to_have_count(1)
            audited_routes.add(route)

        def go(route):
            page.evaluate("route => { location.hash = route; }", route)
            wait_route(route)

        def layout(route):
            issues = page.evaluate("""async () => {
                await document.fonts.ready;
                await new Promise(resolve => requestAnimationFrame(resolve));
                const issues = [];
                if (document.documentElement.scrollWidth > document.documentElement.clientWidth + 1) issues.push('document overflow');
                for (const node of document.querySelectorAll('.formula, .formula-inline.formula-scroll')) {
                    if (!node.getClientRects().length || !node.clientWidth) continue;
                    const scrolling = getComputedStyle(node).overflowX === 'auto';
                    if (scrolling && (node.scrollHeight > node.clientHeight + 1 ||
                        (node.tabIndex === 0 && node.scrollWidth <= node.clientWidth + 1))) {
                        issues.push('unnecessary formula scrollbar ' + node.innerText.slice(0, 65));
                    }
                    if (node.scrollWidth > node.clientWidth + 1 && (!scrolling || node.tabIndex !== 0)) {
                        issues.push('inaccessible wide formula ' + node.innerText.slice(0, 65));
                    }
                }
                if (document.querySelector('.katex-error')) issues.push('KaTeX error');
                return issues;
            }""")
            assert not issues, (route, issues)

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

        def start():
            page.locator('form:has(.infinity-form) button[type="submit"]').click()

        def rows():
            return page.locator(".practice-questions [data-question-id]")

        def assert_bank(items):
            actual = rows().evaluate_all("""nodes => nodes.map(question => {
                const inputs = [...question.querySelectorAll('input[type=radio]')];
                return [question.dataset.questionId, [...new Set(inputs.map(input => input.name))],
                    inputs.map(input => input.value)];
            })""")
            expected = [[item["id"], ["choice-" + item["id"]], item["options"]] for item in items]
            assert actual == expected, (actual, expected)

        context, page = open_page()
        data = page.evaluate("window.InfinityContent")
        textbook = page.evaluate("fetch('questions.json').then(response => response.json())")
        held = set(data["textbookHolds"])
        concepts = data["legacyConcepts"] + data["lessons"]
        concept_route = lambda item: item.get("route", "concept/" + item["id"])
        bank = [{
            "id": item["id"], "chapter": item["chapter"], "concept": item["concept"],
            "options": [option["id"] for option in item["options"]], "correct": item["correct"],
        } for item in data["items"]] + [{
            "id": item["id"], "chapter": item["chapter"],
            "concept": data["textbookMeta"].get(item["id"], {}).get("concept"),
            "options": [f"{item['id']}-source-{i+1}" for i in range(len(item["options"]))],
            "correct": f"{item['id']}-source-{item['correct'][0]}",
        } for item in textbook if item.get("options") and item["id"] not in held]
        counts = {chapter: sum(item["chapter"] == chapter for item in bank) for chapter in range(1, 13)}

        # Restore a genuine v1 shape with a nonzero cursor and interleaved question order.
        first, second = bank[:2]
        chapter = first["chapter"]
        assert chapter == second["chapter"]
        saved = {"mode": "learn", "ids": [second["id"], first["id"]], "index": 1,
                 "selected": {first["id"]: first["correct"]}, "checked": {first["id"]: True}, "finished": False}
        page.evaluate("([key, state]) => localStorage.setItem(key, JSON.stringify(state))",
                      [f"g12-infinity-practice-v1:{chapter}", saved])
        go(f"practice/{chapter}")
        assert_bank([first, second])
        expect(rows().first.locator("input:checked")).to_have_value(first["correct"])
        expect(rows().first.locator(".is-correct")).to_have_count(1)
        page.evaluate("(chapter) => localStorage.removeItem('g12-infinity-practice-v1:' + chapter)", chapter)
        page.reload()
        wait_route(f"practice/{chapter}")

        go("chapter-1")
        page.locator('a[href="#practice/1"]').click()
        wait_route("practice/1")
        page.get_by_label("Mode").select_option("exam")
        page.get_by_label("Session length").select_option("10")
        start()
        expect(rows()).to_have_count(10)
        assert rows().evaluate_all("nodes => new Set(nodes.map(n => n.dataset.questionId)).size") == 10
        assert rows().locator("input").count() == 40
        forbidden = ".practice-hint, .infinity-result, .practice-reasoning, .option-state, [data-correct]"
        expect(page.locator(forbidden)).to_have_count(0)
        check_accessibility("exam")
        exam_ids = rows().evaluate_all("rows => rows.map(row => row.dataset.questionId)")
        answer_by_id = {item["id"]: item for item in bank}
        first_exam, second_exam = [answer_by_id[id_] for id_ in exam_ids[:2]]
        wrong = next(option for option in first_exam["options"] if option != first_exam["correct"])
        rows().nth(0).locator(f'[value="{wrong}"]').check()
        rows().nth(1).locator(f'[value="{second_exam["correct"]}"]').check()
        expect(rows().nth(0).locator("input:checked")).to_have_value(wrong)
        expect(rows().nth(1).locator("input:checked")).to_have_value(second_exam["correct"])
        expect(page.locator(".infinity-counter")).to_have_text("2 of 10 answered")
        expect(page.locator(forbidden)).to_have_count(0)
        page.locator("#language").click()
        expect(rows().locator("input:checked")).to_have_count(2)
        expect(page.locator(forbidden)).to_have_count(0)
        page.reload()
        expect(rows().locator("input:checked")).to_have_count(2)
        page.locator("#language").click()
        page.get_by_role("button", name="Finish Practice").first.click()
        expect(page.locator(".infinity-summary")).to_contain_text("Score 1 / 10")
        expect(page.locator(".infinity-summary")).to_contain_text("1 correct · 1 incorrect · 8 unanswered")
        page.locator(".infinity-review-list details summary").first.click()
        expect(page.locator(".infinity-summary .is-incorrect")).to_have_count(1)
        expect(page.locator(".infinity-summary .is-correct")).to_have_count(1)
        page.screenshot(path=screenshots / "after-results-en-390.png")
        page.get_by_role("button", name="Retry missed questions").click()
        expect(rows()).to_have_count(9)
        expect(rows().locator("input:checked")).to_have_count(0)
        expect(page.locator(forbidden)).to_have_count(0)

        go("concept/g12-ch7-secant-to-tangent")
        slider = page.get_by_role("slider")
        slider.focus()
        slider.press("Home")
        slider.press("ArrowRight")
        assert slider.input_value() == "-0.75"
        page.get_by_role("button", name="Reset").tap()
        assert slider.input_value() == "1"
        for _ in range(4):
            slider.press("ArrowLeft")
        assert slider.input_value() == "0"
        expect(page.get_by_text("The tangent uses the limit.", exact=False)).to_have_count(1)
        page.get_by_role("link", name="Practice concept MCQs").click()
        wait_route("practice/g12-ch7-secant-to-tangent")
        start()
        scoped = [item for item in bank if item["concept"] == "g12-ch7-secant-to-tangent"]
        assert_bank(scoped)
        first = rows().nth(0)
        first.locator(".practice-hint summary").click()
        first.locator(f'[value="{scoped[0]["correct"]}"]').check()
        first.get_by_role("button", name="Check answer").click()
        expect(first.locator(".is-correct .option-state")).to_have_text("✓Correct")
        expect(first.locator(".is-incorrect")).to_have_count(0)
        first.get_by_text("Worked reasoning").click()
        expect(first.locator(".infinity-result")).to_contain_text("Differentiate")
        second = rows().nth(1)
        wrong = next(option for option in scoped[1]["options"] if option != scoped[1]["correct"])
        second.locator(f'[value="{wrong}"]').check()
        button = second.get_by_role("button", name="Check answer")
        button.scroll_into_view_if_needed()
        button.focus()
        page.evaluate("window.beforeCheck = document.querySelector('.practice-questions')")
        scroll_before = page.evaluate("scrollY")
        button.press("Enter")
        expect(second.locator(".is-incorrect .option-state")).to_have_text("×Incorrect")
        expect(second.locator(".is-correct .option-state")).to_have_text("✓Correct")
        expect(second.locator(".option-state")).to_have_count(2)
        expect(first.locator(".practice-reasoning")).to_have_attribute("open", "")
        expect(button).to_be_focused()
        assert page.evaluate("window.beforeCheck === document.querySelector('.practice-questions')")
        assert abs(page.evaluate("scrollY") - scroll_before) <= 2
        check_accessibility("learn-feedback")
        expect(second.locator(".is-correct")).to_have_css("background-color", "rgb(239, 248, 244)")
        expect(second.locator(".is-incorrect")).to_have_css("background-color", "rgb(254, 243, 242)")
        second.locator(".infinity-options").scroll_into_view_if_needed()
        page.screenshot(path=screenshots / "after-practice-en-390.png", animations="disabled")
        page.locator("#language").click()
        expect(first.locator(".practice-reasoning")).to_have_attribute("open", "")
        expect(second.locator(".is-incorrect .option-state")).to_have_text("×தவறு")
        second.locator(".infinity-options").scroll_into_view_if_needed()
        page.screenshot(path=screenshots / "after-practice-ta-390.png", animations="disabled")
        page.locator("#language").click()
        page.locator(".practice-jump summary").click()
        page.get_by_role("button", name="Question 2 · answered").click()
        expect(second.locator(".practice-question-number")).to_be_focused()
        assert page.evaluate("""() => document.activeElement.getBoundingClientRect().top >=
                                      document.querySelector('body>header').getBoundingClientRect().bottom""")

        go("lab-9")
        page.locator(".concept-nav-bottom .next").click()
        first_modern = next(item for item in data["lessons"] if item["chapter"] == 1)
        wait_route(concept_route(first_modern))
        page.go_back()
        wait_route("lab-9")
        page.go_forward()
        wait_route(concept_route(first_modern))
        for route, target in [("lab-7", "lab-7"), ("workshop/7", "lab-7"),
                              ("complex-lab-5", "complex-lab-5"), ("complex-lab-8", "complex-lab-8")]:
            go(route)
            layout(route)
            page.locator(f'a[href="#practice/{target}"]').click()
            wait_route("practice/" + target)
            if page.locator(".infinity-form").count():
                start()
            assert_bank([item for item in bank if item["concept"] == target])
            layout(target)

        for limit in (5, 15):
            with context.expect_page() as opened:
                page.evaluate("url => window.open(url + '#practice/7')", url)
            session_page = opened.value
            session_page.locator("h1").wait_for()
            if limit == 15:
                session_page.evaluate("localStorage.removeItem('g12-infinity-practice-v1:7')")
                session_page.reload()
            session_page.get_by_label("Session length").select_option(str(limit))
            session_page.get_by_role("button", name="Start practice").click()
            expect(session_page.locator(".practice-question")).to_have_count(limit)
            session_page.close()

        original_page = page
        for width, height in VIEWPORTS:
            device, page = open_page(width, height)
            for lang in ("en", "ta"):
                if page.locator("html").get_attribute("lang") != lang:
                    page.locator("#language").click()
                for chapter in range(1, 13):
                    route = f"chapter-{chapter}"
                    go(route)
                    layout(route)
                    cards = page.locator(".study-paths .hub-tile")
                    assert cards.count() == 2
                    a, b = [card.bounding_box() for card in cards.all()]
                    assert abs(a["width"] - b["width"]) <= 1 and abs(a["height"] - b["height"]) <= 1, route
                    assert abs(a["y"] - b["y"]) <= 1 and b["x"] > a["x"], (route, width)
                    assert cards.nth(1).locator("small").inner_text().startswith(str(counts[chapter]))
                    if width == 390 and chapter == 1:
                        check_accessibility(route)
                        page.screenshot(path=screenshots / f"after-hub-{lang}-390.png")
                    if width == 320 and chapter == 1:
                        page.evaluate("document.documentElement.style.fontSize = '200%'")
                        layout(route)
                        a, b = [card.bounding_box() for card in cards.all()]
                        assert abs(a["width"] - b["width"]) <= 1 and abs(a["x"] - b["x"]) <= 1
                        assert b["y"] >= a["y"] + a["height"]
                        page.evaluate("document.documentElement.style.removeProperty('font-size')")

                    route = f"concepts-{chapter}"
                    go(route)
                    layout(route)
                    entries = [entry for entry in concepts if entry["chapter"] == chapter]
                    assert page.locator(".concept-index-card .concept-num").all_text_contents() == [
                        str(i + 1) for i in range(len(entries))]
                    if width == 390 and chapter == 1:
                        page.screenshot(path=screenshots / f"after-index-{lang}-390.png")
                    for i, entry in enumerate(entries):
                        route = concept_route(entry)
                        go(route)
                        layout(route)
                        nav = page.locator(".concept-nav-bottom")
                        previous, next_ = nav.locator(".link").all()
                        assert previous.bounding_box()["x"] < next_.bounding_box()["x"], route
                        assert min(previous.bounding_box()["height"], next_.bounding_box()["height"]) >= 47, route
                        if i:
                            expect(previous).to_have_attribute("href", "#" + concept_route(entries[i-1]))
                        else:
                            expect(previous).to_be_disabled()
                        expect(next_).to_have_attribute("href", "#" + (
                            concept_route(entries[i+1]) if i+1 < len(entries) else f"concepts-{chapter}"))
                        if entry.get("scene") and width == 390:
                            check_accessibility(route)
                            for control in page.get_by_role("slider").all():
                                control.press("Home")
                                layout(route)
                                control.press("End")
                                layout(route)
                        screenshot_routes = {"lab-7": "legacy", "concept/g12-ch7-secant-to-tangent": "lesson"}
                        if width == 390 and route in screenshot_routes:
                            target = nav if chapter == 7 else page.locator(".concept-heading")
                            target.scroll_into_view_if_needed()
                            page.screenshot(path=screenshots / f"after-{screenshot_routes[route]}-{lang}-390.png")

                    route = f"practice/{chapter}"
                    page.evaluate("(chapter) => localStorage.removeItem('g12-infinity-practice-v1:' + chapter)", chapter)
                    page.goto(url + "#" + route)
                    page.reload()
                    wait_route(route)
                    layout(route)
                    if width == 390:
                        if chapter in (1, 7, 12):
                            check_accessibility(route)
                        if chapter == 1:
                            page.screenshot(path=screenshots / f"after-settings-{lang}-390.png")
                            page.locator(".infinity-panel details summary").last.click()
                            expect(page.locator('a[href="#g12-ch1-ex1.8-q22"]')).to_be_visible()
                    start()
                    assert_bank([item for item in bank if item["chapter"] == chapter])
                    layout(route)
                for i in range(9):
                    route = f"workshop/{i}"
                    go(route)
                    layout(route)
                if width == 390:
                    go("workshop/7")
                    page.screenshot(path=screenshots / f"after-workshop-{lang}-390.png")
            device.close()
            print(f"PASS {width}×{height} · EN/TA · 12 hubs, 12 indexes, 53 concepts, 9 workshop lessons, 12 full banks", flush=True)
        page = original_page

        # Retain the textbook filter and its authored hint/check path.
        go("practice/1")
        page.evaluate("localStorage.removeItem('g12-infinity-practice-v1:1')")
        page.reload()
        page.locator(".practice-filters summary").click()
        page.get_by_label("Question source").select_option("textbook")
        start()
        assert_bank([item for item in bank if item["chapter"] == 1 and "-source-" in item["correct"]])
        question = rows().filter(has=page.locator(".practice-hint")).first
        question.locator(".practice-hint summary").click()
        question.locator("input").first.check()
        question.get_by_role("button", name="Check answer").click()
        expect(question.locator(".infinity-result")).to_be_visible()
        assert question.locator(".infinity-result").inner_text().strip()

        go("practice/12")
        start()
        prose_question = rows().filter(has=page.locator(".option-content .prose")).first
        prose_question.locator("input").first.check()
        prose_question.get_by_role("button", name="Check answer").click()
        expect(prose_question.locator(".is-correct .prose").first).to_have_css("color", "rgb(22, 99, 83)")
        expect(prose_question.locator(".is-incorrect .prose").first).to_have_css("color", "rgb(180, 35, 24)")

        assert page.evaluate("navigator.serviceWorker.ready.then(reg => Boolean(reg.active))")
        context.set_offline(True)
        go("concept/g12-ch9-signed-area-and-definite-integral")
        page.reload()
        expect(page.get_by_role("slider")).to_have_count(1)
        go("practice/10")
        start()
        assert_bank([item for item in bank if item["chapter"] == 10])
        context.set_offline(False)
        page.reload()
        assert_bank([item for item in bank if item["chapter"] == 10])
        assert not errors, errors
        print(json.dumps({"uniqueRoutes": sorted(audited_routes), "lessonCount": len(concepts),
                          "originalCount": len(data["items"]), "eligibleByChapter": counts,
                          "checkedViewports": VIEWPORTS, "axe": bool(axe)}, ensure_ascii=False))
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", default="http://127.0.0.1:3000/")
    parser.add_argument("--screenshots", type=Path, required=True)
    parser.add_argument("--axe", type=Path)
    args = parser.parse_args()
    check(args.url, args.screenshots, args.axe)
