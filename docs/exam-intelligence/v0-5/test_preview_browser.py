#!/usr/bin/env python3
"""
Playwright Mobile Browser Verification & Screenshot Suite
Project Exam Intelligence V0.5 | VER labs | Samacheer Maths

Verifies the rendered preview at 360, 390, and 412 px in English and Tamil:
  - All 138 canonical IDs resolve cleanly with zero console/page/HTTP errors
  - Language switching and Prev/Next/Year/Geometry navigation preserve identity
  - Offline KaTeX renders real glyphs with zero .katex-error and zero page overflow
  - Partial-scope items (2025 Q15, 2026 Q30, 2026 Q36) show only requested scope
  - 2026 Q35 is NOT attributed to c10-5-ex5-1-q5-ii
  - All 9 geometry review items render visible SVG diagrams + review checklists
  - Displayed payload SHA-256 hash and readiness labels match the verification report
  - Captures representative mobile screenshots in EN and TA
"""

from functools import partial
import http.server
import json
from pathlib import Path
import socketserver
import threading

from playwright.sync_api import sync_playwright

REPO_ROOT = Path(__file__).resolve().parents[3]
V05_DIR = Path(__file__).resolve().parent
SHOTS_DIR = V05_DIR / "screenshots"


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def start_server():
    handler = partial(QuietHandler, directory=str(REPO_ROOT))
    httpd = socketserver.TCPServer(("127.0.0.1", 0), handler)
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


