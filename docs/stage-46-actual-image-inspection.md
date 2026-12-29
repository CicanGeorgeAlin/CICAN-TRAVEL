# Stage 46 — Actual image and hero-crop inspection

**Date:** 29 December 2026  
**Scope:** Attempt to inspect the six candidate image files, beyond the photo-page text metadata, and assess whether their visual crops can be approved for the website.

## Candidate page and image-file checks

All six original Unsplash photo pages were opened successfully. Each page exposes an image link on the images.unsplash.com host, but opening the actual image-file URL returned an inaccessible-image error in the available inspection route.

| Destination | Creator | Image-file identifier surfaced by photo page | Visual inspection |
|---|---|---|---|
| Queenstown | Sam Ferrara | `photo-1515253798720-22ee8c9e9f97` | Not accessible |
| Tokyo | Rachel T | `photo-1791786647807-4c21369bf898` | Not accessible |
| New York City | Branislav Rodman | `photo-1791725248447-f40ab22c0ef5` | Not accessible |
| Mexico City | Sofía Olmedo | `photo-1772049214534-8d3e8ae7d025` | Not accessible |
| Rio de Janeiro | Jonathan Borba | `photo-1777669212830-624abefb22f7` | Not accessible |
| Marrakech | Val Vesa | `photo-1771278486808-d091d89390d1` | Not accessible |

The page-level descriptions remain the only visual-subject evidence available in this stage. In particular:
- Queenstown's original page text identifies the Remarkables mountain range and the Queenstown location.
- Tokyo's page text identifies Tokyo Tower and a dense urban skyline.
- New York City's page text identifies a black-and-white East River skyline at dusk.
- Mexico City's page text identifies the Metropolitan Cathedral and Zócalo balcony.
- Rio's page title and tags identify a city skyline and Sugarloaf Mountain.
- Marrakech's page description identifies the Koutoubia minaret and architectural details.

## Inspection attempts and limits

- Opened all six original Unsplash photo pages and followed each page's image link.
- The web inspection route returned inaccessible-image errors for all six direct image files.
- Attempted a direct file download of the Queenstown image from the container route; it was rejected because the image URL was not accepted as a viewed/downloadable resource by that route.
- No local image files were obtained. No pixel-level inspection, image dimensions, file metadata, responsive crop simulation, browser rendering, contrast test or mobile viewport test was possible.
- Search-result text and Unsplash photo-page descriptions are not a substitute for inspecting the actual photograph.

## Stage 46 decision

**No candidate can be fully visually approved in this environment.** The source pages remain verified as location/subject metadata, but the actual image composition, crop, resolution and depicted third-party elements remain unknown.

No production CSS URL was changed. No candidate is marked visually approved. No new credit was added to the live website. Keep all six candidates in the pending-review state.

## Next practical route

Use an image-capable browser or manually download the six original files from their Unsplash photo pages, then inspect:
1. Full image composition and focal point.
2. Wide desktop hero crop and narrow mobile crop.
3. Resolution and sharpness at intended display sizes.
4. Text contrast with the existing dark overlay.
5. Recognisable people, logos, artwork or other third-party rights concerns.

Record the actual file dimensions and inspection decision in the asset register before changing production CSS.

## Deployment and readiness

Stage 45 report, image register and README updates were committed. The current Stage 46 report is the only file added in this stage; no production site source has changed.

**Estimated overall website readiness remains 66%.** The visual-inspection blocker remains unresolved, so no asset was approved or replaced. This is a project-readiness estimate, not a measured score or production-readiness claim.
