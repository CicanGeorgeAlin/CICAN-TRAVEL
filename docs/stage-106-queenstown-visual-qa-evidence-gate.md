# Stage 106 — Deployed preview access and visual QA evidence gate

**Date:** 1 January 2027  
**Scope:** Confirm the latest documentation deployment, attempt direct access to the live Candidate E preview, and formalise the evidence needed to close visual QA. No production files changed.

## Deployment confirmation

- Stage 105 asset-register commit `9d44b1a48b31d7a96f785452c00d2c757cdd563a` deployed successfully through GitHub Pages run `53105143463`.
- The deployment workflow completed with conclusion `success`.
- Existing preview route: https://cicantravel.com/previews/queenstown-candidate-e.html

## Direct access attempt

- Attempted to open the deployed preview through the available page-inspection service.
- The service returned an inaccessible-page error before providing page content or a rendered image.
- This is an inspection-service limitation. It does not establish that the public preview is broken or that it works.
- No screenshot, decoded image, pixel-level contrast result or browser viewport measurement was available.

## Visual QA evidence gate

To close the outstanding visual review, obtain real browser evidence for the deployed route at these representative CSS viewport widths:

- Desktop: 1440 × 900.
- Tablet: 768 × 1024.
- Mobile: 390 × 844.

For each viewport, capture the whole hero panel and record:

1. Whether the image status reads `Image loaded` and reports a non-zero natural width.
2. Whether Queenstown's built-up area, Lake Wakatipu and mountain context remain recognisable.
3. Whether the `object-position` crop keeps the intended focal area visible.
4. Whether headline, supporting text and CTA remain legible over the actual image; measure contrast for text that is not large/bold using WCAG 2.2 AA 4.5:1 and large text 3:1.
5. Whether text overlaps important subject details or the image-status indicator.
6. Whether the source credit and licence remain available and readable.

Also run keyboard-only navigation and a screen-reader spot check of the image status announcements. The current preview's three panels are illustrative test layouts, not exact reproductions of the production hero's content-driven height.

## Stage decision

- Stage 105 documentation deployment: **PASS**.
- Direct page inspection via available tool: **BLOCKED / NOT ACCESSIBLE**.
- Browser visual QA: **NOT PERFORMED**.
- Image rendering, responsive crop, contrast and assistive-technology behaviour: **NOT VERIFIED**.
- Candidate E: **NOT APPROVED FOR PRODUCTION**.
- Production Queenstown page, CSS and social metadata: unchanged.
- Overall website readiness remains **67%**.
