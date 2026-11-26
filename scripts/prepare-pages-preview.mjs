import { cp, mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const PRIVATE_ROOTS = new Set([
  ".git", ".github", ".wrangler", "docs", "scripts", "tests",
  "node_modules", ".pages-preview-dist"
]);
const PRIVATE_FILES = new Set([
  ".assetsignore", ".gitignore", ".pages-production-bootstrap",
  "CNAME", "wrangler.jsonc", "wrangler.pages-preview.toml"
]);

function ignored(relativePath) {
  const parts = relativePath.split(path.sep);
  const basename = parts.at(-1) ?? "";
  if (parts.some(part => part.startsWith(".") && part !== "." && part !== "..")) return true;
  if (PRIVATE_ROOTS.has(parts[0])) return true;
  if (PRIVATE_FILES.has(basename)) return true;
  if (/\.md$/i.test(basename)) return true;
  if (basename === "package.json" || basename === "package-lock.json") return true;
  return false;
}

async function copyPublicTree(source, destination, relative = "") {
  const entries = await readdir(source, { withFileTypes: true });
  for (const entry of entries) {
    const rel = relative ? path.join(relative, entry.name) : entry.name;
    if (ignored(rel)) continue;
    const from = path.join(source, entry.name);
    const to = path.join(destination, entry.name);
    if (entry.isSymbolicLink()) continue;
    if (entry.isDirectory()) {
      await mkdir(to, { recursive: true });
      await copyPublicTree(from, to, rel);
    } else if (entry.isFile()) {
      await cp(from, to);
    }
  }
}

export async function preparePagesPreview({ sourceDir = process.cwd(), outputDir } = {}) {
  const source = path.resolve(sourceDir);
  const output = path.resolve(outputDir ?? path.join(source, ".pages-preview-dist"));
  if (output === source || !output.startsWith(source + path.sep)) {
    throw new Error("Preview output must be a child directory of the source tree, not the source root.");
  }
  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  await copyPublicTree(source, output);

  if (!(await readdir(output)).includes("index.html")) {
    throw new Error("Static preview package is missing the root index.html.");
  }
  await writeFile(path.join(output, "robots.txt"), "User-agent: *\nDisallow: /\n", "utf8");
  await writeFile(
    path.join(output, "_headers"),
    "/*\n  X-Robots-Tag: noindex, nofollow, noarchive\n",
    "utf8"
  );
  return output;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const argIndex = process.argv.findIndex(arg => arg === "--output-dir");
  const outputDir = argIndex >= 0 ? process.argv[argIndex + 1] : undefined;
  if (argIndex >= 0 && (!outputDir || outputDir.startsWith("--"))) {
    throw new Error("--output-dir requires a path.");
  }
  const result = await preparePagesPreview({ outputDir });
  console.log(`Prepared sanitized Pages preview artifact at ${result}`);
}
