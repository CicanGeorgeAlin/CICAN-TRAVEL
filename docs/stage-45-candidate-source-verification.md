# Stage 45 — Candidate source and suitability verification

**Date:** 29 December 2026  
**Scope:** Directly open the six candidate Unsplash photo pages shortlisted in Stage 44, verify creator/location/Unsplash licence statements, and test whether the actual image files could be inspected using the available review route.

## Direct source-page checks

| Destination | Photo / creator | Original Unsplash page | Page evidence |
|---|---|---|---|
| Queenstown | Remarkables mountain range — Sam Ferrara (@samferrara) | https://unsplash.com/photos/landscape-photography-of-mountain-Sznj1TxAt0s | Page identifies the Remarkables, Queenstown, New Zealand; published 6 January 2018; states free to use under Unsplash License. |
| Tokyo | Tokyo Tower and urban skyline — Rachel T (@rachel2brich) | https://unsplash.com/photos/tokyo-tower-and-urban-skyline-vGtfh2dS4t4 | Page describes Tokyo Tower and urban skyline; location field identifies Shibuya Sky, Tokyo, Japan; published 12 October 2026; states free to use under Unsplash License. |
| New York City | Skyline across the East River at dusk — Branislav Rodman (@branislavrodman) | https://unsplash.com/photos/new-york-city-skyline-at-dusk-WvSZFdqwVXQ | Page describes New York City skyline across the East River; location field New York, NY, USA; published 12 October 2026; states free to use under Unsplash License. |
| Mexico City | Metropolitan Cathedral and Zócalo balcony — Sofía Olmedo (@solmedoariza) | https://unsplash.com/photos/metropolitan-cathedral-and-zocalo-balcony-in-mexico-city-bfBkMyA_hJw | Page identifies Ciudad de México and the Zócalo/centro histórico location; published 25 February 2026; states free to use under Unsplash License. |
| Rio de Janeiro | City skyline with Sugarloaf Mountain — Jonathan Borba (@jonathanborba) | https://unsplash.com/photos/city-skyline-with-sugarloaf-mountain-in-rio-de-janeiro-OdROJbhgHQk | Page title and tags identify Rio de Janeiro and Sugarloaf Mountain; published 1 May 2026; states free to use under Unsplash License. No explicit street/location field was exposed in the inspected page text. |
| Marrakech | Koutoubia minaret — Val Vesa | https://unsplash.com/photos/ornate-minaret-against-a-clear-blue-sky-XcDWREOMY2Q | Page description identifies Koutoubia Minaret, Avenue Mohammed V, Marrakesh, Morocco; published 16 February 2026; states free to use under Unsplash License. |

## Licence review

Opened the current Unsplash licence page: https://unsplash.com/license

It states that images may be downloaded and used free for commercial and non-commercial purposes without permission or required attribution. It prohibits selling images without significant modification and compiling Unsplash images to replicate a similar or competing service. The licence text grants a broad copyright licence, but does not automatically clear separate rights in depicted trademarks, recognisable people, artwork or other third-party material. This is a general licence review, not legal advice or a guarantee about every element in an individual photograph.

## Actual image inspection limitation

Clicked the image-file link on each of the six photo pages. The inspection route returned an inaccessible-image error for all six direct `images.unsplash.com` file URLs. Therefore:
- The original photo pages, photographer names, destination descriptions and page-level licence statements were directly inspected.
- The underlying image pixels were **not** visually inspected in this stage.
- Hero crop, focal point, resolution, image quality, overlaid-text contrast, visible logos/brands, identifiable people, artwork and other third-party rights remain unassessed.
- No image was downloaded or tested in a browser/device.

## Stage 45 decision

- **Queenstown:** The candidate is a particularly strong correction lead because the original page directly identifies the Remarkables mountain range in Queenstown, New Zealand. It is not yet approved for production because image pixels/crop and depicted third-party elements could not be inspected.
- **Tokyo, New York City, Mexico City, Rio de Janeiro and Marrakech:** Each candidate's original Unsplash page directly identifies the named city or a landmark/location within it. These are credible location matches at page-metadata level, not final visual approvals.
- No production CSS URL was changed. No candidate is marked fully approved or rights-cleared in the asset register. No attribution was added to the live site.

## Next actions

1. Obtain image previews through a browser or another accessible image-inspection route, and assess hero crops at desktop and mobile dimensions.
2. Check for third-party logos, artwork, recognisable people and other rights issues in the actual pixels.
3. Record the original page, creator, photo ID, date checked and licence notes in the image register for each approved image.
4. Only then replace the six existing destination hero references, starting with Queenstown, and verify deployment and rendered output.

## Deployment and readiness

Stage 44's latest GitHub Pages deployment completed successfully for README commit `c9bbd6e62684263a132db231356063ec55174143` (run 52618497731).

**Estimated overall website readiness remains 66%.** The six original source pages and page-level licence statements are now verified, but no actual image pixels or production crops have been inspected and no live asset has been replaced. The percentage is a project-readiness estimate, not a measured score or production-readiness claim.
