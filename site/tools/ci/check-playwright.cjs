'use strict';

const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');
const nodeManifest = path.join(path.dirname(require.resolve('playwright-core/package.json')), 'browsers.json');
const pythonManifest = execFileSync('python', ['-c',
  'from pathlib import Path; import playwright; print(Path(playwright.__file__).parent / "driver/package/browsers.json")',
], {encoding: 'utf8'}).trim();
const versions = file => JSON.parse(fs.readFileSync(file)).browsers
  .filter(browser => ['chromium', 'chromium-headless-shell', 'ffmpeg'].includes(browser.name));
assert.deepEqual(versions(nodeManifest), versions(pythonManifest), 'Pinned Playwright browser manifests differ');
const {chromium} = require('playwright');
const full = chromium.executablePath();
assert(fs.existsSync(full), 'Full Chromium binary required by channel and explicit executable checks');
// Browser layout differs across releases. Verify the shell at its actual Playwright launch path.
(async () => {
  const browser = await chromium.launch();
  await browser.close();
  console.log('PASS Python and Node Playwright share verified Chromium/headless shell revisions');
})().catch(error => {
  console.error(error.message);
  process.exitCode = 1;
});
