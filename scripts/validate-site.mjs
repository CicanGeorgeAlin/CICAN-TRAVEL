import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];
const report = (label, ok, detail = "") => {
  console.log((ok ? "PASS " : "FAIL ") + label + (detail ? ": " + detail : ""));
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
const googleVerificationPath = "googleafc25749e78b58e9.html";
const htmlFiles = files.filter((file) => file.endsWith(".html") && relative(file) !== googleVerificationPath && !relative(file).startsWith("previews/"));
const jsFiles = files.filter((file) => file.endsWith(".js"));

for (const file of jsFiles) {
  const check = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  report("JavaScript syntax: " + relative(file), check.status === 0,
    (check.stderr || check.stdout).trim().split("\n")[0] || "");
}
report("HTML page inventory", htmlFiles.length === 16, htmlFiles.length + " pages found; expected 16");
const googleVerificationFile = path.join(root, googleVerificationPath);
let googleVerificationContent = "";
try { googleVerificationContent = await readFile(googleVerificationFile, "utf8"); } catch {}
const googleVerificationValid = googleVerificationContent.trim() === "google-site-verification: " + googleVerificationPath;
report("Google verification file", googleVerificationValid,
  googleVerificationValid ? "exact filename and content present" : "missing or content does not match Google-provided file");

const catalogue = await readFile(path.join(root, "assets/js/destinations.js"), "utf8");
const slugs = [...catalogue.matchAll(/\bslug\s*:\s*["']([^"']+)["']/g)].map((match) => match[1]);
const uniqueSlugs = new Set(slugs);
const guideFolders = files
  .filter((file) => /(?:^|\/)destinations\/[^/]+\/index\.html$/.test(relative(file)))
  .map((file) => relative(file).split("/")[1]);
const sameRoutes = slugs.length === 12 &&
  uniqueSlugs.size === slugs.length &&
  guideFolders.length === slugs.length &&
  slugs.every((slug) => guideFolders.includes(slug));
report("Destination catalogue routes", sameRoutes,
  slugs.length + " unique catalogue slugs; " + guideFolders.length + " guide folders");

const directoryHtml = await readFile(path.join(root, "destinations", "index.html"), "utf8");
const directoryLinks = slugs.filter((slug) => directoryHtml.includes(`href="./${slug}/`));
const directoryHasEveryGuide = slugs.every((slug) => directoryLinks.includes(slug));
report("Crawlable destination directory links", directoryHasEveryGuide,
  directoryLinks.length + " static destination links; expected all " + slugs.length);

const ignoredSchemes = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i;
let localReferenceCount = 0;
for (const htmlFile of htmlFiles) {
  const source = await readFile(htmlFile, "utf8");
  const refs = [...source.matchAll(/\b(?:href|src)\s*=\s*(["'])(.*?)\1/gi)];
  for (const match of refs) {
    const raw = match[2].trim();
    if (!raw || raw.startsWith("#") || ignoredSchemes.test(raw)) continue;
    let pathname;
    try { pathname = decodeURIComponent(raw.split(/[?#]/, 1)[0]); }
    catch {
      report("Local reference in " + relative(htmlFile), false, "invalid URL encoding: " + raw);
      continue;
    }
    if (!pathname) continue;
    const target = pathname.startsWith("/")
      ? path.resolve(root, "." + pathname)
      : path.resolve(path.dirname(htmlFile), pathname);
    if (target !== root && !target.startsWith(root + path.sep)) {
      report("Local reference in " + relative(htmlFile), false, "path escapes repository: " + raw);
      continue;
    }
    let candidate = target;
    try {
      if ((await stat(candidate)).isDirectory()) candidate = path.join(candidate, "index.html");
    } catch {
      if (!path.extname(candidate)) candidate = path.join(candidate, "index.html");
    }
    let exists = false;
    try { exists = (await stat(candidate)).isFile(); } catch {}
    localReferenceCount++;
    if (!exists) report("Local reference in " + relative(htmlFile), false, raw);
  }
}
report("Local HTML href/src references", failures.length === 0,
  localReferenceCount + " references checked across " + htmlFiles.length + " pages");


const siteBase = "https://cicantravel.com/";
const sitemapPath = path.join(root, "sitemap.xml");
const robotsPath = path.join(root, "robots.txt");
const sitemap = await readFile(sitemapPath, "utf8");
const robots = await readFile(robotsPath, "utf8");

const urlOpenCount = (sitemap.match(/<url>/g) || []).length;
const urlCloseCount = (sitemap.match(/<\/url>/g) || []).length;
const locOpenCount = (sitemap.match(/<loc>/g) || []).length;
const locCloseCount = (sitemap.match(/<\/loc>/g) || []).length;
const xmlWellFormed = sitemap.includes("<urlset") && sitemap.includes("</urlset>") &&
  urlOpenCount > 0 && urlOpenCount === urlCloseCount &&
  locOpenCount > 0 && locOpenCount === locCloseCount;
const sitemapUrls = [...sitemap.matchAll(/<loc>([^<>]+)<\/loc>/g)].map((match) => match[1].trim());
const uniqueSitemapUrls = new Set(sitemapUrls);
report("Sitemap XML structure", xmlWellFormed, xmlWellFormed ? "valid expected urlset structure" : "unexpected or malformed XML structure");
report("Sitemap URL inventory", xmlWellFormed && sitemapUrls.length === 16 && uniqueSitemapUrls.size === 16,
  sitemapUrls.length + " URLs; " + uniqueSitemapUrls.size + " unique; expected 16");

let sitemapTargetsValid = true;
for (const value of sitemapUrls) {
  let targetUrl;
  try { targetUrl = new URL(value); }
  catch { sitemapTargetsValid = false; report("Sitemap URL", false, "invalid URL: " + value); continue; }
  if (targetUrl.origin !== new URL(siteBase).origin ||
      !targetUrl.pathname.startsWith(new URL(siteBase).pathname) ||
      targetUrl.search || targetUrl.hash) {
    sitemapTargetsValid = false;
    report("Sitemap URL", false, "outside canonical site or contains query/fragment: " + value);
    continue;
  }
  const suffix = targetUrl.pathname.slice(new URL(siteBase).pathname.length);
  const localPath = suffix === "" ? "index.html" :
    (suffix.endsWith("/") ? suffix + "index.html" : suffix);
  const target = path.resolve(root, localPath);
  let exists = false;
  try { exists = (await stat(target)).isFile(); } catch {}
  if (!exists) {
    sitemapTargetsValid = false;
    report("Sitemap URL target", false, value + " -> missing " + localPath);
  }
}
report("Sitemap URL targets", sitemapTargetsValid, "all sitemap URLs map to repository HTML pages");

let canonicalValid = true;
for (const file of htmlFiles) {
  const source = await readFile(file, "utf8");
  const matches = [...source.matchAll(/<link\b(?=[^>]*\brel=["']canonical["'])[^>]*\bhref=["']([^"']+)["'][^>]*>/gi)];
  const relativePath = relative(file);
  const expectedSuffix = relativePath === "index.html" ? "" :
    (relativePath.endsWith("/index.html") ? relativePath.slice(0, -"index.html".length) :
      relativePath);
  const expected = siteBase + expectedSuffix;
  if (matches.length !== 1 || matches[0][1] !== expected) {
    canonicalValid = false;
    report("Canonical URL: " + relativePath, false,
      matches.length + " canonical tags; expected " + expected);
  }
}
report("Canonical URL consistency", canonicalValid, htmlFiles.length + " HTML pages checked");

const expectedSitemapDirective = "Sitemap: " + siteBase + "sitemap.xml";
const robotsLines = robots.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
const robotsValid = robotsLines.includes("User-agent: *") &&
  robotsLines.includes("Allow: /") &&
  robotsLines.filter((line) => /^Sitemap:/i.test(line)).length === 1 &&
  robotsLines.includes(expectedSitemapDirective);
report("robots.txt sitemap reference", robotsValid,
  robotsValid ? "crawl allowance and exact sitemap URL present" : "missing or conflicting crawl/sitemap directives");


// Live-host checks run only in the GitHub Actions push workflow, not on pull requests.
// Retry because the Pages deployment workflow may still be publishing after a push.
if (process.env.LIVE_SITE_CHECK === "1") {
  const liveChecks = [
    {
      label: "Live homepage",
      url: siteBase,
      validate: (body) => /<title[^>]*>\s*[^<]+<\/title>/i.test(body) &&
        /<h1\b/i.test(body),
    },
    {
      label: "Live sitemap",
      url: siteBase + "sitemap.xml",
      validate: (body) => body.includes("<urlset") &&
        (body.match(/<loc>/g) || []).length === 16,
    },
    {
      label: "Live Google verification file",
      url: siteBase + googleVerificationPath,
      validate: (body) => body.trim() === "google-site-verification: " + googleVerificationPath,
    },
    {
      label: "Live robots.txt",
      url: siteBase + "robots.txt",
      validate: (body) => body.includes("User-agent: *") &&
        body.includes("Allow: /") &&
        body.includes("Sitemap: " + siteBase + "sitemap.xml"),
    },
    {
      label: "Live Queenstown Candidate E preview",
      url: "https://cicangeorgealin.github.io/CICAN-TRAVEL/previews/queenstown-candidate-e.html",
      validate: (body) => body.includes("Queenstown from top of the Gondola.jpg") &&
        body.includes("Special:FilePath/Queenstown_from_top_of_the_Gondola.jpg") &&
        body.includes('<meta name="viewport" content="width=device-width,initial-scale=1">') &&
        (body.match(/<img\\b/g) || []).length === 3 &&
        (body.match(/alt="Queenstown and Lake Wakatipu/g) || []).length === 3 &&
        (body.match(/role="status" aria-live="polite"/g) || []).length === 3 &&
        body.includes('<figure class="desktop">') &&
        body.includes('<figure class="tablet">') &&
        body.includes('<figure class="mobile-test">') &&
        body.includes("img.addEventListener('load',update)") &&
        body.includes("img.addEventListener('error',update)") &&
        body.includes("img.naturalWidth>0") &&
        body.includes("Attribution: Vishal Makwana") &&
        body.includes("https://creativecommons.org/licenses/by/2.0/"),
    },
  ];

  for (const check of liveChecks) {
    let passed = false;
    let detail = "no successful response";
    for (let attempt = 1; attempt <= 20; attempt++) {
      try {
        const response = await fetch(check.url, {
          redirect: "follow",
          cache: "no-store",
          signal: AbortSignal.timeout(15000),
        });
        const body = await response.text();
        detail = "HTTP " + response.status + " at " + response.url;
        if (response.ok && check.validate(body)) {
          passed = true;
          detail += "; expected content found";
          break;
        }
        if (response.ok) detail += "; response content did not match expectations";
      } catch (error) {
        detail = error.name + ": " + error.message;
      }
      if (attempt < 20) await new Promise((resolve) => setTimeout(resolve, 15000));
    }
    report(check.label, passed, detail);
  }

  // Check the external image endpoint used by the non-production Queenstown preview.
  let imagePassed = false;
  let imageDetail = "no successful response";
  const candidateImageUrl = "https://commons.wikimedia.org/wiki/Special:FilePath/Queenstown_from_top_of_the_Gondola.jpg";
  try {
    const response = await fetch(candidateImageUrl, {
      method: "HEAD",
      redirect: "follow",
      cache: "no-store",
      signal: AbortSignal.timeout(20000),
    });
    const contentType = response.headers.get("content-type") || "";
    imageDetail = "HTTP " + response.status + " at " + response.url + "; content-type " + contentType;
    imagePassed = response.ok && contentType.toLowerCase().startsWith("image/");
    if (response.status === 429) {
      // Wikimedia rate limiting is inconclusive, not proof that the image is unavailable.
      console.log("WARN Queenstown Candidate E image endpoint: Wikimedia rate-limited this runner (HTTP 429); endpoint availability not determined in this run");
    } else {
      report("Queenstown Candidate E image endpoint", imagePassed, imageDetail);
    }
  } catch (error) {
    imageDetail = error.name + ": " + error.message;
    report("Queenstown Candidate E image endpoint", false, imageDetail);
  }
  // Check every URL advertised in the sitemap, not just the sitemap file itself.
  const pageResults = await Promise.all(sitemapUrls.map(async (url) => {
    let detail = "no successful response";
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        const response = await fetch(url, {
          redirect: "follow",
          cache: "no-store",
          signal: AbortSignal.timeout(15000),
        });
        const body = await response.text();
        detail = "HTTP " + response.status + " at " + response.url;
        if (response.ok && /<title[^>]*>\s*[^<]+<\/title>/i.test(body) && /<h1\b/i.test(body)) {
          return { url, passed: true, detail: detail + "; title and H1 found" };
        }
        if (response.ok) detail += "; expected page title or H1 missing";
      } catch (error) {
        detail = error.name + ": " + error.message;
      }
      if (attempt < 3) await new Promise((resolve) => setTimeout(resolve, 3000));
    }
    return { url, passed: false, detail };
  }));
  for (const result of pageResults) {
    report("Live sitemap page: " + new URL(result.url).pathname, result.passed, result.detail);
  }
  report("Live sitemap page coverage", pageResults.every((result) => result.passed),
    pageResults.filter((result) => result.passed).length + "/" + pageResults.length + " sitemap URLs returned valid HTML");
}

if (failures.length) {
  console.error("\nValidation failed: " + failures.length + " check(s).");
  process.exitCode = 1;
} else {
  console.log("\nAll CICAN TRAVEL source checks passed.");
}
