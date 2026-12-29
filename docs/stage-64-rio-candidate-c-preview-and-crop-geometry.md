# Stage 64 — Rio Candidate C direct preview inspection and crop geometry

Date: 29 December 2026

## Objective
Use the Commons page's linked thumbnail previews as a direct visual-inspection route, verify the displayed composition, and quantify likely cover-crop losses.

## Candidate C source-page recheck
File page:
https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro.jpg

The page states:
- Caption: “Panoramic view of Rio de Janeiro”.
- Description: panorama of the city with the bay and Sugarloaf, Rio de Janeiro, Brazil.
- Author: Wilfredo Rodríguez (Wilfredor), own work.
- Capture date: 22 June 2024.
- Current file-history entry: 13,526 × 5,520 px, 40.91 MB.
- CC0 1.0 Universal Public Domain Dedication, stated by the copyright holder.
- Page provides 960 × 392, 1,280 × 522 and 3,840 × 1,567 px previews.

Metadata caution: the page's EXIF metadata section separately displays 14,213 × 6,130 px, which conflicts with the current file-history entry. Treat the current file-history dimensions as the listed current upload dimensions, but verify the downloaded file's actual pixel dimensions before production use.

## Direct preview inspection
- Followed the page's 960 px and 1,280 px thumbnail links successfully.
- Both previews rendered as actual image results in the inspection interface.
- Visual confirmation: very wide, bright coastal city panorama; dense urban buildings fill the foreground, a prominent rocky mountain form rises near the centre, water/bay appears to the left and blue sea/beach to the right, with distant mountain ridges behind.
- The image reads as a dense Rio urban/coastal panorama, not the sunset scene described for Candidate D. The source page's caption/description is the evidence for its Rio/bay/Sugarloaf identification.
- Clicked the original upload link; upload.wikimedia.org remained inaccessible.
- Tried downloading the exact 1,280 px thumbnail through the container download route; it failed. No local image bytes obtained.

## Cover-crop geometry
Using the page's current file-history ratio 13,526 ÷ 5,520 ≈ 2.45:1:
- Hypothetical 16:9 cover frame: visible source width ≈ 72.6%; roughly 27.4% of total source width is cropped (about 13.7% each side if centred).
- Hypothetical 4:5 portrait cover frame: visible source width ≈ 32.7%; roughly 67.3% of total source width is cropped (about 33.7% each side if centred).
These are mathematical illustrations only. The real Rio guide hero is content-driven and its rendered height depends on viewport, font metrics and text wrapping; therefore these ratios are not live CSS crop measurements.

## Candidate assessment
- The preview is crisp and the broad city/bay setting is clearly visible at 1,280 px.
- Its extreme width is a substantial mobile crop risk. A centred narrow crop would show only a limited section of the skyline/coast.
- Desktop use is plausible if the chosen focal area preserves the main mountain, city and bay, but no browser render or mobile focal-point experiment was completed.
- The source page's own-work and CC0 1.0 statements are documented. Credit and source link remain recommended good practice. CC0 is not a blanket clearance of all possible third-party rights.

## Decision
Candidate C is now directly preview-inspected at 960 px and 1,280 px and remains a research candidate only. No local file was obtained; no actual responsive screenshot, browser test, contrast test or image-delivery test was completed. It is **not production-approved**. Existing Rio hero CSS and image URL remain unchanged.

Overall website readiness remains **66%**. Stage 64 strengthens source and visual evidence but does not close the launch-readiness or responsive testing gates. GitHub Actions deployment is not confirmed.

## Sources
- Commons file page, file-history dimensions, author, description, CC0 and thumbnail links: https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro.jpg
- 960 px preview: https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Panoramic_view_of_Rio_de_Janeiro.jpg/960px-Panoramic_view_of_Rio_de_Janeiro.jpg
- 1,280 px preview: https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Panoramic_view_of_Rio_de_Janeiro.jpg/1280px-Panoramic_view_of_Rio_de_Janeiro.jpg

## Next milestone
Stage 65: continue with a reproducible browser-preview approach or investigate a less panoramic CC0 Rio image with more mobile-friendly framing. Do not change production without an actual local asset and desktop/mobile rendering test.
