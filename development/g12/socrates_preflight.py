"""Grade-wide data-only SOCRATES validation. Release authority stays in CI."""
import argparse
import ast
from concurrent.futures import ThreadPoolExecutor
import functools
from http.server import ThreadingHTTPServer
import json
import math
import os
from pathlib import Path
import re
import subprocess
import sys
import tempfile
import threading
import time
import tokenize
from xml.etree import ElementTree

from socrates_inventory import inventory, load_data
from build import REPO

HERE = Path(__file__).resolve().parent
WIDTHS = (360, 390, 412)
ASSET = "socrates-ch6-data.js"  # Stable asset name; records are Grade-wide.
SCREENSHOT_EXAMPLES = {360: {1}, 390: {11, 37}, 412: {55}}


def timed(name, fn):
    start = time.monotonic()
    result = fn()
    print(f"PASS {name}: {time.monotonic()-start:.2f}s", flush=True)
    return result


def command(*args):
    subprocess.run(args, cwd=HERE, check=True)


def syntax():
    for path in HERE.rglob("*.py"):
        if any(part.startswith(".") or part in ("__pycache__", "node_modules")
               for part in path.relative_to(HERE).parts):
            continue
        with tokenize.open(path) as source:
            ast.parse(source.read(), filename=str(path))
    for name in ("reader.js", "socrates-ch6.js", ASSET):
        command("node", "--check", str(HERE / "web" / name))


def math_checks(ids, registry):
    scripts = set()
    for rid in ids:
        record = registry[rid]
        chapter = record["chapter"]
        if record["example"]:
            scripts.add("test_examples_math.py" if chapter <= 4 else
                        "test_examples_batch02_math.py" if chapter <= 8 else
                        "test_examples_batch03_math.py")
        elif chapter == 1:
            scripts.add("test_math.py")
        elif chapter == 2:
            scripts.add("test_ch2_math.py")
        else:
            # The published test files contain grouped exercise ranges.
            # Test the complete mathematical chapter, avoiding guessed filenames.
            chapter_tests = list(HERE.glob(f"test_ch{chapter}_ex*.py"))
            assert chapter_tests, f"No independent math coverage for Chapter {chapter}"
            scripts.update(p.name for p in chapter_tests)
    for name in sorted(scripts):
        assert (HERE / name).is_file(), name
        command(sys.executable, str(HERE / name))


def validate_figure_asset(directory, row):
    figure = row["figure"]
    src = figure.get("src", "")
    assert isinstance(src, str) and re.fullmatch(r"[a-zA-Z0-9][a-zA-Z0-9_.-]*\.svg", src), (row["id"], src)
    for field in ("alt", "caption"):
        assert isinstance(figure.get(field), dict), (row["id"], field)
        for lang in ("en", "ta"):
            value = figure[field].get(lang)
            assert isinstance(value, str) and value.strip(), (row["id"], field, lang)
    try:
        svg = ElementTree.parse(directory / src).getroot()
        view_box = [float(n) for n in svg.get("viewBox", "").replace(",", " ").split()]
    except (OSError, ElementTree.ParseError, ValueError) as exc:
        raise AssertionError(f"{row['id']}: broken textbook figure {src}") from exc
    assert svg.tag == "{http://www.w3.org/2000/svg}svg" and len(svg), (row["id"], src)
    assert len(view_box) == 4 and all(map(math.isfinite, view_box)) and min(view_box[2:]) > 0, (row["id"], src)


