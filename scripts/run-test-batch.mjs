#!/usr/bin/env node
import { spawn } from 'node:child_process';
import { appendFileSync, mkdirSync, writeFileSync, accessSync, constants } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const root = process.cwd();
const files = [];
const overrides = new Map();
let defaultTimeout = Number(process.env.ZEMTOOLS_TEST_TIMEOUT_MS || 120000);
let activeChild = null;
let stopSignal = null;
let signalForceTimer = null;
for (const arg of process.argv.slice(2)) {
  if (arg.startsWith('--timeout-ms=')) defaultTimeout = Number(arg.slice(13));
  else if (arg.startsWith('--timeout-override=')) {
    const value = arg.slice(19);
    const split = value.lastIndexOf('=');
    if (split < 1) throw new Error('Invalid timeout override: ' + arg);
    overrides.set(value.slice(0, split), Number(value.slice(split + 1)));
  } else files.push(arg);
}
if (!Number.isSafeInteger(defaultTimeout) || defaultTimeout < 1000 || files.length === 0) {
  console.error('Usage: node scripts/run-test-batch.mjs [--timeout-ms=120000] [--timeout-override=path=ms] test-file...');
  process.exit(2);
}
function resolveFile(file) {
  const absolute = path.resolve(root, file);
  const relative = path.relative(root, absolute);
  if (!relative || relative.startsWith('..') || path.isAbsolute(relative)) throw new Error('Test path is outside the repository: ' + file);
  accessSync(absolute, constants.R_OK);
  return absolute;
}
function killGroup(child, signal) {
  if (!child.pid) return;
  if (process.platform === 'win32') child.kill(signal);
  else process.kill(-child.pid, signal);
}
function requestStop(signal) {
  if (stopSignal) return;
  stopSignal = signal;
  console.error('[batch] Received ' + signal + '; stopping the active test process group.');
  const child = activeChild;
  if (!child) return;
  try { killGroup(child, 'SIGTERM'); }
  catch (error) { console.error('SIGTERM: ' + error.message); }
  signalForceTimer = setTimeout(() => {
    if (activeChild === child) {
      try { killGroup(child, 'SIGKILL'); }
      catch (error) { console.error('SIGKILL: ' + error.message); }
    }
  }, 5000);
}
process.on('SIGTERM', () => requestStop('SIGTERM'));
process.on('SIGINT', () => requestStop('SIGINT'));

function runOne(file) {
  let timeout = overrides.get(file) ?? defaultTimeout;
  if (!Number.isSafeInteger(timeout) || timeout < 1000) return Promise.resolve({ file, status: 'invalid-timeout', durationMs: 0, timeoutMs: timeout });
  return new Promise(resolve => {
    const start = Date.now();
    let timedOut = false;
    let settled = false;
    let timer;
    let forceTimer;
    const child = spawn(process.execPath, [resolveFile(file)], { cwd: root, env: process.env, stdio: 'inherit', detached: process.platform !== 'win32' });
    activeChild = child;
    console.log('===== STARTED: ' + file + ' (timeout ' + timeout + ' ms) =====');
    const finish = (status, code, error = null) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      clearTimeout(forceTimer);
      if (activeChild === child) activeChild = null;
      if (signalForceTimer) { clearTimeout(signalForceTimer); signalForceTimer = null; }
      const durationMs = Date.now() - start;
      console.log('===== ' + status.toUpperCase() + ': ' + file + ' (' + (durationMs / 1000).toFixed(1) + 's) =====');
      resolve({ file, status, durationMs, timeoutMs: timeout, exitCode: code, error });
    };
    child.on('error', error => finish('spawn-error', null, error.message));
    child.on('close', code => finish(stopSignal ? 'interrupted' : timedOut ? 'timed-out' : code === 0 ? 'passed' : 'failed', code));
    timer = setTimeout(() => {
      timedOut = true;
      console.error('TIMEOUT: ' + file + ' exceeded ' + timeout + ' ms; terminating its process group.');
      try { killGroup(child, 'SIGTERM'); } catch (error) { console.error('SIGTERM: ' + error.message); }
      forceTimer = setTimeout(() => { try { killGroup(child, 'SIGKILL'); } catch (error) { console.error('SIGKILL: ' + error.message); } }, 5000);
    }, timeout);
  });
}
const startedAt = new Date().toISOString();
const results = [];
for (const file of files) {
  if (stopSignal) break;
  try { resolveFile(file); results.push(await runOne(file)); }
  catch (error) { console.error('===== INVALID: ' + file + ': ' + error.message + ' ====='); results.push({ file, status: 'invalid', durationMs: 0, timeoutMs: null, error: error.message }); }
}
const report = { startedAt, completedAt: new Date().toISOString(), requested: files.length, total: results.length, notRun: files.length - results.length, interrupted: stopSignal, passed: results.filter(x => x.status === 'passed').length, failed: results.filter(x => x.status !== 'passed').length, results };
const reportPath = process.env.ZEMTOOLS_TEST_REPORT_PATH || path.join(os.tmpdir(), 'zemtools-test-report-' + process.pid + '.json');
mkdirSync(path.dirname(reportPath), { recursive: true });
writeFileSync(reportPath, JSON.stringify(report, null, 2) + '\n', 'utf8');
const summary = ['### ZemTools test batch', '', '- Requested: **' + report.requested + '**', '- Executed: **' + report.total + '**', '- Passed: **' + report.passed + '**', '- Failed / timed out / interrupted / invalid: **' + report.failed + '**', '- Not run: **' + report.notRun + '**', '- Stop signal: **' + (report.interrupted || 'none') + '**', '', '| Test | Result | Duration |', '|---|---|---:|', ...results.map(x => '| `' + x.file + '` | ' + x.status + ' | ' + (x.durationMs / 1000).toFixed(1) + 's |'), '', 'Report file: `' + reportPath + '`'].join('\n');
console.log('\n' + summary);
if (process.env.GITHUB_STEP_SUMMARY) appendFileSync(process.env.GITHUB_STEP_SUMMARY, summary + '\n', 'utf8');
console.log('Machine-readable report saved: ' + reportPath);
if (stopSignal) process.exitCode = stopSignal === 'SIGINT' ? 130 : 143;
else if (report.failed > 0) process.exitCode = 1;
