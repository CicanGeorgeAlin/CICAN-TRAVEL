# Stage 103 — Handle Wikimedia rate limiting in external image smoke check

**Date:** 31 December 2026  
**Scope:** Diagnose the latest live validation failure and make the third-party image endpoint check distinguish rate limiting from genuine failure.

## Deployment confirmation

- Stage 102 asset-register commit `79e936e6121699a506397382fc207cda5b3e1bf3` deployed successfully through Pages run `53037400797`.
- The Stage 102 Site validation run `53037383790` failed only at the external Candidate E image endpoint check.

## Root cause

The workflow log shows:

- Candidate E preview on `https://cicantravel.com/previews/queenstown-candidate-e.html`: HTTP 200, expected content found.
- Wikimedia Commons `Special:FilePath` HEAD request: HTTP 429 with an HTML response.
- Homepage, sitemap, verification file, robots.txt and all 16 sitemap pages passed.

HTTP 429 means the external Wikimedia service rate-limited the GitHub Actions runner. It is not evidence that the photograph is missing or that the preview is broken. The same image endpoint returned HTTP 200 with `image/jpeg` in the previous successful validation run `52982453367`.

## Correction

Updated `scripts/validate-site.mjs` so that:

- A successful HTTP response with `image/*` remains a PASS.
- An HTTP 429 is recorded as a non-fatal WARN and explicitly marked inconclusive; it is not misreported as image success.
- Other request errors or non-success statuses continue to fail the endpoint check.

Commit: `1847474d2469da8e7bc250400043765a56516944`.

## Verification boundary

- Code committed; the updated workflow must run before the revised behaviour is confirmed.
- This avoids a false-negative workflow failure caused by transient third-party throttling, while preserving honest reporting of endpoint uncertainty.
- Browser image decoding, responsive crop, text contrast and accessibility remain unverified.
- Candidate E remains NOT APPROVED FOR PRODUCTION. Production Queenstown CSS, HTML and social metadata remain unchanged.
- Overall website readiness remains **67%**.