def check_figure(page, row, item, mode, language):
    from playwright.sync_api import expect

    figures = page.locator(".prompt figure, .vp-panel figure")
    source = row.get("figure")
    expect(page.locator(".solution-figure")).to_have_count(0)
    review_model = mode == "detailed" and row["id"] in {"g12-ch3-ex3.1-q1", "g12-ch3-ex3.1-q10"}
    if not source and not item["diagram"] and not review_model:
        expect(figures).to_have_count(0)
        return None

    if row["chapter"] in (3, 4, 5, 6):
        # Check the mode from a separate list of exam figures, never from
        # the builder's decision. All teaching figures are required in detail.
        key = row["id"][8:]
        expected_exam = key in {
            "ex3.2-q5", "ex3.6-q2", "ex4.1-q3", "ex4.5-q2-i", "ex4.5-q2-ii", "ex4.5-q2-iii",
            "example-5.13", "example-5.27", "example-5.31", "example-5.38", "example-5.41",
            "ex5.5-q1", "ex5.5-q3", "ex5.5-q5", "ex5.5-q6", "ex5.5-q8",
            "example-6.1", "example-6.2", "example-6.3", "example-6.4", "example-6.5",
            "example-6.6", "example-6.7", "example-6.8", "example-6.11",
            "ex6.1-q1", "ex6.1-q2", "ex6.1-q3", "ex6.1-q4", "ex6.1-q6", "ex6.1-q7",
            "ex6.1-q8", "ex6.1-q10", "ex6.2-q5", "ex6.2-q10", "ex6.3-q6",
        }
        if source:
            assert bool(source.get("detailOnly")) != expected_exam, key
        if not expected_exam and mode == "exam":
            assert (source or {}).get("placement") != "prompt"
            expect(figures).to_have_count(0)
            return None
    placement = item.get("diagramPlacement", {})
    if placement.get("prompt") or (source or {}).get("placement") == "prompt":
        slot = page.locator(".prompt")
    elif mode == "detailed" and "detailedStep" not in placement:
        slot = page.locator('[data-solution-stage="plan"]')
    else:
        step = placement.get("examStep" if mode == "exam" else "detailedStep", 1)
        slot = page.locator(f'[data-solution-step="{step}"]')
    expect(figures).to_have_count(1)
    figure = slot.locator(":scope > .socrates-figure")
    expect(figure).to_be_visible()
    expect(figure).to_have_attribute("data-figure-source", "textbook" if source else "authored")
    if slot.get_attribute("data-solution-step"):
        assert figure.evaluate("""f => f.previousElementSibling.matches('.vp-stage-heading') &&
            [...f.parentElement.children].filter(e => e.matches('.formula')).every(
              e => !!(f.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING))"""), row["id"]

    visual = figure.locator(":scope > button > img" if source else ":scope > button > svg")
    expect(visual).to_be_visible()
    caption = figure.locator("figcaption")
    expect(caption).to_be_visible()
    if source:
        expect(visual).to_have_attribute("alt", source["alt"][language])
        assert visual.get_attribute("src").split("?")[0] == source["src"], row["id"]
        assert visual.evaluate("img => img.decode().then(() => img.naturalWidth > 0)"), row["id"]
        text = source["examCaption"] if mode == "exam" and row["id"] == "g12-ch5-example-5.31" else source["caption"]
        assert caption.text_content() == page.evaluate("b => paragraph(b).textContent", text), row["id"]
    else:
        assert caption.text_content().strip() == visual.get_attribute("aria-label"), row["id"]
        assert visual.locator("text").count(), row["id"]
    assert figure.evaluate("""f => [f, ...f.querySelectorAll(':scope > button > :is(img, svg), figcaption')].every(e => {
        const box = e.getBoundingClientRect();
        return box.left >= -1 && box.right <= innerWidth + 1 && e.scrollWidth <= e.clientWidth + 1;
    })"""), (row["id"], mode, language)
    return figure


def check_fullscreen(page, figure, screenshot=None, history_check=False):
    from playwright.sync_api import expect

    trigger = figure.locator("button")
    trigger.tap()
    dialog = page.locator(".example-figure-dialog[open]")
    expect(dialog.locator("figure > :is(img, svg)")).to_be_visible()
    expect(dialog.locator("figcaption")).to_have_text(figure.locator("figcaption").text_content())
    assert dialog.evaluate("d => d.scrollWidth <= d.clientWidth + 1")
    if screenshot:
        dialog.screenshot(path=screenshot, animations="disabled")
    page.keyboard.press("Escape")
    expect(page.locator("dialog")).to_have_count(0)
    expect(trigger).to_be_focused()
    if history_check:
        page.go_forward()
        expect(dialog).to_be_visible()
        page.go_back()
        expect(dialog).to_have_count(0)
        expect(trigger).to_be_focused()


