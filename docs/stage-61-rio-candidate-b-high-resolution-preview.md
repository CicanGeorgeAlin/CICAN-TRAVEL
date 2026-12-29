# Stage 61 — Rio Candidate B high-resolution preview and layout assessment

Date: 29 December 2026

## Source and licence recheck
Reopened the exact Wikimedia Commons file page:
https://commons.wikimedia.org/wiki/File:Rio_skyline_and_Cristo_Redentor_from_Sugarloaf_Mountain,_Brazil.jpg

The page confirms:
- Wilfredo Rodríguez (Wilfredor), own work, dated 3 June 2023.
- Original JPEG: 8,025 × 4,834 px (27.28 MB).
- CC0 1.0 Universal Public Domain Dedication, stated by the copyright holder.
- Commons Featured Picture and Quality image classifications.
- Description/caption identifies Rio de Janeiro, Brazil; categories include Botafogo Bay, Christ the Redeemer, Urca and Rio de Janeiro from Sugarloaf.
- The file page states that copying, modification, distribution and commercial use are permitted without asking permission, to the extent allowed by law.

## Higher-resolution preview
- Opened the 3,840 × 2,313 px Commons thumbnail (link 39 on the file page) successfully in the web image viewer.
- The image shows a wide elevated Rio panorama: Christ the Redeemer on the upper-left ridge, sunset near the centre, city and bay across the middle, boats on the water, and a forested hillside/foreground.
- The wide 1.66:1 source composition is visually rich and clearly communicates Rio. The central sun is bright; the left ridge and lower foreground are darker.
- Attempted to download the exact 3,840 px preview through the container download route; it failed.
- Clicked the original 8,025 px upload link; the original upload host was inaccessible through the web inspection route.
- Therefore the high-resolution preview was visually inspected in the web viewer, but no local file bytes were obtained and no actual crop screenshots could be generated.

## Actual Rio guide layout recheck
- HTML page: `destinations/rio-de-janeiro/index.html`.
- Hero classes: `.directory-hero.destination-hero.rio-hero`.
- Hero content includes eyebrow, two-line H1, descriptive paragraph, destination tags and guide-jump link.
- `assets/css/destinations.css` sets `.directory-hero` to content-driven padding: 105px 10vw 90px on desktop; at max-width 760px it becomes 80px 7vw 65px.
- The hero does not have a fixed aspect ratio or a dedicated image height. Actual background crop depends on viewport width, text wrapping, loaded fonts and the hero's content height.
- Current `.rio-hero` in `assets/css/city-guides.css` remains the old Unsplash image with a dark left-to-right gradient and `center 48%/cover`.

## Crop suitability assessment
- Candidate B's 1.66:1 landscape ratio is suitable in principle for a wide desktop hero, and the full preview retains recognisable city, bay, mountain ridge and foreground context.
- Because the live hero is content-height-driven rather than fixed 16:9, a reliable crop calculation requires an actual browser viewport and rendered hero dimensions. The prior simple 16:9 crop calculation would not accurately describe this layout.
- On narrow mobile screens, `cover` will show a narrower horizontal slice of the source. A centred crop may omit some of the panorama's outer landmarks; the bright central sun and dark left ridge also mean text placement/contrast should be tested at the real text position.
- No desktop or mobile browser screenshot, focal-point test, contrast measurement or image-delivery performance test was completed. Do not treat visual inspection of the full preview as a substitute.

## Decision
Candidate B is now **high-resolution-preview inspected and source/licence verified**, and remains the strongest Rio replacement candidate found so far. It is **not production-approved** because local image retrieval, rendered desktop/mobile crop validation and actual-page image loading remain untested. Existing Rio hero CSS and image URL remain unchanged. No live attribution was added; a photographer/source credit is recommended good practice even though CC0 does not require it.

## Readiness and deployment
Overall website readiness remains **66%**. Stage 61 advances image candidate evidence but closes no launch-readiness gate. GitHub Actions deployment is not confirmed by this stage.

## Sources
- Commons file page and metadata/licence: https://commons.wikimedia.org/wiki/File:Rio_skyline_and_Cristo_Redentor_from_Sugarloaf_Mountain,_Brazil.jpg
- 3,840 px preview: https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Rio_skyline_and_Cristo_Redentor_from_Sugarloaf_Mountain%2C_Brazil.jpg/3840px-Rio_skyline_and_Cristo_Redentor_from_Sugarloaf_Mountain%2C_Brazil.jpg
- CC0 1.0: https://creativecommons.org/publicdomain/zero/1.0/

## Next milestone
Stage 62: investigate whether a browser-based test or another accessible delivery route can render Candidate B in the real Rio guide at desktop and mobile widths; do not change production until both crops and image loading are verified.
