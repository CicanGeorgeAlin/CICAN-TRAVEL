# Queenstown hero — production change and acceptance checklist

**Status:** PRE-PRODUCTION CHECKLIST — NOT AN APPROVAL TO SHIP  
**Scope:** `destinations/queenstown/index.html`, `assets/css/city-guides.css`, and the image asset/provenance record.

## 1. Candidate identity and source record

- [ ] Use only the reviewed Candidate D source: [Queenstown and Lake Wakatipu.JPG](https://commons.wikimedia.org/wiki/File:Queenstown_and_Lake_Wakatipu.JPG).
- [ ] Confirm the current Commons file page still identifies Floreana (M. Falk) as photographer and records the author's public-domain dedication.
- [ ] Preserve the source-page URL, creator name, original filename, source dimensions (4,000 × 3,000; 4:3), retrieval date, and any local derivative filename in the asset register.
- [ ] If the source file changes, recheck the file history and licence/dedication before use. Do not rely only on a remembered direct-upload URL.
- [ ] Prefer a visible source credit with a link to the Commons file page as provenance practice, even though the recorded dedication is public domain. Do not imply that credit is a legal requirement if it is not.

## 2. Acquire and prepare the actual asset

- [ ] Obtain the original file through an approved, reproducible download path and verify it opens locally.
- [ ] Record the downloaded file's byte size, pixel dimensions, file format, and a cryptographic checksum.
- [ ] Create optimised web derivatives (for example WebP/AVIF where supported) without overwriting the preserved original.
- [ ] Inspect the derivative pixels, not just the source-page thumbnail. Check sharpness, compression artefacts, colour, and whether any unexpected watermark or overlay is present.
- [ ] Do not add a derivative to production until the source and derivative can be independently identified in the asset register.

## 3. Responsive crop and focal-point review

- [ ] Render the actual Queenstown page at a wide desktop viewport (minimum 1440 × 900) and a narrow mobile viewport (approximately 390 × 844).
- [ ] Capture screenshots of the page, including the full hero text and image, at both viewport sizes.
- [ ] For desktop, start with the source's full width and a 16:9-equivalent cover crop; verify that the town, lake, central peninsula and mountain backdrop remain legible.
- [ ] For mobile, do not assume centred `cover` is acceptable. Test a deliberate focal position and, if necessary, a separately art-directed mobile crop.
- [ ] Confirm the heading, description, buttons and credit do not obscure the most important parts of the scene.
- [ ] Check intermediate widths and text wrapping; the existing hero is content-height-driven, so the real crop may differ from a nominal 16:9 or 4:5 calculation.

## 4. Text contrast and accessibility

- [ ] Sample the actual rendered background behind every text region at both viewports.
- [ ] Calculate WCAG contrast ratios for normal text and large text against the rendered image/overlay. Do not approve based on the gradient's CSS alpha values alone.
- [ ] If contrast is insufficient, adjust the overlay or add a local text backing; then repeat the measurements.
- [ ] Confirm the hero remains understandable with images disabled or slow to load.
- [ ] Provide meaningful accessible text only if the image is exposed as content. If it remains a CSS background, ensure the destination meaning is already conveyed by the heading and nearby text; do not add a redundant hidden image solely to force alt text.
- [ ] Verify keyboard focus visibility and screen-reader reading order for the credit and hero links.

## 5. Production implementation — change together

Only after all checks above pass:

- [ ] Replace the Queenstown image URL in the `.queenstown-hero` CSS rule.
- [ ] Set and verify separate desktop/mobile focal positioning or art-directed sources where needed.
- [ ] Update `og:image` and `twitter:image` in `destinations/queenstown/index.html` to the exact approved derivative or source URL. Keep social metadata consistent with the production hero.
- [ ] Add the agreed visible credit and licence/source link in an accessible location on the page, if adopted.
- [ ] Update the image asset register with exact production URL, derivative details, creator, source, rights basis, changes made, credit text, and review evidence.
- [ ] Do not change unrelated destination hero rules or shared layout as part of this task.

## 6. Verification and rollback

- [ ] Run the repository's site validator and confirm it passes.
- [ ] Confirm the GitHub Actions validation/deployment run for the exact commit completes successfully.
- [ ] Open the deployed Queenstown page in a real browser and verify the image request, desktop/mobile rendering, metadata and credit.
- [ ] Test the page with cache disabled or a cache-busting method so the new asset is actually being served.
- [ ] Check the deployed Open Graph/Twitter tags in the page source; social-platform preview refresh may require separate cache refresh.
- [ ] Keep the previous image URL and CSS rule in the commit history. If the new asset fails delivery, crop, contrast or mobile review, revert the Queenstown CSS and metadata together.
- [ ] Record the actual test date, browser/device, viewport, screenshots, results and any unresolved limitations. Never mark a checkbox complete without evidence.

## Current decision

Candidate D is the leading source candidate and its source pixels have been inspected. The actual production page crop, local derivative, live browser delivery, text contrast and accessible credit presentation have not been verified. **Do not ship the image change yet.** The current Queenstown production CSS and social metadata must remain unchanged until the acceptance checks are completed.
