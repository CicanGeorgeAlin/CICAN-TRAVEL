# Stage 101 — Diagnose and correct Candidate E live-validation failure

**Date:** 31 December 2026  
**Scope:** Investigate the failed Stage 100 live-site validation, correct the test defect and clean up the isolated preview source references. Production destination files remain unchanged.

## Root cause found in the workflow log

Run `52978972966` failed only at `Live Queenstown Candidate E preview`. The log shows:

- Source checks passed, including all 170 local HTML references.
- Homepage, sitemap, Google verification and robots.txt live checks passed.
- The preview URL returned HTTP 200, but the content assertion failed.
- The Commons image endpoint check passed: HTTP 200 and `image/jpeg` after redirect.
- All 16 sitemap pages returned valid HTML.

The preview assertion's image-count regular expression was over-escaped in JavaScript source (`/<img\\b/g`), so it looked for a literal backslash sequence instead of an HTML tag boundary. This made the three-image assertion fail even when the HTML contained three `<img>` elements.

## Corrections committed

1. Corrected the validator expression to `/<img\\b/g` as JavaScript source text (a real word-boundary expression), preserving the requirement for exactly three image elements.
2. Standardised all three preview image panels on the verified Wikimedia Commons Special:FilePath redirect instead of mixing redirect and a guessed direct-upload URL.
3. Corrected the preview's visible photographer credit to Vishal Makwana, matching the Candidate E source record used in Stage 96.

Commits:
- Preview correction: `5c468998412ebd358c7bf529a8195b0f3c67d1e2`.
- Validator correction: `951b575b06de2b8380abfea69eeaa823c4a77676`.

## Verification status

- Root cause is confirmed from the Actions log and source regex.
- The image endpoint had already returned HTTP 200 with image/jpeg in the failed run.
- The corrected source files were committed. The new validation workflow must run before claiming the regression is fixed.
- Actual browser rendering, responsive visual composition, contrast and accessibility remain unverified.
- Candidate E remains NOT APPROVED FOR PRODUCTION. No production Queenstown page/CSS/social metadata changed.
- Overall website readiness remains **67%**.