def check_route(page, row, item, language, width, screenshots=None, *, representative=False, offline=False):
    from playwright.sync_api import expect
    from test_ch3_browser import assert_socrates_paragraph
    from test_matrix_spacing import (MATRIX_GEOMETRY, assert_scoped_matrix_scrolling,
                                     assert_single_line_matrix, single_line_matrix_cases)

    rid = row["id"]
    page.evaluate("(id) => location.hash = id", rid)
    expect(page.locator("main")).to_have_attribute("data-route", rid)
    if page.locator("html").get_attribute("lang") != language:
        page.locator("#language").tap()
    expect(page.locator("html")).to_have_attribute("lang", language)
    held = row.get("assessmentHold", [])
    panel = page.locator(".vp-panel")
    toggle = page.locator(".vp-toggle")
    if language in held:
        expect(toggle).to_have_count(0)
        expect(page.locator(".assessment-hold")).to_be_visible()
        expect(page.locator("#deep")).to_be_visible()
        expect(page.locator(".answer")).to_be_visible()
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (rid, language, width)
        return
    expect(toggle).to_be_visible()
    if panel.get_attribute("data-mode") != "exam":
        toggle.locator('[data-mode="exam"]').tap()
    expect(panel).to_have_attribute("data-mode", "exam")
    expect(page.locator(".prompt")).to_be_visible()
    # The canonical question and final answer must survive the overlay intact.
    work = panel
    if rid.startswith(("g12-ch2-ex2.2-q1-", "g12-ch2-ex2.4-q5-", "g12-ch2-ex2.6-q3-", "g12-ch2-ex2.6-q4-", "g12-ch2-ex2.6-q5-", "g12-ch2-ex2.8-q8-", "g12-ch2-ex2.8-q9-")):
        work = panel.locator(f'[id="part-{rid}"]')
        expect(work).to_be_visible()
        stem, *statements = row["prompt"]
        expected_stem = page.evaluate("(b)=>paragraph({...b,math:[]}).textContent", stem)
        assert page.locator(".prompt > .step").all_text_contents() == [expected_stem], rid
        operand = page.evaluate("(b)=>paragraph(b).textContent", statements[0]) if statements else page.evaluate(
            "(tex)=>math(tex,false).textContent", stem["math"][0])
        numeral = row["key"].split("-")[1]
        assert page.locator(f'.prompt [aria-controls="part-{rid}"]').text_content() == f"({numeral}) {operand}", rid
        expected_answer = page.evaluate("(b)=>answerSection(b).querySelector('.step').textContent", row["answer"])
        assert page.locator(f'.answer [data-part="{rid}"] .step').text_content() == expected_answer, rid
    else:
        expected_prompt = page.evaluate("(blocks)=>blocks.map(b=>paragraph(b,{displayIntegrals:true}).textContent)", row["prompt"])
        assert page.locator(".prompt > .step").all_text_contents() == expected_prompt, rid
        expected_answer = page.evaluate("(block)=>answerSection(block).textContent", row["answer"])
        assert page.locator(".answer").text_content() == expected_answer, rid
    expect(page.locator(".answer")).to_be_visible()
    if row.get("options"):
        choices = page.locator(".options button")
        expect(choices).to_have_count(len(row["options"]))
        expected_options = page.evaluate("(blocks)=>blocks.map(b=>paragraph(b).textContent)", row["options"])
        assert choices.locator(".step").all_text_contents() == expected_options, rid
        correct = row.get("correctByLanguage", {}).get(language, row.get("correct", []))
        source_dependent = language in row.get("assessmentHold", []) or page.evaluate(
            "(id)=>sourceDependentChoices.has(id) || (document.documentElement.lang==='ta' && tamilSourceDependentChoices.has(id))", rid)
        if source_dependent or not correct:
            expect(page.locator(".options button:disabled")).to_have_count(len(row["options"]))
        else:
            choices.nth(correct[0]-1).tap()
            expect(choices.nth(correct[0]-1)).to_have_class("good")
    exam_steps = row.get("examSteps", item["steps"])
    marks = [s["m"] for s in exam_steps]
    assert int(work.get_attribute("data-total")) == sum(marks)
    assert [int(m.get_attribute("data-marks")) for m in work.locator(".vp-mark").all()] == marks
    for number, (stage, step) in enumerate(zip(work.locator(".vp-stage").all(), exam_steps, strict=True), 1):
        heading = stage.locator("h3")
        parts = re.split(r'«([^»]+)»', step[language])
        if len(parts) == 1:
            expect(heading).to_have_text(f"{number}. {step[language]}")
        else:
            prose = heading.evaluate('element => { const copy = element.cloneNode(true); copy.querySelectorAll(".katex").forEach(node => node.remove()); return copy.textContent; }')
            assert prose == f"{number}. {''.join(parts[::2])}", (rid, number)
            assert heading.locator('annotation[encoding="application/x-tex"]').all_text_contents() == page.evaluate('(forms)=>forms.map(localizeTex)', parts[1::2]), (rid, number)
        expected_tex = page.evaluate("(forms)=>forms.map(localizeTex)", step["math"])
        assert stage.locator(":scope > .formula annotation[encoding='application/x-tex']").all_text_contents() == expected_tex, (rid, number)
    if row.get("examProfiles"):
        expect(panel.locator(".vp-key-note")).to_contain_text("suggested practice allocations" if language == "en" else "பரிந்துரைக்கப்பட்ட பயிற்சி")
        for _, question, _, split in row["examProfiles"]:
            expect(panel.locator(".vp-key-note")).to_contain_text(split)
    elif item.get("key"):
        assert panel.locator(".vp-key-note a").get_attribute("href") == item["key"]["url"]
    elif item.get("historical"):
        expect(panel.locator(".vp-key-note")).to_contain_text("suggested study guide" if language == "en" else "கற்றல் வழிகாட்டி")
    else:
        expect(work.locator(".vp-total")).to_contain_text("Suggested:" if language == "en" else "பரிந்துரை:")
    chapter_seven_exercise = row.get("chapter") == 7 and row.get("kind") != "textbook-example"
    capture = screenshots and (
        representative or (chapter_seven_exercise and width == 390 and row.get("figure")) or
        rid in {f"g12-ch6-example-6.{n}" for n in SCREENSHOT_EXAMPLES[width]} or
        (width == 390 and rid == "g12-ch6-ex6.1-q4"))
    for mode in ("exam", "detailed"):
        if mode == "detailed":
            toggle.locator('[data-mode="detailed"]').tap()
            expect(panel).to_have_attribute("data-mode", "detailed")
            # These questions group their parts only in Detailed Mode.
            if rid.startswith(("g12-ch2-ex2.4-q7-", "g12-ch2-ex2.5-q10-")):
                work = panel.locator(f'[id="part-{rid}"]')
                expect(work).to_be_visible()
            expect(panel.locator(".vp-mark")).to_have_count(0)
            if rid.startswith("g12-ch3-ex3.1-"):
                from test_ch3_browser import assert_equations_review
                assert_equations_review(page, work, rid, language)
            else:
                assert_socrates_paragraph(page, work.locator(".vp-stage").first, row["detailPlan"][language] if (rid.startswith(("g12-ch1-", "g12-ch2-")) or row.get("sharedWorking")) and "detailPlan" in row else item["planEn" if language == "en" else "planTa"])
                check = row.get("detailCheck") if rid.startswith(("g12-ch1-", "g12-ch2-")) else None
                assert_socrates_paragraph(
                    page, work.locator(".vp-stage").last,
                    check[language] if check else item["checkEn" if language == "en" else "checkTa"],
                    display_math=check.get("math", []) if check else (),
                )
        expect(page.locator(".katex-error")).to_have_count(0)
        page.evaluate("document.fonts.ready")
        page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))")
        figure = check_figure(page, row, item, mode, language)
        name = f"{rid}-{language}-{width}-{mode}"
        if capture:
            subject = figure.locator("..") if figure else panel
            subject.screenshot(path=screenshots / f"{name}.png", animations="disabled")
        if figure:
            if offline or (mode == "detailed" and row.get("figure")) or rid in {
                "g12-ch6-ex6.1-q4", "g12-ch6-example-6.11",
            }:
                modal_shot = capture and (chapter_seven_exercise or rid == "g12-ch6-example-6.11") and mode == "detailed"
                check_fullscreen(page, figure, screenshots / f"{name}-fullscreen.png" if modal_shot else None,
                                 history_check=rid == "g12-ch6-example-6.11" and mode == "exam")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (rid, language, width, mode)
        label = f"{rid}/{language}/{mode}/{width}px"
        if rid in single_line_matrix_cases():
            assert_single_line_matrix(page.evaluate(MATRIX_GEOMETRY), rid, label)
        # Verify keyboard access to wide Chapter 1 matrices and arithmetic grids.
        assert_scoped_matrix_scrolling(page, rid, label, selector=".formula:visible")
    # Repeatedly changing language must not reset the selected study mode.
    page.locator("#language").tap()
    if held:
        expect(toggle).to_have_count(0)
        expect(page.locator(".assessment-hold")).to_be_visible()
    else:
        expect(panel).to_have_attribute("data-mode", "detailed")
    page.locator("#language").tap()
    expect(panel).to_have_attribute("data-mode", "detailed")
    toggle.locator('[data-mode="exam"]').tap()


