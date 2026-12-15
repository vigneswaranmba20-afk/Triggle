'use strict';
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const {spawnSync} = require('node:child_process');
const {test} = require('node:test');

const provision = path.join(__dirname, 'turbo-provision.sh');
const helper = path.join(__dirname, 'turbo-timeout.sh');
const timeoutBin = spawnSync('/bin/bash', ['-c', 'command -v timeout'], {encoding: 'utf8'}).stdout.trim();
const writeExecutable = (file, body) => fs.writeFileSync(file, body, {mode: 0o755});

function fixture() {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'turbo-provision-'));
  const bin = path.join(root, 'bin');
  fs.mkdirSync(bin);
  // Model sudo's secure PATH. The selected interpreter and timeout must have
  // been resolved before elevation; browser downloads must not be elevated.
  writeExecutable(path.join(bin, 'sudo'), `#!/bin/bash
[[ "$1" == -n && "$2" == -- ]] || exit 88
shift 2
[[ "$1" == /*/timeout ]] || exit 89
export TURBO_TEST_PRIVILEGED=1
export PATH=/usr/bin:/bin
exec "$@"
`);
  const cli = `#!${process.execPath}
const fs=require('node:fs');
const args=process.argv.slice(2), privileged=process.env.TURBO_TEST_PRIVILEGED==='1';
fs.appendFileSync(process.env.TURBO_TEST_LOG, JSON.stringify({executable:process.argv[1],args,privileged})+'\\n');
if(args[0].endsWith('turbo-provision.cjs')) {
  if(privileged)process.exit(90);
  if(args[1]==='check')process.exit(process.env.TURBO_TEST_FAST==='1'?0:1);
  if(args[1]==='probe')process.exit(process.env.TURBO_TEST_PROBE_FAIL==='1'?19:0);
}
const action=args[0]==='-m'?args[2]:args[1];
if(action==='install-deps')process.exit(!privileged?91:process.env.TURBO_TEST_DEPS_FAIL==='1'?17:0);
if(action==='install')process.exit(privileged?92:process.env.TURBO_TEST_INSTALL_FAIL==='1'?18:0);
process.exit(93);
`;
  writeExecutable(path.join(bin, 'node'), cli);
  writeExecutable(path.join(bin, 'python'), cli);
  writeExecutable(path.join(bin, 'sleep'), '#!/bin/bash\nexit 0\n');
  const log = path.join(root, 'calls.jsonl');
  const env = {...process.env, PATH: bin + path.delimiter + process.env.PATH,
    RUNNER_ENVIRONMENT: 'fixture', TURBO_TEST_LOG: log};
  delete env.TURBO_TEST_PRIVILEGED;
  return {root, bin, log, env, cleanup: () => fs.rmSync(root, {recursive: true, force: true})};
}

function runProvision(mode, overrides = {}) {
  const f = fixture();
  try {
    const result = spawnSync('/bin/bash', [provision, mode], {
      cwd: f.root, env: {...f.env, ...overrides}, encoding: 'utf8', timeout: 10000,
    });
    const calls = fs.existsSync(f.log) ? fs.readFileSync(f.log, 'utf8').trim().split('\n').map(JSON.parse) : [];
    return {...result, calls, root: f.root, bin: f.bin};
  } finally { f.cleanup(); }
}

test('TURBO separates elevated dependencies from runner browser installs in every mode', () => {
  for (const mode of ['shell', 'webkit', 'full']) {
    const result = runProvision(mode);
    assert.equal(result.status, 0, result.stderr);
    assert.equal(result.calls.length, 4);
    const [check, deps, install, probe] = result.calls;
    const engines = mode === 'webkit' ? ['chromium', 'webkit'] : ['chromium'];
    const prefix = mode === 'full' ? ['-m', 'playwright'] : [path.join(result.root, 'node_modules/playwright/cli.js')];
    const executable = path.join(result.bin, mode === 'full' ? 'python' : 'node');
    assert.equal(deps.executable, executable);
    assert.equal(install.executable, executable);
    assert.deepEqual(deps.args, [...prefix, 'install-deps', ...engines]);
    assert.equal(deps.privileged, true);
    assert.deepEqual(install.args, [...prefix, 'install', ...(mode === 'full' ? [] : ['--only-shell']), ...engines]);
    assert.equal(install.privileged, false);
    assert.deepEqual(check.args.slice(1), ['check', mode]);
    assert.deepEqual(probe.args.slice(1), ['probe', mode]);
    assert.equal(probe.privileged, false);
  }
});

test('TURBO keeps its verified fast path and fails closed at every fallback gate', () => {
  const fast = runProvision('webkit', {TURBO_TEST_FAST: '1'});
  assert.equal(fast.status, 0, fast.stderr);
  assert.equal(fast.calls.length, 3);
  assert(fast.calls.every(call => !call.privileged));
  const deps = runProvision('webkit', {TURBO_TEST_DEPS_FAIL: '1'});
  assert.equal(deps.status, 1, deps.stderr);
  assert.equal(deps.calls.length, 3);
  assert(deps.calls.slice(1).every(call => call.args.includes('install-deps')));
  const install = runProvision('webkit', {TURBO_TEST_INSTALL_FAIL: '1'});
  assert.equal(install.status, 1, install.stderr);
  assert(!install.calls.some(call => call.args.includes('probe')));
  const probe = runProvision('webkit', {TURBO_TEST_PROBE_FAIL: '1'});
  assert.equal(probe.status, 1, probe.stderr);
  assert.equal(probe.calls.filter(call => call.args.includes('probe')).length, 2);
  const unknown = runProvision('unknown');
  assert.equal(unknown.status, 1);
  assert.equal(unknown.calls.length, 0);
});

