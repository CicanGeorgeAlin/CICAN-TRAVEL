# Stage 107 — Responsive preview and image-status regression assertions

**Date:** 1 January 2027  
**Scope:** Extend automated live-preview source assertions so a future structural regression in the non-production Queenstown Candidate E preview is detected. No production destination page, hero CSS or social metadata changed.

## Work completed

- Extended `scripts/validate-site.mjs` to require the preview's responsive viewport meta declaration.
- Added explicit presence checks for the desktop, tablet and mobile test panels.
- Added source checks for both image load and error listeners and the non-zero `naturalWidth` success condition.
- Retained checks for the three image elements, descriptive alt text, three polite live-status indicators, photographer attribution and CC BY 2.0 licence link.
- Validator commit: `fc1329e1701fe16fd79a48299f13599769e36ac1`.

## Verification boundary

These are automated HTML/source assertions. They do not prove that the image decodes in a real browser, that the crop is visually suitable, that contrast meets WCAG, or that screen readers announce the status correctly. Those checks still require real-browser evidence at 1440×900, 768×1024 and 390×844.

## Stage decision

- Validator source change committed: **PASS**.
- New live Site validation workflow: **PENDING** at the time of this record.
- Browser rendering, responsive crop, pixel contrast and assistive-technology checks: **NOT VERIFIED**.
- Candidate E: **NOT APPROVED FOR PRODUCTION**.
- Production Queenstown page, CSS and social metadata: unchanged.
- Overall website readiness remains **67%**.
