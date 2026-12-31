# Stage 93 — Queenstown preview image loading and crop visibility

**Date:** 31 December 2026  
**Commit:** `98c7630b877f07549014224a1c227e77f2096630`

## Change

- Reworked the non-production Queenstown Candidate D preview to use a real semantic `<img>` element in each viewport panel rather than CSS background images.
- Added descriptive alternative text naming Queenstown and Lake Wakatipu and the source photographer.
- Kept the three illustrative crop positions distinct: desktop 48%, tablet 45%, and mobile 38%.
- Added browser-side load/error indicators that display the image's natural width on successful load or a visible failure state.
- Preserved the existing non-production warning and Wikimedia Commons provenance link.

## Verification

- Re-fetched the preview from the repository after commit and confirmed the semantic image source, load/error handlers, and distinct crop positions are present.
- The previous Stage 92 Pages deployment completed successfully: run 52972957638, commit `6ade7c96d19557e2439340d735a67bc5f8e29d6f`.
- Validation and Pages workflows for this Stage 93 commit were queued at the time of this record. Their completion must be checked separately.
- No browser screenshot, image-load result, or actual mobile/desktop crop has yet been independently observed. The preview still requires a real browser review.
- No production Queenstown CSS, metadata, or hero asset was changed. Candidate D remains **NOT APPROVED FOR PRODUCTION**.

## Readiness

Overall website readiness remains **67%**. This preview improvement makes manual verification clearer but does not close the image approval or wider site QA gates.

## Next milestone

Confirm the Stage 93 validation and Pages deployment results, then inspect the preview in a real browser and record image-load and crop outcomes before considering any production asset change.
