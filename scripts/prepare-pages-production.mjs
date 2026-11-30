import { cp, mkdir, readdir, rm, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const EXCLUDED_TOP_LEVEL = new Set([
  "node_modules",
  "dist",
  "scripts",
  "tests",
  "docs",
  "CNAME",
  "README.md",
  "wrangler.jsonc",
  "wrangler.toml",
  "package.json",
  "package-lock.json",
  "pnpm-lock.yaml",
  "yarn.lock"
]);

const EXCLUDED_SUFFIXES = [
  ".md", ".yml", ".yaml", ".sh", ".mjs", ".cjs", ".ts",
  ".map", ".log", ".zip", ".pdf"
];

function excluded(name) {
  // Match the existing zemtools-live Pages build: the shell glob used by
  // that project omits dotfiles, then excludes these root items and suffixes.
  if (name.startsWith(".")) return true;
  if (EXCLUDED_TOP_LEVEL.has(name)) return true;
  return EXCLUDED_SUFFIXES.some(suffix => name.endsWith(suffix));
}

async function copyPublicTree(source, destination) {
  const entries = await readdir(source, { withFileTypes: true });
  for (const entry of entries) {
    if (excluded(entry.name)) continue;
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) {
      await mkdir(to, { recursive: true });
      await copyPublicTree(from, to);
    } else if (entry.isFile()) {
      await cp(from, to);
    }
  }
}

export async function preparePagesProduction({ sourceDir = process.cwd(), outputDir } = {}) {
  const source = path.resolve(sourceDir);
  const output = path.resolve(outputDir ?? path.join(source, ".pages-production-dist"));

  if (output === source || !output.startsWith(source + path.sep)) {
    throw new Error("Production output must be a child directory of the source tree, not the source root.");
  }

  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  await copyPublicTree(source, output);

  const required = ["index.html", "robots.txt", "sitemap.xml"];
  for (const filename of required) {
    try {
      await readFile(path.join(output, filename));
    } catch {
      throw new Error(`Production package is missing required file: ${filename}`);
    }
  }

  const robots = await readFile(path.join(output, "robots.txt"), "utf8");
  if (/^\\s*Disallow:\\s*\\/\\s*$/im.test(robots)) {
    throw new Error("Production robots.txt blocks all crawlers; refusing to package it.");
  }
  if (!/^\\s*Allow:\\s*\\//im.test(robots)) {
    throw new Error("Production robots.txt must explicitly allow public crawling.");
  }

  for (const privatePath of ["scripts", "tests", "docs", "CNAME", "wrangler.jsonc", "wrangler.toml"]) {
    try {
      await readFile(path.join(output, privatePath));
      throw new Error(`Private build item unexpectedly exists in production package: ${privatePath}`);
    } catch (error) {
      if (error?.code !== "ENOENT") throw error;
    }
  }

  try {
    const headers = await readFile(path.join(output, "_headers"), "utf8");
    if (/x-robots-tag:\\s*noindex/i.test(headers)) {
      throw new Error("Production _headers contains noindex; refusing to publish.");
    }
  } catch (error) {
    if (error?.code !== "ENOENT") throw error;
  }

  return output;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argIndex = process.argv.findIndex(arg => arg === "--output-dir");
  const outputDir = argIndex >= 0 ? process.argv[argIndex + 1] : undefined;
  if (argIndex >= 0 && (!outputDir || outputDir.startsWith("--"))) {
    throw new Error("--output-dir requires a path.");
  }
  const result = await preparePagesProduction({ outputDir });
  console.log(`Prepared production Pages artifact at ${result}`);
}
