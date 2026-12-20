"""Check the two Socrates routes against the released reader and collect review evidence."""
import argparse
from contextlib import contextmanager, ExitStack
from functools import partial
import hashlib
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import math
import os
from pathlib import Path
import re
from threading import Thread

from playwright.sync_api import expect, sync_playwright

ROOT = Path(__file__).resolve().parents[3]
ROUTES = {
    "complex": ("complex-lab-0", "001"),
    "roots": ("concept/g12-ch3-polynomial-roots", "014"),
}
WIDTHS = (360, 390, 412)
FORM_VALUES = {"complex": (("2", "-3"), ("−2", "௩")),
               "roots": (("2", "3", "touch-above"), ("−2", "௨", "touch-below"))}
ANSWERS = {
    "complex": {
        "en": ("Keep the minus sign", "The imaginary part is 3"),
        "ta": ("குறைக் குறியை வைத்திருங்கள்", "கற்பனைப் பகுதி 3"),
    },
    "roots": {
        "en": ("Adding 2 to 2 gives 4", "It touches from below."),
        "ta": ("2 உடன் 2-ஐக் கூட்டினால் 4", "அது கீழிருந்து தொடும்."),
    },
}


def open_lesson(page, url, route):
    page.goto(f"{url}#{route}")
    expect(page.locator("main")).to_have_attribute("data-route", route)
    expect(page.locator("main h1")).to_be_visible()


def reveal(container):
    details = container.locator(":scope > details")
    summary = details.locator("summary")
    summary.focus()
    summary.press("Enter")
    expect(details).to_have_attribute("open", "")


def viewport_capture(page, target, path):
    target.evaluate("""el => {
        const header = document.querySelector('body > header').getBoundingClientRect();
        window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - header.bottom - 12);
    }""")
    page.screenshot(path=path)


def check_width(page, context):
    page.evaluate("document.fonts.ready")
    page.evaluate("new Promise(done => requestAnimationFrame(() => requestAnimationFrame(done)))")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), context
    expect(page.locator(".katex-error")).to_have_count(0)
    for entry in page.locator(".socrates-path .formula:visible").evaluate_all("""
        nodes => nodes.filter(el => el.scrollWidth > el.clientWidth + 1).map(el => ({
          tabIndex: el.tabIndex, explorer: !!el.closest('.fusion-powers'), tex: el.querySelector('annotation').textContent
        }))
    """):
        assert entry["tabIndex"] == 0 and entry["explorer"], (context, entry)
    clipping = page.locator(".socrates-graph svg[data-graph] text:visible").evaluate_all("""
        nodes => nodes.flatMap(el => {
          const parent = el.closest('svg').getBoundingClientRect();
          const box = el.getBoundingClientRect();
          return box.left < parent.left || box.top < parent.top ||
            box.right > parent.right || box.bottom > parent.bottom || box.height < 10
            ? [el.textContent] : [];
        })
    """)
    assert not clipping, (context, clipping)
    assert page.locator(".socrates-choice").evaluate_all("""
        labels => labels.every(label => {
          const text = label.querySelector('span');
          return text.scrollWidth <= text.clientWidth + 1 && label.getBoundingClientRect().height >= 44;
        })
    """), context


