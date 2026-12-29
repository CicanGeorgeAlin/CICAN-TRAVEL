# Stage 63 — Alternate Rio panorama acquisition and visual screening

Date: 29 December 2026

## Objective
Try an alternate Commons file and download route, and identify whether a more panoramic CC0 source offers a better basis for responsive preview testing.

## Candidate C — Panoramic view of Rio de Janeiro
Commons file:
https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro.jpg

Source-page evidence:
- Author: Wilfredo Rodríguez (Wilfredor); own work.
- Capture date: 22 June 2024.
- Page lists original JPEG as 13,526 × 5,520 px (40.91 MB).
- Description: panorama of the city with the bay and Sugarloaf, Rio de Janeiro, Brazil.
- Licence: CC0 1.0 Universal Public Domain Dedication, stated by the copyright holder.
- Page offers 960 × 392, 1,280 × 522 and 3,840 × 1,567 px previews.

Visual inspection:
- Opened the 3,840 × 1,567 px preview in the web image viewer.
- Visible composition is a very wide coastal city panorama, with a prominent rocky mountain form, dense urban foreground, bay/shoreline and beach on the right.
- The panorama's 2.45:1 ratio is particularly wide. It may be useful for desktop, but a narrow mobile cover crop will discard substantial horizontal context.
- The source page identifies Sugarloaf as part of the panorama; the preview alone is not sufficient to positively label every visible peak or landmark without further geographic verification.

## Candidate D — Panoramic view at dusk from Sugarloaf Mountain
Commons file:
https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro_at_dusk_from_Sugarloaf_Mountain,_Brazil.jpg

Source-page evidence:
- Author: Wilfredo Rodríguez (Wilfredor); own work.
- Capture date: 22 June 2024.
- Original JPEG: 11,687 × 5,050 px (36.38 MB).
- Description identifies Corcovado and Guanabara Bay; file categories include Guanabara Bay, Sugarloaf Mountain and Rio de Janeiro.
- Licence: CC0 1.0 Universal Public Domain Dedication.
- Page offers 960 × 415, 1,280 × 553 and 3,840 × 1,659 px previews.

Visual inspection:
- Opened the 3,840 × 1,659 px preview in the web image viewer.
- Shows layered mountain silhouettes, city lights/urban fabric, bay and cable lines in the foreground/right.
- Strong dusk atmosphere but much darker lower half; likely requires careful text placement and brightness/contrast assessment. Its wide 2.31:1 ratio also creates substantial mobile crop risk.

## Acquisition route test
- Clicked the Commons page's 3,840 px thumbnail links. Both images displayed successfully in the web image viewer.
- Tried the exact 3,840 px thumbnail URL for Candidate C using the container download route. It failed.
- Tried Wikimedia's Special:Redirect/file route and the direct upload.wikimedia.org original route from the container environment. Both failed because DNS resolution was unavailable in that runtime.
- No local image file was obtained. No responsive crop screenshots or browser tests were produced.
- This is a tooling/network acquisition limitation in this session, not evidence that Wikimedia's images are unavailable to ordinary site visitors.

## Decision
- Candidate C is the stronger next candidate for further crop work because it is a bright, broad coastal-city panorama with explicit page description tying it to the bay and Sugarloaf. Its extreme width is a mobile risk.
- Candidate D is retained as a secondary dusk option; the dark foreground and low-light composition make it less attractive for a text-heavy hero without testing.
- Both source pages state CC0 1.0 and identify Wilfredor as the author. Credit and a source link remain recommended good practice. CC0 is not a blanket clearance of all possible third-party rights.
- Neither candidate is production-approved. Existing Rio hero CSS and image URL remain unchanged.

## Readiness and deployment
Overall website readiness remains **66%**. Stage 63 improves the candidate pool and verifies preview visibility in the research viewer, but does not close actual image delivery or responsive testing. No GitHub Actions deployment is claimed.

## Sources
- Candidate C: https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro.jpg
- Candidate D: https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro_at_dusk_from_Sugarloaf_Mountain,_Brazil.jpg
- CC0 1.0: https://creativecommons.org/publicdomain/zero/1.0/

## Next milestone
Stage 64: test another legitimate acquisition method or use the preview viewer to screen additional candidates; do not make a production change until a file can be delivered reliably and actual desktop/mobile layout tests are available.
