import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const url = "https://cicantravel.com/destinations/queenstown/";
const viewports = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "tablet", width: 768, height: 1024 },
  { name: "mobile", width: 390, height: 844 },
];

await mkdir("browser-evidence", { recursive: true });
const browser = await chromium.launch({ headless: true });
let failed = false;

try {
  for (const viewport of viewports) {
    const page = await browser.newPage({ viewport, deviceScaleFactor: 1 });
    const response = await page.goto(url, { waitUntil: "networkidle", timeout: 60000 });
    if (!response || !response.ok()) {
      console.error("FAIL " + viewport.name + ": preview HTTP " + (response?.status() ?? "no response"));
      failed = true;
      await page.close();
      continue;
    }

    await page.locator(".queenstown-hero").waitFor({ state: "visible" });
    // Apply Candidate E only inside this browser session. No production files
    // or live CSS are changed by this visual comparison.
    const candidateUrl = "https://commons.wikimedia.org/wiki/Special:FilePath/Queenstown_from_top_of_the_Gondola.jpg";
    const evidence = await page.evaluate(async (src) => {
      const hero = document.querySelector(".queenstown-hero");
      const image = new Image();
      image.src = src;
      try { await image.decode(); } catch {}
      hero.style.backgroundImage = 'linear-gradient(90deg,rgba(8,15,10,.88),rgba(8,15,10,.32)),url("' + src + '")';
      hero.style.backgroundPosition = "center 48%";
      hero.style.backgroundSize = "cover";
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const rect = hero.getBoundingClientRect();
      const heading = hero.querySelector("h1");
      const copyRect = heading.getBoundingClientRect();
      const style = getComputedStyle(hero);
      return {
        imageLoaded: image.complete && image.naturalWidth > 0,
        naturalWidth: image.naturalWidth,
        naturalHeight: image.naturalHeight,
        heroWidth: Math.round(rect.width),
        heroHeight: Math.round(rect.height),
        heroBackgroundPosition: style.backgroundPosition,
        heroBackgroundSize: style.backgroundSize,
        headingWithinHero: copyRect.left >= rect.left - 1 && copyRect.right <= rect.right + 1 &&
          copyRect.top >= rect.top - 1 && copyRect.bottom <= rect.bottom + 1,
        headingFontSize: getComputedStyle(heading).fontSize,
        headingColor: getComputedStyle(heading).color,
      };
    }, candidateUrl);
    const ok = evidence.imageLoaded && evidence.headingWithinHero && evidence.heroWidth > 0 && evidence.heroHeight > 0;
    console.log((ok ? "PASS " : "FAIL ") + viewport.name + " productionLayoutCandidateE " + JSON.stringify(evidence));
    if (!ok) failed = true;
    await page.screenshot({ path: "browser-evidence/queenstown-production-layout-" + viewport.name + ".png", fullPage: true });
    await page.close();
  }
} finally {
  await browser.close();
}
if (failed) process.exit(1);
