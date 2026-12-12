"""Exercise the chapter journeys against a Fusion build or live URL."""
import argparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
import os
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright


def main(url, screenshots, live_media):
    ledger_dir = Path(__file__).resolve().parents[3] / "docs/curriculum/grade-12/prism-fusion"
    coverage = json.loads((ledger_dir / "coverage.json").read_text())["concepts"]
    media = json.loads((ledger_dir / "media.json").read_text())
    screenshots.mkdir(parents=True, exist_ok=True)
    with sync_playwright() as pw:
        browser = pw.chromium.launch(
            executable_path=os.environ.get("CHROMIUM_PATH") or None, args=["--no-sandbox"]
        )
        for width in (320, 360, 390, 1280):
            context = browser.new_context(
                viewport={"width": width, "height": 844},
                is_mobile=width < 500, has_touch=width < 500, reduced_motion="reduce",
            )
            page = context.new_page()
            page.set_default_timeout(8000)
            page_errors = []
            page.on("pageerror", lambda error: page_errors.append(str(error)))
            page.goto(url + "#home")
            for lang in ("en", "ta"):
                if lang == "ta":
                    page.locator("#language").click()
                expect(page.locator("html")).to_have_attribute("lang", lang)
                for chapter in (2, 3, 4):
                    page.locator(f'a[href="#chapter-{chapter}"]').first.click()
                    page.locator(f'a[href="#concepts-{chapter}"]').click()
                    entries = [row for row in coverage if row["chapter"] == chapter]
                    expect(page.locator("ol.concept-index > li")).to_have_count(len(entries))
                    page.locator("ol.concept-index a").first.click()
                    for index, entry in enumerate(entries):
                        identifier = entry["id"]
                        route = identifier if identifier.startswith("complex-lab-") else "concept/" + identifier
                        expect(page.locator("main")).to_have_attribute("data-route", route)
                        expect(page.locator("main h1")).to_be_visible()
                        assert page.locator(".katex").count() > 2, route
                        assert page.locator(".katex-error").count() == 0, route
                        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (width, lang, route)
                        expect(page.locator("main video")).to_have_count(0)
                        buttons = page.locator("[data-lesson]")
                        assert buttons.count() == len(entry["videoIds"]), route
                        if entry["videoIds"]:
                            expect(page.locator(".prism-journey")).to_be_visible()
                            assert all(button.is_visible() for button in buttons.all()), (width, lang, route)
                            expect(page.locator(".prism-thumb")).to_have_count(len(entry["videoIds"]))
                            assert buttons.evaluate_all("""cards => cards.every(card =>
                                card.getBoundingClientRect().height >= 44 &&
                                card.getBoundingClientRect().right <= innerWidth + 1)""")
                        if identifier == "complex-lab-1" and width == 390:
                            expect(page.locator(".prism-journey-stats")).to_contain_text("5:55")
                            expect(page.locator(".prism-progress")).to_have_attribute("max", "3")
                            expect(page.locator(".prism-path")).to_have_count(0)
                            page.locator(".prism-journey").screenshot(path=str(screenshots / f"journey-{lang}-{width}.png"))
                        check = page.locator("main section").filter(has_text="Show the answer" if lang == "en" else "விடையைக் காண்க")
                        details = check.locator("details").first
                        assert details.count() and details.get_attribute("open") is None, route
                        details.locator("summary").focus()
                        page.keyboard.press("Enter")
                        expect(details).to_have_attribute("open", "")
                        if chapter == 4:
                            explorer = page.locator(".fusion-ch4-explorer")
                            expect(explorer).to_be_visible()
                            assert explorer.locator("svg.infinity-graph").count() >= 1, route
                            assert explorer.locator("input[type=range]").count() == 1, route
                            range_input = explorer.locator("input[type=range]")
                            range_input.focus()
                            page.keyboard.press("Home")
                            assert range_input.input_value() == range_input.get_attribute("min"), route
                            page.keyboard.press("End")
                            assert range_input.input_value() == range_input.get_attribute("max"), route
                            explorer.locator("button").first.click()
                            assert explorer.locator(".katex-error").count() == 0, route
                            assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (width, lang, route)
                            if identifier == "g12-ch4-reciprocal-trig-inverses":
                                for index_radio in range(3):
                                    explorer.locator(".infinity-segments label").nth(index_radio).click()
                                    expect(explorer.locator("input[type=radio]").nth(index_radio)).to_be_checked()
                                    assert explorer.locator(".katex-error").count() == 0, route
                            if width in (320, 390):
                                explorer.screenshot(path=str(screenshots / f"{identifier}-{lang}-{width}.png"))
                        if identifier == "complex-lab-0":
                            powers = page.locator(".fusion-powers")
                            exponent = powers.locator("input[type=range]")
                            diagram = powers.locator("svg")
                            expect(exponent).to_have_value("3")
                            exponent.focus()
                            page.keyboard.press("ArrowRight")
                            expect(exponent).to_have_value("4")
                            label = diagram.locator("text[data-cx-math-label]")
                            expect(label.locator('tspan[baseline-shift="super"]')).to_have_text("4")
                            expect(label).to_have_text("i4 = 1")
                            pointer = diagram.locator("circle").last
                            expect(pointer).to_have_attribute("cx", "199")
                            expect(pointer).to_have_attribute("cy", "140")
                            page.keyboard.press("ArrowRight")
                            label = diagram.locator("text[data-cx-math-label]")
                            expect(label.locator('tspan[baseline-shift="super"]')).to_have_text("5")
                            expect(label).to_have_text("i5 = i")
                            expect(pointer).to_have_attribute("cx", "140")
                            expect(pointer).to_have_attribute("cy", "81")
                            preset = powers.locator(".lab-chip").first
                            if width < 500:
                                preset.tap()
                            else:
                                preset.click()
                            expect(exponent).to_have_value("-1")
                            label = diagram.locator("text[data-cx-math-label]")
                            expect(label.locator('tspan[baseline-shift="super"]')).to_have_text("−1")
                            expect(label).to_have_text("i−1 = −i")
                            expect(pointer).to_have_attribute("cy", "199")
                            assert any(r"-1 = 4(-1) + 3" in tex for tex in
                                       powers.locator(".lab-output annotation").all_text_contents())
                            powers.locator("button.link").click()
                            expect(exponent).to_have_value("3")
                            assert diagram.evaluate("(svg)=>svg.getBoundingClientRect().right <= innerWidth")
                            assert powers.evaluate("""box => [...box.querySelectorAll('button,input')]
                              .every(el => el.getBoundingClientRect().height >= 44 &&
                                el.getBoundingClientRect().right <= innerWidth)""")
                            if width < 500:
                                powers.screenshot(path=str(screenshots / f"powers-{lang}-{width}.png"))
                        if index == 0 and width in (320, 390):
                            page.evaluate("scrollTo(0,0)")
                            page.screenshot(path=str(screenshots / f"ch{chapter}-{lang}-{width}.png"))
                        if index < len(entries) - 1:
                            page.locator(".concept-nav-bottom .next").click()
                    page.locator(".concept-nav-bottom a").first.click()
                    previous = entries[-2]["id"]
                    if not previous.startswith("complex-lab-"):
                        previous = "concept/" + previous
                    expect(page.locator("main")).to_have_attribute("data-route", previous)
                    page.go_back()
                    page.evaluate("location.hash='home'")
                    expect(page.locator("main")).to_have_attribute("data-route", "home")
                # Chapter 5 is a partial Fusion journey: existing Infinity routes must remain accessible.
                page.evaluate("location.hash='concepts-5'")
                expect(page.locator("main")).to_have_attribute("data-route", "concepts-5")
                for slug in ["g12-ch5-circle-standard-equation","g12-ch5-circle-general-equation","g12-ch5-circle-tangent-normal","g12-ch5-parabola-focus-directrix","g12-ch5-focus-and-directrix","g12-ch5-ellipse-hyperbola-parameters"]:
                    expect(page.locator(f'ol.concept-index a[href="#concept/{slug}"]')).to_have_count(1)
                for slug, video_id in [["g12-ch5-circle-standard-equation","026"],["g12-ch5-circle-general-equation","027"],["g12-ch5-parabola-focus-directrix","028"]]:
                    page.evaluate("(route)=>location.hash=route", "concept/" + slug)
                    expect(page.locator("main")).to_have_attribute("data-route", "concept/" + slug)
                    expect(page.locator("main h1")).to_be_visible()
                    expect(page.locator(f'[data-lesson="{video_id}"]')).to_be_visible()
                    expect(page.locator("main video")).to_have_count(0)
                    explorer = page.locator(".fusion-ch4-explorer")
                    expect(explorer.locator("svg.infinity-graph")).to_be_visible()
                    for slider in explorer.locator("input[type=range]").all():
                        slider.focus()
                        page.keyboard.press("Home")
                        page.keyboard.press("End")
                    assert page.locator(".katex-error").count() == 0, slug
                    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (width, lang, slug)
                    if width in (320,390):
                        explorer.screenshot(path=str(screenshots / f"{slug}-{lang}-{width}.png"))
                page.reload()
                expect(page.locator("html")).to_have_attribute("lang", lang)
            if width == 390:
                page.evaluate("document.documentElement.style.fontSize='200%'")
                for lang in ("ta", "en"):
                    if page.locator("html").get_attribute("lang") != lang:
                        page.locator("#language").click()
                    for entry in coverage:
                        identifier = entry["id"]
                        route = identifier if identifier.startswith("complex-lab-") else "concept/" + identifier
                        page.evaluate("(route)=>location.hash=route", route)
                        expect(page.locator("main")).to_have_attribute("data-route", route)
                        page.locator("main details:not(.prism-path)").evaluate_all(
                            "(elements)=>elements.forEach(element => {element.open = true})")
                        page.evaluate("new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)))")
                        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth + 1"), (lang, route)
                        for formula in page.locator("main .formula:visible").all():
                            if formula.evaluate("(el)=>el.scrollWidth>el.clientWidth+1"):
                                expect(formula).to_have_attribute("tabindex", "0")
                page.reload()
                if page.locator("html").get_attribute("lang") != "en":
                    page.locator("#language").click()
                page.evaluate("location.hash='complex-lab-1'")
                expect(page.locator("main")).to_have_attribute("data-route", "complex-lab-1")
                expect(page.locator(".prism-count")).to_have_text("0/3 completed")
                first = page.locator('[data-lesson="002"]')
                second = page.locator('[data-lesson="003"]')
                first.click()
                player = page.locator("main video")
                # Synthetic completion checks UI and persistence without requiring a full-length video.
                player.evaluate("(v)=>v.dispatchEvent(new Event('ended'))")
                expect(page.locator(".prism-count")).to_have_text("1/3 completed")
                expect(page.locator(".prism-progress")).to_have_js_property("value", 1)
                expect(first.locator(".prism-step")).to_contain_text("Completed")
                expect(second.locator(".prism-step")).to_contain_text("Up next")
                expect(page.locator(".prism-next")).to_contain_text("The Argand plane")
                expect(player).to_have_attribute("src", next(row["src"] for row in media if row["id"] == "002"))
                page.locator(".prism-next").click()
                expect(second).to_have_attribute("aria-expanded", "true")
                assert player.evaluate("(v)=>v.paused && !v.autoplay")
                page.locator(".prism-close").click()
                expect(second).to_be_focused()
                page.reload()
                expect(page.locator(".prism-count")).to_have_text("1/3 completed")
                page.locator("#language").click()
                expect(page.locator(".prism-progress")).to_have_js_property("value", 1)
                for video in media:
                    page.evaluate("(route)=>location.hash=route", video["lessonRoute"])
                    target = page.locator(f'[data-lesson="{video["id"]}"]')
                    if not target.is_visible():
                        page.locator(".prism-summary").click()
                    target.click()
                    player = page.locator("main video")
                    expect(player).to_have_attribute("src", video["src"])
                    assert player.evaluate("(v)=>v.paused && !v.autoplay && v.preload==='none'")
                    expect(page.locator(".prism-meta").first).to_contain_text("ஆங்கிலம்")
                    if live_media:
                        player.evaluate("(v)=>v.play()")
                        page.wait_for_function("document.querySelector('video').currentTime>.15")
                        assert player.evaluate("(v)=>v.getVideoPlaybackQuality().totalVideoFrames>0")
                        position = player.evaluate("(v)=>{v.pause();v.currentTime=v.duration/2;return v.currentTime}")
                        page.wait_for_function("""time => {
                            const v = document.querySelector('video');
                            return v.paused && !v.seeking && v.readyState >= 2 &&
                              Math.abs(v.currentTime - time) < .2;
                        }""", arg=position)
                        player.evaluate("(v)=>v.requestFullscreen()")
                        assert player.evaluate("(v)=>document.fullscreenElement===v")
                        page.evaluate("document.exitFullscreen()")
                    page.locator(".prism-close").click()
                    expect(target).to_be_focused()
                    expect(player).to_have_count(0)
                context.route("**/*.mp4", lambda request: request.abort())
                page.locator(".prism-primary").click()
                page.locator("video").evaluate("(v)=>v.play().catch(()=>{})")
                expect(page.locator(".prism-status")).to_be_visible()
                expect(page.locator("main h1")).to_be_visible()
            assert not page_errors, (width, page_errors)
            context.close()
        browser.close()
    print("PASS: Fusion lesson routes, EN/Tamil, 320/360/390/1280 px, keyboard, media mapping and fallback")


if __name__ == "__main__":
    cli = argparse.ArgumentParser(description=__doc__)
    cli.add_argument("url")
    cli.add_argument("screenshots", type=Path)
    cli.add_argument("--live-media", action="store_true")
    args = cli.parse_args()
    if args.url.startswith(("http://", "https://")):
        main(args.url, args.screenshots, args.live_media)
    else:
        directory = Path(args.url).resolve(strict=True)
        handler = partial(SimpleHTTPRequestHandler, directory=str(directory))
        with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
            Thread(target=server.serve_forever, daemon=True).start()
            try:
                main(f"http://127.0.0.1:{server.server_port}/", args.screenshots, args.live_media)
            finally:
                server.shutdown()