for (const interrupted of [false, true]) test(interrupted
  ? 'TURBO interrupt kills an INT-ignoring installer descendant before lock retry'
  : 'TURBO timeout kills a TERM-ignoring installer descendant before lock retry', t => {
  const f = fixture();
  const lock = path.join(f.root, 'installer.lock');
  const pidFile = path.join(f.root, 'descendant.pid');
  const uidFile = path.join(f.root, 'descendant.uid');
  const installer = path.join(f.root, 'installer.sh');
  fs.writeFileSync(lock, '');
  writeExecutable(installer, `#!/bin/bash
if [[ "$1" == child ]]; then
 exec 9>"$3"
 flock -x 9
 trap '' TERM INT
 echo "$BASHPID" > "$2"
 id -u > "$4"
 if [[ "$5" == interrupt ]]; then
  # GNU timeout owns this process group. Signal it only after the descendant
  # owns the lock, so an early supervisor exit would leave a real lock holder.
  timeout_pid="$(ps -o pgid= -p "$BASHPID")"
  timeout_pid="\${timeout_pid//[[:space:]]/}"
  kill -INT "$timeout_pid"
 fi
 while :; do sleep 1; done
else
 /bin/bash "$0" child "$1" "$2" "$3" "$4" &
 wait "$!"
fi
`);
  const elevated = spawnSync('sudo', ['-n', 'true'], {encoding: 'utf8', timeout: 2000}).status === 0;
  if (process.env.RUNNER_ENVIRONMENT === 'github-hosted') {
    assert(elevated, 'Hosted validation must exercise actual privileged descendant cleanup');
  }
  const env = elevated ? {...process.env} : {...process.env, PATH: f.bin + path.delimiter + process.env.PATH};
  // The same production function gets a short caller-owned deadline. No
  // environment override can extend the provisioning script's 480 seconds.
  const started = Date.now();
  try {
    const result = spawnSync('/bin/bash', ['-c', `
source "$1"
timeout_bin="$2"
deadline=$((SECONDS+2))
bounded 240 --root /bin/bash "$3" "$4" "$5" "$6" "$7"
`, '--', helper, timeoutBin, installer, pidFile, lock, uidFile, interrupted ? 'interrupt' : 'deadline'], {env, encoding: 'utf8', timeout: 6000});
    assert.equal(result.status, 137, result.stderr);
    assert(Date.now() - started < 4500, 'KILL grace exceeded the shared deadline');
    assert(fs.existsSync(pidFile), 'Installer descendant must start and hold the lock');
    if (elevated) assert.equal(fs.readFileSync(uidFile, 'utf8').trim(), '0');
    const retry = spawnSync('flock', ['-n', lock, '/bin/true'], {encoding: 'utf8', timeout: 1000});
    assert.equal(retry.status, 0, 'Installer lock must be released before retry');
    t.diagnostic(elevated ? 'Verified actual root-owned timeout and descendant cleanup' : 'Verified timeout process group with sudo shim; hosted runner exercises actual sudo');
  } finally {
    if (fs.existsSync(pidFile)) {
      const pid = fs.readFileSync(pidFile, 'utf8').trim();
      if (/^[1-9][0-9]+$/.test(pid)) spawnSync(elevated ? 'sudo' : '/bin/kill', elevated
        ? ['-n', '--', '/bin/kill', '-KILL', pid] : ['-KILL', pid], {stdio: 'ignore', timeout: 1000});
    }
    f.cleanup();
  }
});

test('TURBO preserves installer failures and never starts work after budget exhaustion', () => {
  const f = fixture();
  try {
    const result = spawnSync('/bin/bash', ['-c', `
source "$1"
timeout_bin="$2"
deadline=$((SECONDS+30))
bounded 1 --root /bin/bash -c 'exit 23'
echo "installer=$?"
deadline=$SECONDS
bounded 1 --root /bin/bash -c 'echo MUST_NOT_START'
echo "exhausted=$?"
`, '--', helper, timeoutBin], {env: f.env, encoding: 'utf8', timeout: 2000});
    assert.equal(result.status, 0, result.stderr);
    assert.match(result.stdout, /installer=23/);
    assert.match(result.stdout, /exhausted=124/);
    assert.doesNotMatch(result.stdout, /MUST_NOT_START/);
    const source = fs.readFileSync(provision, 'utf8');
    assert.match(source, /deadline=\$\(\(SECONDS\+480\)\)/);
    assert.doesNotMatch(source, /sed .*archive|--with-deps/);
  } finally { f.cleanup(); }
});
