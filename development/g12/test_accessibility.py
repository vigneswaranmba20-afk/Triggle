"""Audit representative EN/TA screens with a local axe-core JS distribution."""
import argparse
import functools
import os
import threading
from http.server import ThreadingHTTPServer
from pathlib import Path
from playwright.sync_api import sync_playwright
from test_browser import Silent


def audit(bundle, axe):
    origin=ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Silent,directory=str(bundle)))
    threading.Thread(target=origin.serve_forever,daemon=True).start()
    issues=[]
    try:
        with sync_playwright() as pw:
            browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_PATH') or None)
            page=browser.new_page(viewport={'width':390,'height':844})
            for lang in ('en','ta'):
                for route in ('home','ex-1.6','g12-ch1-ex1.6-q3-iii','g12-ch1-ex1.8-q22','labs','lab-8','workshop','workshop/0','workshop/8'):
                    page.goto(f'http://127.0.0.1:{origin.server_port}/#{route}')
                    page.wait_for_function('(r)=>document.querySelector("main").dataset.route===r',arg=route)
                    if page.locator('html').get_attribute('lang')!=lang:page.locator('#language').click()
                    if page.locator('details').count():page.locator('details').evaluate('d=>d.open=true')
                    page.add_script_tag(path=str(axe))
                    found=page.evaluate("""async()=>{const res=await axe.run(document,{runOnly:{type:'tag',
                        values:['wcag2a','wcag2aa','wcag21a','wcag21aa']},resultTypes:['violations']});
                        return res.violations.map(v=>[v.id,v.nodes.map(n=>n.target)]);}""")
                    if found:issues.append((lang,route,found))
                    print(lang,route,len(found),'violations',flush=True)
            browser.close()
    finally:origin.shutdown();origin.server_close()
    assert not issues,issues


if __name__=='__main__':
    p=argparse.ArgumentParser(description=__doc__)
    p.add_argument('build',type=Path);p.add_argument('axe',type=Path)
    args=p.parse_args();audit(args.build.resolve(),args.axe.resolve())
