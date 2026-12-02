'use strict';
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const {chromium} = require('playwright');
const {server, launchOptions} = require('../../../../../site/tools/dashboard_test_support.cjs');
const receipts = require('./reader-fingerprints.json');
const {records: transcriptions} = require('./checked-source-transcriptions.json');
const tasks = fs.readFileSync(path.join(__dirname,'early-tasks.jsonl'),'utf8').trim().split('\n').map(s => JSON.parse(s));

(async () => {
  const app = await server();
  const browser = await chromium.launch(launchOptions());
  try {
    const page = await browser.newPage();
    await page.goto(app.base+'/index.html?class=10');
    await page.locator('#langTa').click();
    const checked = await page.evaluate(ids => {
      const records = window.TRIGGLE_CLASSES[10].items;
      const fields = ['q','steps','answer','answerTa','questionMath','answerMath','dataTable','figureSrc','figureAlt','figureCaption'];
      return ids.map(id => {
        const item = records.find(q => q.id === id);
        if (!item || !item.q.en || !item.q.ta || !item.steps.every(s => s.en && s.ta)) throw new Error(id);
        return [id, fields.map(key => item[key] ?? null)];
      });
    }, Object.keys(receipts));
    for (const [id,fields] of checked) {
      const proof = transcriptions[id];
      if (proof) {
        assert.deepEqual(fields[0],proof.question,id+' source prompt');
        assert.deepEqual(fields[2],proof.answer,id+' mathematical outcome');
        for (const condition of proof.originalRestrictions || []) {
          for (const lang of ['en','ta']) assert.ok(fields[1].some(step=>step[lang].includes(condition)),id+' '+condition);
        }
      }
      const digest = crypto.createHash('sha256').update(JSON.stringify(fields)).digest('hex');
      assert.equal(digest, receipts[id], 'Changed bilingual reader fields require source and math review: '+id);
    }
    for (const task of tasks) assert.ok(task.ids.every(id => receipts[id]));
    assert.deepEqual([tasks.length,checked.length,tasks.filter(t=>t.enVerified).length,tasks.filter(t=>t.taVerified).length],
      [159,154,157,157]);
    console.log('Verified 154 browser-prepared records serving 159 reviewed source leaves.');
  } finally { await browser.close(); await app.close(); }
})().catch(error => {console.error(error);process.exitCode=1;});