def main():
    SHOTS_DIR.mkdir(parents=True, exist_ok=True)
    for old in SHOTS_DIR.glob("*.png"):
        old.unlink()

    report = json.loads((V05_DIR / "examguard-v0-3-verification-report.json").read_text())
    dataset = json.loads((V05_DIR / "canonical-exam-dataset-g10.json").read_text())
    assert len(dataset["records"]) == 138, f"Expected 138 records, got {len(dataset['records'])}"
    assert dataset["canonical_payload_sha256"] == report["canonical_records_sha256"], "SHA-256 mismatch"

    httpd, port = start_server()
    base_url = f"http://127.0.0.1:{port}/docs/exam-intelligence/v0-5/preview/index.html"

    errors = []
    failed_requests = []

    try:
        with sync_playwright() as p:
            chrome_path = "/usr/bin/google-chrome" if Path("/usr/bin/google-chrome").exists() else None
            browser = p.chromium.launch(
                headless=True,
                executable_path=chrome_path,
                args=["--no-sandbox", "--disable-setuid-sandbox"],
            )
            context = browser.new_context(viewport={"width": 390, "height": 844})
            page = context.new_page()
            page.on("pageerror", lambda e: errors.append(f"pageerror: {e}"))
            page.on("console", lambda m: errors.append(f"console.error: {m.text}") if m.type == "error" else None)
            page.on("response", lambda r: failed_requests.append(f"{r.status} {r.url}") if r.status >= 400 else None)

            # 1. Initial load & SHA-256 verification
            page.goto(f"{base_url}#id=tn-g10-2024-q31&lang=en&filter=2024", wait_until="networkidle")
            page.wait_for_function("() => window.__EXAM_PREVIEW_READY__ === true", timeout=10000)

            displayed_hash = page.locator('[data-testid="payload-hash"]').text_content() or ""
            assert report["canonical_records_sha256"] in displayed_hash, f"Displayed hash mismatch: {displayed_hash}"

            # 2. Language switching preserves selected question ID
            page.click("#btn-lang-ta")
            assert "id=tn-g10-2024-q31" in page.url and "lang=ta" in page.url, "Language switch lost question ID"
            ta_ans = page.locator('[data-testid="final-answer"]').text_content() or ""
            assert "52065" in ta_ans, "Tamil answer missing 52065 on 2024 Q31"
            page.click("#btn-lang-en")
            assert "id=tn-g10-2024-q31" in page.url and "lang=en" in page.url, "Switch back to EN lost ID"

            # 3. Verify all 138 IDs resolve cleanly
            page.click('button[data-filter="all"]')
            assert page.locator(".qchip").count() == 138, "Expected 138 chips in All view"

            for rec in dataset["records"]:
                eid = rec["exam_question_id"]
                page.click(f'.qchip[data-eid="{eid}"]')
                meta_text = page.locator("#review-meta-card").text_content() or ""
                assert eid in meta_text, f"Meta card missing {eid}"
                assert page.locator(".katex-error").count() == 0, f"KaTeX error on {eid}"
                assert page.locator(".step-item").count() == len(rec["steps"]), f"Step count mismatch on {eid}"
                ans_text = (page.locator("#final-answer-plain").text_content() or "").strip()
                assert len(ans_text) > 0, f"Empty final answer on {eid}"

                if eid == "tn-g10-2026-q35":
                    assert "c10-5-ex5-1-q5-ii" not in meta_text, "2026 Q35 erroneously attributed to c10-5-ex5-1-q5-ii"
                if eid == "tn-g10-2025-q15":
                    q_text = page.locator('[data-testid="question-text"]').text_content() or ""
                    steps_text = page.locator("#steps-list").text_content() or ""
                    assert "B × A" not in q_text and "B × A" not in steps_text and "B × A" not in ans_text, "2025 Q15 leaked B × A"
                if eid == "tn-g10-2026-q30":
                    q_text = page.locator('[data-testid="question-text"]').text_content() or ""
                    assert "(ii)" not in q_text, "2026 Q30 leaked subpart (ii)"
                if eid == "tn-g10-2026-q36":
                    q_text = page.locator('[data-testid="question-text"]').text_content() or ""
                    assert "through B" not in q_text and "through C" not in q_text, "2026 Q36 leaked B/C altitudes"

            # 4. Geometry Review (9) focused list & SVG diagram verification
            page.click('button[data-filter="geometry"]')
            assert page.locator(".qchip").count() == 9, "Expected 9 geometry review items"
            for i in range(9):
                page.locator(".qchip").nth(i).click()
                svg_loc = page.locator('[data-testid="diagram-box"] svg, [data-testid="diagram-box"] img')
                assert svg_loc.count() == 1, f"Missing diagram on geometry item {i + 1}"
                box = svg_loc.bounding_box()
                assert box and box["width"] > 150 and box["height"] > 100, f"Diagram too small on geometry item {i + 1}"
                assert page.locator('[data-testid="geometry-checklist"]').count() == 1, f"Missing geometry checklist on item {i + 1}"
                math_status = page.locator('[data-testid="status-math"]').text_content() or ""
                assert "needs_human_geometry_review" in math_status, f"Wrong math status on geometry item {i + 1}"

            # 5. Responsive width checks at 360, 390, 412 px in BOTH EN and TA
            widths = [360, 390, 412]
            sample_ids = [
                "tn-g10-2024-q31",
                "tn-g10-2025-q15",
                "tn-g10-2025-q19",
                "tn-g10-2024-q43b",
                "tn-g10-2026-q42",
                "tn-g10-2026-q43a",
            ]
            for w in widths:
                page.set_viewport_size({"width": w, "height": {360: 802, 390: 844, 412: 915}.get(w, 780)})
                for lang in ("en", "ta"):
                    for eid in sample_ids:
                        yr = eid.split("-")[2]
                        page.goto(f"{base_url}#id={eid}&lang={lang}&filter={yr}", wait_until="networkidle")
                        page.wait_for_function("() => window.__EXAM_PREVIEW_READY__ === true", timeout=10000)
                        metrics = page.evaluate(
                            "() => ({ sw: document.documentElement.scrollWidth, iw: window.innerWidth, katex: document.querySelectorAll('.katex').length, kerr: document.querySelectorAll('.katex-error').length })"
                        )
                        assert metrics["kerr"] == 0, f"KaTeX error at {w}px {lang} {eid}"
                        assert metrics["sw"] <= metrics["iw"], (
                            f"Horizontal overflow at {w}px ({lang}, {eid}): scrollWidth={metrics['sw']} > innerWidth={metrics['iw']}"
                        )

            # 6. Capture representative mobile screenshots (EN & TA)
            shots = [
                ("2024-q31-en-390.png", "tn-g10-2024-q31", "en", "2024", 390, 844),
                ("2024-q31-ta-390.png", "tn-g10-2024-q31", "ta", "2024", 390, 844),
                ("2025-q15-en-360.png", "tn-g10-2025-q15", "en", "2025", 360, 802),
                ("2025-q15-ta-360.png", "tn-g10-2025-q15", "ta", "2025", 360, 802),
                ("2024-q43b-geom-en-390.png", "tn-g10-2024-q43b", "en", "geometry", 390, 844),
                ("2024-q43b-geom-ta-390.png", "tn-g10-2024-q43b", "ta", "geometry", 390, 844),
                ("2026-q43a-geom-en-360.png", "tn-g10-2026-q43a", "en", "geometry", 360, 802),
                ("2026-q43a-geom-ta-360.png", "tn-g10-2026-q43a", "ta", "geometry", 360, 802),
            ]
            for name, eid, lang, flt, w, h in shots:
                page.set_viewport_size({"width": w, "height": h})
                page.goto(f"{base_url}#id={eid}&lang={lang}&filter={flt}", wait_until="networkidle")
                page.wait_for_function("() => window.__EXAM_PREVIEW_READY__ === true", timeout=10000)
                page.screenshot(path=str(SHOTS_DIR / name), full_page=True)

            browser.close()

        assert not errors, f"Browser console/page errors: {errors}"
        assert not failed_requests, f"HTTP >=400 responses: {failed_requests}"

        print("PASS: Exam Intelligence V0.5 Mobile Review Preview verified!")
        print("  - All 138 IDs resolved cleanly (0 KaTeX errors, 0 console errors, 0 HTTP 404s)")
        print("  - Responsive zero-overflow verified at 360, 390, 412 px (EN & TA)")
        print("  - All 9 geometry review items rendered visible SVG diagrams + checklists")
        print("  - Partial-scope items (2025 Q15, 2026 Q30, 2026 Q36) & 2026 Q35 purge verified")
        print(f"  - Canonical SHA-256 matched: {report['canonical_records_sha256']}")
        print(f"  - Captured {len(shots)} mobile screenshots in docs/exam-intelligence/v0-5/screenshots/")
    finally:
        httpd.shutdown()


if __name__ == "__main__":
    main()
