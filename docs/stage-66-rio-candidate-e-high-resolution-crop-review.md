# Stage 66 — Rio Candidate E high-resolution preview and responsive crop assessment

Date: 30 December 2026

## Objective
Reopen Candidate E's source page, inspect the largest available preview and assess whether its more compact composition is a better fit for the live Rio guide.

## Source and licence re-verification
Commons page:
https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain_above_the_waterfront,_Rio_de_Janeiro,_Brazil.jpg

Verified on the current page:
- Title: Sugarloaf Mountain above the waterfront, Rio de Janeiro, Brazil.
- Author: Wilfredo Rodríguez (Wilfredor); source states own work.
- Capture date: 11 September 2023.
- Original JPEG: 8,088 × 5,392 px; 25.63 MB.
- The page states CC0 1.0 Universal Public Domain Dedication, attributed to the copyright holder.
- Page offers 960 × 640, 1,280 × 853 and 3,840 × 2,560 px previews.
- File metadata and structured data repeat 8,088 × 5,392 px and identify Praia Vermelha as location of creation. This resolves the prior Stage 65 dimensions as 3:2; no conflicting dimensions were found on the current page.

## High-resolution visual inspection
- Followed the 3,840 × 2,560 px thumbnail link and opened it successfully in the image viewer.
- Also opened the 1,280 × 853 px preview.
- Both previews show the same composition: Sugarloaf Mountain occupies most of the central/upper frame; the cable station and cables are visible near the summit; forested slopes form the lower midground; waterfront buildings and the shoreline run along the lower edge; bay water fills the foreground.
- The 3,840 px preview is visibly detailed and compositionally clear. The central mountain remains the dominant subject at both sizes.
- The sky is bright and relatively open. The left-to-right dark overlay currently used on the guide could help text contrast on the left, but contrast has not been measured on the actual rendered page.

## Retrieval result
- Attempted to download the exact 1,280 px thumbnail via the container download route. It failed.
- No local image file was obtained. The original 25.63 MB file was not downloaded.
- The 3,840 px image is therefore visually inspected through the web image viewer, not a local browser asset.

## Responsive crop assessment
The source ratio is exactly 3:2 (1.5:1).
- Hypothetical 16:9 cover frame: width fills the frame and approximately 15.6% of source height is cropped in total (about 7.8% top and bottom if centred).
- Hypothetical 4:5 portrait cover frame: height fills the frame and approximately 40% of source width is cropped in total (about 20% each side if centred).
- Because Sugarloaf occupies the central frame, a centred mobile crop should retain the primary mountain. It will reduce or remove some waterfront buildings and bay context at the edges. This is a more manageable mobile risk than the extremely wide panorama candidates.
- These are cover-geometry calculations, not rendered screenshots. The real hero is content-driven and its height depends on viewport, font metrics and text wrapping.

## Actual guide CSS recheck
Current repository files were re-fetched:
- Page: `destinations/rio-de-janeiro/index.html`.
- Hero: `.directory-hero.destination-hero.rio-hero`.
- Desktop padding: `105px 10vw 90px`.
- Mobile at max-width 760px: `80px 7vw 65px`.
- Current background still uses the old Unsplash image, a dark left-to-right gradient and `center 48%/cover`.
- No fixed hero aspect ratio or image height is defined.
- The live public page could not be reliably rendered in the prior stage; this stage did not produce browser screenshots.

## Decision
Candidate E is the strongest Rio hero candidate found so far:
- Original source page and CC0 1.0 statement verified.
- 3,840 px preview visually inspected.
- 3:2 composition gives more flexible desktop/mobile crop behaviour than the 2.45:1 panorama candidates.
- Centred mobile crop should retain the main mountain, though it will lose some side context.

**Status: RESEARCH-APPROVED FOR A CONTROLLED IMPLEMENTATION PREVIEW ONLY; NOT APPROVED FOR PRODUCTION.** Actual local asset retrieval, image loading from a production-compatible URL, rendered desktop/mobile screenshots and text contrast remain untested. No production CSS or image URL changed. Photographer/source credit is recommended good practice even though CC0 does not require attribution.

## Readiness and deployment
Overall website readiness remains **66%**. Stage 66 improves evidence and narrows the candidate choice but does not close launch-readiness gates. GitHub Actions deployment is not confirmed.

## Sources
- Commons file page, dimensions, author, CC0 and thumbnail links: https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain_above_the_waterfront,_Rio_de_Janeiro,_Brazil.jpg
- 3,840 px preview: https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Sugarloaf_Mountain_above_the_waterfront%2C_Rio_de_Janeiro%2C_Brazil.jpg/3840px-Sugarloaf_Mountain_above_the_waterfront%2C_Rio_de_Janeiro%2C_Brazil.jpg
- 1,280 px preview: https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/Sugarloaf_Mountain_above_the_waterfront%2C_Rio_de_Janeiro%2C_Brazil.jpg/1280px-Sugarloaf_Mountain_above_the_waterfront%2C_Rio_de_Janeiro%2C_Brazil.jpg

## Next milestone
Stage 67: investigate a reproducible browser-preview method that can use the inspected Commons thumbnail directly, or another verified file-delivery route; build a non-production desktop/mobile mockup and test text placement, crop and loading before proposing any production change.
