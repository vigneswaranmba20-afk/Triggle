'use strict';
// Run against two independently built build_student_release + Cloudflare stages.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs/promises');
const http = require('node:http');
const path = require('node:path');
const { chromium } = require('playwright');
const { launchOptions } = require('../../../../site/tools/dashboard_test_support.cjs');

const types = {html:'text/html',js:'text/javascript',css:'text/css',json:'application/json',svg:'image/svg+xml',woff2:'font/woff2',png:'image/png',webmanifest:'application/manifest+json'};
const read = (folder, rel) => fs.readFile(path.join(folder,rel),'utf8');
const expectedScripts = async root => [...(await read(root,'site/exam-papers/index.html')).matchAll(/src="([^"]*student[^"]*\.js[^"]*)"/g)].map(m => m[1]);
const release = async root => (await read(root,'site/index.html')).match(/data-student-release="([^"]+)"/)[1];

async function run() {
  const [before, after] = process.argv.slice(2);
  if (!after) throw new Error('Supply previous and candidate staged release directories');
  const oldScripts = await expectedScripts(before);
  const newScripts = await expectedScripts(after);
  assert.notDeepEqual(newScripts, oldScripts, 'Versioned exam reader assets changed');
  const newExam = JSON.parse(await read(after, 'site/exam-papers/intelligence.json'));
  const oldExam = JSON.parse(await read(before, 'site/exam-papers/intelligence.json'));
  const newId = Object.keys(newExam.solutions).find(id => !oldExam.solutions[id] &&
    newExam.questions.find(q => q.id === id)?.chapter === 3);
  assert(newId, 'Previously empty chapter 3 now has a solution');
  let root = before;
  // Keep previously fetched versioned assets fresh between visits; the app must
  // request new URLs while leaving the open reader and saved textbook state intact.
  const server = http.createServer(async(req,res) => {
    const u = new URL(req.url,'http://localhost');
    try {
      const file = path.resolve(root,'.'+decodeURIComponent(u.pathname)+(u.pathname.endsWith('/')?'index.html':''));
      if(!file.startsWith(path.resolve(root)+path.sep)) throw new Error();
      const data = await fs.readFile(file);
      const etag = '"'+crypto.createHash('sha256').update(data).digest('hex')+'"';
      res.setHeader('ETag',etag);
      res.setHeader('Cache-Control',u.searchParams.has('v')?'public,max-age=3600':'no-cache');
      if(req.headers['if-none-match']===etag){res.writeHead(304).end();return;}
      res.writeHead(200,{'Content-Type':types[path.extname(file).slice(1)] || 'application/octet-stream'}).end(data);
    } catch {res.writeHead(404).end();}
  });
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const origin = 'http://127.0.0.1:'+server.address().port;
  const browser = await chromium.launch(launchOptions());
  const context = await browser.newContext({ viewport:{width:360,height:800} });
  try {
    const page = await context.newPage();
    await page.goto(origin+'/site/?class=10&question=c10-1-1-6-q8&lang=ta');
    await page.waitForFunction(()=>navigator.serviceWorker.controller && document.documentElement.dataset.offlineReady==='true');
    const oldStamp = await release(before);
    assert.equal(await page.locator('html').getAttribute('data-student-release'),oldStamp);
    const saved = ['c10-1-1-6-q8'];
    await page.evaluate(ids=>localStorage.setItem('triggle.learned.v119',JSON.stringify(ids)),saved);
    const oldUrl = origin+'/site/exam-papers/?view=chapters&chapter=1&lang=ta&question=tn-g10-2026-q01&answer=1';
    await page.goto(oldUrl);
    await page.locator('#epSolution').waitFor();
    assert.equal(await page.locator('#epHomeLabel').isVisible(),false);
    root = after;
    await page.reload();
    await page.locator('#epSolution').waitFor();
    assert.equal(await page.locator('html').getAttribute('lang'),'ta');
    assert.equal(await page.locator('#epHomeLabel').isVisible(),true);
    assert.deepEqual(await page.locator('script[src*="student"]').evaluateAll(els=>els.map(el=>el.getAttribute('src'))),newScripts);
    let stamp = await release(after);
    await page.evaluate(()=>navigator.serviceWorker.ready.then(reg=>reg.update()));
    await page.waitForFunction(stamp=>caches.has('triggle-lightspeed-'+stamp),stamp);
    await page.goto(origin+'/site/exam-papers/?view=chapters&chapter=3&lang=ta&answer=1&question='+newId);
    await page.locator('#epSolution').waitFor();
    assert.equal(await page.locator('#epReveal').getAttribute('aria-expanded'),'true');
    assert.match(await page.locator('#epSolution').innerText(),/[\u0b80-\u0bff]/u);
    assert.deepEqual(await page.evaluate(()=>JSON.parse(localStorage.getItem('triggle.learned.v119'))),saved);
    await page.goto(origin+'/site/?class=10&question=c10-1-1-6-q8&lang=ta');
    await page.waitForFunction(stamp=>document.documentElement.dataset.studentRelease===stamp,stamp);
    await page.waitForFunction(()=>document.querySelector('#markDone')?.getAttribute('aria-pressed')==='true');
    await page.waitForFunction(()=>document.documentElement.dataset.offlineReady==='true');
    await context.setOffline(true);
    await page.reload();
    await page.waitForFunction(()=>document.querySelector('#markDone')?.getAttribute('aria-pressed')==='true');
    assert.equal(await page.locator('html').getAttribute('lang'),'ta');
    console.log(JSON.stringify({before:oldStamp,after:stamp,example:newId,session:'same browser context and HTTP origin',preserved:['open Tamil answer','textbook progress','saved Tamil textbook question readable offline']}));
  } finally { await context.close(); await browser.close(); await new Promise(resolve=>server.close(resolve)); }
}
run().catch(error=>{console.error(error);process.exitCode=1;});