def check_placement_overrides(page, rows, data, ids, width):
    from playwright.sync_api import expect

    rid = "g12-ch6-example-6.1"
    if width != 390 or rid not in ids:
        return
    original = data[rid]
    for placement in ({"prompt": True}, {"examStep": 2, "detailedStep": 3}):
        page.evaluate("location.hash = 'examples-6'")
        expect(page.locator("main")).to_have_attribute("data-route", "examples-6")
        item = {**original, "diagramPlacement": placement}
        page.evaluate("([id, item]) => window.SocratesGrade12[id] = item", [rid, item])
        for language in ("en", "ta"):
            check_route(page, rows[rid], item, language, width)
    page.evaluate("([id, item]) => window.SocratesGrade12[id] = item", [rid, original])


def browser_at_width(url, rows, data, ids, width, screenshots):
    from playwright.sync_api import expect, sync_playwright

    errors = []
    exercise_samples = {}
    for rid in ids:
        if rows[rid].get("chapter") == 7 and rows[rid].get("kind") != "textbook-example":
            exercise_samples.setdefault(rows[rid]["exercise"], rid)
    representatives = set(exercise_samples.values())
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None, args=["--no-sandbox"])
        try:
            context = browser.new_context(viewport={"width":width,"height":{360:802,390:844,412:915}[width]}, is_mobile=True, has_touch=True)
            page = context.new_page()
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(url)
            page.locator(".chapter-hub-card").first.wait_for()
            for language in ("en", "ta"):
                for rid in ids:
                    check_route(page, rows[rid], data[rid], language, width, screenshots,
                                representative=rid in representatives)
            check_placement_overrides(page, rows, data, ids, width)
            page.wait_for_function("navigator.serviceWorker.controller !== null", timeout=20000)
            page.evaluate("id => location.hash = id", ids[-1])
            expect(page.locator("main")).to_have_attribute("data-route", ids[-1])
            if page.locator("html").get_attribute("lang") in rows[ids[-1]].get("assessmentHold", []):
                page.locator("#language").tap()
            expect(page.locator(".vp-toggle")).to_be_visible()
            context.set_offline(True)
            try:
                page.reload(wait_until="domcontentloaded")
                expect(page.locator("main")).to_have_attribute("data-route", ids[-1])
                expect(page.locator(".vp-toggle")).to_be_visible()
                expect(page.locator(".answer")).to_be_visible()
                figure_id = next((rid for rid in ids if rows[rid].get("figure")), None)
                if figure_id:
                    for language in ("en", "ta"):
                        check_route(page, rows[figure_id], data[figure_id], language, width, offline=True)
            finally:
                context.set_offline(False)
            context.close()
        finally:
            browser.close()
    assert not errors, (width, errors)


