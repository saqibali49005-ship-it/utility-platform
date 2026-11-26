import assert from "node:assert/strict";
import { mkdtemp, mkdir, readFile, writeFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { preparePagesPreview } from "../scripts/prepare-pages-preview.mjs";

const root = await mkdtemp(path.join(os.tmpdir(), "zemtools-pages-preview-"));
try {
  await mkdir(path.join(root, "docs"), { recursive: true });
  await mkdir(path.join(root, "tests"), { recursive: true });
  await mkdir(path.join(root, "scripts"), { recursive: true });
  await mkdir(path.join(root, ".github", "workflows"), { recursive: true });
  await mkdir(path.join(root, "calculator"), { recursive: true });
  await writeFile(path.join(root, "index.html"), "<h1>Public homepage</h1>");
  await writeFile(path.join(root, "calculator", "index.html"), "<h1>Calculator</h1>");
  await writeFile(path.join(root, "docs", "internal.md"), "private project notes");
  await writeFile(path.join(root, "tests", "secret-fixture.mjs"), "private test");
  await writeFile(path.join(root, "scripts", "deploy-secret.sh"), "private script");
  await writeFile(path.join(root, ".github", "workflows", "deploy.yml"), "workflow");
  await writeFile(path.join(root, "README.md"), "internal readme");
  await writeFile(path.join(root, "CNAME"), "zemtools.com");
  await writeFile(path.join(root, "wrangler.jsonc"), "worker config");
  await writeFile(path.join(root, ".pages-production-bootstrap"), "marker");
  await writeFile(path.join(root, "robots.txt"), "User-agent: *\nAllow: /");
  const output = await preparePagesPreview({ sourceDir: root, outputDir: path.join(root, ".pages-preview-dist") });

  assert.equal(await readFile(path.join(output, "index.html"), "utf8"), "<h1>Public homepage</h1>");
  assert.equal(await readFile(path.join(output, "calculator", "index.html"), "utf8"), "<h1>Calculator</h1>");
  for (const privatePath of ["docs", "tests", "scripts", ".github", "README.md", "CNAME", "wrangler.jsonc", ".pages-production-bootstrap"]) {
    await assert.rejects(readFile(path.join(output, privatePath)), { code: "ENOENT" });
  }
  assert.match(await readFile(path.join(output, "robots.txt"), "utf8"), /Disallow: \/\n/);
  assert.match(await readFile(path.join(output, "_headers"), "utf8"), /X-Robots-Tag: noindex, nofollow, noarchive/);
  console.log("Pages preview package test passed: public files retained; private/config/domain files excluded; noindex protections present.");
} finally {
  await rm(root, { recursive: true, force: true });
}
