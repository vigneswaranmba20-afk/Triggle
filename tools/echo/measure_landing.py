"""Compare the first visible Past Papers card for two source-site directories."""
import argparse
import os
import statistics
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import sync_playwright


class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def serve(folder):
    host=ThreadingHTTPServer(('127.0.0.1',0),partial(QuietHandler,directory=folder))
    Thread(target=host.serve_forever,daemon=True).start()
    return host


def measure(browser, host, grade, lang):
    context=browser.new_context(viewport={'width':390,'height':844},service_workers='block')
    try:
        page=context.new_page()
        page.add_init_script("""
          new MutationObserver((_, observer) => {
            if (document.querySelector('.ep-card')) {
              observer.disconnect();
              requestAnimationFrame(() => {window.paperReady = performance.now();});
            }
          }).observe(document, {childList:true,subtree:true});
        """)
        page.goto(f'http://127.0.0.1:{host.server_port}/exam-papers/?class={grade}&mode=public&lang={lang}')
        page.wait_for_function('window.paperReady > 0')
        return page.evaluate('window.paperReady')
    finally:
        context.close()


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('before',type=Path)
    parser.add_argument('after',type=Path)
    args=parser.parse_args()
    ThreadingHTTPServer.request_queue_size=128
    hosts=[serve(args.before),serve(args.after)]
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH'))
            for grade in (10,12):
                for lang in ('en','ta'):
                    samples=[[],[]]
                    for i in range(9):
                        for j in ((0,1) if i%2==0 else (1,0)):
                            elapsed=measure(browser,hosts[j],grade,lang)
                            if i: samples[j].append(elapsed)
                    print(grade,lang,*[round(statistics.median(v)) for v in samples],flush=True)
            browser.close()
    finally:
        for server in hosts:
            server.shutdown()
            server.server_close()
