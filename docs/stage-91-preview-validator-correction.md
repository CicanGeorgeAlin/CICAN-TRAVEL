# Stage 91 — Preview workflow failure and validator correction

**Date:** 31 December 2026  
**Status:** SOURCE FIX COMMITTED; NEW VALIDATION RUN NOT YET CONFIRMED

## What happened

- The isolated preview page was committed at `previews/queenstown-candidate-d.html`.
- Its source was successfully re-fetched from GitHub. It uses the intended Wikimedia upload URL and contains desktop, tablet and mobile test panels.
- The validation workflow for preview commit `0b31f9668cec16f8935006cd9c8f8eeb294ac833` completed with failure (run 52971928953). The live preview URL could not be opened by the available page-inspection service, so public delivery and browser image loading remain unverified.
- Inspection of `scripts/validate-site.mjs` revealed that the production HTML inventory counts every `.html` file and expects exactly 16. The new isolated preview introduced an additional HTML file outside the 16 production pages. This was an unintended interaction between the preview and the production inventory check.

## Correction

- Updated the production validator's HTML inventory filter to exclude files under `previews/`. Preview pages are not production sitemap pages and should not be counted among the 16 canonical production pages.
- Re-fetched `scripts/validate-site.mjs` and verified that the exclusion is present.
- The fix is committed as `62e79dbf4ee6c840fc552040b76b6748532fb365`.
- The new commit has not yet been validated by a completed Actions run. Do not claim the validator now passes until that run completes successfully.

## Preview and production status

- The preview remains a non-production test aid. Its source file is present in GitHub; its public Pages delivery, image request and responsive rendering remain unverified.
- No production Queenstown CSS, page metadata, image URL, credit or accessibility content changed.
- Candidate D remains preferred but **NOT APPROVED FOR PRODUCTION**.
- Overall website readiness remains **67%**. The validator correction restores the intended distinction between preview artefacts and the 16 production pages; it does not close visual QA.
