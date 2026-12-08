"""Measured, scoped SOCRATES preflight; does not authorize production publication.

Reuses the existing independent mathematical tests and browser assertions.
Only Exercises 6.1–6.3 are supported by this experimental entry point.
A successful preflight is not a substitute for the required quality gate.
"""
import argparse
import ast
from concurrent.futures import ThreadPoolExecutor
import functools
from http.server import ThreadingHTTPServer
import importlib
import os
from pathlib import Path
import subprocess
import sys
import tempfile
import threading
import time
import tokenize

HERE = Path(__file__).resolve().parent
SCOPE = ("6.1", "6.2", "6.3")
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
    for name in ("reader.js", "socrates-ch6.js"):
        command("node", "--check", str(HERE / "web" / name))


def math_checks(exercises):
    for exercise in exercises:
        command(sys.executable, str(HERE / ("test_ch6_ex" + exercise.replace(".", "_") + ".py")))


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
    args = parser.parse_args()
    exercises = tuple(dict.fromkeys(args.exercise or SCOPE))
    start = time.monotonic()
    timed("syntax preflight", syntax)
    if args.syntax_only:
        return
    timed("independent exercise mathematics", lambda: math_checks(exercises))
    with tempfile.TemporaryDirectory(prefix="socrates-preflight-") as directory:
        build = Path(directory) / "reader"
        timed("production-configured reader build",
              lambda: command(sys.executable, str(HERE / "build.py"), "--production", str(build)))
        timed("scoped browser checks (parallel widths)",
              lambda: browser_checks(build, exercises, args.workers))
    print(f"SOCRATES preflight PASS: {', '.join(exercises)}; {time.monotonic()-start:.2f}s total", flush=True)
    print("Experimental feedback only. Existing full required quality gate remains unchanged.", flush=True)


if __name__ == "__main__":
    main()
