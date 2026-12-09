'use strict';
// The pinned Playwright 1.56.x dry run prints the apt command. Simulate its
// exact validated package list instead of treating printed commands as proof.
const assert=require('node:assert/strict');
const {spawnSync}=require('node:child_process');
const fs=require('node:fs');
const path=require('node:path');
function packageList(output) {
  const parts=String(output).split('apt-get install -y --no-install-recommends ');
  if(parts.length!==2)return null;
  const names=parts[1].trim().replace(/["']$/,'').trim().split(/\s+/);
  if(names.length<10||names.length>500||
     !names.every(name=>/^[a-z0-9][a-z0-9+.-]*(?::[a-z0-9]+)?$/.test(name)))return null;
  return [...new Set(names)];
}
function simulationReady(result) {
  return Boolean(result&&result.status===0&&!result.error&&!result.signal&&
    /^0 upgraded, 0 newly installed, 0 to remove and \d+ not upgraded\.\s*$/m.test(result.stdout||'')&&
    !/^(?:Inst|Remv|Conf)\s/m.test(result.stdout||''));
}
function invoke(command,args) {
  return spawnSync(command,args,{encoding:'utf8',timeout:15000,maxBuffer:2*1024*1024,
    env:{...process.env,LC_ALL:'C',LANG:'C'},stdio:['ignore','pipe','pipe']});
}
function dependenciesPresent(engines,run=invoke,osRelease='',cli) {
  if(!/^ID=ubuntu\s*$/m.test(osRelease)||!/^VERSION_ID="?24\.04"?\s*$/m.test(osRelease))return false;
  if(!engines.length||engines.some(engine=>!['chromium','webkit'].includes(engine)))return false;
  cli ||= path.join(path.dirname(require.resolve('playwright/package.json')),'cli.js');
  const dry=run(process.execPath,[cli,'install-deps','--dry-run',...engines]);
  if(dry.status!==0||dry.error||dry.signal)return false;
  const packages=packageList(dry.stdout);
  if(!packages)return false;
  return simulationReady(run('apt-get',['-s','install','--no-install-recommends',...packages]));
}
async function probe(mode) {
  const {chromium,webkit}=require('playwright');
  const targets=[{name:'chromium-shell',type:chromium,options:{headless:true}}];
  if(mode==='webkit')targets.push({name:'webkit',type:webkit,options:{headless:true}});
  if(mode==='full')targets.push({name:'chromium-full',type:chromium,
    options:{headless:true,executablePath:chromium.executablePath()}});
  for(const {name,type,options} of targets) {
    const browser=await type.launch({...options,timeout:15000});
    try {
      const page=await browser.newPage({viewport:{width:320,height:640}});
      await page.setContent('<main><svg width="80" height="40"><rect width="80" height="40" fill="green"/></svg><p>Mathematics · தமிழ்</p></main>');
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('svg').evaluate(el=>el.getBoundingClientRect().width),80);
      assert((await page.locator('p').textContent()).includes('தமிழ்'));
      await page.screenshot({timeout:15000});
      console.log('PASS provision probe '+name+' '+browser.version());
    } finally {await browser.close();}
  }
}
if(require.main===module) {
  const [action,mode]=process.argv.slice(2);
  if(!['shell','webkit','full'].includes(mode))throw Error('Unknown provisioning mode');
  if(action==='check') {
    try {
      const engines=mode==='webkit'?['chromium','webkit']:['chromium'];
      if(dependenciesPresent(engines,invoke,fs.readFileSync('/etc/os-release','utf8'))) {
        console.log('PASS exact pinned Playwright native dependency simulation');
      } else {console.log('Dependency check inconclusive or packages missing; require complete installer');process.exitCode=1;}
    } catch(error) {console.log('Dependency check failed safely:',error.message);process.exitCode=1;}
  } else if(action==='probe')probe(mode).catch(error=>{console.error(error);process.exitCode=1;});
  else throw Error('Unknown provisioning action');
}
module.exports={packageList,simulationReady,dependenciesPresent};
