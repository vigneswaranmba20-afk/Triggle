#!/usr/bin/env node
'use strict';

const assert = require('node:assert/strict');
const {execFileSync, spawn} = require('node:child_process');
const {createHash} = require('node:crypto');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {parseArgs} = require('node:util');
const {readInventory} = require('./inventory.cjs');

const root = path.resolve(__dirname, '../..');
const hash = data => createHash('sha256').update(data).digest('hex');
const git = (...args) => execFileSync('git', args, {cwd: root, encoding:'utf8'}).trim();
const read = file => JSON.parse(fs.readFileSync(file, 'utf8'));
const iso = () => new Date().toISOString();
const save = (file, value) => {
  fs.writeFileSync(file + '.tmp', JSON.stringify(value, null, 2) + '\n', {mode:0o600});
  fs.renameSync(file + '.tmp', file);
};
const escape = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'}[c]));
const node = process.execPath;

function normalize(observations) {
  const byKey = new Map();
  for (const {key, engine, evidence, status, ...observation} of observations) {
    assert(key && engine && evidence && status, 'Incomplete finding');
    if (!byKey.has(key)) byKey.set(key, {id:`SENT-${hash(key).slice(0,12)}`, key, ...observation,
      engines:[], evidence:[], affected:[], historicalIds:[], status});
    const record = byKey.get(key);
    assert.equal(record.status, status, `Reconcile conflicting evidence for ${key}`);
    record.engines = [...new Set([...record.engines, engine])].sort();
    record.evidence = [...new Set([...record.evidence, evidence])].sort();
    record.historicalIds = [...new Set([...record.historicalIds, ...(observation.historicalIds ?? [])])].sort();
    const {grade,chapter,route,component,language,viewport,state,testedSha,build,checkVersion} = observation;
    const affected = {grade,chapter,route,component,language,viewport,state,testedSha,build,checkVersion,evidence};
    if (!record.affected.some(row => JSON.stringify(row) === JSON.stringify(affected))) record.affected.push(affected);
  }
  return [...byKey.values()].sort((a, b) => a.id.localeCompare(b.id));
}

function jobs(mode, output, build) {
  const formats = {
    af01: report => Array.isArray(report.chapters) && Number.isFinite(report.totals.totalKaTeXErrors),
    hints: report => Array.isArray(report.records) && report.records.length === report.summary.total_questions,
    'diagram-assets': report => Array.isArray(report.figures) && report.figures.length === report.distinctRenderings,
    'diagram-concepts': report => Array.isArray(report.routes) && report.summary,
    'diagram-exercises': report => Array.isArray(report.rows) && report.summary,
    'aegis-tamil': report => Number.isInteger(report.heldOut.cases),
  };
  const quick = [
    ['af01', node, ['site/tools/audit_af01.cjs','--json','--check']],
    ['hints', node, ['site/tools/audit_hint_intelligence.cjs','--out',path.join(output,'hints-data.json')]],
    ['status', node, ['site/tools/test_project_status.cjs']],
    ['infinity-models', node, ['development/g12/infinity/test_models.cjs']],
    ['infinity-spatial', node, ['development/g12/infinity/test_spatial.cjs']],
    ['exam-manifests', node, ['site/tools/test_exam_papers.cjs']],
  ];
  const full = [...quick,
    ['aegis-math','python3',['site/tools/aegis/verify_math.py']],
    ['aegis-ledger',node,['site/tools/aegis/build_ledger.cjs','--check']],
    ['aegis-tamil',node,['site/tools/aegis/check_tamil.cjs']],
    ['infinity-content','python3',['development/g12/infinity/test_content.py']],
    ['diagram-assets',node,['site/tools/audit_diagramguard_assets.cjs']],
    ['diagram-concepts',node,['site/tools/audit_diagramguard_concepts.cjs']],
    ['diagram-exercises',node,['site/tools/audit_diagramguard_exercises.cjs']],
    ['speedguard',node,['site/tools/test_speedguard.cjs']],
    ['video-catalog',node,['site/tools/build_video_showcase_catalog.cjs','--check']],
  ];
  const release = [
    ['site-validator',node,['site/tools/check_site.cjs']],
    ['risk-policy',node,['site/tools/ci/risk-policy.cjs','--self-test']],
    ['shard-plan',node,['site/tools/run_browser_shard.cjs','--plan-only']],
    ['curriculum-sync',node,['site/tools/build_curriculum_sync.cjs','--verify',path.join(build,'site')]],
    ['speedguard',node,['site/tools/test_speedguard.cjs']],
  ];
  return {quick, full, release}[mode].map(([id, command, args]) => ({id, command, args, validate:formats[id]}));
}

