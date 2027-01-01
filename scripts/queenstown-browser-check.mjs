import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const url = "https://cicantravel.com/previews/queenstown-candidate-e.html";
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

    await page.locator(".preview img").first().waitFor({ state: "attached" });
    // Pages deployment can run concurrently with this workflow. Wait for the
    // updated contrast-layer CSS before capturing evidence, rather than saving
    // a screenshot of the previous deployment.
    let contrastLayerReady = false;
    for (let attempt = 0; attempt < 12; attempt++) {
      contrastLayerReady = await page.locator(".preview").first().evaluate((panel) => {
        const overlay = getComputedStyle(panel, "::before");
        const copy = getComputedStyle(panel.querySelector(".copy"));
        return overlay.zIndex === "1" && copy.zIndex === "2";
      });
      if (contrastLayerReady) break;
      await page.waitForTimeout(5000);
      await page.reload({ waitUntil: "networkidle", timeout: 60000 });
    }
    await page.waitForTimeout(1500);
    const evidence = await page.locator(".preview").evaluateAll((panels) =>
      panels.map((panel) => {
        const image = panel.querySelector("img");
        const status = panel.querySelector(".image-status");
        const copy = panel.querySelector(".copy");
        const panelRect = panel.getBoundingClientRect();
        const copyRect = copy.getBoundingClientRect();
        return {
          loaded: image.complete && image.naturalWidth > 0,
          naturalWidth: image.naturalWidth,
          naturalHeight: image.naturalHeight,
          status: status.textContent.trim(),
          panelWidth: Math.round(panelRect.width),
          panelHeight: Math.round(panelRect.height),
          copyWithinPanel: copyRect.left >= panelRect.left - 1 &&
            copyRect.right <= panelRect.right + 1 &&
            copyRect.top >= panelRect.top - 1 &&
            copyRect.bottom <= panelRect.bottom + 1,
        };
      })
    );
    const ok = contrastLayerReady && evidence.length === 3 && evidence.every((item) =>
      item.loaded && item.copyWithinPanel && item.panelWidth > 0 && item.panelHeight > 0
    );
    console.log((ok ? "PASS " : "FAIL ") + viewport.name + " contrastLayerReady=" + contrastLayerReady + " " + JSON.stringify(evidence));
    if (!ok) failed = true;
    await page.screenshot({ path: "browser-evidence/queenstown-" + viewport.name + ".png", fullPage: true });
    await page.close();
  }
} finally {
  await browser.close();
}
if (failed) process.exit(1);
