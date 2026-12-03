import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const workflow = readFileSync(new URL('../.github/workflows/cloudflare-production-deploy.yml', import.meta.url), 'utf8');
const previewGuard = "if: github.event_name == 'pull_request' && github.event.action == 'labeled' && github.event.label.name == 'preview-requested' && github.event.pull_request.head.repo.full_name == github.repository";

assert.match(workflow, /pull_request:\s*\n\s+branches:\s*\[main\]\s*\n\s+types:\s*\[opened, synchronize, reopened, labeled\]/);
assert.equal(workflow.split(previewGuard).length - 1, 2, 'Both preview-selection and Preview-deploy jobs must require the explicit label event.');

const selectorStart = workflow.indexOf('  select-preview-tests:');
const previewStart = workflow.indexOf('  preview:');
const deployStart = workflow.indexOf('  deploy:');
assert.ok(selectorStart >= 0 && previewStart > selectorStart && deployStart > previewStart, 'Expected workflow jobs are present in order.');
assert.ok(workflow.slice(selectorStart, previewStart).includes(previewGuard), 'The test-scope selector must require explicit Preview opt-in.');
assert.ok(workflow.slice(previewStart, deployStart).includes(previewGuard), 'The Preview deploy job must require explicit Preview opt-in.');

assert.ok(workflow.includes("if: github.event_name == 'workflow_dispatch' && github.ref == 'refs/heads/main' && inputs.confirm_production_deploy == true"), 'Production deployment must remain behind its separate explicit confirmation.');
console.log('Cloudflare Preview opt-in policy checks: 5 passed, 0 failed');
