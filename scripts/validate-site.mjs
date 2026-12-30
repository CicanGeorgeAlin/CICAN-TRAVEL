import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
const report = (label, ok, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"} ${label}${detail ? `: ${detail}` : ""}`);
  if (!ok) failures.push(label);
};

async function walk(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    if (entry.name === ".git" || entry.name === "node_modules") continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) found.push(...await walk(full));
    else if (entry.isFile()) found.push(full);
  }
  return found;
}

const files = await walk(root);
const relative = (file) => path.relative(root, file).split(path.sep).join("/");
const htmlFiles = files.filter((file) => file.endsWith(".html"));
const jsFiles = files.filter((file) => file.endsWith(".js"));

for (const file of jsFiles) {
  const check = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  report(`JavaScript syntax: ${relative(file)}`, check.status === 0,
    (check.stderr || check.stdout).trim().split("\n")[0] || "");
}
report("HTML page inventory", htmlFiles.length === 16, `${htmlFiles.length} pages found; expected 16`);

const cataloguePath = path.join(root, "assets/js/destinations.js");
const catalogue = await readFile(cataloguePath, "utf8");
const slugs = [...catalogue.matchAll(/\bslug\s*:\s*["']([^"']+)["']/g)].map((match) => match[1]);
const uniqueSlugs = new Set(slugs);
const guideFolders = files
  .filter((file) => /(?:^|\\/)destinations\\/[^/]+\\/index\\.html$/.test(relative(file)))
  .map((file) => relative(file).split("/")[1]);
const sameRoutes = slugs.length === 12 &&
  uniqueSlugs.size === slugs.length &&
  guideFolders.length === slugs.length &&
  slugs.every((slug) => guideFolders.includes(slug));
report("Destination catalogue routes", sameRoutes,
  `${slugs.length} unique catalogue slugs; ${guideFolders.length} guide folders`);

const ignoredSchemes = /^(?:[a-z][a-z0-9+.-]*:|\\/\\/)/i;
let localReferenceCount = 0;
for (const htmlFile of htmlFiles) {
  const source = await readFile(htmlFile, "utf8");
  const refs = [...source.matchAll(/\b(?:href|src)\s*=\s*(["'])(.*?)\1/gi)];
  for (const match of refs) {
    const raw = match[2].trim();
    if (!raw || raw.startsWith("#") || ignoredSchemes.test(raw)) continue;
    let pathname;
    try { pathname = decodeURIComponent(raw.split(/[?#]/, 1)[0]); }
    catch { report(`Local reference in ${relative(htmlFile)}`, false, `invalid URL encoding: ${raw}`); continue; }
    if (!pathname) continue;
    const target = pathname.startsWith("/")
      ? path.resolve(root, `.${pathname}`)
      : path.resolve(path.dirname(htmlFile), pathname);
    if (target !== root && !target.startsWith(root + path.sep)) {
      report(`Local reference in ${relative(htmlFile)}`, false, `path escapes repository: ${raw}`);
      continue;
    }
    let candidate = target;
    try {
      const info = await stat(candidate);
      if (info.isDirectory()) candidate = path.join(candidate, "index.html");
    } catch {
      if (!path.extname(candidate)) candidate = path.join(candidate, "index.html");
    }
    let exists = false;
    try { exists = (await stat(candidate)).isFile(); } catch {}
    localReferenceCount++;
    if (!exists) report(`Local reference in ${relative(htmlFile)}`, false, raw);
  }
}
report("Local HTML href/src references", failures.length === 0,
  `${localReferenceCount} references checked across ${htmlFiles.length} pages`);

if (failures.length) {
  console.error(`\\nValidation failed: ${failures.length} check(s).`);
  process.exitCode = 1;
} else {
  console.log("\\nAll CICAN TRAVEL source checks passed.");
}