def check_graphs(page, name):
    expected = {
        "argand": {"3,2": (197, 62), "-1,-2": (69, 190), "2,0": (165, 126)},
        "line": {"2,-1": (113, 138), "3,0": (151, 111), "4,1": (189, 84)},
        "parity": {"0,0": (125, 134), "-1,-1": (70, 174), "-1,1": (70, 94), "1,1": (180, 94)},
        "cubic": {"-1,0": (77.8, 126), "3,0": (213.8, 126)},
    }
    chart_cases = {
        "line": ((0, 5, 38, 3, 27), [lambda x: x - 3]),
        "parity": ((-1.6, 1.6, 55, 2.6, 40), [lambda x: x, lambda x: x * x]),
        "cubic": ((-2.2, 3.65, 34, 12, 8), [lambda x: x**3 - x**2 - 5*x - 3]),
    }
    for key, points in expected.items():
        if (key == "argand") != (name == "complex"):
            continue
        chart = page.locator(f'[data-graph="{key}"]')
        assert chart.is_visible(), key
        rendered = chart.locator("circle[data-point]").evaluate_all(
            "nodes => Object.fromEntries(nodes.map(n => [n.dataset.point, [+n.getAttribute('cx'), +n.getAttribute('cy')]]))"
        )
        assert set(rendered) == set(points), (key, rendered)
        for point, coords in points.items():
            assert all(math.isclose(a, b, abs_tol=.001) for a, b in zip(rendered[point], coords)), (key, point)
        if key == "argand":
            assert rendered["3,2"][0] - rendered["2,0"][0] == 32
            assert rendered["2,0"][1] - rendered["3,2"][1] == 64
            continue
        bounds, functions = chart_cases[key]
        xmin, xmax, xstep, ymax, ystep = bounds
        paths = chart.locator("path").evaluate_all("nodes => nodes.map(n => n.getAttribute('d'))")
        assert len(paths) == len(functions)
        for path, function in zip(paths, functions):
            coords = re.findall(r"[ML]([.\d-]+),([.\d-]+)", path)
            assert len(coords) == 181
            for index, (screen_x, screen_y) in enumerate(coords):
                x = xmin + (xmax - xmin) * index / 180
                assert abs(float(screen_x) - (37 + (x - xmin) * xstep)) < .001, (key, x)
                assert abs(float(screen_y) - (30 + (ymax - function(x)) * ystep)) < .001, (key, x)


def powers(page):
    panel = page.locator(".fusion-powers")
    slider = panel.locator("input[type=range]")
    expect(slider).to_have_accessible_name(re.compile(r"Exponent|அடுக்கு"))
    slider.focus()
    slider.press("Home")
    for power in range(-8, 13):
        point = [(199, 140), (140, 81), (81, 140), (140, 199)][power % 4]
        value = ["1", "i", "-1", "-i"][power % 4]
        expect(slider).to_have_value(str(power))
        expect(panel.locator("svg text").last).to_have_text(f"i^{power} = {value}")
        circle = panel.locator("svg circle").last
        expect(circle).to_have_attribute("cx", str(point[0]))
        expect(circle).to_have_attribute("cy", str(point[1]))
        assert f"{power} = 4({power // 4}) + {power % 4}" in panel.locator(".lab-output annotation").all_text_contents()
        if power < 12:
            slider.press("ArrowRight")
    panel.locator(".lab-chip").first.click()
    expect(slider).to_have_value("-1")
    panel.locator("button.link").click()
    expect(slider).to_have_value("3")


def practice(page, name, lang):
    form = page.locator(".socrates-practice")
    target = form.locator(".socrates-field")
    for values, check in zip(FORM_VALUES[name], ANSWERS[name][lang]):
        for i, value in enumerate(values):
            field = target.nth(i)
            if field.locator('input[type="radio"]').count():
                radio = field.locator(f'input[value="{value}"]')
                radio.focus()
                page.keyboard.press("Space")
                expect(radio).to_be_checked()
            else:
                field.locator("input").fill(value)
        form.locator("button[type=submit]").focus()
        page.keyboard.press("Enter")
        expect(form.get_by_role("status")).to_contain_text(check)
    assert form.locator("input").evaluate_all("nodes => nodes.every(n => n.labels.length === 1)")
    assert form.locator('button, input[type="text"], .socrates-choice').evaluate_all(
        "nodes => nodes.every(n => n.getBoundingClientRect().height >= 44)"
    )


def media(page, clip, media_rows, live):
    button = page.locator(f'[data-lesson="{clip}"]')
    expect(page.locator("[data-lesson]")).to_have_count(1)
    expect(page.locator("video")).to_have_count(0)
    button.focus()
    button.press("Enter")
    player = page.locator("video")
    expect(player).to_have_attribute("src", media_rows[clip]["src"])
    assert player.evaluate("(v) => v.controls && v.playsInline && v.paused && !v.autoplay && v.preload === 'none'")
    expect(page.locator(".prism-meta").first).to_contain_text("ஆங்கிலம்")
    if live:
        player.evaluate("(v) => v.play()")
        page.wait_for_function("document.querySelector('video').currentTime > .15", timeout=20000)
        assert player.evaluate("(v) => v.getVideoPlaybackQuality().totalVideoFrames > 0")
        halfway = player.evaluate("(v) => {v.pause(); v.currentTime = v.duration / 2; return v.currentTime}")
        page.wait_for_function("""time => {
          const v = document.querySelector('video');
          return v.paused && !v.seeking && v.readyState >= 2 && Math.abs(v.currentTime - time) < .2;
        }""", arg=halfway, timeout=20000)
        player.evaluate("(v) => v.requestFullscreen()")
        assert player.evaluate("(v) => document.fullscreenElement === v")
        page.evaluate("document.exitFullscreen()")
    page.locator(".prism-close").click()
    expect(button).to_be_focused()
    expect(player).to_have_count(0)


