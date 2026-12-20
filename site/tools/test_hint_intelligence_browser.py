#!/usr/bin/env python3
"""
Project Hint Intelligence V1.0 — Mobile Browser Verification Suite
Verifies real site/index.html hint rendering, collapse/reset state on navigation,
bilingual EN/TA switching, question-specificity within the same exercise,
practice-item isolation, and zero horizontal overflow at 360, 390, and 412 px.
"""

from functools import partial
import http.server
import os
from pathlib import Path
import re
import socketserver
import threading

from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parents[2]
SITE_DIR = REPO_ROOT / "site"

CASES = [
    (9, "g9-ch1-ex1.1-q1-i"),
    (9, "g9-ch2-ex8-q5-i"),
    (9, "g9-ch2-ex8-q5-iii"),
    (9, "g9-ch3-ex3.1-q5-i"),
    (9, "g9-ch4-ex4.1-q2"),
    (9, "g9-ch5-ex5.2-q2"),
    (9, "g9-ch5-ex5.6-q6"),
    (9, "c9-exercise-6-1-q1"),
    (9, "g9-ch7-ex7.1-q1"),
    (9, "g9-ch8-ex8.1-q1"),
    (9, "g9-ch9-ex9.1-q1"),
    (10, "c10-1-ex1-1-q1-i"),
    (10, "c10-2-ex2-2-q1"),
    (10, "c10-2-ex2-2-q3"),
    (10, "c10-3-ex3-1-q1-i"),
    (10, "c10-4-ex4-1-q2"),
    (10, "c10-5-ex5-1-q1-i"),
    (10, "c10-6-ex6-1-q2-i"),
    (10, "c10-7-ex7-1-q1"),
    (10, "c10-8-ex8-1-q1-i"),
    (10, "c10-3-ex3-unit-q1"),
]


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server():
    handler = partial(QuietHandler, directory=str(SITE_DIR))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return httpd, port


def main():
    httpd, port = start_server()
    base = f"http://127.0.0.1:{port}"
    errors = []

    try:
        with sync_playwright() as p:
            chrome = os.environ.get("CHROMIUM_PATH")
            if not chrome and Path("/usr/bin/google-chrome").exists():
                chrome = "/usr/bin/google-chrome"
            browser = p.chromium.launch(
                headless=True,
                executable_path=chrome,
                args=["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
            )

            for width in (360, 390, 412):
                context = browser.new_context(viewport={"width": width, "height": {360: 802, 390: 844, 412: 915}.get(width, 844)}, is_mobile=True, has_touch=True)
                page = context.new_page()
                page.on("pageerror", lambda e: errors.append(f"pageerror({width}): {e}"))

                seen_hints = {}
                check_cases = CASES if width == 390 else CASES[:7]
                for grade, qid in check_cases:
                    page.goto(f"{base}/index.html?class={grade}&question={qid}", wait_until="domcontentloaded")
                    assert page.locator("#g9GeometryHint").is_hidden()
                    page.locator(".vp-toggle [data-mode=detailed]").click()
                    page.wait_for_selector("#g9GeometryHint summary", state="visible", timeout=10000)

                    # Collapsed by default
                    assert page.locator("#g9GeometryHint").evaluate("el => el.open") is False, f"Not collapsed by default: {qid}"

                    # EN check
                    page.locator("#langEn").evaluate("b => b.click()")
                    assert page.locator("#g9GeometryHint summary").inner_text().strip() == "Hint"
                    page.locator("#g9GeometryHint summary").click()
                    assert page.locator("#g9GeometryHint").evaluate("el => el.open") is True
                    en_text = page.locator("#g9GeometryHint p").inner_text().strip()
                    assert len(en_text) >= 20, f"Short EN hint on {qid}: {en_text}"
                    seen_hints[qid] = en_text

                    # TA check
                    page.locator("#langTa").evaluate("b => b.click()")
                    assert page.locator("#g9GeometryHint summary").inner_text().strip() == "குறிப்பு"
                    if not page.locator("#g9GeometryHint").evaluate("el => el.open"):
                        page.locator("#g9GeometryHint summary").click()
                    ta_text = page.locator("#g9GeometryHint p").inner_text().strip()
                    assert re.search(r"[\u0B80-\u0BFF]", ta_text), f"Missing Tamil script on {qid}: {ta_text}"

                    if qid == "g9-ch5-ex5.6-q6":
                        assert "substitute" in en_text.lower() and "distance formula" in en_text
                        assert "தொலைவு வாய்ப்பாட்டில் பிரதியிடுக" in ta_text
                        for hint in (en_text, ta_text):
                            assert "1 − 2" in hint and "4 − 3" in hint
                            assert not re.search(r"√\s*(?:\(?\s*2|\(1\s*\+\s*1)|\(\s*4\s*\)", hint), hint

                    # Zero horizontal overflow
                    ov = page.evaluate("() => document.documentElement.scrollWidth > window.innerWidth + 1")
                    assert ov is False, f"Horizontal overflow at {width}px on {qid}"

                if width == 390:
                    # Confirm mathematically different questions in the same exercise now get distinct hints!
                    assert seen_hints["g9-ch2-ex8-q5-i"] != seen_hints["g9-ch2-ex8-q5-iii"], "Same hint for Ex 2.8 Q5(i) & Q5(iii)!"
                    assert seen_hints["c10-2-ex2-2-q1"] != seen_hints["c10-2-ex2-2-q3"], "Same hint for Ex 2.2 Q1 & Q3!"

                    # Confirm navigating via Next resets hint to collapsed and does not show stale hint
                    page.goto(f"{base}/index.html?class=10&question=c10-2-ex2-2-q1", wait_until="domcontentloaded")
                    assert page.locator("#g9GeometryHint").is_hidden()
                    page.locator(".vp-toggle [data-mode=detailed]").click()
                    page.wait_for_selector("#g9GeometryHint summary", state="visible", timeout=10000)
                    page.locator("#langEn").evaluate("b => b.click()")
                    page.locator("#g9GeometryHint summary").click()
                    h1 = page.locator("#g9GeometryHint p").inner_text().strip()
                    page.locator("#next").click()
                    page.wait_for_timeout(300)
                    assert page.locator("#g9GeometryHint").evaluate("el => el.open") is False, "Hint stayed open after Next navigation!"
                    page.locator("#g9GeometryHint summary").click()
                    h2 = page.locator("#g9GeometryHint p").inner_text().strip()
                    assert h1 != h2, "Stale hint remained after Next navigation!"

                    # Practice question keeps hint hidden
                    page.goto(f"{base}/index.html?class=9&question=c9-5-5-practice-6", wait_until="domcontentloaded")
                    page.wait_for_timeout(400)
                    assert page.locator("#g9GeometryHint").is_hidden(), "Hint panel should stay hidden on practice question"

                    # Confirm unrestricted forExercise fallback is disabled at runtime
                    assert page.evaluate("() => window.TriggleExerciseHints.forExercise(10, '2.2')") is None

                context.close()

            browser.close()

        assert not errors, f"Browser page errors: {errors}"
        print("PASS: Hint Intelligence V1.0 mobile browser verification (360, 390, 412 px, EN & TA, collapse/reset, distinct hints, practice isolation).")
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
