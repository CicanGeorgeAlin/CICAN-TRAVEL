# Stage 49 — Alternative image acquisition and first pixel inspection

**Date:** 29 December 2026  
**Status:** One actual candidate image retrieved; five remain inaccessible.

## Acquisition route tested

Retried both the image link embedded in each Unsplash photo page and the photo page's `Download free` link. The normal image CDN links and five of the six download links continued to return inaccessible-resource errors through the available inspection route.

The Unsplash download link for the Rio de Janeiro candidate did return an actual image. This is the first pixel-level inspection result for this six-image candidate set.

## Rio de Janeiro — first visual finding

- Source page: https://unsplash.com/photos/city-skyline-with-sugarloaf-mountain-in-rio-de-janeiro-OdROJbhgHQk
- Photographer displayed: Jonathan Borba.
- Actual retrieved image: portrait-oriented photograph showing Sugarloaf Mountain prominently above the waterfront city buildings, with water in the foreground.
- The visible subject matches the intended Rio de Janeiro/Sugarloaf Mountain subject described by the source page.
- The portrait composition is a potential issue for a wide desktop hero background: a `background-size: cover` crop could remove substantial parts of the mountain, waterfront or skyline. No production crop preview was available in this stage.
- **Decision: CONDITIONALLY SUITABLE SUBJECT; NOT APPROVED FOR PRODUCTION.** Need actual dimensions and responsive crop testing, and review of depicted third-party elements, before use.

## Remaining candidates

Queenstown (Sam Ferrara), Tokyo (Rachel T), New York City (Branislav Rodman), Mexico City (Sofía Olmedo) and Marrakech (Val Vesa): original photo pages remain accessible, but their actual download/image files still returned inaccessible-resource errors. No pixel-level approval is possible.

## Rights and provenance boundary

The Rio photo page displays the photographer and a statement that the photo is free to use under the Unsplash License. This is page-level licence evidence only; it is not a complete project-specific legal review of depicted third-party elements. No new live attribution or production image URL was added.

## Deployment verification

Stage 48 README commit `96ac6bcb496d1b0c0408be5b4ec45a8819a0d59a` was the latest confirmed Stage 48 Pages trigger at the time of this audit. Its deployment status is checked separately before reporting Stage 49 deployment.

## Overall readiness

Estimated website readiness remains **66%**. One image has passed a basic subject-identity pixel check, but no candidate has passed full visual/crop/rights review and no production asset has changed.

## Next milestone

Stage 50: inspect Rio's original dimensions and responsive hero crop, and continue trying alternative download access for the remaining five candidates. Keep the Rio candidate pending until the wide crop and third-party element review pass.