def baseline_views(browser, url, output):
    for width in WIDTHS:
        for lang in ("en", "ta"):
            page = browser.new_page(viewport={"width": width, "height": {360: 802, 390: 844, 412: 915}.get(width, 844)}, is_mobile=True, has_touch=True)
            for name, (route, _) in ROUTES.items():
                open_lesson(page, f"{url}?lang={lang}", route)
                expect(page.locator("html")).to_have_attribute("lang", lang)
                expect(page.locator(".socrates-path")).to_have_count(0)
                page.screenshot(path=output / f"before-{name}-{lang}-{width}-opening.png")
                page.locator(".fusion-concept-brief").screenshot(path=output / f"before-{name}-{lang}-{width}-core.png")
                if width == 390:
                    stage = page.locator(".fusion-powers") if name == "complex" else page.locator(".infinity-panel").nth(2)
                    viewport_capture(page, stage, output / f"before-{name}-{lang}-{width}-worked.png")
            page.close()


def verify(browser, url, output, live):
    coverage = json.loads((ROOT / "docs/curriculum/grade-12/prism-fusion/media.json").read_text())
    media_rows = {row["id"]: row for row in coverage}
    roots_route = ROUTES["roots"][0]
    for width in WIDTHS:
        context = browser.new_context(viewport={"width": width, "height": {360: 802, 390: 844, 412: 915}.get(width, 844)}, is_mobile=True,
                                      has_touch=True, reduced_motion="reduce", service_workers="block")
        page = context.new_page()
        page.set_default_timeout(8000)
        for name,(route,clip) in ROUTES.items():
            for lang in ('en','ta'):
                open_lesson(page,f'{url}?lang={lang}',route)
                enabled = page.evaluate('window.TriggleFeatureFlags.learnThroughVisuals')
                assert isinstance(enabled, bool)
                if not enabled:
                    expect(page.locator('.prism-lessons, .prism-progress, .prism-count, [data-stage="video"]')).to_have_count(0)
        page.add_init_script("(() => { let flags; Object.defineProperty(window, 'TriggleFeatureFlags', {configurable:true,get(){return flags;},set(value){flags=Object.freeze({...value,learnThroughVisuals:true});}}); })()")
        errors = []
        requests = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.on("console", lambda message: errors.append(message.text) if message.type == "error" else None)
        page.on("request", lambda request: requests.append(request.url) if ".mp4" in request.url else None)
        for name, (route, clip) in ROUTES.items():
            for lang in ("en", "ta"):
                open_lesson(page, f"{url}?lang={lang}", route)
                expect(page.locator("html")).to_have_attribute("lang", lang)
                expect(page.locator(".socrates-path")).to_be_visible()
                expect(page.locator(".socrates-stage details[open]")).to_have_count(0)
                assert page.locator(".socrates-stage summary").count() >= 5
                assert page.locator(".socrates-stage details").evaluate_all(
                    "nodes => nodes.every(n => n.children.length > 1 && n.querySelector('summary').textContent.trim())"
                )
                opening = f"after-{name}-{lang}-{width}"
                page.screenshot(path=output / f"{opening}-opening.png")
                for stage in page.locator(".socrates-stage:has(>details)").all():
                    reveal(stage)
                check_width(page, (name, lang, width))
                check_graphs(page, name)
                for fig in page.locator(".socrates-graph").all():
                    key = fig.locator("svg[data-graph]").get_attribute("data-graph")
                    fig.screenshot(path=output / f"{opening}-{key}.png")
                practice(page, name, lang)
                if width == 390:
                    page.locator(".socrates-practice").screenshot(path=output / f"{opening}-practice.png")
                    if name == "complex":
                        powers(page)
                        page.locator(".fusion-powers").screenshot(path=output / f"{opening}-powers.png")
                page.evaluate("document.documentElement.style.fontSize='200%'")
                check_width(page, (name, lang, width, "200%"))
                if width in (360, 390, 412):
                    viewport_capture(page, page.locator(".socrates-graph").last, output / f"{opening}-large-text.png")
                page.evaluate("document.documentElement.style.fontSize=''")
                page.locator("#language").click()
                expect(page.locator("html")).to_have_attribute("lang", "ta" if lang == "en" else "en")
                expect(page.locator("main")).to_have_attribute("data-route", route)
                expect(page.locator("[data-stage=transfer] details")).to_have_attribute("open", "")
                expect(page.locator(".socrates-practice input").first).to_have_value("−2")
                index_link = page.locator(".socrates-heading .concept-heading-controls a")
                index_link.click()
                expect(page.locator(".socrates-path")).to_have_count(0)
                page.go_back()
                expect(page.locator("[data-stage=transfer] details")).to_have_attribute("open", "")
                page.go_forward()
                expect(page.locator(".socrates-path")).to_have_count(0)
                page.go_back()
                expect(page.locator("main")).to_have_attribute("data-route", route)
                reset = page.locator(".socrates-practice button[type=reset]")
                reset.focus()
                reset.press("Enter")
                expect(page.locator(".socrates-practice input").first).to_be_focused()
                expect(page.locator(".socrates-practice input").first).to_have_value("")
                expect(page.locator(".socrates-result")).to_be_empty()
                page.evaluate("sessionStorage.removeItem('g12-socrates-v1:' + location.hash.slice(1))")
            assert not requests, requests
        assert not errors, (width, errors)
        for route, clip in ROUTES.values():
            open_lesson(page, f"{url}?lang=ta", route)
            media(page, clip, media_rows, live and width == 390)
        assert not errors, (width, errors)
        context.route("**/*.mp4", lambda request: request.abort())
        open_lesson(page, f"{url}?lang=en", roots_route)
        page.locator(".prism-primary").click()
        page.locator("video").evaluate("(v) => v.play().catch(()=>{})")
        expect(page.locator(".prism-status")).to_contain_text("Video could not load")
        expect(page.locator(".socrates-stage[data-stage=transfer] h2")).to_be_visible()
        context.close()


