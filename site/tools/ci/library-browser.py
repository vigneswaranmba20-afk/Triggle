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


# Run this new public-library suite in the same full browser for layout,
# center-point hit testing and H.264 playback. Chromium 141 headless shell
# can hit a zero-height KaTeX strut over an unrelated button (run 50501460688).
CHROME = environ.get('CHROMIUM_PATH') or '/usr/bin/google-chrome'


def verify_playback(stage, url):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=CHROME)
        page = browser.new_page()
        page.goto(url + '?lang=en#chapter-2')
        page.wait_for_selector('.glee-tile')
        routes = page.evaluate('''() => ['definitions', 'formulas', 'theorems'].flatMap(group =>
            window.ChapterTwoBook[group].map(item => 'library-2/' + group + '/' + item.id))''')
        clips = {p.name for p in (stage / 'site/g12-preview').glob('*.mp4')}
        if not clips:
            raise RuntimeError('Missing public Chapter 2 clips')
        played = set()
        for route in routes:
            page.evaluate('route => location.hash = route', route)
            page.locator(f'main[data-route="{route}"]').wait_for()
            for card in page.locator('.glee-eureka-video').all():
                card.locator('summary').click()
                # The lazy source is assigned by the asynchronous toggle event.
                video = card.locator('video[src]')
                video.wait_for(state='visible', timeout=15000)
                video.evaluate("""async v => {
                    v.muted = true;
                    await v.play();
                }""", timeout=15000)
                page.wait_for_function('v => v.currentTime > 0.15 && v.videoWidth > 0',
                                       arg=video.element_handle(), timeout=15000)
                name = video.get_attribute('src')
                played.add(name)
                card.locator('summary').click()
                print('PASS playback', route, name)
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
            run([executable, suite, url, shots], check=True,
                env={**environ, 'CHROMIUM_PATH': CHROME})
            if suite.name == 'test_library_ch2.py':
                verify_playback(stage, url)
        finally:
            server.shutdown()


if __name__ == '__main__':
    main()
