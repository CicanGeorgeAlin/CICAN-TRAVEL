# Stage 94 — Destination hero background coverage inventory

**Date:** 31 December 2026

## Scope

Compared the hero class on each of the 12 destination guide HTML pages with the production CSS files loaded by those pages. This is a source-level inventory, not a visual or image-rights approval.

## Results

| Destination | Hero class | Production background treatment | Finding |
|---|---|---|---|
| Dublin | `.dublin-hero` | Unsplash image URL in `assets/css/dublin-guide.css` | Photo background rule exists |
| Paris | `.paris-hero` | Radial/linear CSS gradients in `assets/css/city-guides.css` | No destination photograph |
| Rome | `.rome-hero` | Radial/linear CSS gradients in `assets/css/city-guides.css` | No destination photograph |
| Tokyo | `.tokyo-hero` | Unsplash image URL in `assets/css/city-guides.css` | Photo background rule exists |
| Bangkok | `.bangkok-hero` | Radial/linear CSS gradients in `assets/css/city-guides.css` | No destination photograph |
| New York City | `.new-york-hero` | Unsplash image URL in `assets/css/city-guides.css` | Photo background rule exists |
| Mexico City | `.mexico-city-hero` | Unsplash image URL in `assets/css/city-guides.css` | Photo background rule exists |
| Sydney | `.sydney-hero` | Unsplash image URL in `assets/css/city-guides.css` | Photo background rule exists |
| Queenstown | `.queenstown-hero` | Unsplash image URL in `assets/css/city-guides.css` | Photo background rule exists; current image remains under review for subject mismatch |
| Rio de Janeiro | `.rio-hero` | Unsplash image URL in `assets/css/city-guides.css` | Photo background rule exists; candidate review remains open |
| Cape Town | `.cape-town-hero` | Unsplash image URL in `assets/css/city-guides.css` | Photo background rule exists |
| Marrakech | `.marrakech-hero` | Unsplash image URL in `assets/css/city-guides.css` | Photo background rule exists |

## Findings

- All 12 destination pages have a matching hero class and a corresponding background treatment in the loaded production CSS.
- 9 destinations currently use image URLs in their hero rules (Dublin plus eight in `city-guides.css`).
- Bangkok, Paris and Rome use gradients rather than destination photographs. This is intentional current styling, not a missing CSS rule or broken selector.
- The eight city-guide photo rules in `city-guides.css` use `background-size: cover` and a centred 48% vertical focal position. Actual viewport crop quality was not measured in this source review.
- The Queenstown hero source remains a known review item; the Candidate D Commons image is not approved for production.
- This inventory does not establish that remote image URLs respond, that depicted subjects are accurate, that the image licence is cleared, or that mobile/desktop crops are acceptable.

## Decision

No production CSS was changed. Do not replace the Paris, Rome or Bangkok gradients merely to make every destination use a photograph; image selection should follow the same evidence, rights and responsive-crop checks as other hero assets.

## Next milestone

Continue destination image provenance and pixel-level review, beginning with the unresolved Queenstown hero, while keeping production changes isolated until a candidate passes review.
