"""Exercise the projected Grade 12 scenes with a touch-aware Chromium context."""
import argparse
import os
from pathlib import Path
from urllib.parse import urljoin

from playwright.sync_api import expect, sync_playwright

PROJECTION = "g12-ch6-vector-projection"
PRODUCTS = "g12-ch6-cross-and-triple-products"
LINES = "g12-ch6-lines-planes-and-reflection"
CONIC = "g12-ch5-focus-and-directrix"
SURFACE = "g12-ch8-partial-derivative-slices"
LIMITS = "g12-ch8-two-variable-limits"
VOLUME = "g12-ch9-area-between-curves-and-volume"
STATES = (PROJECTION, PRODUCTS, LINES, CONIC, SURFACE, LIMITS, VOLUME)


def run(url, shots, axe=None):
    shots.mkdir(exist_ok=True, parents=True)
    with sync_playwright() as p:
        browser = p.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH", "/usr/bin/chromium"))
        for lang in ("en", "ta"):
            context = browser.new_context(viewport={"width": 390, "height": 844}, is_mobile=True,
                                          has_touch=True, reduced_motion="reduce")
            page = context.new_page()
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            for slug in STATES:
                page.goto(urljoin(url, f"?lang={lang}#concept/{slug}"))
                expect(page.locator("main")).to_have_attribute("data-route", "concept/" + slug)
                if slug in (CONIC, SURFACE):
                    page.locator(".infinity-spatial-details summary").click()
                diagram = page.locator(".infinity-spatial-graph")
                diagram.wait_for()
                metrics = page.locator(".infinity-spatial-values")
                get_range = lambda index: page.locator(".infinity-spatial-inputs input[type=range]").nth(index)

                def change(index, value):
                    control = get_range(index)
                    if not control.is_visible():
                        control.locator("xpath=ancestor::details").locator("summary").click()
                    control.evaluate("(input, value) => { input.value = value; input.dispatchEvent(new Event('input')); }", str(value))

                def check_layout():
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1")
                    expect(page.locator(".katex-error")).to_have_count(0)
                    assert diagram.evaluate("""svg => ![...svg.querySelectorAll('*')].some(node =>
                      [...node.attributes].some(attr => /NaN|Infinity/.test(attr.value)))""")

                if slug == PROJECTION:
                    for i in (3, 4, 5):
                        change(i, 0)
                    expect(metrics).to_contain_text("undefined" if lang == "en" else "வரையறுக்கப்படவில்லை")
                elif slug == PRODUCTS:
                    state = metrics.inner_text()
                    diagram.scroll_into_view_if_needed()
                    box = diagram.bounding_box()
                    x, y = box["x"] + box["width"]/2, box["y"] + box["height"]/2
                    cdp = context.new_cdp_session(page)
                    angle = diagram.get_attribute("data-yaw")
                    for kind, values in (("touchStart", [{"x": x, "y": y}]),
                                         ("touchMove", [{"x": x + 65, "y": y + 12}]),
                                         ("touchEnd", [])):
                        cdp.send("Input.dispatchTouchEvent", {"type": kind, "touchPoints": values})
                    expect(diagram).not_to_have_attribute("data-yaw", angle)
                    assert metrics.inner_text() == state
                    zoom = page.locator(".infinity-spatial-camera input")
                    before = diagram.locator(".spatial-line").first.get_attribute("x1")
                    zoom.press("End")
                    assert diagram.locator(".spatial-line").first.get_attribute("x1") != before
                    assert metrics.inner_text() == state
                    page.locator(".infinity-spatial-views button").nth(1).press("Enter")
                    expect(diagram).to_have_attribute("data-pitch", "90")
                    change(8, 0)
                    expect(metrics).to_contain_text("coplanar" if lang == "en" else "ஒரே தளத்தில்")
                    launcher = page.locator(".study-spatial .study-expand")
                    launcher.click()
                    expanded = page.get_by_role("dialog")
                    expect(expanded).to_be_visible()
                    expect(expanded.locator(".infinity-spatial-graph")).to_have_count(1)
                    expect(get_range(8)).to_have_value("0")
                    page.locator(".study-spatial .study-scene-presets button").first.click()
                    expect(get_range(8)).to_have_value("-2")
                    expect(expanded.locator(".study-scene-metrics dd").nth(2)).to_have_text("-12")
                    expect(expanded.locator(".study-scene-metrics dd").nth(3)).to_have_text("12")
                    page.keyboard.press("Escape")
                    expect(launcher).to_be_focused()
                    expect(get_range(8)).to_have_value("-2")
                    expect(diagram).to_have_attribute("data-pitch", "90")
                    if axe:
                        page.add_script_tag(path=axe)
                        issues = page.evaluate("""async () => (await axe.run(document, {runOnly:
                          {type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>v.id)""")
                        assert not issues, issues
                elif slug == LINES:
                    expect(metrics).to_contain_text("skew" if lang == "en" else "வெட்டாக் கோடுகள்")
                    change(1, 0)
                    expect(metrics).to_contain_text("parallel" if lang == "en" else "இணையானவை")
                    choose = page.locator(".infinity-spatial-inputs select")
                    choose.select_option("line-plane")
                    change(0, 1)
                    expect(metrics).to_contain_text("Every point" if lang == "en" else "அனைத்துப் புள்ளிகளும்")
                    change(1, 1)
                    expect(metrics).to_contain_text("meets" if lang == "en" else "வெட்டுகிறது")
                    choose.select_option("planes")
                    change(1, 0)
                    expect(metrics).to_contain_text("same plane" if lang == "en" else "ஒரே தளத்தைக்")
                    choose.select_option("reflection")
                    expect(metrics).to_contain_text("midpoint" if lang == "en" else "நடுப்புள்ளி")
                elif slug == CONIC:
                    for slope, english, tamil in ((0,"Circle","வட்டம்"),(.5,"Ellipse","நீள்வட்டம்"),
                        (1,"Parabola","பரவளையம்"),(1.5,"Hyperbola","அதிபரவளையம்")):
                        change(0, slope)
                        expect(metrics).to_contain_text(english if lang == "en" else tamil)
                    change(1, 0)
                    expect(metrics).to_contain_text("Two generator lines" if lang == "en" else "இரு பிறப்பாக்குக் கோடுகள்")
                elif slug == SURFACE:
                    change(0, -2)
                    change(1, 0)
                    expect(metrics.locator(".formula").nth(1)).to_contain_text("-1")
                    expect(page.locator(".infinity-spatial-details .infinity-graph")).to_be_visible()
                elif slug == LIMITS:
                    get_range(0).press("Home")
                    expect(metrics).to_contain_text("cannot prove" if lang == "en" else "நிறுவாது")
                elif slug == VOLUME:
                    change(2, 0)
                    expect(metrics).to_contain_text("washer" if lang == "en" else "வளையத்தட்டாகும்")

                original = page.locator(".study-spatial .study-workspace-actions button:not(.study-expand)")
                original.press("Enter")
                expect(diagram).to_have_attribute("data-yaw", "-35")
                check_layout()
                for width,height in ((320,568),(360,800),(412,915),(430,932),(768,1024),(1280,900),(844,390)):
                    page.set_viewport_size({"width": width, "height": height})
                    check_layout()
                page.set_viewport_size({"width":320,"height":568})
                page.evaluate("document.documentElement.style.fontSize = '200%'")
                check_layout()
                page.evaluate("document.documentElement.style.removeProperty('font-size')")
                page.set_viewport_size({"width":390,"height":844})
                diagram.scroll_into_view_if_needed()
                page.screenshot(path=shots / f"{slug}-{lang}.png", animations="disabled")
            assert page.evaluate("navigator.serviceWorker.ready.then(worker => Boolean(worker.active))")
            context.set_offline(True)
            page.goto(urljoin(url, f"?lang={lang}#concept/{PRODUCTS}"))
            page.reload()
            expect(page.locator(".infinity-spatial-graph")).to_be_visible()
            assert not errors, errors
            context.close()
            print(f"PASS {lang}: 7 spatial scenes, camera, controls, requested widths, reset and offline", flush=True)
        browser.close()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--url", required=True)
    parser.add_argument("--screenshots", type=Path, required=True)
    parser.add_argument("--axe", type=Path)
    opt = parser.parse_args()
    run(opt.url, opt.screenshots, opt.axe)
