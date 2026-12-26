"""Exercise the public split reader and enforce Chapter 2 video retirement."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from os import environ
from pathlib import Path
from subprocess import run
from sys import argv, executable
from threading import Thread
from urllib.error import HTTPError
from urllib.parse import urljoin
from urllib.request import Request, urlopen


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


# Owner-requested Chapter 2 retirement. Keep an independent list so removing
# a filename from the build cleanup cannot silently weaken this publication gate.
RETIRED_CHAPTER_TWO_MEDIA = (
    'eureka-platinum-02.mp4',
    'imaginary-unit-v5.mp4',
    'eureka-02-rectangular-form.mp4',
    'eureka-03-equality-gold.mp4',
    'eureka-04-addition-subtraction-revised.mp4',
    'eureka-05-multiplication-division-inverse.mp4',
    'eureka-06-conjugate.mp4',
    'eureka-07-modulus.mp4',
    'eureka-08-triangle-inequalities.mp4',
    'gold-09-two-square-roots-attention.mp4',
    'gold-10-principal-argument-attention.mp4',
    'gold-11-polar-form-attention.mp4',
    'gold-12-de-moivre-attention.mp4',
    'gold-13-roots-of-unity-attention.mp4',
)


def verify_no_chapter_two_media(stage, url):
    reader = stage / 'site/g12-preview'
    for filename in RETIRED_CHAPTER_TWO_MEDIA:
        assert not list(reader.rglob(filename)), f'Retired Chapter 2 clip staged: {filename}'
    for pattern in ('*.zip', '*-storyboard.png', '*-timeline.json', 'video-validation.json', 'manifest.json'):
        assert not list(reader.rglob(pattern)), f'Source-only media evidence staged: {pattern}'
    for worker in reader.rglob('sw.js'):
        assert '.mp4' not in worker.read_text(), f'Video in offline cache: {worker}'
    for manifest in reader.rglob('release.js'):
        text = manifest.read_text()
        assert not any(filename in text for filename in RETIRED_CHAPTER_TWO_MEDIA), manifest
    # Absence on disk must also mean former public and teacher URLs cannot serve
    # a clip. The route suite separately checks both languages for video nodes
    # and records every media request, including after opening Explore/proofs.
    for prefix in ('', 'teacher/'):
        for filename in RETIRED_CHAPTER_TWO_MEDIA:
            asset_url = urljoin(url, prefix + filename)
            try:
                with urlopen(Request(asset_url, method='HEAD'), timeout=10) as response:
                    status = response.status
            except HTTPError as error:
                status = error.code
            assert status == 404, (asset_url, status)
    print('PASS all 14 retired Chapter 2 videos absent from public/teacher outputs and URLs', flush=True)


def main():
    stage = Path(environ['G12_STAGE'])
    suite = Path(argv[1])
    shots = Path(environ['G12_SCREENSHOTS']) / suite.stem
    with ThreadingHTTPServer(('127.0.0.1', 0), partial(Handler, directory=stage)) as server:
        Thread(target=server.serve_forever, daemon=True).start()
        url = f'http://127.0.0.1:{server.server_port}/site/g12-preview/'
        try:
            if suite.name == 'test_library_ch2.py':
                verify_no_chapter_two_media(stage, url)
            run([executable, suite, url, shots], check=True)
        finally:
            server.shutdown()


if __name__ == '__main__':
    main()
