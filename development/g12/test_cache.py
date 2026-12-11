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
from playwright.sync_api import expect, sync_playwright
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
                base=f'http://127.0.0.1:{origin.server_port}/'
                fallback='g12-ch11-example-11.22'
                overlay='g12-ch1-ex1.6-q3-iii'
                p.goto(base+'#'+fallback)
                p.locator('#language').click()
                p.locator('#deep > summary').click()
                expect(p.locator('#deep')).to_have_attribute('open', '')
                p.wait_for_function('!!navigator.serviceWorker.controller')
                p.evaluate("""async()=>{const c=await caches.open('unrelated-student-cache');await c.put('./sentinel',new Response('keep'));}""")
                worker.write_text(current)
                p.evaluate('async()=>{const r=await navigator.serviceWorker.ready;await r.update();}')
                p.evaluate("""async()=>{const deadline=Date.now()+15000;while(Date.now()<deadline){const keys=await caches.keys();if(navigator.serviceWorker.controller&&keys.filter(k=>k.startsWith('samacheer-g12-preview-')).length===1&&!keys.some(k=>k.endsWith('old-test-revision')))return;await new Promise(r=>setTimeout(r,50));}throw new Error('Timed out waiting for SW cache migration');}""")
                assert p.evaluate("async()=>(await (await caches.open('unrelated-student-cache')).match('./sentinel')).text()")=='keep'
                ctx.set_offline(True);p.reload();p.locator('#deep').wait_for()
                assert p.locator('html').get_attribute('data-release')==revision
                assert p.locator('#site-home svg').evaluate('e=>e.getBoundingClientRect().width')<=24
                expect(p.locator('html')).to_have_attribute('lang', 'ta')
                expect(p.locator('main')).to_have_attribute('data-route', fallback)
                expect(p.locator('#deep')).to_have_attribute('open', '')
                expect(p.locator('.assessment-hold')).to_be_visible()
                expect(p.locator('.answer .katex').first).to_be_visible()
                p.goto(base+'#'+overlay)
                p.reload()
                expect(p.locator('main')).to_have_attribute('data-route', overlay)
                p.locator('.vp-toggle [data-mode="detailed"]').click()
                expect(p.locator('.vp-panel')).to_have_attribute('data-mode', 'detailed')
                assert p.locator('.answer .katex').count()
                browser.close()
        finally:origin.shutdown();origin.server_close()
    print('PASS service-worker migration, unrelated cache preservation, installed manifest metadata, and offline Tamil routes with open explanation and Detailed Mode.')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('build',type=Path)
    run(parser.parse_args().build.resolve())
