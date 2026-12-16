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
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import expect, sync_playwright
from test_browser import Silent


class Fresh(Silent):
    def do_GET(self):
        target = urlsplit(self.path)
        if target.path == '/site/g12-preview/revision/index.html':
            self.send_response(308)
            self.send_header('Location', target.path.removesuffix('index.html') +
                             ('?' + target.query if target.query else ''))
            self.end_headers()
            return
        super().do_GET()

    def end_headers(self):
        self.send_header('Cache-Control','no-store')
        super().end_headers()


def wait_for_candidate(page):
    # wait_for_function treats a returned Promise itself as truthy. Poll the
    # resolved worker state so slow installs cannot bypass the deferral check.
    page.evaluate("""async () => {
        const registration = await navigator.serviceWorker.ready;
        const deadline = Date.now() + 30000;
        while (!registration.waiting) {
            if (Date.now() >= deadline) throw Error('No staged update waiting for consent');
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }""")


def run(bundle):
    with tempfile.TemporaryDirectory() as scratch:
        root=Path(scratch)/'site'/'g12-preview'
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
        origin=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Fresh,directory=scratch))
        threading.Thread(target=origin.serve_forever,daemon=True).start()
        try:
            with sync_playwright() as pw:
                browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
                ctx=browser.new_context();p=ctx.new_page()
                base=f'http://127.0.0.1:{origin.server_port}/site/g12-preview/'
                fallback='g12-ch11-example-11.22'
                overlay='g12-ch1-ex1.6-q3-iii'
                p.goto(base+'#'+fallback)
                p.locator('#language').click()
                p.locator('#deep > summary').click()
                expect(p.locator('#deep')).to_have_attribute('open', '')
                p.wait_for_function('!!navigator.serviceWorker.controller')
                p.evaluate("""async()=>{const c=await caches.open('unrelated-student-cache');await c.put('./sentinel',new Response('keep'));}""")
                if (root/'revision/index.html').is_file():
                    # Model an already cached followed redirect before upgrade.
                    assert p.evaluate("""async()=>{
                        const key=(await caches.keys()).find(k=>k.endsWith('old-test-revision'));
                        const cache=await caches.open(key);
                        const legacy=new URL('./revision/index.html',location.href);
                        const response=await fetch(legacy,{cache:'reload'});
                        if(!response.ok || !response.redirected)return false;
                        await cache.put(legacy,response);
                        return (await cache.match(legacy)).redirected;
                    }""")
                worker.write_text(current)
                p.evaluate('async()=>{const r=await navigator.serviceWorker.ready;await r.update();}')
                wait_for_candidate(p)
                expect(p.locator('#deep')).to_have_attribute('open', '')
                expect(p.locator('main')).to_have_attribute('data-route', fallback)
                # A Detailed lesson is not a reload boundary. Exit first.
                p.goto(base+'#home')
                p.wait_for_function("performance.getEntriesByType('navigation')[0].type === 'reload'")
                p.goto(base+'#'+fallback)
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
                if (root/'revision/g12-ch1.json').is_file():
                    topic=json.loads((root/'revision/g12-ch1.json').read_text())['topics'][0]['id']
                    for offline in (False, True):
                        ctx.set_offline(offline)
                        for entry in ('revision/index.html','revision/'):
                            for lang in ('en','ta'):
                                p.goto(base+entry+'?grade=12&chapter=1&lang='+lang+'#'+topic)
                                expect(p.locator('article .katex').first).to_be_visible()
                                expect(p.locator('html')).to_have_attribute('lang',lang)
                                expect(p.locator('article').first).to_have_attribute('id',topic)
                                target=urlsplit(p.url)
                                assert target.path=='/site/g12-preview/revision/'
                                assert parse_qs(target.query)=={'grade':['12'],'chapter':['1'],'lang':[lang]}
                                assert target.fragment==topic
                                assert p.locator('.katex-error').count()==0
                    print('PASS Grade 12 revision alias and canonical URL, migrated cache, bilingual chapter and topic anchors online/offline.')
                # A second installed session stays on the exact Worked Examples
                # deep link. Change the worker while offline, then reconnect.
                ctx.close()
                worker.write_text(previous)
                ctx=browser.new_context(is_mobile=True,has_touch=True,viewport={'width':390,'height':844})
                grid=ctx.new_page()
                grid.goto(base+'?lang=ta#examples-1')
                grid.wait_for_function('!!navigator.serviceWorker.controller')
                grid.evaluate("""() => {
                    localStorage.setItem('triggle.learned.v119', JSON.stringify(['g9-ch3-ex3.2-q1-i']));
                    sessionStorage.setItem('g12-open-g12-ch1-example-1.1', 'true');
                }""")
                grid.locator('.jade-filters [data-filter="medium"]').click()
                grid.locator('.jade-pages button:not(.jade-arrow)').nth(1).click()
                first=grid.locator('.jade-grid a:visible').first.get_attribute('href')
                peer=ctx.new_page()
                peer.goto(base+'#'+fallback)
                peer.locator('#deep > summary').click()
                expect(peer.locator('#deep')).to_have_attribute('open','')
                editor=ctx.new_page()
                editor.goto(base+'#ex-1.1')
                search=editor.locator('.jade-search input')
                search.fill('1')
                expect(search).to_be_focused()
                ctx.set_offline(True)
                worker.write_text(current)
                ctx.set_offline(False)
                wait_for_candidate(grid)
                expect(peer.locator('#deep')).to_have_attribute('open','')
                peer.close()
                # Leave time for both interaction cooldowns. Neither a peer
                # nor a focused search field should be interrupted.
                grid.wait_for_timeout(3500)
                assert grid.evaluate("async()=>!!(await navigator.serviceWorker.ready).waiting")
                expect(search).to_have_value('1')
                search.blur()
                for tab in [grid,editor]:
                    tab.wait_for_function("performance.getEntriesByType('navigation')[0].type === 'reload'")
                    expect(tab.locator('html')).to_have_attribute('lang','ta')
                    assert tab.evaluate("async()=>!(await navigator.serviceWorker.ready).waiting")
                expect(search).to_have_value('1')
                expect(grid.locator('.jade-pages [aria-current=page]')).to_have_text('2')
                expect(grid.locator('[data-filter="medium"]')).to_have_attribute('aria-pressed','true')
                expect(grid.locator('.jade-grid a:visible').first).to_have_attribute('href',first)
                assert grid.evaluate("JSON.parse(localStorage.getItem('triggle.learned.v119'))")==['g9-ch3-ex3.2-q1-i']
                assert grid.evaluate("sessionStorage.getItem('g12-open-g12-ch1-example-1.1')")=='true'
                ctx.set_offline(True)
                grid.reload()
                expect(grid.locator('.jade-grid a:visible')).to_have_count(12)
                print('PASS reconnect updates idle Tamil grids, preserves filters, page, search and progress, and defers for active peer lessons and input.')
                browser.close()
        finally:origin.shutdown();origin.server_close()
    print('PASS service-worker migration, unrelated cache preservation, installed manifest metadata, and offline Tamil routes with open explanation and Detailed Mode.')


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__);parser.add_argument('build',type=Path)
    run(parser.parse_args().build.resolve())
