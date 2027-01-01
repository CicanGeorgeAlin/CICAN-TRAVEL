import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const destinations = [
  ["Tokyo","tokyo"],["New York City","new-york-city"],["Mexico City","mexico-city"],["Dublin","dublin"],
  ["Sydney","sydney"],["Rio de Janeiro","rio-de-janeiro"],["Cape Town","cape-town"],
  ["Marrakech","marrakech"],["Bangkok","bangkok"],["Paris","paris"],["Rome","rome"]
];
const base = "https://cicantravel.com/destinations/";
await mkdir("browser-evidence", { recursive: true });
const browser = await chromium.launch({ headless: true });
let failed = false;
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  for (const [name, slug] of destinations) {
    const response = await page.goto(base + slug + "/", { waitUntil: "networkidle", timeout: 60000 });
    if (!response?.ok()) {
      console.log("FAIL " + name + " HTTP " + (response?.status() ?? "no response"));
      failed = true; continue;
    }
    const result = await page.evaluate(async () => {
      const hero = document.querySelector(".destination-hero");
      if (!hero) return { error: "destination hero not found" };
      const bg = getComputedStyle(hero).backgroundImage;
      const urls = [...bg.matchAll(/url\(["']?(.*?)["']?\)/g)].map(x => x[1]);
      const images = await Promise.all(urls.map(async (src) => {
        const image = new Image(); image.src = src;
        try { await image.decode(); } catch {}
        return {src,loaded:image.complete && image.naturalWidth>0,width:image.naturalWidth,height:image.naturalHeight};
      }));
      return { title: document.title, heroClass: hero.className, heroWidth:Math.round(hero.getBoundingClientRect().width),heroHeight:Math.round(hero.getBoundingClientRect().height),heroType: images.length ? "photographic" : "gradient-or-solid",images };
    });
    const ok = !result.error && result.heroWidth > 0 && result.heroHeight > 0 && result.images.every(x=>x.loaded);
    console.log((ok?"PASS ":"FAIL ")+name+" "+JSON.stringify(result));
    if (!ok) failed = true;
    await page.screenshot({path:"browser-evidence/destination-"+slug+".png",fullPage:false});
  }
  await page.close();
} finally { await browser.close(); }
if (failed) process.exit(1);