def browser_checks(build, ids, workers, screenshots):
    from test_browser import Silent
    rows = {r["id"]:r for r in json.loads((build/"questions.json").read_text(encoding="utf-8"))}
    data = load_data(build/ASSET)
    assert all(rid in data and rid in rows for rid in ids)
    for rid in ids:
        if rows[rid].get("figure"):
            validate_figure_asset(build, rows[rid])
    server = ThreadingHTTPServer(("127.0.0.1",0), functools.partial(Silent,directory=build))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    try:
        url = f"http://127.0.0.1:{server.server_port}/"
        with ThreadPoolExecutor(max_workers=workers) as executor:
            futures = [executor.submit(timed,f"EN/TA mobile {width}px",
                        functools.partial(browser_at_width,url,rows,data,ids,width,screenshots)) for width in WIDTHS]
            for future in futures:
                future.result()
    finally:
        server.shutdown()
        server.server_close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--exercise", action="append", help="Canonical exercise or examples-N group")
    parser.add_argument("--chapter", type=int, action="append", help="Canonical Grade 12 chapter number (1-12)")
    parser.add_argument("--id", action="append", help="Canonical question ID")
    parser.add_argument("--workers", type=int, choices=(1,2,3), default=3)
    parser.add_argument("--syntax-only", action="store_true")
    parser.add_argument("--from-plan", action="store_true")
    parser.add_argument("--shard", metavar="INDEX/COUNT", help="One partition of the full planned route inventory")
    parser.add_argument("--build", type=Path)
    capture_root = os.environ.get("G12_SCREENSHOTS")
    parser.add_argument("--screenshots", type=Path,
                        default=Path(capture_root)/"socrates-diagrams" if capture_root else None)
    args = parser.parse_args()
    start = time.monotonic()
    timed("syntax preflight",syntax)
    if args.syntax_only:
        return
    registry = inventory()
    data = load_data(HERE/"web"/ASSET)
    command("node", "-e", "const fs=require('node:fs'); const scope=require('../../site/tools/ci/socrates-scope.cjs');"
            "scope.dataDocument(fs.readFileSync('web/socrates-ch6-data.js','utf8'));")
    planned = []
    planned_chapters = []
    if args.from_plan:
        assert not args.exercise and not args.id and not args.chapter, "Do not override mandatory plan scope"
        planned = json.loads(os.environ.get("HYPERDRIVE_SOCRATES_IDS", "[]"))
        planned_chapters = json.loads(os.environ.get("HYPERDRIVE_SOCRATES_CHAPTERS", "[]"))
        assert isinstance(planned,list) and len(planned)==len(set(planned)), "Invalid planned routes"
        assert isinstance(planned_chapters,list) and all(isinstance(c,int) and 1 <= c <= 12 for c in planned_chapters), "Invalid planned chapters"
        if planned:
            ids = planned
        elif planned_chapters:
            chapter_set = set(planned_chapters)
            ids = sorted(rid for rid in data if registry[rid]["chapter"] in chapter_set)
        else:
            ids = sorted(data)
    elif args.id:
        ids = args.id
    elif args.chapter:
        chapter_set = set(args.chapter)
        assert all(1 <= c <= 12 for c in chapter_set), "Invalid chapter number"
        ids = sorted(rid for rid in data if registry[rid]["chapter"] in chapter_set)
    elif args.exercise:
        ids = sorted(rid for rid in data if any(
            group==("examples-"+str(registry[rid]["chapter"]) if registry[rid]["example"] else registry[rid]["exercise"])
            for group in args.exercise))
    else:
        ids = sorted(data)
    if args.shard:
        assert args.from_plan and not planned and not planned_chapters, "Only the full CI inventory can be partitioned"
        index, count = map(int, args.shard.split("/"))
        assert 1 <= index <= count <= len(ids), "Invalid SOCRATES shard"
        start_index = len(ids) * (index - 1) // count
        end_index = len(ids) * index // count
        ids = ids[start_index:end_index]
        print(f"SOCRATES shard {index}/{count}: {len(ids)} routes ({ids[0]} to {ids[-1]})", flush=True)
    assert ids and all(rid in registry and rid in data for rid in ids), "Missing or unknown scoped route"
    timed("independent chapter mathematics", lambda:math_checks(ids,registry))
    def verify(build):
        assert (build/ASSET).read_bytes()==(HERE/"web"/ASSET).read_bytes(), "Staged solution data differs from source"
        timed("parallel scoped browser checks",lambda:browser_checks(build,ids,args.workers,args.screenshots))
    if args.build:
        verify(args.build.resolve())
    else:
        with tempfile.TemporaryDirectory(prefix="socrates-preflight-") as directory:
            build=Path(directory)/"reader"
            timed("production reader build",lambda:command(sys.executable,str(HERE/"build.py"),"--curriculum-check",str(build)))
            verify(build)
    print(f"SOCRATES preflight PASS: {len(ids)} canonical routes; {time.monotonic()-start:.2f}s total",flush=True)


if __name__ == "__main__":
    main()