function run({id, command, args, validate}, output, identity, resume) {
  const receipt = path.join(output, id + '.json');
  const log = path.join(output, id + '.log');
  const data = validate ? path.join(output, id + '-data.json') : log;
  const fingerprint = hash(JSON.stringify({identity, node:process.version, chromium:process.env.CHROMIUM_PATH ?? null, command, args}));
  if (resume && fs.existsSync(receipt) && fs.existsSync(data)) {
    const previous = read(receipt);
    if (previous.status === 'EXECUTED PASS' && previous.fingerprint === fingerprint &&
        previous.artifactSha === hash(fs.readFileSync(data))) {
      return Promise.resolve({...previous, status:'REUSED VALID EVIDENCE'});
    }
  }
  const attempt = {id, command, args, fingerprint, start:iso(), status:'BLOCKED', reason:'Engine interrupted or still running'};
  save(receipt, attempt);
  if (data !== log) fs.rmSync(data, {force:true});
  const fd = fs.openSync(log, 'w', 0o600);
  const stdout = validate && id !== 'hints' ? fs.openSync(data, 'w', 0o600) : fd;
  const child = spawn(command, args, {cwd:root, stdio:['ignore',stdout,fd], timeout:180000, killSignal:'SIGKILL'});
  if (stdout !== fd) fs.closeSync(stdout);
  fs.closeSync(fd);
  return new Promise(resolve => {
    let spawnError;
    child.on('error', error => { spawnError = error.message; });
    child.on('close', (code, signal) => {
      let reason = spawnError || (code !== 0 ? `Exited ${code ?? signal}` : null);
      let report;
      if (validate && !reason) {
        try {
          report = read(data);
          assert(validate(report), 'Engine report does not match its expected format');
        } catch (error) {
          reason = error.message;
        }
      }
      const artifactSha = fs.existsSync(data) ? hash(fs.readFileSync(data)) : null;
      const result = {...attempt, end:iso(), code, signal, reason, artifact:path.basename(data), artifactSha,
        status:spawnError || signal ? 'BLOCKED' : reason ? 'EXECUTED FAIL' : 'EXECUTED PASS'};
      if (report?.summary) result.summary = report.summary;
      if (id === 'af01' && report?.totals) result.summary = report.totals;
      if (id === 'diagram-assets' && report) result.summary = {assetFiles:report.assetFiles, distinctRenderings:report.distinctRenderings};
      save(receipt, result);
      resolve(result);
    });
  });
}

function observations(engines, identity) {
  const archive = 'docs/audit/mission-af01-inventory.json';
  const historical = read(path.join(root,archive)).findings.map(row => ({
    key:row.signature, engine:'af01', evidence:archive, status:'historical', historicalIds:[row.id],
    grade:row.grade, chapter:row.chapter, route:row.page, component:row.component,
    expected:row.expectedBehavior, actual:row.actualBehavior, reproduction:row.reproductionSteps,
    remediation:row.proposedRemediation, testedSha:null, historicalVerification:row.status,
  }));
  const failures = engines.filter(row => ['BLOCKED','EXECUTED FAIL'].includes(row.status)).map(row => ({
    key:`engine:${row.id}`, engine:row.id, evidence:`${row.id}.log`, status:'coverage gap', severity:null,
    expected:'Applicable check completes and returns valid output', actual:row.reason, reproduction:[row.command,...row.args],
    testedSha:identity.sha, build:identity.release, checkVersion:row.fingerprint,
  }));
  const ledgerFile = 'docs/sentinel/PRIORITIZED_FINDINGS.json';
  const curated = fs.existsSync(path.join(root,ledgerFile)) ? read(path.join(root,ledgerFile)).observations : [];
  assert(Array.isArray(curated), 'Invalid curated Sentinel findings');
  return normalize([...historical,...failures,...curated]);
}

