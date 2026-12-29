# Stage 62 — Rio Candidate B delivery and responsive-preview route test

Date: 29 December 2026

## Objective
Try an alternate Commons thumbnail route and establish whether the actual public Rio guide can be opened for desktop/mobile rendering checks.

## Source and image route
Reopened the exact Commons file page:
https://commons.wikimedia.org/wiki/File:Rio_skyline_and_Cristo_Redentor_from_Sugarloaf_Mountain,_Brazil.jpg

Verified the page currently exposes:
- 960 × 578 px preview.
- 1,280 × 771 px preview.
- 3,840 × 2,313 px preview.
- Original JPEG 8,025 × 4,834 px, 27.28 MB.
- Wilfredo Rodríguez (Wilfredor), own work, 3 June 2023.
- CC0 1.0, explicitly stated by the copyright holder.
- Commons Featured Picture and Quality image classifications.

Successfully opened the 3,840 px preview and 1,280 px preview in the web image viewer. Both show the same wide Rio panorama: mountain ridge and Christ the Redeemer on the left, sunset near centre, city and bay, boats and forested foreground.

Tried to open the direct thumbnail URLs and tried downloading both the 3,840 px and 1,280 px files after opening them in the viewer. The direct web-open route returned inaccessible-image errors and the container download route failed. No local image file was obtained.

## Actual production site access
Attempted to open:
https://cicangeorgealin.github.io/CICAN-TRAVEL/destinations/rio-de-janeiro/

The available web inspection route returned an inaccessible-page error. This does not establish that the GitHub Pages site is offline; it means this inspection route could not render it.

## What the real CSS tells us
Re-fetched the current repository files:
- `destinations/rio-de-janeiro/index.html`
- `assets/css/destinations.css`
- `assets/css/city-guides.css`
- `assets/css/styles.css`

Verified:
- Rio hero is `.directory-hero.destination-hero.rio-hero`.
- Its content is eyebrow, two-line H1, description, tags and guide-jump link.
- Desktop hero padding is 105px 10vw 90px.
- At max-width 760px the hero padding becomes 80px 7vw 65px.
- Hero height is content-driven; no fixed aspect ratio or image height is defined.
- Existing image background remains the Unsplash image with a dark left-to-right gradient and `center 48%/cover`.

## Responsive assessment — source-level only
- The 1.66:1 source image offers a broad horizontal view and is visually appealing as a desktop background.
- A centred mobile cover crop will necessarily exclude large parts of the panorama. Because the subject extends across the width, the mobile result may lose either the left ridge/Christ the Redeemer or the right bay/city context.
- The bright sun near the horizontal centre could compete with foreground text if text occupies that area. The existing gradient darkens the left side but does not prove sufficient contrast at every viewport.
- Since the page itself could not be rendered and the image bytes could not be downloaded, no pixel-accurate crop, viewport screenshot, contrast measurement, or image-loading/performance test was performed.

## Decision
Candidate B remains the preferred documented research candidate but is **not production-approved**. The Commons preview viewer proves the source preview is viewable through the research interface, not that the image can be reliably delivered to site visitors from a production CSS URL. No production CSS, image URL or attribution changed.

Overall website readiness remains **66%**. Stage 62 closes no launch-readiness gate.

## Sources
- Commons file page, dimensions, author, CC0 and preview links: https://commons.wikimedia.org/wiki/File:Rio_skyline_and_Cristo_Redentor_from_Sugarloaf_Mountain,_Brazil.jpg
- Public Rio guide: https://cicangeorgealin.github.io/CICAN-TRAVEL/destinations/rio-de-janeiro/
- Current production repository: https://github.com/CicanGeorgeAlin/CICAN-TRAVEL

## Next milestone
Stage 63: test an alternative means of producing a reproducible local/browser mockup using a verified image file, or research another image source with a genuinely downloadable file. Do not change production without real desktop/mobile preview and delivery verification.
