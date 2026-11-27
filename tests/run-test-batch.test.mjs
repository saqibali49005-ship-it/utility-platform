import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const runner = path.join(root, 'scripts', 'run-test-batch.mjs');
const dir = mkdtempSync(path.join(root, '.zemtools-runner-test-'));
const reportPath = path.join(dir, 'report.json');
try {
  const fixtures = {
    'pass-before.mjs': "console.log('before passed');\n",
    'fail.mjs': "console.error('expected failure'); process.exit(7);\n",
    'hang.mjs': "console.log('timeout started'); setInterval(() => {}, 1000);\n",
    'pass-after.mjs': "console.log('after failure and timeout passed');\n"
  };
  for (const [name, source] of Object.entries(fixtures)) writeFileSync(path.join(dir, name), source);
  const relative = name => path.relative(root, path.join(dir, name));
  const env = { ...process.env, ZEMTOOLS_TEST_REPORT_PATH: reportPath };
  delete env.GITHUB_STEP_SUMMARY;
  const result = spawnSync(process.execPath, [runner, '--timeout-ms=5000', '--timeout-override=' + relative('hang.mjs') + '=1200', relative('pass-before.mjs'), relative('fail.mjs'), relative('hang.mjs'), relative('pass-after.mjs')], { cwd: root, env, encoding: 'utf8', timeout: 20000 });
  assert.equal(result.error, undefined, result.error?.message);
  assert.equal(result.status, 1, 'The batch must fail overall if any test fails.\n' + result.stdout + '\n' + result.stderr);
  assert.match(result.stdout, /after failure and timeout passed/);
  assert.match(result.stderr, /TIMEOUT:/);
  const report = JSON.parse(readFileSync(reportPath, 'utf8'));
  assert.equal(report.total, 4);
  assert.equal(report.passed, 2);
  assert.equal(report.failed, 2);
  assert.deepEqual(report.results.map(x => x.status), ['passed', 'failed', 'timed-out', 'passed']);
  const interruptReportPath = path.join(dir, 'interrupt-report.json');
  const interruptEnv = { ...env, ZEMTOOLS_TEST_REPORT_PATH: interruptReportPath };
  const interrupted = spawn(
    process.execPath,
    [runner, '--timeout-ms=10000', relative('hang.mjs')],
    { cwd: root, env: interruptEnv, stdio: ['ignore', 'pipe', 'pipe'] }
  );
  let interruptedStdout = '';
  let interruptedStderr = '';
  interrupted.stdout.on('data', chunk => { interruptedStdout += chunk.toString(); });
  interrupted.stderr.on('data', chunk => { interruptedStderr += chunk.toString(); });

  await new Promise((resolve, reject) => {
    const startupTimer = setTimeout(() => reject(new Error('Batch runner did not announce its active test.')), 5000);
    const inspect = () => {
      if (interruptedStdout.includes('STARTED:')) {
        clearTimeout(startupTimer);
        resolve();
      }
    };
    interrupted.stdout.on('data', inspect);
    interrupted.once('error', error => { clearTimeout(startupTimer); reject(error); });
  });
  interrupted.kill('SIGTERM');
  const interruptionResult = await new Promise((resolve, reject) => {
    const exitTimer = setTimeout(() => reject(new Error('Batch runner did not exit after SIGTERM.')), 10000);
    interrupted.once('close', (code, signal) => {
      clearTimeout(exitTimer);
      resolve({ code, signal });
    });
  });
  assert.equal(interruptionResult.code, 143, interruptedStdout + '\\n' + interruptedStderr);
  assert.equal(interruptionResult.signal, null);
  const interruptReport = JSON.parse(readFileSync(interruptReportPath, 'utf8'));
  assert.equal(interruptReport.interrupted, 'SIGTERM');
  assert.equal(interruptReport.total, 1);
  assert.equal(interruptReport.notRun, 0);
  assert.equal(interruptReport.results[0].status, 'interrupted');
  console.log('PASS: SIGTERM stops the active test process group and writes an interruption report.');
  console.log('PASS: batch continued after a failed test and a timeout, and the final exit remained failed.');
} finally { rmSync(dir, { recursive: true, force: true }); }