class ReaderHandler(SimpleHTTPRequestHandler):
    def translate_path(self, path):
        return super().translate_path("/icon-192.png" if path == "/favicon.ico" else path)

    def log_message(self, *_args):
        pass


@contextmanager
def reader_url(source):
    if source.startswith(("http://", "https://")):
        yield source
        return
    directory = Path(source).resolve(strict=True)
    handler = partial(ReaderHandler, directory=str(directory))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        thread = Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            yield f"http://127.0.0.1:{server.server_port}/"
        finally:
            server.shutdown()
            thread.join()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("before")
    parser.add_argument("after")
    parser.add_argument("screenshots", type=Path)
    parser.add_argument("--live-media", action="store_true")
    args = parser.parse_args()
    args.screenshots.mkdir(parents=True, exist_ok=True)
    with ExitStack() as stack, sync_playwright() as playwright:
        before = stack.enter_context(reader_url(args.before))
        after = stack.enter_context(reader_url(args.after))
        browser = playwright.chromium.launch(executable_path=os.environ.get("CHROMIUM_PATH") or None)
        baseline_views(browser, before, args.screenshots)
        verify(browser, after, args.screenshots, args.live_media)
        browser.close()
    screenshots = sorted(args.screenshots.glob("*.png"))
    manifest = {photo.name: hashlib.sha256(photo.read_bytes()).hexdigest() for photo in screenshots}
    (args.screenshots / "sha256.json").write_text(json.dumps(manifest, indent=2) + "\n")
    print(f"PASS: bilingual pilot routes, controls, graphs, math layout, history and video ({len(screenshots)} screenshots)")


if __name__ == "__main__":
    main()
