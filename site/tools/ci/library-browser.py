"""Exercise the public split reader, including actual playback of every staged clip."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from os import environ
from pathlib import Path
from subprocess import run
from sys import argv, executable
from threading import Thread

from playwright.sync_api import sync_playwright


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# H.264 playback uses the runner's full browser. The layout, math and
# route suites keep the standard pinned Playwright Chromium.
CHROME = environ.get('CHROMIUM_PATH') or '/usr/bin/google-chrome'

# Exact metadata from the owner-approved, SHA-256-verified source files.
# Keep older releases subject to their existing actual-decode gate as well.
EUREKA_METADATA = {
    'imaginary-unit-v5.mp4': (720, 1280, 151),
    'eureka-02-rectangular-form.mp4': (720, 1280, 198),
    'eureka-03-equality-gold.mp4': (720, 1280, 203),
    'eureka-04-addition-subtraction-revised.mp4': (720, 1280, 231),
    'eureka-05-multiplication-division-inverse.mp4': (720, 1280, 334),
    'eureka-06-conjugate.mp4': (720, 1280, 203),
    'eureka-07-modulus.mp4': (720, 1280, 210),
    'eureka-08-triangle-inequalities.mp4': (720, 1280, 215),
    'gold-09-two-square-roots-attention.mp4': (720, 1280, 170),
    'gold-10-principal-argument-attention.mp4': (720, 1280, 183),
    'gold-11-polar-form-attention.mp4': (720, 1280, 190),
    'gold-12-de-moivre-attention.mp4': (720, 1280, 181),
    'gold-13-roots-of-unity-attention.mp4': (720, 1280, 200),
}


def verify_playback(stage, url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        print('Full-browser H.264 playback:', browser.version, flush=True)
        page = browser.new_page(viewport={'width': 390, 'height': 844},
                                is_mobile=True, has_touch=True, service_workers='block')
        page.goto(url + '?lang=en#chapter-2')
        page.wait_for_selector('.glee-tile')
        routes = page.evaluate('''() => ['definitions', 'formulas', 'theorems'].flatMap(group =>
            window.ChapterTwoBook[group].map(item => 'library-2/' + group + '/' + item.id))''')
        reader = stage / 'site/g12-preview'
        clips = {p.name for p in reader.glob('*.mp4')}
        if clips != EUREKA_METADATA.keys():
            raise RuntimeError(f'Unexpected or missing Chapter 2 media: {clips ^ EUREKA_METADATA.keys()}')
        for pattern in ('*.zip', '*-storyboard.png', '*-timeline.json', 'video-validation.json', 'manifest.json'):
            assert not list(reader.rglob(pattern)), pattern
        assert '.mp4' not in (reader / 'sw.js').read_text()
        departures = set()
        played = set()
        for route in routes:
            page.evaluate('route => location.hash = route', route)
            page.locator(f'main[data-route="{route}"]').wait_for()
            for card in page.locator('.glee-eureka-video').all():
                assert card.locator('video').get_attribute('src') is None, route
                card.locator('summary').click()
                # The lazy source is assigned by the asynchronous toggle event.
                video = card.locator('video[src]')
                video.wait_for(state='visible', timeout=15000)
                name = video.get_attribute('src')
                assert name in clips, (route, name)
                try:
                    video.evaluate("""async v => {
                        v.muted = true;
                        // Do not swallow decoder errors or a hung play promise.
                        let timer;
                        try {
                            await Promise.race([v.play(), new Promise((_, reject) => {
                                timer = setTimeout(() => reject(new Error('play() did not resolve')), 12000);
                            })]);
                        } finally {
                            clearTimeout(timer);
                        }
                    }""", timeout=15000)
                    page.wait_for_function('v => v.currentTime > 0.15 && v.videoWidth > 0 && v.videoHeight > 0',
                                           arg=video.element_handle(), timeout=15000)
                    metadata = video.evaluate("""v => ({
                        width: v.videoWidth, height: v.videoHeight, duration: v.duration,
                        time: v.currentTime, error: v.error?.message ?? null
                    })""")
                    assert metadata['error'] is None, (route, name, metadata)
                    width, height, duration = EUREKA_METADATA[name]
                    assert (metadata['width'], metadata['height']) == (width, height), (route, name, metadata)
                    assert abs(metadata['duration'] - duration) < .25, (route, name, metadata)
                    card.locator('summary').click()
                    page.wait_for_function('v => v.paused', arg=video.element_handle(), timeout=15000)
                    assert not card.locator('video').is_visible(), (route, name)
                    if name.startswith('gold-') and name not in departures:
                        card.locator('summary').click()
                        handle = video.element_handle()
                        handle.evaluate('v=>v.play()')
                        page.evaluate("location.hash='chapter-2'")
                        page.wait_for_function('v=>!v.isConnected && v.paused', arg=handle)
                        departures.add(name)
                    played.add(name)
                    print('PASS playback', route, name, metadata, flush=True)
                except Exception as exc:
                    state = video.evaluate("""v => ({
                        src: v.currentSrc, error: v.error?.message ?? null,
                        code: v.error?.code ?? null, ready: v.readyState,
                        network: v.networkState, time: v.currentTime,
                        size: [v.videoWidth, v.videoHeight],
                        codec: v.canPlayType('video/mp4; codecs="avc1.64001f"')
                    })""")
                    raise RuntimeError(f'Playback failure: {route} {name} {state}') from exc
        assert len(departures) == 5
        if played != clips:
            raise RuntimeError(f'Staged and played clips differ: {played ^ clips}')
        browser.close()


def main():
    stage = Path(environ['G12_STAGE'])
    suite = Path(argv[1])
    shots = Path(environ['G12_SCREENSHOTS']) / suite.stem
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=stage)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/site/g12-preview/'
        try:
            run([executable, suite, url, shots], check=True)
            if suite.name == 'test_library_ch2.py':
                verify_playback(stage, url)
        finally:
            server.shutdown()


if __name__ == '__main__':
    main()
