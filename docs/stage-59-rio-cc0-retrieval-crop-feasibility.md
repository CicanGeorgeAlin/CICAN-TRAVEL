# Stage 59 — Rio CC0 original retrieval and crop feasibility test

Date: 29 December 2026

## Objective
Retrieve the preferred Wilfredor CC0 photograph and test whether it can be previewed against the real Rio guide's desktop and mobile hero treatment.

## Source re-verification
Reopened the exact Commons file page:
https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain,_Rio_de_Janeiro,_Brazil.jpg

Verified on the source page:
- Author: Wilfredo Rodríguez (Wilfredor); own work; capture date 3 June 2023.
- Original JPEG: 7,482 × 4,629 px; 23.53 MB.
- The file page explicitly records CC0 1.0 Universal Public Domain Dedication and states that copying, modification, distribution and commercial use are permitted without asking permission, to the extent allowed by law.
- Commons marks the image as a Quality image.
- The file page exposes preview sizes 960 × 594, 1,280 × 792 and 3,840 × 2,376 px.

## Retrieval result
- Followed the original-file link. The web inspection route returned an inaccessible-image result.
- Tried downloading the exact original upload URL using the available container download route. It failed.
- Tried the 3,840 px Commons thumbnail URL through the same route. It also failed.
- No local original or thumbnail file was obtained. Therefore no pixel-accurate crop images, image metadata inspection from the actual bytes, or browser screenshots could be generated in this stage.

## Actual guide layout recheck
- Page: `destinations/rio-de-janeiro/index.html`.
- Hero classes: `.directory-hero.destination-hero.rio-hero`.
- Shared hero CSS: `assets/css/city-guides.css`; current Rio image remains the existing Unsplash background with a dark left-to-right gradient and `center 48%/cover`.
- Shared `assets/css/destinations.css` defines a content-driven hero with large vertical padding; the responsive rule at max-width 760 px reduces the padding. It does not impose a fixed 16:9 frame.
- Shared `assets/css/dublin-guide.css` also provides mobile guide navigation and content styles; it does not define a separate Rio image crop.

## Crop feasibility — mathematical illustration, not a rendered test
The source aspect ratio is approximately 1.616:1.
- In a hypothetical 16:9 frame (1.778:1), `cover` would scale to frame width and crop roughly 9% of source height in total (about 4.5% from top and bottom if centered).
- In a hypothetical 4:5 portrait frame (0.8:1), `cover` would scale to frame height and show only about 49.5% of the source width, centred if using a centred focal position.
- These ratios illustrate why the candidate should be viable in a wide desktop hero but may lose significant side context on narrow mobile screens. They are not measurements of the current guide's rendered hero, because the actual content-driven hero height depends on text wrapping, font rendering and viewport dimensions.

## Decision
- **Licence/source:** page-level provenance and CC0 1.0 statement reverified.
- **Composition:** prior Stage 58 visual inspection of the 1,280 × 792 preview remains valid; Stage 59 did not obtain the file bytes for local inspection.
- **Desktop:** plausible from source ratio and composition, but not browser-tested.
- **Mobile:** significant horizontal crop risk; exact focal point not tested.
- **Production:** NOT APPROVED. Existing Rio hero CSS and image URL remain unchanged. No attribution requirement is imposed by CC0, but a photographer credit is recommended good practice if later adopted.

## Readiness and deployment
Overall website readiness remains **66%**. Stage 59 confirms the source page and records a failed original/thumbnail retrieval attempt. It does not close the responsive rendering or broader launch-readiness gates. No GitHub Pages deployment success is claimed.

## Sources
- Wikimedia Commons file page: https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain,_Rio_de_Janeiro,_Brazil.jpg
- CC0 1.0 deed: https://creativecommons.org/publicdomain/zero/1.0/

## Next milestone
Stage 60: continue testing accessible preview routes or alternative CC0/public-domain landscape candidates; only make a production change after an actual desktop/mobile preview and asset delivery test.
