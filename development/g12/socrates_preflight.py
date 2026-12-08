"""Grade-wide data-only SOCRATES validation. Release authority stays in CI."""
import argparse
import ast
from concurrent.futures import ThreadPoolExecutor
import functools
from http.server import ThreadingHTTPServer
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import threading
import time
import tokenize

from socrates_inventory import inventory, load_data
from build import content

HERE = Path(__file__).resolve().parent
WIDTHS = (320, 390, 412)
ASSET = "socrates-ch6-data.js"  # Stable asset name; records are Grade-wide.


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


def check_route(page, row, item, language, width):
    from playwright.sync_api import expect
    from test_ch3_browser import assert_socrates_paragraph

    rid = row["id"]
    page.evaluate("(id) => location.hash = id", rid)
    expect(page.locator("main")).to_have_attribute("data-route", rid)
    if page.locator("html").get_attribute("lang") != language:
        page.locator("#language").tap()
    expect(page.locator("html")).to_have_attribute("lang", language)
    panel = page.locator(".vp-panel")
    toggle = page.locator(".vp-toggle")
    expect(toggle).to_be_visible()
    if panel.get_attribute("data-mode") != "exam":
        toggle.locator('[data-mode="exam"]').tap()
    expect(panel).to_have_attribute("data-mode", "exam")
    expect(page.locator(".prompt")).to_be_visible()
    # The canonical question and final answer must survive the overlay intact.
    expected_prompt = page.evaluate("(blocks)=>blocks.map(b=>paragraph(b).textContent)", row["prompt"])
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
        source_dependent = page.evaluate("(id)=>sourceDependentChoices.has(id) || (document.documentElement.lang==='ta' && tamilSourceDependentChoices.has(id))", rid)
        if source_dependent or not correct:
            expect(page.locator(".options button:disabled")).to_have_count(len(row["options"]))
        else:
            choices.nth(correct[0]-1).tap()
            expect(choices.nth(correct[0]-1)).to_have_class("good")
    marks = [s["m"] for s in item["steps"]]
    assert int(panel.get_attribute("data-total")) == sum(marks)
    assert [int(m.get_attribute("data-marks")) for m in panel.locator(".vp-mark").all()] == marks
    for number, (stage, step) in enumerate(zip(panel.locator(".vp-stage").all(), item["steps"], strict=True), 1):
        expect(stage.locator("h3")).to_have_text(f"{number}. {step[language]}")
        expected_tex = page.evaluate("(forms)=>forms.map(localizeTex)", step["math"])
        assert stage.locator(".formula annotation[encoding='application/x-tex']").all_text_contents() == expected_tex, (rid, number)
    if item.get("key"):
        assert panel.locator(".vp-key-note a").get_attribute("href") == item["key"]["url"]
    elif item.get("historical"):
        expect(panel.locator(".vp-key-note")).to_contain_text("suggested study guide" if language == "en" else "கற்றல் வழிகாட்டி")
    else:
        expect(panel.locator(".vp-total")).to_contain_text("Suggested:" if language == "en" else "பரிந்துரை:")
    for mode in ("exam", "detailed"):
        if mode == "detailed":
            toggle.locator('[data-mode="detailed"]').tap()
            expect(panel).to_have_attribute("data-mode", "detailed")
            expect(panel.locator(".vp-mark")).to_have_count(0)
            assert_socrates_paragraph(page, panel.locator(".vp-stage").first, item["planEn" if language == "en" else "planTa"])
            assert_socrates_paragraph(page, panel.locator(".vp-stage").last, item["checkEn" if language == "en" else "checkTa"])
            if row.get("figure"):
                disclosure = page.locator(".solution-figure")
                if disclosure.count():
                    disclosure.evaluate("d=>d.open=true")
                image = page.locator(".question-figure img")
                expect(image).to_be_visible()
                page.wait_for_function("document.querySelector('.question-figure img')?.naturalWidth > 0")
                if row.get("kind") == "textbook-example":
                    trigger = page.locator(".example-figure-open")
                    trigger.tap()
                    expect(page.locator("dialog[open] img")).to_be_visible()
                    page.keyboard.press("Escape")
                    expect(page.locator("dialog")).to_have_count(0)
        expect(page.locator(".katex-error")).to_have_count(0)
        page.evaluate("document.fonts.ready")
        page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))")
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (rid, language, width, mode)
        overflow = page.locator(".formula:visible").evaluate_all(
            "nodes=>nodes.filter(e=>e.scrollWidth>e.clientWidth+1).map(e=>e.textContent)")
        assert not overflow, (rid, language, width, mode, overflow)
    # Repeatedly changing language must not reset the selected study mode.
    page.locator("#language").tap()
    expect(panel).to_have_attribute("data-mode", "detailed")
    page.locator("#language").tap()
    expect(panel).to_have_attribute("data-mode", "detailed")
    toggle.locator('[data-mode="exam"]').tap()


