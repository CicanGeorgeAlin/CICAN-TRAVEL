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
    const ok = evidence.length === 3 && evidence.every((item) =>
      item.loaded && item.copyWithinPanel && item.panelWidth > 0 && item.panelHeight > 0
    );
    console.log((ok ? "PASS " : "FAIL ") + viewport.name + " " + JSON.stringify(evidence));
    if (!ok) failed = true;
    await page.screenshot({ path: "browser-evidence/queenstown-" + viewport.name + ".png", fullPage: true });
    await page.close();
  }
} finally {
  await browser.close();
}
if (failed) process.exit(1);
