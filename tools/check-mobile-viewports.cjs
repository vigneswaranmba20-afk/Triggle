'use strict';

// Static preflight. Never launch a browser to check a disallowed profile.
const assert = require('node:assert/strict');
const {execFileSync} = require('node:child_process');
const {readFileSync} = require('node:fs');
const {mobileViewports, viewportHeight} = require('./mobile-viewports.cjs');
const approved = [[360,802],[390,844],[412,915]];
assert.deepEqual(mobileViewports.map(({width,height}) => [width,height]), approved);
for (const [w,h] of approved) assert.equal(viewportHeight(w), h);
const python = readFileSync('development/g12/mobile_viewports.py','utf8');
assert.deepEqual([...python.matchAll(/\((\d+), (\d+)\)/g)].map(m => [+m[1], +m[2]]), approved);

const files = execFileSync('git', ['ls-files','-z','--cached','--others','--exclude-standard',
  '*.cjs','*.mjs','*.js','*.ts','*.py','*.sh','*.yml','*.yaml','*playwright*.json','*viewport*.json','package.json'], {encoding:'utf8',maxBuffer:8e6});
let checked = 0;
const errors = [];
for (const file of files.split('\0').filter(Boolean)) {
  if (/^site\/(assets|data|vendor)\//.test(file) && !/playwright|test_|project-model/.test(file)) continue;
  const source = readFileSync(file,'utf8');
  if (!/viewport|playwright|setDeviceMetricsOverride|mobileWidths/i.test(source) &&
      !file.startsWith('.github/workflows/')) continue;
  checked++;
  function reject(match) {
    errors.push(file + ':' + source.slice(0,match.index).split('\n').length + ' ' + match[0]);
  }
  // Width-only loops are resolved by the shared height helpers at runtime.
  for (const m of source.matchAll(/(?:\b(?:mobile)?widths?\s*(?:=|of|in|:)\s*)[[(]([\d,\s]+)[\])]/gi)) {
    if (/^\s*\)\s*\{\s*svg\.style\./.test(source.slice(m.index + m[0].length))) continue;
    const widths = m[1].split(',').map(Number).filter(Boolean);
    if (widths.some(w => w < 768 && !approved.some(([x]) => x === w))) reject(m);
  }
  // Playwright objects, Python dicts, profile tuples and CLI overrides.
  for (const [kind,pattern] of Object.entries({
    object: /\bwidth['"]?\s*[:=]\s*(\d+)\s*,?\s*['"]?height['"]?\s*[:=]\s*(\d+)/g,
    tuple: /[[(](\d{3,4}),\s*(\d{3,4})(?=[,\])])/g,
    cli: /--width[= ]+(\d+)\s+--height[= ]+(\d+)/g,
    label: /\b(\d{3,4})\s*[x×]\s*(\d{3,4})\b/g
  })) {
    for (const m of source.matchAll(pattern)) {
      const w=+m[1], h=+m[2];
      const line = source.slice(source.lastIndexOf('\n',m.index)+1).split('\n',1)[0];
      if (kind==='tuple' && (h<300 || w<250 || (h<500 && w<768))) continue;
      if (kind==='cli' && line.includes('--fps')) continue; // video render dimensions
      if (kind==='label' && (w===h || !/viewport|playwright|mobile emulation/i.test(line))) continue;
      if ((w<768 || (w<1000 && h<500)) && !approved.some(([x,y])=>x===w && y===h)) reject(m);
    }
  }
  for (const m of source.matchAll(/\bwidth['"]?(?:\s*[:=]\s*(?:width|w))?\s*,?\s*['"]?height['"]?\s*[:=]\s*\d{3}\b/g)) reject(m);
}
assert.equal(errors.length,0,'Unapproved viewport configuration\n'+errors.join('\n'));
console.log('PASS GOLD mobile viewport audit across '+checked+' files');
