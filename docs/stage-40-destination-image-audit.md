# Stage 40 — Destination-wide visual asset and provenance audit

**Review date:** 29 December 2026  
**Scope:** All 12 destination guide HTML pages and the shared destination CSS sources.

## Source inventory

A source-level inspection covered the 12 guide pages: Bangkok, Cape Town, Dublin, Marrakech, Mexico City, New York City, Paris, Queenstown, Rio de Janeiro, Rome, Sydney and Tokyo.

- **0 inline HTML `<img>` elements** were found in the 11 non-Dublin destination pages inspected for this stage. Dublin's zero inline-image result was already recorded in Stage 39.
- The eight non-Dublin CSS hero backgrounds currently defined in `assets/css/city-guides.css` are Tokyo, New York City, Mexico City, Sydney, Queenstown, Rio de Janeiro, Cape Town and Marrakech.
- The Dublin hero background is defined separately in `assets/css/dublin-guide.css`.
- Paris and Rome have hero class names in their HTML but no corresponding image background rule was found for those classes in the inspected `city-guides.css`. Their hero presentation is therefore not recorded as an image asset in this inventory.
- Bangkok also has a hero class name but no matching background rule in the inspected `city-guides.css`; no hero image URL is recorded for it in this stage.
- The shared CSS inventory therefore contains **9 destination hero image references** across the 12 destination guides: 8 in `city-guides.css` plus Dublin in `dublin-guide.css`.

## Rights and destination-accuracy status

The eight non-Dublin hero URLs use the Unsplash image CDN and are identified in the project-wide asset register by their photo IDs. For these eight, the repository does not record the original photo-page URL, photographer, description, acquisition date/route or project-specific licence/permission evidence.

**All eight non-Dublin hero assets: RIGHTS UNVERIFIED.** Their visual content was not downloaded or inspected during this source audit, so image-to-destination accuracy is also unverified. A CDN URL or photo ID is not a rights clearance or proof of destination accuracy.

No asset has been marked as licensed or commercially cleared. No random replacement images were introduced.

## Required next actions

1. For each of the nine existing destination hero assets, locate and record its original photo page, photographer and applicable licence/permission evidence.
2. Record acquisition route and date, plus any required attribution or API terms.
3. Visually inspect each image and confirm it is a suitable, accurate representation of its destination.
4. Replace assets whose source, rights or destination relevance cannot be established with documented, rights-cleared imagery.
5. Keep images decorative only when they add no unique information. If a photograph communicates information beyond the page text, use semantic image markup and accurate alternative text.

## Verification limits

This stage reviewed repository HTML and CSS source only. It did not download or visually inspect remote photographs, test image response status, identify photographers, confirm licences, validate commercial-use permissions, or perform browser, screen-reader or physical-device tests. This is an inventory and gap analysis, not a rights clearance.
