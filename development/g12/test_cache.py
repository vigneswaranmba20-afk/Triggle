"""Install two preview revisions on loopback and verify scoped cache migration offline."""
import argparse
import functools
import json
import os
from pathlib import Path
import re
import shutil
import tempfile
import threading
from http.server import ThreadingHTTPServer
from playwright.sync_api import sync_playwright
from test_browser import Silent


class Fresh(Silent):
    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()


def run(bundle):
    with tempfile.TemporaryDirectory() as scratch:
        root=Path(scratch)/'preview'
        shutil.copytree(bundle,root)
        manifest=json.loads((root/'manifest.webmanifest').read_text())
        assert manifest['scope']==manifest['start_url']=='./' and manifest['display']=='standalone'
        assert {i['sizes'] for i in manifest['icons']}=={'192x192','512x512'}
        worker=root/'sw.js';current=worker.read_text()
        html=(root/'index.html').read_text()
        revision=re.search(r'data-release="([0-9a-f]{16})"',html).group(1)
        assert f'reader.css?v={revision}' in html and f'reader.js?v={revision}' in html
        assert f"const CACHE=PREFIX+'{revision}'" in current
        previous=re.sub(r"(const CACHE=PREFIX\+')[0-9a-f]{16}(')",r"\g<1>old-test-revision\2",current)
        assert previous!=current
        worker.write_text(previous)
        origin=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Fresh,directory=str(root)))
        threading.Thread(target=origin.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
                ctx=browser.new_context();p=ctx.new_page()
                p.goto(f'http://127.0.0.1:{origin.server_port}/#g12-ch1-ex1.6-q3-iii')
                p.locator('summary').click();p.locator('#language').click()
                p.wait_for_function('!!navigator.serviceWorker.controller')
                p.evaluate("""async()=>{const c=await caches.open('unrelated-student-cache');await c.put('./sentinel',new Response('keep'));}""")
                worker.write_text(current)
                p.evaluate('async()=>{const r=await navigator.serviceWorker.ready;await r.update();}')
                p.evaluate("""async()=>{const deadline=Date.now()+15000;while(Date.now()<deadline){const keys=await caches.keys();if(navigator.serviceWorker.controller&&keys.filter(k=>k.startsWith('samacheer-g12-preview-')).length===1&&!keys.some(k=>k.endsWith('old-test-revision')))return;await new Promise(r=>setTimeout(r,50));}throw new Error('Timed out waiting for SW cache migration');}""")
                assert p.evaluate("async()=>(await (await caches.open('unrelated-student-cache')).match('./sentinel')).text()")=='keep'
                ctx.set_offline(True);p.reload();p.locator('#deep').wait_for()
                assert p.locator('html').get_attribute('data-release')==revision
                assert p.locator('#site-home svg').evaluate('e=>e.getBoundingClientRect().width')<=24
                assert p.locator('html').get_attribute('lang')=='ta' and p.locator('details').get_attribute('open') is not None
                assert p.locator('.answer .katex').count()
                browser.close()
        finally:origin.shutdown();origin.server_close()
    print('PASS two service-worker revisions, unrelated cache preservation, installed manifest metadata, Tamil, open explanation and offline bookmark restoration.')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('build',type=Path)
    run(parser.parse_args().build.resolve())
