'use strict';

// Exercise old URLs against the Pages worker and compare every rendered textbook
// appearance with the bilingual reader on 7529e011, before archive retirement.
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs/promises');
const os = require('node:os');
const path = require('node:path');
const {pathToFileURL} = require('node:url');
const {chromium} = require('playwright');
const {launchOptions} = require('./dashboard_test_support.cjs');
const repo = path.resolve(__dirname, '../..');

async function checkRoutes() {
  const {handleRequest} = await import(pathToFileURL(path.join(repo,'development/g12/cloudflare_worker.js')));
  const facts = require('../../docs/exam-intelligence/echo/grade12-facts.json');
  const paths = new Set(['g12-preview/exam-papers/', 'g12-preview/exam-questions.js',
    'g12-preview/exam-questions.css', 'g12-preview/teacher/exam-papers/manifest.json',
    'exam-papers/?class=12', 'exam-papers/g12/manifest.json']);
  for (let n=1; n<=12; n++) paths.add('exam-papers/g12/ch'+n+'.json');
  for (const id of Object.keys(facts.sessions)) {
    const session = id.slice('tn-dge-g12-'.length,-'-maths'.length);
    paths.add('exam-papers/g12/'+session+'.json');
    for (const prefix of ['', 'g12-preview/', 'g12-preview/teacher/']) {
      paths.add(prefix+'exam-papers/pdfs/tn-g12-'+session+'-maths.pdf');
    }
  }
  for (const lang of ['en','ta']) {
    paths.add('exam-papers/answer-keys/tn-g12-2025-jun-supp-maths-answer-key-unofficial-'+lang+'.pdf');
    for (const key of Object.keys(facts.records)) {
      paths.add('exam-papers/?lang='+lang+'&question='+key);
      paths.add('exam-papers/?class=12&mode=public&lang='+lang+'&answer=1&question='+key);
    }
  }
  for (const mode of ['PUBLIC','LOCKED']) {
    const env = {G12_ACCESS_MODE:mode, ASSETS:{fetch:()=>new Response('unexpected fallback')}};
    for (const route of paths) {
      const request = new Request('https://samacheermaths.in/site/'+route);
      assert.equal((await handleRequest(request,env)).status,404,route);
    }
  }
  console.log('PASS',paths.size,'retired URL cases in public and locked modes');
}

async function checkMetadata() {
  const tmp = await fs.mkdtemp(path.join(os.tmpdir(),'g12-tags-'));
  const browser = await chromium.launch(launchOptions());
  try {
    execFileSync('python3',[path.join(repo,'development/g12/build.py'),'--curriculum-check',tmp]);
    const rows = JSON.parse(await fs.readFile(path.join(tmp,'questions.json')));
    const page = await browser.newPage();
    for (const file of ['echo-index.js','textbook-references.js']) await page.addScriptTag({path:path.join(tmp,file)});
    const tags = await page.evaluate(ids => {
      const result = {};
      for (const id of ids) {
        const pair = ['en','ta'].map(lang => {
          const node = window.TriggleEcho.render(id,12,lang);
          if (!node) return null;
          if (node.querySelector('a,button')) throw Error(id);
          return [...node.children].map(el => el.textContent);
        });
        if (pair.some(Boolean)) result[id] = pair;
      }
      return result;
    }, rows.map(row => row.id));
    assert.equal(Object.keys(tags).length,264);
    assert.equal(Object.values(tags).flatMap(pair=>pair[0]).length,315);
    assert.equal(crypto.createHash('sha256').update(JSON.stringify(tags)+'\n').digest('hex'),
      'ed8e3fc61c364d5680c405f491401056491dc57cded0361aee4a4db445d39cc7');
  } finally {
    await browser.close();
    await fs.rm(tmp,{recursive:true,force:true});
  }
}

(async () => {
  await checkRoutes();
  await checkMetadata();
  execFileSync(process.execPath,[path.join(repo,'development/g12/test_examprep_browser.mjs')],{stdio:'inherit'});
})().catch(error=>{console.error(error);process.exitCode=1;});
