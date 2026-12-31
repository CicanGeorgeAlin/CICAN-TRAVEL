# Stage 100 — Automated live preview and image-endpoint smoke checks

**Date:** 31 December 2026  
**Scope:** Extend the existing live-site validator to check the deployed non-production Queenstown preview and the external image endpoint. This is HTTP/source smoke testing, not visual browser QA.

## Validator change

Updated `scripts/validate-site.mjs` to add:

1. A live HTTP check for the Candidate E preview URL, validating that the returned HTML contains the expected candidate filename, Commons Special:FilePath source and three image elements.
2. A separate HEAD request to the Commons Special:FilePath endpoint, following redirects and requiring a successful response with an `image/*` content type.

The checks run only in the existing live-site validation path (push workflow), preserving pull-request source-only behaviour. The image check does not download the full image body and does not establish that the image renders correctly in a browser.

## Verification boundary

- Code change committed as `d3716d41b5b1d38822425cda85c4cb65f860b838`.
- GitHub Actions must execute the updated validator before these checks can be called passed.
- The preview deployment from Stage 99 was confirmed successful, but this stage's new preview/image endpoint checks are pending their own run.
- No real browser screenshot, crop judgement, contrast measurement, keyboard/screen-reader test or production approval is claimed.
- Candidate E remains **NOT APPROVED FOR PRODUCTION**. Production Queenstown CSS, destination HTML and social metadata remain unchanged.
- Overall website readiness remains **67%**.
