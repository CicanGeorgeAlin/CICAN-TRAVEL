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
    // Inspect the actual deployed production hero and its visible attribution.
    const evidence = await page.evaluate(async () => {
      const hero = document.querySelector(".queenstown-hero");
      const background = getComputedStyle(hero).backgroundImage;
      const match = background.match(/url\(["']?(.*?)["']?\)/);
      const sourceUrl = match?.[1] ?? "";
      const image = new Image();
      image.src = sourceUrl;
      try { await image.decode(); } catch {}
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
      const credit = document.querySelector(".hero-image-credit");
      const creditLinks = credit ? Array.from(credit.querySelectorAll("a")).map((a) => ({
        text: a.textContent.trim(), href: a.href, visible: a.getBoundingClientRect().width > 0
      })) : [];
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
        sourceUrl,
        creditVisible: !!credit && getComputedStyle(credit).display !== "none" && credit.getBoundingClientRect().height > 0,
        creditLinks,
        headingWithinHero: copyRect.left >= rect.left - 1 && copyRect.right <= rect.right + 1 &&
          copyRect.top >= rect.top - 1 && copyRect.bottom <= rect.bottom + 1,
        headingFontSize: getComputedStyle(heading).fontSize,
        headingColor: getComputedStyle(heading).color,
      };
    });
    const ok = evidence.imageLoaded && evidence.headingWithinHero && evidence.heroWidth > 0 && evidence.heroHeight > 0 &&
      evidence.creditVisible && evidence.creditLinks.length === 2 && evidence.creditLinks.every((link) => link.visible);
    console.log((ok ? "PASS " : "FAIL ") + viewport.name + " productionHeroAndAttribution " + JSON.stringify(evidence));
    if (!ok) failed = true;
    await page.screenshot({ path: "browser-evidence/queenstown-production-attribution-" + viewport.name + ".png", fullPage: true });
    await page.close();
  }
} finally {
  await browser.close();
}
if (failed) process.exit(1);