async function main() {
  const {values} = parseArgs({options:{mode:{type:'string',default:'quick'}, build:{type:'string'},
    out:{type:'string'}, only:{type:'string',multiple:true}, resume:{type:'boolean',default:false}}});
  assert(['quick','full','release'].includes(values.mode), 'Use quick, full or release');
  assert(values.build, 'Provide the staged web release directory with --build');
  const output = values.out ? path.resolve(values.out) : fs.mkdtempSync(path.join(os.tmpdir(),'sentinel-'));
  fs.mkdirSync(output, {recursive:true, mode:0o700});
  const privatePath = fs.realpathSync(output);
  assert(![root,path.resolve(values.build)].some(dir => privatePath === dir || privatePath.startsWith(dir + path.sep)),
    'Place reports outside the checkout and public release');
  const build = fs.realpathSync(values.build);
  const inventory = readInventory(build);
  const dirty = git('status','--porcelain');
  assert(!values.resume || !dirty, 'Resume requires a clean checkout so source inputs can be compared');
  const identity = {sha:git('rev-parse','HEAD'), tree:git('rev-parse','HEAD^{tree}'), dirty:Boolean(dirty),
    changeSha:dirty ? hash(git('diff','--binary','HEAD')) : null,
    release:inventory.release, buildManifestSha:hash(JSON.stringify(inventory)), automationSha:hash(fs.readFileSync(__filename))};
  const available = jobs(values.mode, output, build);
  for (const id of values.only ?? []) assert(available.some(job => job.id === id), `Unknown engine: ${id}`);
  const planned = values.only ? available.filter(job => values.only.includes(job.id)) : available;
  const engines = [];
  console.log(`Sentinel ${values.mode} evidence: ${output}`);
  for (let i = 0; i < planned.length; i += 2) {
    engines.push(...await Promise.all(planned.slice(i,i+2).map(job => run(job,output,identity,values.resume))));
    console.log(engines.slice(i).map(engine => `${engine.status} ${engine.id}`).join('\n'));
  }
  const findings = observations(engines, identity);
  const report = {schemaVersion:1, generatedAt:iso(), mode:values.mode, identity, inventory, engines, findings,
    unselectedEngines:available.filter(job => !planned.includes(job)).map(job => ({id:job.id,status:'SKIPPED'})),
    limitations:['Manifest coverage does not verify browser behavior or mathematical correctness.',
      'RELEASE mode runs local preflight checks. Repository CI, publishing and live smoke have separate evidence.']};
  const jsonFile = path.join(output,'sentinel.json');
  save(jsonFile, report);
  const digest = hash(fs.readFileSync(jsonFile));
  fs.writeFileSync(path.join(output,'sentinel.sha256'), `${digest}  sentinel.json\n`, {mode:0o600});
  fs.writeFileSync(path.join(output,'index.html'), `<!doctype html><html lang="en"><meta charset="utf-8"><title>Sentinel evidence</title><h1>Sentinel evidence</h1><p>${escape(values.mode)} · ${identity.sha} · ${escape(inventory.release)}</p><p>${inventory.chapters.length} chapters · ${inventory.videos.length} English concept videos</p><h2>Engine results</h2><ul>${engines.map(row=>`<li>${escape(row.status)} · ${escape(row.id)} · <a href="${row.id}.log">Log</a></li>`).join('')}</ul><h2>Finding ledger</h2><ul>${findings.map(row=>`<li>${escape(row.id)} · ${escape(row.status)} · ${escape(row.actual ?? row.key)}</li>`).join('')}</ul><p><a href="sentinel.json">Report JSON</a></p></html>`, {mode:0o600});
  if (engines.some(row=>!['EXECUTED PASS','REUSED VALID EVIDENCE'].includes(row.status))) process.exitCode = 1;
}

if (require.main === module) main().catch(error => { console.error(error); process.exitCode = 1; });
module.exports = {normalize, run};
