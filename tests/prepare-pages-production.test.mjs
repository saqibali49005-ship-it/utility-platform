import assert from "node:assert/strict";
import { access, mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { preparePagesProduction } from "../scripts/prepare-pages-production.mjs";

const tempRoot = await mkdtemp(path.join(os.tmpdir(), "zemtools-pages-production-test-"));

async function makeFixture(name, { robots = "User-agent: *\nAllow: /\nSitemap: https://zemtools.com/sitemap.xml\n", headers } = {}) {
  const root = path.join(tempRoot, name);
  await mkdir(root, { recursive: true });
  await writeFile(path.join(root, "index.html"), "<!doctype html><title>ZemTools</title>", "utf8");
  await writeFile(path.join(root, "robots.txt"), robots, "utf8");
  await writeFile(path.join(root, "sitemap.xml"), "<urlset></urlset>", "utf8");
  await writeFile(path.join(root, "app.js"), "window.ready = true;", "utf8");
  await writeFile(path.join(root, "README.md"), "private notes", "utf8");
  await writeFile(path.join(root, "CNAME"), "zemtools.com", "utf8");
  await writeFile(path.join(root, "wrangler.jsonc"), "{}", "utf8");
  await writeFile(path.join(root, ".secret"), "must not publish", "utf8");
  for (const dir of ["docs", "scripts", "tests", "node_modules", "dist"]) {
    await mkdir(path.join(root, dir), { recursive: true });
    await writeFile(path.join(root, dir, "private.txt"), "must not publish", "utf8");
  }
  await mkdir(path.join(root, "calculator", "docs"), { recursive: true });
  await writeFile(path.join(root, "calculator", "index.html"), "<h1>Calculator</h1>", "utf8");
  await writeFile(path.join(root, "calculator", "docs", "public-guide.txt"), "nested public asset", "utf8");
  if (headers !== undefined) await writeFile(path.join(root, "_headers"), headers, "utf8");
  return root;
}

try {
  const source = await makeFixture("valid");
  const output = await preparePagesProduction({
    sourceDir: source,
    outputDir: path.join(source, ".pages-production-dist")
  });

  assert.equal(await readFile(path.join(output, "index.html"), "utf8"), "<!doctype html><title>ZemTools</title>");
  assert.equal(await readFile(path.join(output, "app.js"), "utf8"), "window.ready = true;");
  assert.equal(await readFile(path.join(output, "calculator", "index.html"), "utf8"), "<h1>Calculator</h1>");
  assert.equal(await readFile(path.join(output, "calculator", "docs", "public-guide.txt"), "utf8"), "nested public asset");

  for (const forbidden of ["README.md", "CNAME", "wrangler.jsonc", ".secret", "docs", "scripts", "tests", "node_modules", "dist"]) {
    await assert.rejects(access(path.join(output, forbidden)), error => error?.code === "ENOENT", "Expected " + forbidden + " to be excluded");
  }

  const blockedRobots = await makeFixture("blocked-robots", {
    robots: "User-agent: *\nDisallow: /\n"
  });
  await assert.rejects(
    preparePagesProduction({ sourceDir: blockedRobots, outputDir: path.join(blockedRobots, ".pages-production-dist") }),
    /blocks all crawlers/
  );

  const noindexHeaders = await makeFixture("noindex-headers", {
    headers: "/*\n  X-Robots-Tag: noindex, nofollow\n"
  });
  await assert.rejects(
    preparePagesProduction({ sourceDir: noindexHeaders, outputDir: path.join(noindexHeaders, ".pages-production-dist") }),
    /contains noindex/
  );

  const missingSitemap = await makeFixture("missing-sitemap");
  await rm(path.join(missingSitemap, "sitemap.xml"));
  await assert.rejects(
    preparePagesProduction({ sourceDir: missingSitemap, outputDir: path.join(missingSitemap, ".pages-production-dist") }),
    /missing required file: sitemap.xml/
  );

  console.log("Production Pages packaging tests passed.");
} finally {
  await rm(tempRoot, { recursive: true, force: true });
}