def browser_at_width(url, rows, data, ids, width):
    from playwright.sync_api import expect, sync_playwright

    errors = []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None, args=["--no-sandbox"])
        try:
            context = browser.new_context(viewport={"width":width,"height":844}, is_mobile=True, has_touch=True)
            page = context.new_page()
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(url)
            page.locator(".chapter-hub-card").first.wait_for()
            for language in ("en", "ta"):
                for rid in ids:
                    check_route(page, rows[rid], data[rid], language, width)
            page.wait_for_function("navigator.serviceWorker.controller !== null", timeout=20000)
            context.set_offline(True)
            try:
                page.reload(wait_until="domcontentloaded")
                expect(page.locator("main")).to_have_attribute("data-route", ids[-1])
                expect(page.locator(".vp-toggle")).to_be_visible()
                expect(page.locator(".answer")).to_be_visible()
            finally:
                context.set_offline(False)
            context.close()
        finally:
            browser.close()
    assert not errors, (width, errors)


def browser_checks(build, ids, workers):
    from test_browser import Silent
    rows = {r["id"]:r for r in json.loads((build/"questions.json").read_text(encoding="utf-8"))}
    data = load_data(build/ASSET)
    assert all(rid in data and rid in rows for rid in ids)
    server = ThreadingHTTPServer(("127.0.0.1",0), functools.partial(Silent,directory=build))
    threading.Thread(target=server.serve_forever,daemon=True).start()
    try:
        url = f"http://127.0.0.1:{server.server_port}/"
        with ThreadPoolExecutor(max_workers=workers) as executor:
            futures = [executor.submit(timed,f"EN/TA mobile {width}px",
                       functools.partial(browser_at_width,url,rows,data,ids,width)) for width in WIDTHS]
            for future in futures:
                future.result()
    finally:
        server.shutdown()
        server.server_close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--exercise", action="append", help="Canonical exercise or examples-N group")
    parser.add_argument("--id", action="append", help="Canonical question ID")
    parser.add_argument("--workers", type=int, choices=(1,2,3), default=3)
    parser.add_argument("--syntax-only", action="store_true")
    parser.add_argument("--from-plan", action="store_true")
    parser.add_argument("--build", type=Path)
    args = parser.parse_args()
    start = time.monotonic()
    timed("syntax preflight",syntax)
    if args.syntax_only:
        return
    registry = inventory()
    data = load_data(HERE/"web"/ASSET)
    if args.from_plan:
        assert not args.exercise and not args.id, "Do not override mandatory plan scope"
        planned = json.loads(os.environ.get("HYPERDRIVE_SOCRATES_IDS", "[]"))
        assert isinstance(planned,list) and len(planned)==len(set(planned)), "Invalid planned routes"
        ids = planned or sorted(data)
    elif args.id:
        ids = args.id
    elif args.exercise:
        ids = sorted(rid for rid in data if any(
            group==("examples-"+str(registry[rid]["chapter"]) if registry[rid]["example"] else registry[rid]["exercise"])
            for group in args.exercise))
    else:
        ids = sorted(data)
    assert ids and all(rid in registry and rid in data for rid in ids), "Missing or unknown scoped route"
    timed("independent chapter mathematics", lambda:math_checks(ids,registry))
    def verify(build):
        assert (build/ASSET).read_bytes()==(HERE/"web"/ASSET).read_bytes(), "Staged solution data differs from source"
        timed("parallel scoped browser checks",lambda:browser_checks(build,ids,args.workers))
    if args.build:
        verify(args.build.resolve())
    else:
        with tempfile.TemporaryDirectory(prefix="socrates-preflight-") as directory:
            build=Path(directory)/"reader"
            timed("production reader build",lambda:command(sys.executable,str(HERE/"build.py"),"--production",str(build)))
            verify(build)
    print(f"SOCRATES preflight PASS: {len(ids)} canonical routes; {time.monotonic()-start:.2f}s total",flush=True)


if __name__ == "__main__":
    main()
