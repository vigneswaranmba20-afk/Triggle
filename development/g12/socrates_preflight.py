"""Measured, scoped SOCRATES preflight; does not authorize production publication.

Reuses the existing independent mathematical tests and browser assertions.
Exercises 6.1–6.5 are supported. The mandatory gate supplies the verified scope.
Standalone runs do not authorize publication.
"""
import argparse
import ast
from concurrent.futures import ThreadPoolExecutor
import functools
from http.server import ThreadingHTTPServer
import importlib
import json
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import threading
import time
import tokenize

HERE = Path(__file__).resolve().parent
SCOPE = ("6.1", "6.2", "6.3", "6.4", "6.5")
WIDTHS = (320, 390, 412)


def timed(name, fn):
    start = time.monotonic()
    try:
        result = fn()
    except BaseException:
        print(f"FAIL {name}: {time.monotonic()-start:.2f}s", flush=True)
        raise
    print(f"PASS {name}: {time.monotonic()-start:.2f}s", flush=True)
    return result


def command(*args):
    subprocess.run(args, cwd=HERE, check=True)


def syntax():
    # Parse before browser setup so a malformed test fails immediately.
    for path in HERE.rglob("*.py"):
        if any(part.startswith(".") or part in ("__pycache__", "node_modules") for part in path.relative_to(HERE).parts):
            continue
        with tokenize.open(path) as source:
            ast.parse(source.read(), filename=str(path))
    for name in ("reader.js", "socrates-ch6.js", "socrates-ch6-data.js"):
        command("node", "--check", str(HERE / "web" / name))


def math_checks(exercises):
    for exercise in exercises:
        name = "test_ch6_ex6_5_to_6_6.py" if exercise == "6.5" else "test_ch6_ex" + exercise.replace(".", "_") + ".py"
        command(sys.executable, str(HERE / name))


def browser_at_width(url, exercises, width):
    from playwright.sync_api import expect, sync_playwright
    from test_ch3_browser import check_source

    errors, overflows = [], []
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.environ.get("CHROMIUM_PATH") or None,
            args=["--no-sandbox"],
        )
        try:
            context = browser.new_context(
                viewport={"width": width, "height": 844},
                is_mobile=True, has_touch=True,
            )
            page = context.new_page()
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(url)
            page.locator('a[href="#chapter-6"]').tap()
            for exercise in exercises:
                source = importlib.import_module(
                    "edition2025.ch6_ex" + exercise.replace(".", "_")
                ).SOURCE
                page.locator(f'a[href="#ex-{exercise}"]').tap()
                expect(page.locator(".exercise-grid a")).to_have_count(len(source["questions"]))
                for language in ("en", "ta"):
                    check_source(page, source, language, width, overflows)
                    page.locator("#language").tap()
                page.locator('.breadcrumb a[href="#chapter-6"]').tap()
            # Check that the production-configured worker actually caches the reader.
            page.wait_for_function("navigator.serviceWorker.controller !== null", timeout=20000)
            last = exercises[-1]
            source = importlib.import_module("edition2025.ch6_ex" + last.replace(".", "_")).SOURCE
            key = next(iter(source["questions"]))
            route = f"g12-ch6-ex{last}-q{key}"
            page.evaluate("(id) => location.hash = id", route)
            expect(page.locator("main")).to_have_attribute("data-route", route)
            context.set_offline(True)
            try:
                page.reload(wait_until="domcontentloaded")
                expect(page.locator("main")).to_have_attribute("data-route", route)
                expect(page.locator(".answer")).to_be_visible()
                expect(page.locator(".katex-error")).to_have_count(0)
            finally:
                context.set_offline(False)
            context.close()
        finally:
            browser.close()
    assert not errors, (width, errors)
    assert not overflows, (width, overflows)


def browser_checks(build, exercises, workers):
    from test_ch3_browser import Silent

    server = ThreadingHTTPServer(("127.0.0.1", 0), functools.partial(Silent, directory=build))
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}/"
    try:
        with ThreadPoolExecutor(max_workers=workers) as executor:
            futures = [
                executor.submit(timed, f"EN/TA mobile {width}px",
                                functools.partial(browser_at_width, url, exercises, width))
                for width in WIDTHS
            ]
            for future in futures:
                future.result()
    finally:
        server.shutdown()
        server.server_close()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--exercise", choices=SCOPE, action="append")
    parser.add_argument("--workers", type=int, choices=(1, 2, 3), default=3)
    parser.add_argument("--syntax-only", action="store_true")
    parser.add_argument("--from-plan", action="store_true")
    parser.add_argument("--build", type=Path)
    args = parser.parse_args()
    if args.from_plan:
        planned = json.loads(os.environ.get("HYPERDRIVE_SOCRATES_EXERCISES", "[]"))
        if not isinstance(planned,list) or any(x not in SCOPE for x in planned):
            raise ValueError("Invalid planned exercise scope")
        if args.exercise:
            raise ValueError("Do not override mandatory plan scope")
        from test_ch3_browser import SOCRATES_DATA
        selected = planned or [e for e in SCOPE if any(k.startswith(e+"-q") for k in SOCRATES_DATA)]
    else:
        selected = args.exercise or SCOPE[:3]
    exercises = tuple(dict.fromkeys(selected))
    start = time.monotonic()
    timed("syntax preflight", syntax)
    if args.syntax_only:
        return
    timed("independent exercise mathematics", lambda: math_checks(exercises))
    if args.build:
        timed("scoped browser checks (parallel widths)",
              lambda: browser_checks(args.build.resolve(), exercises, args.workers))
    else:
        with tempfile.TemporaryDirectory(prefix="socrates-preflight-") as directory:
            build = Path(directory) / "reader"
            timed("production-configured reader build",
                  lambda: command(sys.executable, str(HERE / "build.py"), "--production", str(build)))
            timed("scoped browser checks (parallel widths)",
                  lambda: browser_checks(build, exercises, args.workers))
    print(f"SOCRATES preflight PASS: {', '.join(exercises)}; {time.monotonic()-start:.2f}s total", flush=True)
    print("Scoped evidence must still pass the mandatory quality gate.", flush=True)


if __name__ == "__main__":
    main()
