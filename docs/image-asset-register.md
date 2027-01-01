

## Stage 46 — Actual image and hero-crop inspection (29 December 2026)

- Opened all six candidate Unsplash photo pages and followed each page's actual image link. The image CDN links returned inaccessible-image errors through the available inspection route.
- Recorded the image IDs surfaced by the pages: Queenstown `photo-1515253798720-22ee8c9e9f97`; Tokyo `photo-1791786647807-4c21369bf898`; New York City `photo-1791725248447-f40ab22c0ef5`; Mexico City `photo-1772049214534-8d3e8ae7d025`; Rio de Janeiro `photo-1777669212830-624abefb22f7`; Marrakech `photo-1771278486808-d091d89390d1`.
- Attempted a direct Queenstown image download through the available container route; it was rejected. No local image files were obtained.
- Actual pixels, image dimensions/metadata, desktop and mobile crops, sharpness, text contrast and depicted logos/people/artwork remain uninspected. Page text descriptions are not a substitute for pixel inspection.
- **Decision:** no candidate is visually approved. No production CSS URL changed and no new credit was added. See `docs/stage-46-actual-image-inspection.md`.
- Estimated overall website readiness remains **66%**. The visual inspection gate is still open; this is a project-readiness estimate, not a measured score or production-readiness claim.


## Stage 47 — Alternative image-preview and manual review workflow (29 December 2026)

- Confirmed Stage 46's latest GitHub Pages deployment completed successfully (run 52622163238, commit `ccb5faa405f7085989932146290181fc0f4ef71b`).
- The available image inspection/download route did not provide the six actual candidate image files. No visual or crop approval is possible from page text alone.
- Added `docs/stage-47-image-preview-workflow.md` with the six original photo-page links, a repeatable manual review procedure and a per-image evidence template.
- All six candidates remain **PENDING VISUAL REVIEW**. No production CSS URL or live attribution was changed.
- Overall website readiness remains **66%**; documenting a workflow does not close the image approval gate.


## Stage 48 — Candidate source-page recheck and image-access result (29 December 2026)

- Reopened all six original Unsplash photo pages. Creator names, destination/subject descriptions and page-level Unsplash License statements remain visible on those pages.
- Followed each page's image link. All six `images.unsplash.com` image files returned inaccessible-image errors through the available inspection route.
- The metadata recheck supports the candidate page descriptions, but does not establish actual pixel content, crop quality, resolution, third-party depicted-element clearance or project-specific approval.
- All six candidates remain **PENDING VISUAL REVIEW**. No production CSS URL or live attribution changed.
- Confirmed Stage 47 Pages deployment success: run 52622392103, commit `c9ac2b7e07155cdcbcf73360ac4b337e4a0f5097`.
- Overall website readiness remains **66%**. See `docs/stage-48-candidate-image-inspection.md`.


## Stage 49 — Alternative image acquisition and first pixel inspection (29 December 2026)

- Retried embedded image links and Unsplash download links for the six replacement candidates. Five download/image routes remained inaccessible through the available inspection path.
- The Rio de Janeiro candidate's Unsplash download route returned the actual image. Pixel inspection confirms a portrait-oriented composition with Sugarloaf Mountain above waterfront buildings and water in the foreground, consistent with the source-page subject.
- The portrait format may crop poorly as a wide CSS hero background. Responsive crop, actual dimensions and depicted third-party elements have not been fully reviewed.
- **Rio decision: conditionally suitable subject, not approved for production.** Five other candidates remain uninspected at pixel level.
- No production CSS URL or live attribution changed. Overall website readiness remains **66%**. See `docs/stage-49-image-acquisition-and-first-inspection.md`.


## Stage 50 — Rio candidate format and hero-crop assessment (29 December 2026)

- Confirmed Stage 49 Pages deployment success: run 52623612000 for commit `77651c1671f5ec01d2c066bff0989e5f03dade27`.
- Inspected the existing `.rio-hero` CSS rule in `assets/css/city-guides.css`: it currently uses the existing production image `photo-1483729558449-99ef09a8c325`, a dark gradient overlay and `center 48%/cover`.
- The proposed Jonathan Borba candidate (`photo-1777669212830-624abefb22f7`) is portrait-oriented, with Sugarloaf Mountain, waterfront buildings and water visible. This confirms subject relevance but introduces a likely crop risk in the existing wide hero treatment.
- Exact image dimensions and rendered desktop/mobile crop were not available for verification. Third-party depicted elements and final rights review remain open.
- **Decision:** candidate remains pending; no production CSS URL or live attribution changed. Other five candidates remain pending pixel review. Overall website readiness remains **66%**. See `docs/stage-50-rio-candidate-crop-assessment.md`.


## Stage 51 — Rio landscape candidate research (29 December 2026)

- Shortlisted two new landscape-oriented Rio hero source-page leads: Jonathan Borba, [Sugarloaf mountain and surrounding hills over bay](https://unsplash.com/photos/sugarloaf-mountain-and-surrounding-hills-over-bay-0o97vB72WAc), CDN ID `photo-1776722202235-3d5aa98461ba`; and Gustavo Sánchez, [Iconic Sugarloaf Mountain overlooking Guanabara Bay](https://unsplash.com/photos/iconic-sugarloaf-mountain-overlooking-guanabara-bay-rio-de-janeiro-7UrkmddRrAU), CDN ID `photo-1759968623753-f62b78634503`.
- Both accessible source pages identify the photographer and Rio/Sugarloaf subject and display the Unsplash License statement. Actual image files could not be opened through the available inspection route, so landscape dimensions, pixels, crop, focal point and third-party elements remain unverified.
- Neither candidate is approved for production. Existing Rio hero CSS remains unchanged; no live attribution added. See `docs/stage-51-rio-landscape-candidate-research.md`.
- Overall website readiness remains **66%**.


## Stage 52 — Rio landscape candidate image-access attempt (29 December 2026)

- Reopened the Jonathan Borba and Gustavo Sánchez Unsplash source pages. Both still identify their creators and Rio/Sugarloaf subjects and display the Unsplash License statement. Their image links expose CDN IDs `photo-1776722202235-3d5aa98461ba` and `photo-1759968623753-f62b78634503`.
- Both CDN image requests and both Unsplash download links were inaccessible through the available inspection route; a direct container download attempt also failed. No actual image files were obtained.
- Actual pixels, intrinsic dimensions, aspect ratios, crop suitability and third-party depicted elements remain unverified. Neither candidate is production-approved. Existing Rio hero unchanged; no live attribution added.
- See `docs/stage-52-rio-landscape-image-inspection.md`. Overall website readiness remains **66%**.


## Stage 53 — Pexels Rio landscape candidate review (29 December 2026)

- Tested Pexels as an alternative image-host/source route after Unsplash image CDN access failed.
- Preferred research lead: Jonathan Borba, [Scenic View of Sugarloaf Mountain in Rio de Janeiro](https://www.pexels.com/photo/scenic-view-of-sugarloaf-mountain-in-rio-de-janeiro-37022041/). The Pexels page identifies Rio/Botafogo Bay and lists 7670 × 5116 pixels (approximately 3:2) with a Free licence label.
- Secondary source pages: [Sugarloaf Mountain and Bay](https://www.pexels.com/photo/scenic-view-of-sugarloaf-mountain-and-bay-36953266/) (4000 × 3000, 4:3) and [Sugarloaf Mountain/Guanabara Bay](https://www.pexels.com/photo/picturesque-view-of-sugarloaf-mountain-rio-de-janeiro-36953260/) (4000 × 3000, 4:3).
- The preferred candidate's image-file URL remained inaccessible through the available inspection route. Dimensions and aspect ratio are source-page metadata only; no pixel or responsive-crop inspection was completed.
- Pexels official licence summary allows free use and modification, with restrictions including unaltered resale, implied endorsement and stock-platform redistribution. Depicted third-party rights still require review.
- No candidate is production-approved. Existing Rio hero unchanged; no live attribution added. See `docs/stage-53-pexels-rio-candidate-review.md`. Overall website readiness remains **66%**.


## Stage 54 — Wikimedia Commons Rio image candidate (29 December 2026)

- Pexels 37022041 CDN retry failed; image pixels remain unavailable through the current route.
- Added a visually inspected alternative: Donatas Dabravolskas, [Botafogo Beach Aerial View and Sugarloaf Mountain](https://commons.wikimedia.org/wiki/File:Botafogo_Beach_Aerial_View_and_Sugarloaf_Mountain.jpg). Commons records original dimensions 3,709 × 2,473 px, own-work source, Rio location and CC BY-SA 4.0 licence.
- Source preview visibly shows Botafogo shoreline, bay/boats, urban foreground and Sugarloaf Mountain. Landscape 3:2 format is promising for the existing wide hero, but actual website desktop/mobile crop has not been tested.
- CC BY-SA requires appropriate attribution, licence link and change indication; adaptations must remain under the same or compatible licence. Licence compliance must be assessed before use.
- **Not production-approved.** Existing Rio CSS unchanged; no live credit added. See `docs/stage-54-wikimedia-rio-image-review.md`. Overall website readiness remains **66%**.


## Stage 55 — Rio Commons hero crop assessment (29 December 2026)

- Reopened the Commons file page and followed the original-file link. The image rendered successfully in the web inspection view; it clearly shows Botafogo Bay/beach, the city foreground, boats and Sugarloaf Mountain.
- Source: [Donatas Dabravolskas — Botafogo Beach Aerial View and Sugarloaf Mountain](https://commons.wikimedia.org/wiki/File:Botafogo_Beach_Aerial_View_and_Sugarloaf_Mountain.jpg), 3,709 × 2,473 px, CC BY-SA 4.0.
- The 3:2 landscape image is a plausible desktop hero source. A 16:9 crop should retain the broad bay and mountain, but the mountain peak is relatively high in frame and the actual CSS crop has not been rendered/tested.
- A narrow mobile cover crop will discard substantial left/right context. The focal result and overlay contrast remain unverified at actual viewport sizes. Container download failed, so no local responsive crop preview was created.
- CC BY-SA 4.0 credit, licence-link, change-indication and share-alike requirements remain an unresolved project approval gate. No production CSS URL or live attribution changed. Existing Rio hero unchanged.
- **Decision:** source and subject visually verified; desktop crop plausible but untested; mobile crop and licence compliance not approved. See `docs/stage-55-rio-commons-hero-crop-assessment.md`. Overall website readiness remains **66%**.


## Stage 56 — Rio Commons licence implications and adoption decision (29 December 2026)

- Reopened the exact Commons file page and official Creative Commons BY-SA 4.0 deed/FAQ. Confirmed commercial reuse is permitted with attribution; ShareAlike applies to adaptations, while an unmodified work included in a collection does not automatically relicense the whole collection.
- Whether a specific crop or presentation is an adaptation depends on copyright law and the facts. Do not assume CSS cover cropping is automatically exempt or automatically an adaptation.
- Prepared an attribution line for possible future use, but did not publish it: “Botafogo Beach Aerial View and Sugarloaf Mountain” by Donatas Dabravolskas, via Wikimedia Commons, CC BY-SA 4.0; changes must be stated accurately.
- **Decision:** candidate is not rejected on licence grounds, but is not production-approved. Actual responsive crop, live attribution and treatment of any adaptation remain unresolved. No production CSS URL changed; existing Rio hero remains unchanged.
- See `docs/stage-56-rio-commons-licence-decision.md`. Overall website readiness remains **66%**.


## Stage 57 — Rio Commons larger preview and responsive crop reassessment (29 December 2026)

- Opened the 1,280 × 853 Wikimedia Commons preview and visually confirmed Botafogo Bay, the curved shoreline, boats, city and Sugarloaf Mountain. Commons records the original as 3,709 × 2,473 px by Donatas Dabravolskas, under CC BY-SA 4.0.
- Located the actual guide at `destinations/rio-de-janeiro/index.html` and rechecked the shared hero CSS. Its content-driven desktop/mobile dimensions mean the 3:2 image will be cropped differently at each viewport.
- Desktop crop remains plausible but not browser-tested; mobile is likely to lose substantial side context. The 1,280 px preview supports composition review, but no original file was downloaded and no pixel-accurate local crop or browser screenshot was generated.
- Creator credit, licence link, change indication and any ShareAlike adaptation obligations remain gates. No production CSS URL or live attribution changed. Existing Rio hero unchanged.
- **Decision:** source/subject visually verified; responsive crop and production licence implementation not approved. Overall website readiness remains **66%**. See `docs/stage-57-rio-commons-responsive-preview-review.md`.


## Stage 58 — Rio alternatives with simpler reuse terms (29 December 2026)

- Preferred research candidate: Wilfredo Rodríguez (Wilfredor), [Sugarloaf Mountain, Rio de Janeiro, Brazil](https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain,_Rio_de_Janeiro,_Brazil.jpg). Commons records own work, 3 June 2023, 7,482 × 4,629 px, CC0 1.0. Opened and visually inspected the 1,280 × 792 px preview: Sugarloaf Mountain dominates the right side, with Guanabara Bay and distant city/hills to the left. CC0 is materially simpler than the previous CC BY-SA candidate.
- Secondary candidate: Luis Rizo, [Botafogo180o M.jpg](https://commons.wikimedia.org/wiki/File:Botafogo180o_M.jpg), 2,451 × 637 px, public domain dedication by the author. Preview visually confirms Botafogo beach, bay, boats, city and Sugarloaf. The very wide, shallow format and 637 px height limit mobile and crop flexibility.
- Candidate A is preferred for the next preview test, but neither candidate is production-approved. The original Candidate A file has not been downloaded and desktop/mobile CSS crops have not been rendered. No production CSS URL or attribution changed.
- Existing Rio hero unchanged. Overall website readiness remains **66%**. See `docs/stage-58-rio-cc0-alternative-research.md`.


## Stage 59 — Rio CC0 original retrieval and crop feasibility test (29 December 2026)

- Reopened the Wilfredor Commons file page. It records own work, 3 June 2023, original 7,482 × 4,629 px JPEG, and CC0 1.0; the page identifies it as a Quality image.
- Tried the exact original upload URL and 3,840 px thumbnail URL using the available download route. Both failed; no local image bytes or responsive crop screenshots were obtained.
- Rechecked the actual Rio guide and CSS. Its hero is content-driven, not a fixed 16:9 frame; mobile reduces vertical padding but does not define a separate image focal point.
- Mathematical illustration only: source ratio is about 1.616:1; a hypothetical 16:9 cover frame crops about 9% of source height in total, while a hypothetical 4:5 frame displays about 49.5% of source width. These are not measurements of the rendered site.
- Candidate remains promising but **not production-approved**: desktop crop plausible, mobile side-context loss risk, no browser preview. Existing Rio hero unchanged; no production URL changed. Overall website readiness remains **66%**. See `docs/stage-59-rio-cc0-retrieval-crop-feasibility.md`.


## Stage 60 — Alternative Rio CC0 candidates (29 December 2026)

- Reviewed two additional Commons CC0 1.0 files and opened their 1,280 px previews.
- Candidate A: Wilfredor, [Misty bay with the Sugarloaf at dawn](https://commons.wikimedia.org/wiki/File:Misty_bay_with_the_Sugarloaf_at_dawn,_Rio_de_Janeiro.jpg), 2,500 × 1,667 px. Visually subdued misty bay/mountain scene; atmospheric but less city context.
- Candidate B: Wilfredor, [Rio skyline and Cristo Redentor from Sugarloaf Mountain](https://commons.wikimedia.org/wiki/File:Rio_skyline_and_Cristo_Redentor_from_Sugarloaf_Mountain,_Brazil.jpg), 8,025 × 4,834 px. Visually inspected preview shows broad Rio city/bay panorama and strong destination context; preferred for next crop test.
- Both pages identify the photographer's own work and CC0 1.0. Photographer credit and source link remain recommended good practice. CC0 is not a blanket clearance of all possible third-party rights.
- Neither image was downloaded locally or tested in a browser against desktop/mobile CSS. No production URL changed. Both remain unapproved. Overall website readiness remains **66%**. See `docs/stage-60-rio-alternative-cc0-visual-review.md`.


## Stage 61 — Rio Candidate B high-resolution preview (29 December 2026)

- Reopened [Wilfredor's Rio skyline and Cristo Redentor from Sugarloaf Mountain](https://commons.wikimedia.org/wiki/File:Rio_skyline_and_Cristo_Redentor_from_Sugarloaf_Mountain,_Brazil.jpg). The page confirms own work, 3 June 2023, original 8,025 × 4,834 px, CC0 1.0, Featured Picture and Quality image classifications.
- Opened the 3,840 × 2,313 px thumbnail in the web image viewer. It shows Christ the Redeemer on the upper-left ridge, sunset near centre, Rio city and bay, boats and forested foreground.
- Attempted to download the 3,840 px preview; container download failed. Original upload host also inaccessible through web inspection. No local image bytes or browser crop screenshots.
- Rechecked actual Rio hero: content-driven height with desktop padding 105px 10vw 90px, mobile padding 80px 7vw 65px; no fixed image aspect ratio. Existing background remains old Unsplash with dark left-to-right gradient and `center 48%/cover`.
- Candidate B is the strongest candidate so far but **not production-approved**: desktop/mobile crops, focal placement, contrast and image delivery remain untested. No production URL changed. Overall website readiness remains **66%**. See `docs/stage-61-rio-candidate-b-high-resolution-preview.md`.


## Stage 62 — Rio Candidate B delivery and responsive-preview route test (29 December 2026)

- Reopened the exact Commons page. It confirms Wilfredor own work, 3 June 2023, 8,025 × 4,834 px original, CC0 1.0, Featured Picture and Quality image status; 960, 1,280 and 3,840 px previews are listed.
- Opened both 1,280 px and 3,840 px previews in the web image viewer. Both show the same wide Rio panorama.
- Direct thumbnail open and container downloads of both sizes failed. No local image bytes obtained.
- Attempted to open the live Rio guide; the available inspection route returned inaccessible-page error. This does not establish that the site is offline.
- Rechecked actual hero CSS: content-driven height, desktop padding 105px 10vw 90px, mobile padding 80px 7vw 65px; existing image/gradient/center 48% cover unchanged.
- Source-level assessment only: desktop panorama is plausible; centred mobile cover may omit either the left ridge/Christ the Redeemer or right bay/city context. Text contrast and real image delivery untested.
- Candidate B remains preferred research candidate but **not production-approved**. No production URL changed. Overall website readiness remains **66%**. See `docs/stage-62-rio-responsive-preview-route-test.md`.


## Stage 63 — Alternate Rio panorama acquisition and visual screening (29 December 2026)

- Candidate C: [Panoramic view of Rio de Janeiro](https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro.jpg), Wilfredor own work, 22 June 2024, original 13,526 × 5,520 px, CC0 1.0. Page description identifies city, bay and Sugarloaf. Opened 3,840 × 1,567 px preview; it shows a very wide coastal city panorama, rocky mountain form, urban foreground and beach/bay. Its 2.45:1 ratio is a mobile crop risk.
- Candidate D: [Panoramic view of Rio at dusk from Sugarloaf Mountain](https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro_at_dusk_from_Sugarloaf_Mountain,_Brazil.jpg), Wilfredor own work, 22 June 2024, original 11,687 × 5,050 px, CC0 1.0. Page describes Corcovado and Guanabara Bay; categories include Sugarloaf Mountain. Opened 3,840 × 1,659 px preview; it shows layered mountain silhouettes, city lights, bay and cable lines. Dark lower half is a contrast concern.
- Both previews displayed in the web image viewer. Candidate C preferred for further crop work; D secondary.
- Container download of C's 3,840 px preview failed. Special:Redirect/file and direct upload.wikimedia.org attempts failed because DNS resolution was unavailable in the runtime. No local files or responsive screenshots.
- Neither candidate production-approved; no CSS/image URL changed. Overall website readiness remains **66%**. See `docs/stage-63-rio-alternate-panorama-acquisition.md`.


## Stage 64 — Rio Candidate C direct preview and crop geometry (29 December 2026)

- Reopened [Panoramic view of Rio de Janeiro](https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro.jpg). Page states Wilfredor own work, 22 June 2024, city/bay/Sugarloaf description, and CC0 1.0.
- Current file-history entry lists 13,526 × 5,520 px; EXIF metadata section separately displays 14,213 × 6,130 px. This discrepancy must be resolved from actual file bytes before production.
- Opened 960 px and 1,280 px thumbnails directly. Visual inspection confirms a very wide coastal city panorama, dense urban foreground, central rocky mountain form, bay/water and beach/sea to the right.
- Original upload and container download of the 1,280 px preview failed. No local image bytes or browser crops.
- Crop geometry based on file-history ratio 2.45:1: hypothetical 16:9 cover shows ~72.6% of source width; 4:5 cover shows ~32.7%. These are not measurements of the content-driven live hero.
- Candidate remains research-only, not production-approved. No CSS/image URL changed. Overall website readiness remains **66%**. See `docs/stage-64-rio-candidate-c-preview-and-crop-geometry.md`.


## Stage 65 — Rio dusk CC0 candidate with mobile-friendlier framing (29 December 2026)

- Candidate E: [Rio de Janeiro at dusk with the Sugarloaf](https://commons.wikimedia.org/wiki/File:Rio_de_Janeiro_at_dusk_with_the_Sugarloaf,_Rio_de_Janeiro.jpg), Wilfredor own work, 19 April 2015, original 4,149 × 2,377 px (6.54 MB), aspect ratio ~1.745:1, CC0 1.0.
- Page describes city at dusk, Sugarloaf and bay; camera location -22.951920, -43.209932. Opened 1,280 × 733 px preview; visual shows illuminated Rio cityscape, bay, mountain forms and blue dusk sky.
- Compared with Candidate C's 2.45:1 ratio, Candidate E is more conventional landscape and more practical for responsive testing. Hypothetical 16:9 cover shows ~98.2% of source width; 4:5 shows ~45.8%. These are not live CSS measurements.
- Candidate E becomes preferred next crop/delivery test. It is not production-approved: original not downloaded, no responsive browser crops, contrast or delivery test. No production URL changed. Overall website readiness remains **66%**. See `docs/stage-65-rio-dusk-cc0-candidate.md`.


## Stage 65 — Less panoramic Rio CC0 candidate screening (29 December 2026)

- Candidate E: [Sugarloaf Mountain above the waterfront](https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain_above_the_waterfront,_Rio_de_Janeiro,_Brazil.jpg), Wilfredor own work, 11 September 2023, original 8,088 × 5,392 px (3:2), CC0 1.0. Opened 1,280 × 853 px preview: prominent Sugarloaf, forested lower slopes, waterfront buildings and bay. Preferred next hero crop candidate.
- Candidate F: [Sugarloaf Cable Car](https://commons.wikimedia.org/wiki/File:Sugarloaf_Cable_Car,_Rio_de_Janeiro,_Brazil_24.jpg), Wilfredor own work, 22 June 2024, original 6,174 × 3,798 px, CC0 1.0. Opened 3,840 px preview; close-up cable-car cabin with passengers, better suited to an attraction card than main city hero.
- Candidate G: [Mountain silhouette at sunset](https://commons.wikimedia.org/wiki/File:Mountain_silhouette_at_sunset_in_Rio_de_Janeiro,_Brazil.jpg), Wilfredor own work, 18 June 2024, original 8,061 × 5,374 px, CC0 1.0. Opened 1,280 px preview; dark foreground and less obvious Rio identity make it secondary.
- Candidate E is preferred for next crop testing due to 3:2 ratio, daylight, clear Sugarloaf subject and waterfront context. All three source pages identify own work and CC0 1.0; photographer credit remains recommended good practice.
- No local files or browser crops; no production CSS/image URL changed. Candidate E is not production-approved. Overall website readiness remains **66%**. See `docs/stage-65-less-panoramic-rio-candidate-review.md`.


## Stage 66 — Rio Candidate E high-resolution preview and responsive crop assessment (30 December 2026)

- Reopened [Sugarloaf Mountain above the waterfront](https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain_above_the_waterfront,_Rio_de_Janeiro,_Brazil.jpg). Current page confirms Wilfredor own work, 11 September 2023, original 8,088 × 5,392 px (25.63 MB), CC0 1.0; file metadata and structured data repeat 3:2 dimensions.
- Opened the 3,840 × 2,560 px and 1,280 × 853 px previews. Both show central dominant Sugarloaf, summit cable station/cables, forested slopes, waterfront buildings, shoreline and bay water.
- Container download of 1,280 px preview failed; no local image bytes or browser screenshots.
- Source ratio 1.5:1: hypothetical 16:9 cover crops ~15.6% of source height in total; hypothetical 4:5 cover crops ~40% of source width. Main central mountain should remain in a centred mobile crop, but side waterfront context will be reduced. These are geometry calculations, not live render measurements.
- Actual Rio hero CSS rechecked: content-driven height, desktop padding 105px 10vw 90px, mobile 80px 7vw 65px; current image and dark gradient remain unchanged.
- Candidate E is the strongest candidate so far and is approved for a controlled non-production implementation preview only, **not production**. Need actual browser screenshots, asset delivery and contrast checks. Overall website readiness remains **66%**. See `docs/stage-66-rio-candidate-e-high-resolution-crop-review.md`.


## Stage 67 — Rio Candidate E preview-route reproducibility check (30 December 2026)

- Re-fetched Stage 66 evidence and retried the exact 1,280 px Commons thumbnail URL. The available web inspection route returned an inaccessible-page error; this is a tool-route limitation, not evidence that the asset is unavailable to ordinary browsers.
- Connected-tool inventory did not expose a suitable browser renderer or screenshot tool. No local image bytes, desktop/mobile browser screenshots or live crop/contrast measurements were produced.
- No unrendered HTML fixture was presented as a tested preview: it would not verify actual image delivery, CSS crop, text placement or contrast.
- Candidate E remains the preferred research candidate but is **not production-approved**. Existing production image URL and CSS remain unchanged. Overall website readiness remains **66%**. See `docs/stage-67-rio-preview-route-reproducibility-check.md`.


## Stage 68 — Production hero-image provenance inventory (30 December 2026)

- Re-read the current production CSS rules in `assets/css/dublin-guide.css` and `assets/css/city-guides.css`. The nine destination hero backgrounds currently use these Unsplash CDN photo IDs:
  - Dublin: `photo-1590089415225-401ed6f9db8e`
  - Tokyo: `photo-1542051841857-5f90071e7989`
  - New York City: `photo-1534430480872-3498386e7856`
  - Mexico City: `photo-1518105779142-d975f22f1b0a`
  - Sydney: `photo-1506973035872-a4ec16b8e8d9`
  - Queenstown: `photo-1507699622108-4be3abd695ad`
  - Rio de Janeiro: `photo-1483729558449-99ef09a8c325`
  - Cape Town: `photo-1580060839134-75a5edca2e99`
  - Marrakech: `photo-1539020140153-e479b8c22e70`
- Compared those production IDs against this asset register: none of the nine existing production hero entries currently has a recorded matching Unsplash photo-page URL, photographer name/profile, source-page description, or asset-specific review record in this register. This is a documentation/provenance gap; it does not prove that the images are unlicensed or that the source pages do not exist.
- The previous stages document extensive candidate research for replacement Rio images, but those candidates are not the same asset as the currently deployed Rio hero. Do not transfer their photographer, licence or approval details to the production asset.
- Unsplash's general licence guidance and API attribution guidance are distinct: this site currently uses direct CDN image URLs in CSS, and no evidence in this audit establishes that it uses the Unsplash API. Do not infer API-specific obligations from the mere use of an Unsplash image URL. The exact source page and applicable terms for each production image still need to be recorded. Unsplash's own guidance explains attribution recommendations and its API-specific link requirements: https://help.unsplash.com/en/articles/2511315-guideline-attribution and https://unsplash.com/documentation.
- **Decision:** all nine existing hero assets remain **PROVENANCE PENDING**. No CSS URL, live attribution or image selection changed. Paris, Rome and Bangkok remain on gradient-only hero backgrounds as previously recorded; no destination photo was invented or assigned.
- **Next action:** resolve each exact production photo ID to its original Unsplash photo page, record creator/profile and page description, capture the applicable licence evidence, then separately verify actual image pixels and responsive browser crops. Keep every item pending until those checks are completed.
- Overall website readiness remains **67%**. This audit improves the evidence register but does not close the visual, rights or browser-QA gates.


## Stage 69 — Exact production image-ID source trace (30 December 2026)

- Cross-checked the nine deployed Unsplash CDN photo IDs against indexed public source/credit records. This is a discovery pass only; third-party credit pages are leads, not proof of the original creator or licence for CICAN TRAVEL.
- **Dublin** — ID `photo-1590089415225-401ed6f9db8e` appears in BackpackerAtlas's image-credit register, but that register explicitly says the photographer is not identified and the original source page is not identifiable from the image URL. Lead only; creator/source unresolved: https://www.backpackeratlas.org/image-credits
- **Sydney** — ID `photo-1506973035872-a4ec16b8e8d9` appears in CPD Council's credits as an aerial view of Sydney Harbour, Opera House, ferries and skyline. A second credit list reuses the same ID for Auckland, demonstrating that third-party destination labels are inconsistent and cannot establish the exact depicted subject. Photographer and original Unsplash source page remain unresolved: https://www.cpdcouncil.com.au/credits and https://www.backpackeratlas.org/image-credits
- **Cape Town** — ID `photo-1580060839134-75a5edca2e99` is linked by a third-party credit page to Tobias Reich and an Unsplash photo page `https://unsplash.com/photos/1GgWbP74phY`, with a description of Table Mountain, stadium and University of Cape Town aerial view. This is a stronger source-page lead, but the original Unsplash page and current applicable terms still need direct verification before the archive marks it verified: https://fitzuniverse.com/credits.html
- **Tokyo** — ID `photo-1542051841857-5f90071e7989` is reused by multiple travel sites for Tokyo imagery, but this pass did not establish the photographer or original Unsplash photo page. Search evidence: https://www.f56.com/destination/details/1010/
- **New York City, Mexico City, Queenstown, Rio de Janeiro and Marrakech** — no reliable original photographer/source-page mapping established in this pass. Matches on websites that merely embed the CDN ID are not accepted as source attribution.
- **Rights decision:** the Unsplash licence cannot be asset-verified solely from a third-party page or CDN ID. No photographer credit, licence record, replacement photo or production CSS change is authorised by this evidence.
- **Result:** 1 stronger source-page lead (Cape Town), 3 traceability leads requiring confirmation (Dublin, Sydney, Tokyo), and 5 unresolved IDs. All nine production images remain **PROVENANCE PENDING**; no visual or browser-crop gate is closed.
- **Next action:** directly validate the Cape Town Unsplash source page, then continue exact-ID resolution for the remaining assets. Keep all unverified records explicitly pending.
- Overall website readiness remains **67%**. Stage 69 is research documentation, not production image approval.


## Stage 70 — Conflicting image-credit evidence and source-page verification limit (31 December 2026)

- Rechecked the strongest Cape Town lead against the exact deployed ID `photo-1580060839134-75a5edca2e99`.
- FitzUniverse's public credits page maps that ID to Unsplash photo page `1GgWbP74phY` and names Tobias Reich. However, the same page's description says Table Mountain, stadium and University of Cape Town aerial view, while another public image-credit register maps the exact same CDN ID to **Cape Coast Castle, Ghana**. This is a material subject conflict. The original Unsplash photo page could not be opened through the available inspection route, so the creator, image subject and source-page mapping cannot yet be independently confirmed. Do not treat Tobias Reich as verified attribution for the CICAN Cape Town hero.
- The Cape Town image credit conflict is recorded as **CONFLICTED — DO NOT PUBLISH ATTRIBUTION YET**. The production image remains unchanged.
- Rechecked Sydney ID `photo-1506973035872-a4ec16b8e8d9`: CPD Council labels it Sydney Harbour, while another CPD Council credit list and additional pages label the same ID as Auckland. This confirms conflicting third-party destination labels, not the photographer or exact source page. Keep Sydney provenance pending.
- Rechecked Rio ID `photo-1483729558449-99ef09a8c325`: BackpackerAtlas explicitly records the photographer as unidentified and the original source page as not identifiable from the image URL. A code example and other pages reuse the image ID, but do not establish original authorship. Keep Rio provenance pending.
- Rechecked Tokyo ID `photo-1542051841857-5f90071e7989`: several unrelated travel pages embed the same CDN ID, but no authoritative original source-page/photographer record was established. Keep Tokyo provenance pending.
- The searches for New York City, Mexico City, Queenstown and Marrakech did not produce a dependable original creator/source-page match. Keep all four pending.
- **Evidence decision:** no production hero image has reached independently confirmed source-page + creator + subject status in this stage. No licence, attribution or visual approval is inferred from third-party reuse. No production CSS or image URLs changed.
- **Next action:** obtain the actual original image bytes or a first-party Unsplash photo-page record for each exact CDN ID, then compare visible subject and composition against the destination guide. Where provenance cannot be recovered, replace only after a separately reviewed, documented candidate is approved.
- Overall website readiness remains **67%**. Stage 70 closes no production image approval gate.


## Stage 71 — First-party traceability attempt and exact-ID search results (31 December 2026)

- Rechecked the nine production CDN IDs using exact-ID web searches and the previously recorded credit pages. No first-party Unsplash photo-page record or actual image-byte inspection was obtained in this stage. Search-index matches are treated as leads only.
- **Dublin** `photo-1590089415225-401ed6f9db8e`: BackpackerAtlas continues to state that photographer attribution is unidentified and the original source page cannot be identified from the CDN URL. No creator verified.
- **Sydney** `photo-1506973035872-a4ec16b8e8d9`: CPD Council describes the exact ID as an aerial view of Sydney Harbour; another code example labels the same ID with credit “Photo by Dan Freeman”. This is a photographer lead, not a first-party source-page record. It is not sufficient to publish a verified credit. The Sydney/Auckland conflicting subject descriptions from Stage 70 remain unresolved.
- **Cape Town** `photo-1580060839134-75a5edca2e99`: FitzUniverse continues to map the ID to Tobias Reich / Unsplash page `1GgWbP74phY`, while another credit source calls the exact ID Cape Coast Castle, Ghana. Original source page and visible subject were not independently inspected. Keep **CONFLICTED — DO NOT PUBLISH ATTRIBUTION**.
- **Rio de Janeiro** `photo-1483729558449-99ef09a8c325`: a search result labels the CDN ID as an image attachment on a Brazilian travel article, but names the article author, not the photographer. This does not establish image authorship or licence. The earlier register's unidentified-photographer evidence remains the stronger conclusion.
- **New York City** `photo-1534430480872-3498386e7856`: exact-ID matches occur on unrelated websites, including a financial-services website and an image carousel code sample. These do not identify the photographer or prove that the image depicts New York.
- **Tokyo** `photo-1542051841857-5f90071e7989`, **Mexico City** `photo-1518105779142-d975f22f1b0a`, **Queenstown** `photo-1507699622108-4be3abd695ad`, and **Marrakech** `photo-1539020140153-e479b8c22e70`: no first-party photo page, verified photographer, or dependable exact-ID source record was surfaced in this pass.
- **Decision:** no new creator attribution or licence claim is verified. All nine production image records remain pending; Cape Town remains explicitly conflicted. No production image URL, CSS, or attribution changed.
- **Next action:** pursue first-party source-page recovery through image metadata/Unsplash page lookup or replace untraceable images with independently reviewed and documented candidates. Do not equate an image CDN response with proof of authorship, destination accuracy, or permission.
- Overall website readiness remains **67%**. Stage 71 is an evidence log update, not an image approval milestone.


## Stage 72 — Actual production-image pixel retrieval test (31 December 2026)

- Opened the exact deployed Sydney hero CDN image `photo-1506973035872-a4ec16b8e8d9` through the image inspection route at 1,200 px wide. The actual pixels visibly show Sydney Harbour, the Opera House, ferries and the city skyline. This is the first successful direct pixel-level inspection of one of the nine existing production hero images in this audit sequence.
- Sydney subject decision: **DESTINATION SUBJECT VISUALLY CONFIRMED**. The image is a wide landscape composition with the Opera House on the left, skyline to the right and harbour/ferries across the foreground. This does not independently verify the original photographer, first-party photo page, licence, image dimensions at original resolution, responsive crop or contrast on the live page.
- A public code example attributes the same photo ID to Dan Freeman on Unsplash, and another source page identifies it as Sydney Harbour. These remain secondary-source attribution leads, not an independently verified Unsplash source-page record. No public attribution is added to the site.
- Tried the exact production CDN IDs for Cape Town `photo-1580060839134-75a5edca2e99` and Rio `photo-1483729558449-99ef09a8c325`. Both image URLs were inaccessible through the current image inspection route. This is a tool access limitation; it does not prove that the URLs are broken for site visitors.
- Search recheck of the Cape Town ID found BackpackerAtlas explicitly marks the photographer and original source page as unidentified, while a separate third-party reference labels the same ID as Cape Coast Castle, Ghana. This reinforces the subject/provenance conflict; no creator or destination attribution is verified.
- Search recheck of Sydney ID found CPD Council describes the exact ID as Sydney Harbour with Opera House/ferries/skyline, and a public code sample includes “Photo by Dan Freeman on Unsplash”. The visual pixels independently support the Sydney subject; Dan Freeman remains an unverified attribution lead until the first-party Unsplash photo page is established.
- **Decision:** Sydney image passes subject-only pixel inspection. Its rights/source and responsive presentation gates remain open. Cape Town and Rio remain pixel-inspection pending. The other six destination images have not been newly inspected in this stage. No production CSS, image URL, alt text, attribution or image selection changed.
- **Next action:** continue pixel-level checks of the remaining six images where the inspection route permits; separately retrieve first-party creator/licence records and test live desktop/mobile crops before approving any image.
- Overall website readiness remains **67%**. Stage 72 provides one subject-verification result but does not close the overall image approval gate.


## Stage 73 — Additional production hero pixel-access test (31 December 2026)

- Attempted to open the exact production CDN image URLs for Tokyo `photo-1542051841857-5f90071e7989`, New York City `photo-1534430480872-3498386e7856` and Mexico City `photo-1518105779142-d975f22f1b0a` at 1,200 px wide through the available image/web inspection route.
- All three returned inaccessible-image errors from the inspection route. This is a tooling/access limitation only; it does not demonstrate that the production site or the CDN images are broken for ordinary visitors.
- No actual pixels, image dimensions, focal points, desktop/mobile crops or text contrast could be inspected for these three images. No visual or licensing approval is granted.
- The previous Stage 72 Sydney pixel inspection remains the only newly confirmed production-image subject result in this audit sequence. Sydney's photographer and first-party licence record remain unverified.
- **Decision:** Tokyo, New York City and Mexico City remain **PIXEL REVIEW PENDING**; no production CSS or image URL changed. The inability to inspect these URLs is recorded rather than replaced with guesses based on search snippets or filenames.
- **Next action:** test alternative first-party image-page routes for the remaining IDs; if direct CDN inspection remains blocked, request a browser screenshot or image upload for genuine visual review rather than claiming the image has been checked.
- Overall website readiness remains **67%**. Stage 73 closes no additional production image approval gate.


## Stage 74 — Exact-ID reuse audit: Queenstown and Rio destination mismatches (31 December 2026)

- Rechecked the production Queenstown hero ID `photo-1507699622108-4be3abd695ad`. CPD Council's own image-credit table labels the exact ID as **Auckland skyline and Sky Tower reflected in still water at dusk**, not Queenstown. Two separate travel articles also describe the same ID as Auckland's Sky Tower/Viaduct Harbour. This is strong evidence that the current Queenstown hero may depict Auckland rather than Queenstown. It is not a direct pixel inspection, so record as **DESTINATION MISMATCH STRONGLY INDICATED — PIXEL CHECK REQUIRED**. Do not retain it as an approved Queenstown hero without checking the actual pixels. Sources: https://www.cpdcouncil.com.au/credits ; https://alwayspacked.com/2026/11/25/auckland-airport-to-city-transport-nov25/ ; https://alwayspacked.com/2026/11/23/new-zealand-traveller-declaration-window-nov23/
- Rechecked production Rio ID `photo-1483729558449-99ef09a8c325`. A code sample from the Test-Driven React book gives the exact image ID an attribution object naming **Agustín Diaz**, username `agussdiaz28`, for a Rio de Janeiro slide. This is a more specific creator lead than the earlier unidentified-author references, but it is still a secondary code sample, not the original Unsplash source page or licence evidence. A separate public page identifies the same image ID in a Brazil tourism attachment but names the article author, not necessarily the photographer. Record Agustín Diaz as **ATTRIBUTION LEAD — NOT VERIFIED**. Source: Test-Driven React, PDF page 109, https://library.knu.edu.af/opac/temp/14281.pdf#page=109 ; secondary reuse: https://outrossim.com/turismo/turismo-no-brasil-mira-10-milhoes-de-turistas-em-2026/attachment/photo-1483729558449-99ef09a8c325/
- Dublin ID `photo-1590089415225-401ed6f9db8e` remains explicitly unattributed in the BackpackerAtlas image-credit register; no original page/creator recovered.
- Sydney ID `photo-1506973035872-a4ec16b8e8d9` has now passed subject-only pixel inspection in Stage 72, but creator attribution remains unverified. Dan Freeman is only a secondary-code lead.
- Cape Town ID remains conflicted between third-party descriptions (Cape Town vs Cape Coast Castle, Ghana); no photographer attribution approved.
- Tokyo and New York City IDs remain without a dependable original creator/source-page record. Mexico City was not re-searched in this stage; its Stage 73 pixel-inspection attempt was inaccessible.
- **Decision:** Queenstown is now flagged for urgent visual verification due to strong Auckland reuse evidence. Rio gains a named attribution lead only. No new creator or licence is verified; no live image, CSS or attribution changed.
- **Next action:** directly inspect Queenstown and Rio actual image pixels. If Queenstown depicts Auckland, replace it only with a documented, visually reviewed Queenstown candidate. For Rio, validate Agustín Diaz against a first-party Unsplash source page before any credit is published.
- Overall website readiness remains **67%**. Stage 74 is evidence discovery only; no image approval gate is closed.


## Stage 75 — Queenstown mismatch evidence confirmed; Rio attribution lead corroborated (31 December 2026)

- Reopened the exact Queenstown CDN ID `photo-1507699622108-4be3abd695ad` in current indexed credit records. CPD Council's credits table explicitly maps it to `auckland.jpg` and describes the Auckland skyline and Sky Tower reflected in water at dusk. Two separate travel pages independently describe the same ID as Auckland's Sky Tower and Viaduct Harbour at dusk. These are multiple independent third-party descriptions of the exact ID. The image CDN itself remains inaccessible through the current direct image inspection route, so the pixels have not been independently viewed in this stage.
- **Queenstown decision:** mark the current hero **LIKELY DESTINATION MISMATCH — DO NOT APPROVE FOR QUEENSTOWN** pending direct pixel confirmation. It should be replaced only after a genuine Queenstown candidate has passed source, licence, pixel and responsive-crop checks. Do not silently leave it labelled as an approved Queenstown photograph.
- Reopened the exact Rio CDN ID `photo-1483729558449-99ef09a8c325` in *Test-Driven React*, page 109. The code example explicitly labels the slide “Rio de Janeiro” and sets the attribution name to **Agustín Diaz**, username `agussdiaz28`. This is a credible historical attribution lead linked to the exact image URL, stronger than generic third-party article reuse, but it is still a secondary code sample. The original Unsplash photo page, current creator profile and applicable licence were not independently verified. Keep attribution as **LEAD — NOT FIRST-PARTY VERIFIED**; do not publish a photographer credit yet.
- Rio pixel inspection remains blocked: the exact production CDN URL returned inaccessible-image error in the available web route. Other third-party pages show the ID reused in Brazil/Rio contexts, but do not replace direct pixel inspection.
- Rechecked the actual Queenstown and Rio CSS URLs in `assets/css/city-guides.css`: no changes made. No production image, alt text, attribution or destination content was changed.
- **Next action:** secure a real Queenstown image preview through an accessible source-page or user-provided screenshot; source a replacement if the mismatch is visually confirmed. For Rio, resolve the Agustín Diaz lead to a first-party Unsplash source page and inspect actual pixels before credit or approval.
- Overall website readiness remains **67%**. Stage 75 strengthens the rejection evidence for the current Queenstown hero and Rio attribution lead, but no replacement image has been approved.


## Stage 76 — Queenstown replacement candidate source and pixel review (31 December 2026)

- Researched replacement candidates after Stage 75 flagged the current Queenstown hero ID `photo-1507699622108-4be3abd695ad` as a likely Auckland mismatch. No production image or CSS was changed.
- **Candidate A — Lake Wakatipu panorama:** [Wakatipu Heights, New Zealand (25096657278).jpg](https://commons.wikimedia.org/wiki/File:Wakatipu_Heights,_New_Zealand_(25096657278).jpg). Wikimedia Commons records creator Arran Bee, original Flickr source page https://www.flickr.com/photos/91425144@N04/25096657278, date 14 November 2017, original dimensions 16,612 × 3,630 px, and CC BY 2.0. Commons notes the Flickr upload was reviewed by FlickreviewR 2 and confirmed as CC BY 2.0. Opened the 960 × 210 preview: actual pixels show a wide Lake Wakatipu panorama with surrounding Queenstown lakeside settlement and mountains. Its extremely wide 4.58:1 ratio is attractive for a desktop banner but carries a substantial mobile crop risk. Creator, source and licence are documented on the file page; actual mobile crop and page-level contrast are not tested.
- **Candidate B — Queenstown and Lake Wakatipu viewpoint:** [Lake Wakatipu, Queenstown.jpg](https://commons.wikimedia.org/wiki/File:Lake_Wakatipu,_Queenstown.jpg). Commons records creator/uploader Summ23, own-work source, camera location -45.025652, 168.648123, capture date 29 June 2022, original dimensions 4,000 × 3,000 px, and CC BY 4.0. Opened the 960 × 720 preview: actual pixels show Lake Wakatipu, surrounding mountains, and part of the Queenstown built environment at lower left. The 4:3 landscape format offers more flexible mobile crop potential than Candidate A, though the town occupies a relatively small part of the visible frame. Attribution and licence are documented on the source page.
- **Unsplash alternatives:** Donald Wu's Queenstown aerial source page (https://unsplash.com/photos/aerial-view-of-queenstown-and-lake-wakatipu-new-zealand-dHVXw-ptZm0) and Sung Jin Cho's Lake Wakatipu source page (https://unsplash.com/photos/an-aerial-view-of-a-lake-surrounded-by-mountains-K3uTZdnaagM) identify named creators and display the Unsplash License. Their linked image CDN previews were inaccessible through the current inspection route, so they were not pixel-reviewed and are not preferred over the two Commons candidates at this stage.
- **Stage decision:** two genuine Queenstown/Lake Wakatipu Commons images now have source-page, creator, licence and preview-pixel evidence. Candidate A is the stronger wide-desktop panorama; Candidate B is the more flexible aspect ratio for responsive layouts. **Neither is approved for production yet.** The current Queenstown hero remains flagged **LIKELY DESTINATION MISMATCH — DO NOT APPROVE**. Required next checks: render both candidates against the actual desktop and mobile hero containers, inspect text contrast/focal point, verify source-page attribution details once more, and record the selected asset before any production CSS change.
- No new production attribution, alt text, image URL or CSS was changed. The Stage 75 deployment was rechecked: Pages workflow run 52942232588 completed successfully for commit `ae4edf248ffac41cf8d939d8367d9d3168a8ca67`.
- Overall website readiness remains **67%**. Stage 76 is a documented replacement shortlist and pixel-review milestone, not production image approval or a readiness increase.


## Stage 77 — Queenstown hero responsive-crop feasibility assessment (31 December 2026)

- Reopened the live source records for both Stage 76 candidates and inspected the Queenstown guide markup and shared hero CSS. The guide currently uses a content-driven .directory-hero with desktop padding 105px 10vw 90px, mobile padding 80px 7vw 65px, and a center 48% / cover background rule with a dark left-to-right overlay (0.88 to 0.32 alpha). There is no explicit fixed hero aspect ratio or separate mobile background-position rule.
- **Candidate A — Arran Bee / CC BY 2.0:** source ratio 16,612:3,630 = approximately 4.58:1. It is the stronger desktop panorama: a wide banner crop can retain much of the horizontal lake-and-mountain scene. On a narrow mobile hero, cover would require substantial horizontal cropping; the original panoramic frame cannot retain its full context in a tall/narrow viewport. The source preview itself is only 960 × 210, while the original is 16,612 × 3,630; no local original was downloaded and no exact browser screenshot/crop was produced.
- **Candidate B — Summ23 / CC BY 4.0:** source ratio 4,000:3,000 = 1.33:1. It is more flexible for a mobile viewport than Candidate A, but the existing wide desktop hero would crop a large amount of the source vertically under cover. The preview shows the town in the lower-left portion, so a centred mobile crop may also lose some of the built-environment context. This is a focal-point risk, not a confirmed browser-render result.
- **Text contrast:** the existing dark overlay is retained in the CSS rule, but contrast against the actual candidate pixels was not measured at desktop or mobile viewports. No browser-rendered screenshot, pixel sampling, local crop, or accessibility contrast ratio was generated. Therefore neither candidate passes the full responsive visual gate.
- **Source/licence recheck:** Candidate A's Commons page lists Arran Bee, the original Flickr source, CC BY 2.0, and a FlickreviewR 2 licence review. Candidate B's page lists Summ23, own-work source, capture location in Queenstown, and CC BY 4.0. Both require visible attribution and a link to the applicable licence; any image edits/crops must be described accurately. Source pages: https://commons.wikimedia.org/wiki/File:Wakatipu_Heights,_New_Zealand_(25096657278).jpg and https://commons.wikimedia.org/wiki/File:Lake_Wakatipu,_Queenstown.jpg
- **Stage decision:** Candidate A is a desktop-first option but fails the current evidence threshold for mobile composition; Candidate B has better aspect-ratio flexibility but the known lower-left town focal point may be lost and its desktop crop is high-risk. **Neither candidate is approved for production.** Do not change the current hero to either image yet. The current production image remains flagged **LIKELY DESTINATION MISMATCH — DO NOT APPROVE**.
- Recommended next test: produce real desktop and narrow-mobile previews from the original files (or choose a naturally wide Queenstown image with its key subject near the centre), then inspect text contrast over the rendered crops. Keep the hero unchanged until those checks and an attribution block are ready.
- No production CSS, image URL, metadata, alt text or attribution changed. Stage 76 documentation remains intact. Overall website readiness remains **67%**; Stage 77 narrows the candidate decision but does not close the visual approval gate.


## Stage 78 — Queenstown original preview retrieval and visual crop screening (31 December 2026)

- Reopened both Wikimedia Commons source pages and attempted larger preview retrieval for each candidate.
- **Candidate A — Arran Bee, CC BY 2.0:** successfully opened the 1,280 × 280 px Commons preview (original file 16,612 × 3,630 px). Actual pixels clearly show Lake Wakatipu, the surrounding mountain ranges, the lakeside settlement and foreground hillside. This confirms the Queenstown/Lake Wakatipu subject and the panoramic composition. The 4.58:1 source is a plausible wide desktop banner, but a narrow mobile cover crop will remove much of the left/right panorama. No actual responsive browser crop was rendered, no original file was downloaded, and text contrast over the proposed hero layout was not measured.
- **Candidate B — Summ23, CC BY 4.0:** reopened the exact Commons page. It records own-work source, 4,000 × 3,000 px original, creator/uploader Summ23, capture date 29 June 2022 and camera coordinates -45.025652, 168.648123. Attempts to open its 1,280 px preview through both the Commons click route and direct preview URL returned inaccessible-image errors. A prior 960 × 720 preview review is retained from Stage 76, but no new pixel inspection or responsive crop test was possible in Stage 78.
- **Desktop/mobile crop outcome:** no real browser screenshot or local source-file crop was generated for either candidate. Candidate A's wide composition makes mobile side-context loss predictable; Candidate B's 4:3 ratio is more adaptable in principle, but its town focal point and actual mobile/desktop crops remain untested. Do not describe these as completed browser tests.
- **Text contrast outcome:** not measured. The Queenstown guide retains its existing dark gradient overlay (left alpha 0.88, right alpha 0.32), but contrast against the two candidate images has not been sampled at the headline and paragraph locations. WCAG contrast compliance is therefore not established.
- **Stage decision:** Candidate A passes source/creator/licence and Queenstown subject preview checks, but remains **NOT APPROVED** because mobile crop and overlay contrast are untested. Candidate B remains **PENDING PIXEL RECHECK** for the current tool route and is not approved. The current production Queenstown image remains flagged **LIKELY DESTINATION MISMATCH — DO NOT APPROVE**. No production image URL, CSS, metadata, alt text or attribution changed.
- **Next action:** obtain local source bytes or an accessible image preview for Candidate B, then generate actual desktop and narrow-mobile crops from both original files and sample text contrast. Prefer a naturally wide, centrally composed Queenstown photograph if Candidate A cannot retain meaningful destination context on mobile.
- Overall website readiness remains **67%**. Stage 78 confirms Candidate A's depicted destination but does not close responsive visual or licence-implementation approval gates.


## Stage 79 — Queenstown candidate B source revalidation and image acquisition retry (31 December 2026)

- Reopened the exact [Wikimedia Commons source page for “Lake Wakatipu, Queenstown.jpg”](https://commons.wikimedia.org/wiki/File:Lake_Wakatipu,_Queenstown.jpg). The page confirms the description “Photo of Queenstown and Lake Wakatipu”, source “Own work”, author/uploader Summ23, capture date 29 June 2022, camera location -45.025652, 168.648123, original JPEG dimensions 4,000 × 3,000 px, and CC BY 4.0.
- Reconfirmed the licence conditions on the source page: commercial reuse and adaptation are permitted, with appropriate credit, a link to the licence, and an indication of changes. This makes the candidate licence-compatible in principle, subject to correct attribution and any other applicable rights.
- Retried the exact 1,280 × 960 Commons preview through both the file-page resolution link and direct thumbnail route. Both image-file routes returned inaccessible-image errors in the available inspection tool. The source page itself remains accessible. No original bytes, local image file, desktop/mobile crop preview or browser screenshot were obtained in this stage.
- A separate image-search result surfaced a different Commons file, “Lake Wakatipu by Queenstown.jpg”, by Alex Wahlmann. It is not Summ23’s Candidate B and must not be conflated with it. Its licence and source record are different; it is not substituted into the shortlist by this stage.
- Rechecked the actual Queenstown guide markup: the page still uses the shared `.directory-hero queenstown-hero` container and the existing hero image in its Open Graph/Twitter metadata. No new candidate has been installed.
- **Stage decision:** Candidate B’s first-party source, creator/uploader, location metadata, dimensions and CC BY 4.0 terms are reconfirmed. Its image pixels were not newly inspected because the preview route remains inaccessible; the Stage 76 960 × 720 pixel review remains the only visual evidence for this file. Responsive crop and contrast remain untested. Candidate B is **NOT APPROVED FOR PRODUCTION**. Candidate A remains a visually confirmed Queenstown panorama but has unresolved mobile crop and contrast gates. The current Queenstown production hero remains **LIKELY DESTINATION MISMATCH — DO NOT APPROVE**.
- No production CSS, image URL, metadata, alt text or attribution changed. No crop or browser QA is claimed.
- **Next action:** obtain the actual Candidate B or A image bytes through an accessible browser/download path or a user-provided original, then create and inspect genuine desktop and narrow-mobile crops and measure text contrast before selecting a replacement.
- Overall website readiness remains **67%**. Stage 79 strengthens Candidate B’s source/licence record but closes no production image approval gate.


## Stage 80 — Queenstown candidates B and A: fresh preview pixel review and crop geometry (31 December 2026)

- Reopened the first-party Wikimedia Commons page for Candidate B, [“Lake Wakatipu, Queenstown.jpg”](https://commons.wikimedia.org/wiki/File:Lake_Wakatipu,_Queenstown.jpg), and successfully opened its 960 × 720 px preview through the Commons page's thumbnail link. This is a new successful image-viewer retrieval after the 1,280 px preview route failed in Stage 79.
- **Candidate B pixel observations:** the preview visibly shows Lake Wakatipu, surrounding mountain ranges, a lakeside peninsula/settlement, foreground buildings and a railing/roadside foreground. The composition is a high viewpoint over the lake rather than a close town-centre scene. It is visually consistent with the Commons description and camera location in Queenstown. The 4:3 composition has useful vertical and horizontal context, but the foreground structures occupy a noticeable lower band and the settlement is not the dominant subject.
- Reopened Candidate A, [“Wakatipu Heights, New Zealand (25096657278).jpg”](https://commons.wikimedia.org/wiki/File:Wakatipu_Heights,_New_Zealand_(25096657278).jpg), and successfully opened its 960 × 210 px preview. Actual pixels show a broad elevated panorama over Lake Wakatipu, a central peninsula, surrounding mountains, lakeside housing and foreground vegetation. The Queenstown/Lake Wakatipu subject is visually supported by the pixels and the Commons source-page description.
- **Crop geometry (mathematical illustration, not a rendered site screenshot):**
  - Candidate A source ratio is approximately 4.58:1. In a hypothetical 16:9 cover frame, only about 38.8% of its source width would remain; a centred crop would remove roughly 30.6% from each side. In a hypothetical 4:5 mobile frame, only about 17.5% of its source width would remain. Candidate A is therefore exceptionally vulnerable to losing destination context in both a conventional wide desktop hero and a narrow mobile hero. The full panorama is better suited to an uncropped image gallery or a dedicated panoramic display.
  - Candidate B source ratio is 4:3. In a hypothetical 16:9 cover frame, the full width would remain while about 25% of source height would be removed in total (about 12.5% from top and bottom if centred). In a hypothetical 4:5 mobile cover frame, about 60% of source width would remain, removing about 20% from each side if centred. This is materially more flexible than Candidate A, but the crop may still remove the peripheral settlement/foreground context. These calculations do not identify the actual CSS focal point or rendered browser crop.
- **Source/licence evidence:** Candidate B's page confirms author/uploader Summ23, own-work source, capture date 29 June 2022, camera coordinates -45.025652, 168.648123, original 4,000 × 3,000 px, and CC BY 4.0. Candidate A's page confirms Arran Bee, original Flickr source, capture date 14 November 2017, original 16,612 × 3,630 px, and CC BY 2.0; Commons records FlickreviewR 2 review of the Flickr licence. Both licences require appropriate attribution, a licence link and an indication of changes.
- **Decision:** Candidate B is now the stronger Queenstown hero candidate for further responsive testing because its 4:3 composition is more adaptable and the new 960 × 720 preview has been directly inspected. It is **NOT YET APPROVED**: exact desktop/mobile browser crops, text contrast and final attribution presentation have not been tested. Candidate A is **NOT RECOMMENDED FOR A COVER HERO** due to extreme crop loss, though it may be retained for a panorama/gallery context. The current production hero remains flagged **LIKELY DESTINATION MISMATCH — DO NOT APPROVE**.
- No local source files, generated crop previews or browser screenshots were produced. No WCAG contrast ratio was measured. No production CSS, image URL, metadata, alt text or attribution changed.
- **Next action:** if a true local crop test is still required, obtain the source file through an accessible user/browser download path or a user-provided upload; then render the actual guide at desktop and mobile viewport sizes, test text contrast on those rendered pixels, and prepare the CC BY 4.0 attribution block before changing production.
- Overall website readiness remains **67%**. Stage 80 establishes a fresh pixel review and a stronger candidate ranking, but does not close the production visual approval gate.


## Stage 81 — Candidate B full preview composition and focal-point review (31 December 2026)

- Reopened the exact Candidate B Commons page and directly opened its 960 × 720 px preview in the image viewer. The visible pixels show a high viewpoint across Lake Wakatipu: the lake occupies the central frame, mountain ranges span both sides and the far distance, and a peninsula/lakeside settlement sits left of centre. The lower foreground contains prominent buildings/roofs, a railing, snow/ground and a curved road/driveway. This is a genuine visual review of the preview, not a conclusion based only on the filename or description.
- **Composition assessment:** the lake and mountains make the location recognisable and provide strong landscape context. However, the substantial lower foreground infrastructure is visually busy and competes with the lake; the settlement is relatively small and left of centre. A desktop crop could reduce some foreground clutter by cropping from the bottom, but a centred 16:9 cover also removes vertical context and its exact focal balance needs rendering. A narrow portrait crop centred on the lake would retain the water/mountain centre but discard much of the left settlement and peripheral mountain context. The source is not an ideal all-purpose hero composition without art-directed positioning.
- **Crop geometry check:** for a 4:3 source in a 16:9 cover, retaining the full source width requires a frame height equal to 75% of source height; 25% of source height is removed. For a 4:5 portrait cover, retaining full source height displays 60% of source width; 20% is removed from each side if centred. These are geometric bounds only. No local original file, CSS-rendered crop, browser screenshot or viewport-specific focal-point measurement was produced.
- **Text and accessibility:** no colour sampling or WCAG contrast calculation was performed. The current CSS gradient overlay (left dark overlay alpha 0.88, right alpha 0.32) is not sufficient evidence by itself that the actual heading/body text will pass contrast at every point over this photograph.
- **Attribution draft only — not published:** “Lake Wakatipu, Queenstown” by Summ23, via Wikimedia Commons, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). If the image is cropped or otherwise adapted, identify the change accurately (for example, “cropped for the hero image”). The attribution should link to the original Commons file page: https://commons.wikimedia.org/wiki/File:Lake_Wakatipu,_Queenstown.jpg. This is a draft credit; no attribution has been added to the live guide.
- **Stage decision:** Candidate B remains a genuine Queenstown image with first-party Commons creator/source/licence evidence and a directly inspected preview, but its lower foreground clutter and off-centre settlement make it a **CONDITIONAL CANDIDATE, NOT APPROVED FOR PRODUCTION**. Candidate A remains unsuitable for a cover hero due to extreme panorama crop loss. The current production Queenstown hero remains flagged **LIKELY DESTINATION MISMATCH — DO NOT APPROVE**.
- **No production changes:** no image URL, CSS, Open Graph/Twitter metadata, alt text or attribution was changed. No claim is made that the image was locally downloaded or tested in a browser.
- **Next action:** seek a naturally composed Queenstown photograph with a central lake/town focal point and less foreground infrastructure, while retaining Candidate B as a fallback. Only after a candidate is available as a local image should the actual guide be rendered at desktop and mobile sizes and contrast be measured.
- Overall website readiness remains **67%**. Stage 81 narrows the visual assessment but does not close the Queenstown image approval gate.


## Stage 82 — Queenstown hero candidate C/D source and composition screening (31 December 2026)

- **Candidate C:** [Lake Wakatipu & Remarkable Mountains.jpg](https://commons.wikimedia.org/wiki/File:Lake_Wakatipu_%26_Remarkable_Mountains.jpg), by Donaldytong. Commons records own work, 8 March 2008, original 2,263 × 1,446 px (1.56:1), and CC BY-SA 3.0. The licence requires attribution, a link to the licence and indication of changes; adaptations must be shared under the same or a compatible licence. The 960 × 613 px preview was directly opened and visually inspected. It shows open lake water across the foreground, a tree-covered island/shoreline, and the Remarkables behind it beneath a large cloud bank. It is visually clean and the lake/mountain subject remains central, but **Queenstown town itself is not visible** in the inspected frame. The 1.56:1 source is reasonably adaptable to a wide desktop frame, though a 16:9 crop removes about 12% of source height in total; a 4:5 portrait cover retains about 45% of source width if full source height is retained, so mobile cropping is still substantial. This is a strong Lake Wakatipu scenic image, not yet a strong all-purpose Queenstown destination cover.
- **Candidate D:** [Queenstown and Lake Wakatipu.JPG](https://commons.wikimedia.org/wiki/File:Queenstown_and_Lake_Wakatipu.JPG), credited on Commons to Floreana (M. Falk), self-photographed 9 March 2012 from the platform next to the Skyline Restaurant. Commons records original 4,000 × 3,000 px (4:3) and a public-domain dedication by the author. This offers a useful rights position and the file description explicitly identifies both Queenstown and Lake Wakatipu. However, the thumbnail endpoint could not be opened by the image viewer in this review, so its pixels, focal point, visual quality and responsive crops have **not** been inspected. It is a metadata-screened lead only, not a visually approved candidate.
- **Candidate C decision:** keep as a **SCENIC BACKUP ONLY**; do not approve as the main Queenstown hero because the visible frame does not show the town and the mobile crop would be restrictive. **Candidate D** is the most promising next inspection lead because it combines Queenstown-specific description, a 4:3 original and a public-domain dedication, but its actual pixels must be viewed before any decision.
- **No production changes:** no image URL, CSS, Open Graph/Twitter metadata, alt text or attribution changed. No source file was downloaded locally, no local responsive crop or browser screenshot was generated, and no WCAG contrast measurement was performed. Candidate C's ShareAlike obligation must be considered before publishing any adapted crop; Candidate D's public-domain claim is based on the uploader's Commons declaration and should retain a source/credit record.
- **Next action:** obtain and inspect Candidate D's actual image pixels (or another Queenstown-specific 4:3/landscape image with a viewable preview), then perform genuine desktop/mobile crop and text-contrast tests before touching production assets.
- Overall website readiness remains **67%**. Stage 82 improves the candidate shortlist but does not close the Queenstown hero approval gate.


## Stage 83 — Candidate D direct original-pixel inspection and crop suitability (31 December 2026)

- **Direct pixel inspection completed:** opened the exact original upload URL linked from the Candidate D Commons record, rather than relying on its title or thumbnail metadata. The visible original is a 1,000 × 750 rendered image view of the 4,000 × 3,000 source. It shows a broad elevated view of Queenstown: built-up town and streets fill much of the lower-left/lower-centre, Lake Wakatipu and its bays occupy the middle and right, the peninsula/island sits near the centre, and the Remarkables form a continuous mountain backdrop. This directly confirms the image depicts Queenstown and Lake Wakatipu.
- **Composition assessment:** unlike Candidates A–C, this image includes both the town and the lake/mountains in one frame. The main town is concentrated in the lower-left and lower-centre, with lake/island/mountain context above and to the right. The image is bright and clear, though the lower foreground contains dense buildings and roads. It is an elevated panoramic town view rather than a close-up or dramatic waterfront photograph.
- **Responsive crop geometry:** the 4:3 source cropped to 16:9 can retain the full width while removing 25% of source height in total; a centred crop removes approximately 12.5% from the top and bottom. This should retain the town, lake and mountain layers, subject to exact focal position. A 4:5 portrait cover retaining full source height shows 60% of source width (approximately 20% removed from each side if centred). The central crop should retain the central town, peninsula, lake and mountains, but will remove some of the wider town at far left and lake at far right. These are geometric assessments, not browser-rendered site screenshots.
- **Source and rights evidence:** Commons identifies the photographer as Floreana (M. Falk), source as self-photographed, capture date 9 March 2012, original 4,000 × 3,000 px, and records the author's worldwide public-domain dedication. Commons also links its source attribution history to German Wikipedia. The page and image are available at https://commons.wikimedia.org/wiki/File:Queenstown_and_Lake_Wakatipu.JPG and https://upload.wikimedia.org/wikipedia/commons/d/d3/Queenstown_and_Lake_Wakatipu.JPG. A credit such as “Photo: Floreana (M. Falk), via Wikimedia Commons; dedicated to the public domain by the author” is prudent provenance, even where no licence attribution is legally required. Retain the source link and rights declaration in the asset record.
- **Decision:** Candidate D is now the **LEADING QUEENSTOWN HERO CANDIDATE**. It is the first screened candidate in this review series that visibly contains Queenstown town, Lake Wakatipu and the mountain backdrop together, has a flexible 4:3 composition and a recorded public-domain dedication. It is **NOT YET APPROVED FOR PRODUCTION**: the exact site CSS crop at desktop/mobile viewport sizes, text contrast over the selected text area, image delivery/availability and final credit treatment still need validation. Candidate B remains a conditional backup; Candidate C is scenic backup only; Candidate A remains unsuitable for a cover hero.
- **No production changes:** no image URL, CSS, Open Graph/Twitter metadata, alt text or attribution changed. The original image was visually inspected through the direct Wikimedia upload URL, but it was not downloaded to the project workspace and no local crop files or browser screenshots were generated. No WCAG contrast ratio was measured.
- **Next action:** Stage 84 should test Candidate D against the actual Queenstown hero layout and mobile/desktop crops, ideally using the real image bytes and rendered page. If local download or browser rendering remains unavailable, preserve the candidate as pending rather than claiming visual QA has passed.
- Overall website readiness remains **67%**. Stage 83 materially improves the candidate decision but does not close the live image approval gate.


## Stage 84 — Candidate D against the actual Queenstown guide layout (31 December 2026)

- **Current implementation rechecked:** fetched the live repository versions of `destinations/queenstown/index.html` and `assets/css/city-guides.css`. The guide's hero is `.directory-hero.destination-hero.queenstown-hero`; the CSS still points to Unsplash ID `photo-1507699622108-4be3abd695ad`, with a left-to-right dark gradient and `center 48%/cover`. The page's Open Graph and Twitter image metadata also still point to that same existing Unsplash image. No Candidate D image or attribution is referenced by the live page.
- **Hero content/layout implications:** the heading and introductory copy are part of the content-driven hero, not an image-only fixed-ratio panel. The existing shared hero uses desktop padding `105px 10vw 90px` and mobile padding `80px 7vw 65px`; it does not define a separate mobile background position or a fixed 16:9 / 4:5 crop. Consequently, the visible crop depends on viewport width, text wrapping and the resulting hero height. A simple 16:9 or 4:5 calculation is only a bound, not an exact reproduction of the rendered page.
- **Candidate D fit assessment:** its 4:3 image includes town, lake and mountain layers. A centred desktop cover crop is geometrically plausible, but exact positioning is not validated. On narrow screens, the 4:3 background is likely to lose more of the outer town/lake context as the content-driven hero becomes relatively tall. A mobile-specific focal position or separate mobile asset may be needed after a real rendered preview. Do not select a final CSS background position from geometry alone.
- **Contrast/accessibility gate:** the existing overlay is dark on the left (alpha 0.88) and weaker on the right (alpha 0.32). This does not establish text contrast over Candidate D; no rendered-pixel sampling, WCAG contrast ratio, keyboard or screen-reader check was performed. Text placement and contrast need to be tested on the actual composite.
- **Production and QA decision:** Candidate D remains the leading source candidate but **NOT APPROVED FOR PRODUCTION**. Its original pixels and source rights record were inspected in Stage 83; however, no local file, browser screenshot, responsive rendered preview or contrast measurement is available in this stage. The current Unsplash hero and social metadata remain unchanged pending that QA. The source URL was not confirmed as the live browser's successfully delivered asset by this repository inspection.
- **Next action:** Stage 85 should obtain a local copy of Candidate D through an accessible download/upload path or use a verifiable browser rendering capability, then capture the actual Queenstown guide at desktop and mobile viewport sizes. Test focal point, text contrast and image loading; only then decide whether to update the hero and OG/Twitter metadata together and add a visible/accessible credit.
- Overall website readiness remains **67%**. Stage 84 confirms the implementation constraints and keeps the incorrect/uncertain live image from being silently replaced without responsive and accessibility evidence.


## Stage 85 — Candidate D fresh direct-image preview and crop-risk decision (31 December 2026)

- **Fresh source preview opened:** the exact Wikimedia upload URL for Candidate D was opened directly and its image pixels rendered in the research viewer at 1,000 × 750 display resolution. The visible photograph confirms a wide elevated Queenstown view: the town occupies the lower-left and lower-centre; two prominent green/wooded peninsulas extend into Lake Wakatipu around the centre and lower-right; open water fills the middle/right; and a long mountain range forms the background. The image is bright, clear and destination-specific.
- **Desktop crop assessment:** a centred 16:9 cover crop of a 4:3 source retains the full width and 75% of source height. It would trim the sky/mountain upper edge and some lower foreground. The central peninsula, town, lake and mountain layers should remain, making a desktop crop plausible. However, the actual page's content-driven hero height and text wrapping mean the rendered crop may not be exactly 16:9; no screenshot of the live page was captured.
- **Mobile crop assessment:** a centred 4:5 crop retaining full source height displays 60% of source width and removes about 20% from each side. That would retain the central peninsula, lake, and part of the town, but remove outer town detail on the left and some open lake/mountain context on the right. Candidate D is still a viable mobile source only if the focal point is deliberately set and the live text block does not obscure the important centre. A separate mobile asset may produce a better result.
- **Download/render limitation:** attempted to download the exact original upload into the working environment, but the download operation failed. The live Queenstown page itself was not accessible to the page-rendering viewer. Therefore no local responsive crop files, real desktop/mobile browser screenshots, rendered composite colour samples, image-loading test from the production browser, or WCAG contrast ratios could be produced. Do not interpret the source-image preview as proof of the website's actual rendering.
- **Rights/provenance:** Candidate D's Commons record remains the source of the public-domain dedication and creator information. Keep a provenance credit/source link even if the author's dedication does not legally require attribution. Do not strip the source record.
- **Stage decision:** Candidate D remains the **LEADING CANDIDATE**, and its desktop composition is plausible. Mobile crop is **CONDITIONALLY PLAUSIBLE**, not verified. It remains **NOT APPROVED FOR PRODUCTION** until the actual page can be rendered at desktop and mobile widths and text contrast/focal positioning are checked. No production CSS, image URL, OG/Twitter metadata, alt text or attribution changed.
- **Next action:** Stage 86 should use a browser/device rendering path or a user-provided copy of the source image to produce actual desktop and mobile page previews. If that path is unavailable, continue with another destination image source task rather than making an unsupported production change.
- Overall website readiness remains **67%**. Stage 85 narrows the visual decision but leaves responsive and accessibility QA incomplete.


## Stage 86 — Independent direct-upload verification and final pre-production gate (31 December 2026)

- **Independent direct image access:** opened the exact Wikimedia upload URL for Candidate D through a separate web image viewer. Unlike the earlier failed container download attempt, this returned the actual image pixels (displayed at 1,000 × 750). The view independently confirms the 4:3 Queenstown panorama: town and urban blocks across the lower-left/lower-centre, the lake and two wooded peninsulas across the centre/right, and the mountain range behind. This independently verifies that the exact upload endpoint is reachable through the image viewer and that the image content is destination-relevant. It does **not** prove that the image has been downloaded into the project or that it loads from a browser using the site's production CSS.
- **Production page access check:** attempted to open https://cicantravel.com/destinations/queenstown/ through the available page viewer; it returned inaccessible. The existing Unsplash background URL also returned inaccessible through that viewer. These failures are limitations of this inspection route and are not proof that the URLs are broken for ordinary visitors.
- **Current repository implementation reconfirmed:** Queenstown CSS remains the existing Unsplash ID `photo-1507699622108-4be3abd695ad`, with `center 48%/cover` and the existing dark gradient. The guide's OG/Twitter image metadata still uses the same ID. Candidate D is not referenced in CSS or metadata. No changes were made to production assets.
- **Visual decision refined:** Candidate D's source composition is confirmed as a strong destination-specific overview image because it includes town, lake and mountain layers. It remains plausible for desktop; its narrower mobile crop still risks losing outer town and lake context. No exact responsive focal point can be responsibly selected without a rendered page screenshot. The current text overlay also cannot be contrast-approved from the source image alone.
- **Rights record:** continue to retain the Commons page and author public-domain dedication as provenance. A concise visible credit remains recommended as good source practice, even if the author's public-domain dedication does not require attribution.
- **Stage decision:** Candidate D is the **preferred source candidate, not production-approved**. The direct upload itself is reachable and the image content is verified; the website integration, live delivery, desktop/mobile crop, text contrast and attribution presentation remain untested. No CSS, image URL, OG/Twitter metadata, alt text or attribution changed.
- **Next action:** Stage 87 should switch to a verifiable implementation-level task that does not require pretending to have browser screenshots: inspect the Queenstown guide's existing semantic structure and image metadata, define a precise production change checklist, and keep the hero untouched until a genuine browser/device preview or local source asset is available.
- Overall website readiness remains **67%**. Stage 86 strengthens source availability evidence but does not close the production visual/accessibility gate.


## Stage 87 — Queenstown hero production acceptance checklist (31 December 2026)

- Added `docs/queenstown-hero-production-checklist.md` as a controlled pre-production gate for Candidate D. It records the exact Commons source identity and provenance requirements, original/derivative acquisition checks, responsive crop evidence, contrast/accessibility checks, coordinated CSS and social-metadata updates, deployment verification, and rollback criteria.
- The checklist explicitly prevents a source-image preview from being treated as production browser evidence. It requires actual desktop and mobile page screenshots, local derivative verification, measured contrast, and a successful deployment of the exact change before approval.
- Reconfirmed the current implementation targets: `.queenstown-hero` in `assets/css/city-guides.css` and `og:image`/`twitter:image` in `destinations/queenstown/index.html`. The current Unsplash URL remains in place. Candidate D has not been introduced into production.
- No local source asset, responsive screenshot, browser delivery test or WCAG contrast result was available in this stage. Accordingly, no acceptance checkbox is represented as completed and the candidate remains **NOT APPROVED FOR PRODUCTION**.
- **Stage decision:** production change is now specified and gated; visual/accessibility evidence remains the blocker. No CSS, HTML metadata, visible credit or image asset was changed.
- Overall website readiness remains **67%**. Documentation of a gate does not close the underlying image QA work or imply production readiness.


## Stage 88 — Candidate D crop geometry study and acquisition retry (31 December 2026)

- Reopened the exact original Wikimedia upload and Commons file page. The image pixels were visible again in the inspection viewer. The Commons record specifies a 4,000 × 3,000 JPEG (4:3), 4.95 MB, photographed by Floreana (M. Falk) on 9 March 2012, and released into the public domain by its author.
- The Commons page also displays source checksum metadata (SHA-1 `9949d91eaf66fbc6355fbbf18c1fa1a81c53c9f3`). This is recorded as source-page metadata only; no local file was downloaded and no project checksum was calculated.
- Retried direct local acquisition through the available container download route. It failed again. No local original, derivative, optimised asset or browser crop preview exists.
- Added `docs/queenstown-candidate-d-crop-study.md` with crop geometry derived from the verified source dimensions: desktop 16:9 retains 4,000 × 2,250 pixels; mobile 4:5 retains 2,400 × 3,000 pixels. The study identifies a left-biased mobile test window (x=480–2,880) as a hypothesis to compare against a centred crop, not a final focal setting.
- The geometry analysis supports a plausible desktop composition and a potentially better left-biased mobile test. It does not substitute for an actual CSS render, page screenshot or accessibility measurement.
- **Decision:** Candidate D remains preferred but **NOT APPROVED FOR PRODUCTION**. Existing Queenstown CSS and OG/Twitter metadata remain untouched. No local image, crop or derivative has been committed.
- Overall website readiness remains **67%**. The acquisition and responsive visual QA gates remain open.


## Stage 89 — Actual CSS cover geometry and responsive risk assessment (31 December 2026)

- Reopened the Commons file page and original upload. The image viewer again displayed the actual pixels; the page identifies the 4,000 × 3,000 JPEG and the author's public-domain dedication. A direct download into the working container failed again, so no local asset or derivative was produced.
- Re-fetched `assets/css/destinations.css`, `assets/css/city-guides.css`, `assets/css/styles.css` and the Queenstown production checklist. Confirmed the destination hero is content-height-driven with desktop padding `105px 10vw 90px`, mobile padding `80px 7vw 65px`, and no fixed aspect ratio. The Queenstown rule remains `center 48%/cover`; no separate mobile focal position exists.
- Identified a key limitation in the earlier Stage 88 illustration: 16:9 and 4:5 crop windows are not the actual CSS `cover` crop. Because hero height depends on text wrapping and viewport, the visible source bounds vary. A tall mobile hero may crop more horizontally than the 4:5 illustration suggests.
- Added `docs/queenstown-css-cover-geometry.md` with the cover calculation, exact source/CSS facts, and a four-viewport QA matrix (1440×900, 768×1024, 390×844, 360×800).
- **Decision:** this is source and stylesheet analysis, not a live page rendering. Candidate D remains preferred but **NOT APPROVED FOR PRODUCTION**. No production CSS, page metadata, image URL, credit or asset changed.
- Overall website readiness remains **67%**. Browser/device QA and reliable local acquisition remain open.


## Stage 90 — Isolated browser crop preview created (31 December 2026)

- Created `previews/queenstown-candidate-d.html`, a standalone, non-production HTML preview using the exact Wikimedia original-upload URL. It contains desktop, tablet and mobile test panels, each with a documented test height/focal position and the actual Queenstown hero heading/description treatment.
- The preview is isolated from the production Queenstown page and does not modify `assets/css/city-guides.css`, `destinations/queenstown/index.html`, social metadata or live content.
- The preview includes a clear warning that its panel heights and focal positions are illustrative and are not pixel-identical to the live guide. It also provides a link to the original Commons provenance page.
- The preview source was committed and then re-fetched from GitHub for content verification. This verifies the HTML source only; it does not yet verify that GitHub Pages has deployed it, that the Wikimedia image loads in a user's browser, or that its crops/contrast are acceptable.
- **Decision:** a practical browser-based test route now exists without changing production. Candidate D remains **NOT APPROVED FOR PRODUCTION** until the preview is opened after deployment and reviewed at actual device widths; the real guide still needs separate final QA.
- Overall website readiness remains **67%**. The preview page is a test aid, not a closed production QA gate.


## Stage 91 — Preview workflow failure and validator correction (31 December 2026)

- Checked the preview commit's GitHub Actions status. Validation run 52971928953 completed with **failure**; the paired deployment run 52971926847 was cancelled. The preview page source is present in GitHub, but public Pages delivery and image loading are not verified. The available page viewer could not open the preview URL; this is not proof of visitor-side failure.
- Inspected `scripts/validate-site.mjs`. Its production HTML inventory counted every HTML file and expected exactly 16 production pages. Adding the standalone preview under `previews/` caused it to be counted as a seventeenth production page.
- Corrected the validator to exclude `previews/` HTML files from the production page inventory. Re-fetched the validator and verified the exclusion is present.
- Fix commit: `62e79dbf4ee6c840fc552040b76b6748532fb365`. Added `docs/stage-91-preview-validator-correction.md` documenting the failure, cause, correction and remaining limitations.
- The correction has not yet been confirmed by a completed successful Actions run. No claim of passing validation or deployment is made.
- No production Queenstown CSS, metadata, image URL, credit or accessibility content changed. Candidate D remains **NOT APPROVED FOR PRODUCTION**.
- Overall website readiness remains **67%**. The next check is the Actions result for the validator correction, followed by public preview delivery and real-browser crop review.


## Stage 92 — Latest Pages deployment confirmation and public preview access check (31 December 2026)

- Rechecked the GitHub Actions history. The Pages build-and-deployment run for commit `6780dd9a01bdef772f7a032460c9dbbfef64487a` completed with **success** (run 52972110440). That commit includes the isolated Queenstown preview, validator correction and Stage 91 documentation. The intervening Pages run for commit `47940b9f40d9584e3fe789142bb99dd715ba803d` was cancelled, but the later successful run supersedes it.
- Re-fetched `previews/queenstown-candidate-d.html` from the main branch and confirmed its source still references the exact Candidate D Wikimedia upload and includes desktop/tablet/mobile panels.
- Attempted to open the deployed preview URL through the available page viewer; it returned inaccessible. Also attempted a direct HTTP request from the working container, but the container had no DNS/network resolution. These are inspection-environment limitations, not evidence that the GitHub Pages URL or Wikimedia image is broken for visitors.
- **Deployment evidence:** GitHub Pages build/deployment completed successfully for the latest commit containing the preview. **Runtime evidence:** still unavailable; no HTTP response, browser screenshot, image request status or actual crop review was obtained.
- No production Queenstown CSS, metadata, image URL, credit or accessibility content changed. Candidate D remains **NOT APPROVED FOR PRODUCTION** until a browser/device review confirms actual image delivery, crop and text contrast.
- Overall website readiness remains **67%**. The next step is a real-device opening of the preview URL and review of desktop/tablet/mobile panels; if the user can open it, collect the observed result before any production change.


## Stage 93 — Queenstown preview image loading and crop visibility (31 December 2026)

- Reworked the non-production Candidate D preview to use semantic image elements with descriptive alt text, rather than CSS background images.
- Added visible browser-side load/error status indicators and distinct desktop (48%), tablet (45%) and mobile (38%) focal positions.
- Re-fetched the preview from GitHub and verified the image source, load/error handlers and crop-position rules.
- Stage 92 Pages deployment completed successfully: run 52972957638, commit `6ade7c96d19557e2439340d735a67bc5f8e29d6f`.
- Stage 93 validation and Pages workflows were queued at the time of the record; completion not yet confirmed.
- No browser image-load result, screenshot or actual responsive crop has been independently inspected. Candidate D remains **NOT APPROVED FOR PRODUCTION**; production CSS and metadata are unchanged.
- Overall website readiness remains **67%**. See `docs/stage-93-queenstown-preview-image-status.md`.


### Stage 93 deployment confirmation addendum (31 December 2026)

- Source validation succeeded: run 52974314842 for preview commit `98c7630b877f07549014224a1c227e77f2096630`.
- GitHub Pages build and deployment succeeded: run 52974345250 for asset-register commit `23b739dd3262a5ea828ac590907cd615d8610004`; build, artifact upload and deploy jobs all passed.
- The validation workflow includes live HTTP checks for the custom-domain homepage, sitemap, Google verification file and robots.txt. Those passed. It does not test the Queenstown preview image request or visual crop.
- Candidate D remains **NOT APPROVED FOR PRODUCTION** pending real-browser image-load, crop and accessibility review. No production hero asset changed.


## Stage 94 — Destination hero background coverage inventory (31 December 2026)

- Compared the hero class on all 12 destination guide HTML pages with their loaded production CSS.
- Confirmed all 12 pages have a matching hero class and background treatment.
- Nine destinations use photo URLs (Dublin plus Tokyo, New York City, Mexico City, Sydney, Queenstown, Rio de Janeiro, Cape Town and Marrakech).
- Bangkok, Paris and Rome use deliberate CSS gradients; no photo is currently configured for those three.
- Source-level selector and rule coverage was checked. Remote image HTTP availability, subject accuracy, image rights and responsive visual crops were not established by this inventory.
- No production CSS was changed. Queenstown's current hero remains under review; Candidate D is not production-approved.
- See `docs/stage-94-destination-hero-background-inventory.md`. Overall website readiness remains **67%**.


## Stage 95 — Queenstown hero source identity verification (31 December 2026)

- Rechecked the production `.queenstown-hero` CSS source ID: `photo-1507699622108-4be3abd695ad`.
- Independent photo-credit evidence maps that exact Unsplash ID to an Auckland skyline/Sky Tower photograph, not Queenstown: https://www.cpdcouncil.com.au/credits
- This supports classifying the current Queenstown hero as a destination-subject mismatch. No production CSS was changed in this stage.
- Reconfirmed Candidate D's Commons file record: Floreana (M. Falk), own photograph dated 9 March 2012, 4,000 × 3,000 px, public-domain dedication by the author, described as Queenstown and Lake Wakatipu from beside the Skyline Restaurant: https://commons.wikimedia.org/wiki/File:Queenstown_and_Lake_Wakatipu.JPG
- Candidate D remains **NOT APPROVED FOR PRODUCTION** pending real-browser image delivery, responsive crop, contrast and accessibility review.
- See `docs/stage-95-queenstown-hero-source-identity.md`. Overall website readiness remains **67%**.


## Stage 96 — Queenstown wide-format hero candidate comparison (31 December 2026)

- Screened two Commons source records for Queenstown hero suitability.
- Candidate E, `Queenstown from top of the Gondola.jpg`, is 9,074 × 5,104 px (near 16:9), credited to Vishal Makwana and licensed CC BY 2.0. Attribution and change indication are required.
- Candidate F, `Lake Wakatipu from Queenstown gondola.jpg`, is 4,742 × 1,545 px (about 3.07:1), credited to Avenue and licensed CC BY-SA 3.0 (with GFDL also offered). Commons notes it is a six-photo stitched and retouched panorama.
- Candidate E is the first candidate for responsive testing due to its higher resolution and more flexible landscape ratio. Candidate F remains a secondary panorama.
- Neither candidate is production-approved. Actual pixel composition, desktop/tablet/mobile crop, contrast/accessibility and live delivery still require review. No production CSS or image URL changed.
- Full findings: `docs/stage-96-queenstown-wide-hero-candidate-comparison.md`.
- Overall website readiness remains **67%**.


## Stage 97 — Queenstown hero responsive crop geometry and visual-review gate (31 December 2026)

- Calculated representative crop geometry for Candidate E (9,074 × 5,104 px, near 16:9): it fits a 16:9 desktop frame with negligible crop; a centred 4:5 portrait crop preserving full source height retains about 4,083 px of width and removes about 2,495 px from each side.
- Candidate F (4,742 × 1,545 px, about 3.07:1) is much less flexible for portrait display; a 4:5 crop preserving full height retains only about 1,236 px of width.
- These are mathematical examples, not screenshots or measured production container crops.
- The current inspection environment did not provide a reliable rendered view of Candidate E's full-resolution pixels or a real-browser preview. Composition, actual responsive crop, text contrast, image delivery and accessibility remain unverified.
- Candidate E remains the lead test candidate; Candidate F is secondary. Neither is production-approved. No production CSS or metadata changed.
- Full record: docs/stage-97-queenstown-hero-responsive-crop-review.md.
- Overall website readiness remains **67%**.


## Stage 98 — Isolated Queenstown Candidate E preview (31 December 2026)

- Added `previews/queenstown-candidate-e.html`, a separate non-production preview with desktop, tablet and mobile test panels, semantic alt text, browser-side image load/error indicators and a source credit.
- The source is Vishal Makwana's Commons photograph, recorded as CC BY 2.0. The preview includes attribution/licence/change-notice wording.
- The preview uses the Commons Special:FilePath redirect endpoint, not an unverified upload.wikimedia.org hash URL.
- Preview source and Stage 98 record are committed and re-fetched. Browser image loading, actual visual crop, contrast and accessibility have not yet been verified.
- Candidate E remains NOT APPROVED FOR PRODUCTION. Production Queenstown CSS, HTML and social metadata are unchanged.
- Preview: https://cicangeorgealin.github.io/CICAN-TRAVEL/previews/queenstown-candidate-e.html
- Full record: `docs/stage-98-queenstown-candidate-e-preview.md`.
- Overall website readiness remains **67%**.


## Stage 99 — Candidate E preview deployment and source-level QA (31 December 2026)

- GitHub Pages run `52977058477` succeeded for asset-register commit `7f8501384b8e75d2503455ce34461f9c297c9300`; build, artifact upload and deploy jobs all passed.
- Re-fetched the Candidate E preview HTML and checked its title, Commons Special:FilePath image source, three semantic alt attributes, desktop/tablet/mobile panel rules and browser-side image load/error status logic.
- These are source-level checks only. The available web inspection environment could not open the deployed preview or Commons file page; actual browser image loading, responsive visual crops, contrast and accessibility remain unverified.
- Candidate E remains NOT APPROVED FOR PRODUCTION. Production Queenstown CSS, HTML and social metadata remain unchanged.
- Preview: https://cicangeorgealin.github.io/CICAN-TRAVEL/previews/queenstown-candidate-e.html
- Full record: docs/stage-99-queenstown-candidate-e-deployment-qa.md.
- Overall website readiness remains **67%**.


## Stage 100 — Automated live preview and image-endpoint smoke checks (31 December 2026)

- Extended `scripts/validate-site.mjs` with a live HTTP check for the deployed Candidate E preview HTML and a HEAD request to the Commons Special:FilePath endpoint. The latter follows redirects and requires a successful image/* content type.
- The checks execute only in the existing live-site validation path; pull-request source-only behaviour is unchanged.
- This verifies HTTP/source availability only, not browser rendering, actual crop, contrast or accessibility. The image request uses HEAD and does not fetch/decode the full image body.
- Code commit: `d3716d41b5b1d38822425cda85c4cb65f860b838`. Workflow execution of the new checks is pending; do not mark them passed until the run reports results.
- Candidate E remains NOT APPROVED FOR PRODUCTION; no production Queenstown page/CSS/metadata changed.
- Full record: docs/stage-100-queenstown-preview-live-smoke-checks.md.
- Overall website readiness remains **67%**.


## Stage 101 — Candidate E validation root-cause fix (31 December 2026)

- Inspected failed validation run `52978972966`: all source checks, core live-site checks, image endpoint check (HTTP 200 image/jpeg), and all 16 sitemap-page checks passed. Only the preview content assertion failed.
- Root cause: image-count regex was over-escaped (`/<img\\\\b/g` in the JavaScript source text) and therefore failed to count `<img>` tags correctly.
- Corrected the expression to a real word-boundary regex, standardised all preview image panels on Commons Special:FilePath, and corrected the visible Candidate E photographer credit to Vishal Makwana.
- Preview commit: `5c468998412ebd358c7bf529a8195b0f3c67d1e2`; validator commit: `951b575b06de2b8380abfea69eeaa823c4a77676`.
- Corrected workflow execution is pending; browser rendering, visual crop and accessibility remain unverified. Candidate E remains NOT APPROVED FOR PRODUCTION.
- Full record: docs/stage-101-queenstown-validation-root-cause-fix.md.
- Overall website readiness remains **67%**.


## Stage 102 — Candidate E preview attribution and accessible load status (31 December 2026)

- Confirmed Stage 101 Pages deployment succeeded (run `52982479600`) and its live validation passed the Candidate E preview/image endpoint checks.
- Commons source record confirms Vishal Makwana, 24 December 2019, 9,074 × 5,104 px and CC BY 2.0; original Flickr source is recorded on the Commons page.
- Updated all three preview image status indicators with `role="status"` and `aria-live="polite"`; added a direct CC BY 2.0 licence link and clarified no intentional image edits / no production approval.
- Preview update commit: `f8a7b1624bb394e2d403bb5ad5a1740fd65906a0`.
- This is source-level accessibility and attribution work only. New Pages deployment, browser screenshots, actual responsive crop, contrast and screen-reader testing remain outstanding. Candidate E remains NOT APPROVED FOR PRODUCTION.
- Full record: docs/stage-102-queenstown-preview-attribution-accessibility.md.
- Overall website readiness remains **67%**.


## Stage 103 — Wikimedia rate-limit handling (31 December 2026)

- Stage 102 Pages deployment succeeded (run `53037400797`). Its Site validation run `53037383790` failed only because Wikimedia Commons returned HTTP 429 to the image HEAD request; the preview HTML, core live endpoints and all 16 sitemap pages passed.
- The same image endpoint returned HTTP 200 and image/jpeg in prior successful run `52982453367`, so the 429 is treated as transient external rate limiting, not proof of an unavailable image.
- Updated `scripts/validate-site.mjs`: image/* success remains PASS; HTTP 429 is now a non-fatal WARN/inconclusive; other failures remain failures.
- Validator commit: `1847474d2469da8e7bc250400043765a56516944`.
- Updated workflow execution is pending. This change does not claim the image is loaded in a browser. Visual crop, contrast and accessibility remain unverified; Candidate E remains NOT APPROVED FOR PRODUCTION.
- Full record: docs/stage-103-wikimedia-rate-limit-handling.md.
- Overall website readiness remains **67%**.


## Stage 104 — Successful image endpoint verification and stronger preview assertions (1 January 2027)

- Stage 103 Pages deployment run `53045957204` succeeded; Site validation run `53045941598` succeeded. Logs confirm preview HTTP 200, image endpoint HTTP 200 `image/jpeg`, all 16 sitemap pages valid and all source checks passed.
- Strengthened the live preview assertion to require three image elements, three descriptive alt attributes, three accessible live status indicators, Vishal Makwana attribution and the CC BY 2.0 licence link.
- Validator commit: `1feb956fd71c3f9106b5843140dae5038ebdf567`.
- Updated workflow execution pending. Browser screenshots, visual crop, contrast and keyboard/screen-reader checks remain outstanding. Candidate E remains NOT APPROVED FOR PRODUCTION.
- Full record: docs/stage-104-queenstown-preview-accessibility-assertions.md.
- Overall website readiness remains **67%**.


## Stage 105 — Candidate E preview structural accessibility and provenance audit (1 January 2027)

- Re-fetched preview HTML and passed eight source-level checks: three images, descriptive alt text on all three, three ARIA live status elements, eager loading, load/error handlers, photographer attribution, CC BY 2.0 link and Commons source link.
- Pages deployment run `53104307573` succeeded. Strengthened Site validation run `53104292290` passed the preview assertion; Wikimedia returned HTTP 429 in that run and was correctly marked warning/inconclusive. Previous Stage 103 run `53045941598` recorded HTTP 200 and image/jpeg.
- Attempted page inspection of the deployed preview but the tool could not access it. No actual browser screenshot, image decoding, responsive crop, pixel contrast or assistive-technology test is claimed.
- Candidate E remains NOT APPROVED FOR PRODUCTION; production Queenstown page/CSS/social metadata unchanged.
- Full record: docs/stage-105-queenstown-preview-structural-audit.md.
- Overall website readiness remains **67%**.


## Stage 106 — Deployed preview access and visual QA evidence gate (1 January 2027)

- Confirmed Stage 105 asset-register commit `9d44b1a48b31d7a96f785452c00d2c757cdd563a` deployed successfully via Pages run `53105143463`.
- Attempted to open the live Candidate E preview through the page-inspection service; it returned an inaccessible-page error without page content or a rendered image. This is a tooling limitation, not evidence that the site is broken or working.
- Formalised real-browser evidence requirements for 1440×900 desktop, 768×1024 tablet and 390×844 mobile: image status/natural width, landmark retention, focal crop, text contrast (WCAG 2.2 AA), overlap, visible source credit/licence, keyboard navigation and screen-reader status announcements.
- No screenshot, visual crop, pixel contrast or assistive-technology result is claimed. Candidate E remains NOT APPROVED FOR PRODUCTION; production files unchanged.
- Full record: docs/stage-106-queenstown-visual-qa-evidence-gate.md.
- Overall website readiness remains **67%**.


## Stage 107 — Responsive preview and image-status regression assertions (1 January 2027)

- Strengthened the live Candidate E preview assertion to require the responsive viewport declaration, desktop/tablet/mobile panels, image load/error listeners and non-zero natural-width success condition.
- Existing checks for three images, descriptive alt text, three polite status indicators, Vishal Makwana attribution and CC BY 2.0 remain in place.
- Validator commit: `fc1329e1701fe16fd79a48299f13599769e36ac1`.
- Stage record: `docs/stage-107-queenstown-preview-regression-assertions.md`.
- These source checks do not replace browser visual QA. Candidate E remains NOT APPROVED FOR PRODUCTION; production Queenstown page/CSS/social metadata unchanged.
- Overall website readiness remains **67%**.


## Stage 108 — Queenstown preview validator regex correction (1 January 2027)

- Diagnosed Stage 107 Site validation failure: the live preview returned HTTP 200 but the image-tag assertion failed because its regular expression was over-escaped.
- Corrected the image-tag word-boundary expression. Validator commit: `89dd37b00ca30262278c01d695c0dea4c07f50fd`.
- Validation run `53121497712` and Pages deployment run `53121496198` were still in progress when recorded; no pass is claimed yet.
- Browser visual QA remains outstanding. Candidate E remains NOT APPROVED FOR PRODUCTION; production Queenstown page/CSS/social metadata unchanged.
- Full record: `docs/stage-108-queenstown-validator-regex-correction.md`.
- Overall website readiness remains **67%**.


## Stage 109 — Successful live preview validation and Pages deployment (1 January 2027)

- Site validation run `53121497712` succeeded after the Stage 108 regex correction; logs confirm live preview HTTP 200 and expected content, image endpoint HTTP 200 `image/jpeg`, and all 16 sitemap pages valid.
- Pages deployment run `53121534219` succeeded; build, deploy and report-build-status jobs passed.
- Candidate E remains NOT APPROVED FOR PRODUCTION. Endpoint success does not replace real-browser visual QA; production Queenstown page/CSS/social metadata unchanged.
- Full record: `docs/stage-109-queenstown-live-validation-deployment.md`.
- Overall website readiness remains **67%**.


## Stage 110 — Queenstown Candidate E automated browser evidence (1 January 2027)

- Added Playwright Chromium responsive runtime checks and screenshot capture for 1440×900 desktop, 768×1024 tablet and 390×844 mobile.
- Browser workflow run `53198247321` passed. At all three viewports, all three preview images decoded at 9,074 × 5,104 px and overlay copy remained within its panel bounds.
- Uploaded three viewport screenshots as the 30-day Actions artifact [queenstown-responsive-browser-evidence](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53198247321/artifacts/18423524666).
- Site validation run `53198243820` and Pages deployment run `53198245884` succeeded.
- This confirms browser image decoding and panel geometry, not final landmark composition, WCAG contrast or assistive-technology compliance. Candidate E remains **NOT APPROVED FOR PRODUCTION** pending human screenshot review. Production Queenstown files unchanged.
- Full record: `docs/stage-110-queenstown-browser-evidence.md`. Overall website readiness remains **67%**.


## Stage 111 — Queenstown screenshot review and preview contrast correction (1 January 2027)

- Inspected the actual Stage 110 desktop/tablet/mobile PNG screenshots. The initial preview had weak text legibility against bright sky/lake areas despite successful browser geometry checks.
- Added explicit overlay/copy stacking (`z-index: 1/2`) in the isolated preview. Revised screenshots show stronger text contrast while retaining Queenstown town, lake, peninsula and mountain context at all three test viewports.
- Updated browser automation to wait for the deployed contrast CSS before capture, preventing stale screenshots during concurrent Pages deployment.
- Browser workflow run `53198760067` passed with `contrastLayerReady=true` at all viewports and all nine images decoded at 9,074 × 5,104 px. Site validation `53198760052` and Pages deployment `53198758361` succeeded.
- New evidence artifact: [Queenstown responsive screenshots](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53198760067/artifacts/18424089907).
- Candidate E remains **PENDING FINAL PRODUCTION-CROP REVIEW** because this preview does not reproduce the production guide's exact CSS/content dimensions. No production Queenstown files changed. Overall website readiness remains **67%**.
- Full record: `docs/stage-111-queenstown-visual-review-contrast-correction.md`.


## Stage 112 — Candidate E tested in actual Queenstown guide layout (1 January 2027)

- Playwright opened the live Queenstown destination page and overrode the hero background with Candidate E in-browser only. No production source files were changed.
- Browser workflow `53199129795` passed; site validation `53199129573` and Pages deployment `53199127331` passed.
- Candidate E decoded at 9,074 × 5,104 px at desktop, tablet and mobile. Actual hero dimensions: 1440×611, 768×535 and 390×548. Heading stayed within hero bounds.
- Visual review of the captured screenshots: Queenstown town, Lake Wakatipu, peninsula and mountain context remain recognisable; desktop and mobile composition are suitable for further approval review. Candidate E is a better destination match than the current Auckland skyline image.
- Decision: **visual fit PASS; production approval PENDING**. Visible attribution and CC BY 2.0 licence/source links for Vishal Makwana must be integrated and tested before replacing production CSS. No production hero or social metadata changed.
- Evidence: [Stage 112 browser screenshots](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53199129795/artifacts/18424849461). Full report: `docs/stage-112-queenstown-production-layout-candidate-e.md`.
- Overall website readiness remains **67%**.


## Stage 113 — Queenstown production hero replacement and attribution (1 January 2027)

- Replaced the mismatched Auckland skyline hero with Vishal Makwana's “Queenstown from top of the Gondola.jpg” (9,074 × 5,104 px), under CC BY 2.0.
- Added visible photographer/source attribution below the hero with links to the Commons file page and CC BY 2.0 licence. Updated Open Graph and Twitter large-image metadata to the same image source.
- Browser workflow `53199548119`, site validation `53199548090` and Pages deployment `53199546499` all succeeded.
- At desktop/tablet/mobile, image decoded successfully; attribution and both links were visible; heading stayed within hero bounds. Screenshot artifact: [Stage 113 browser evidence](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53199548119/artifacts/18425409129).
- **Candidate E approved and deployed as the Queenstown production hero.** Broader contrast/accessibility QA remains open. Overall website readiness: **68%**.
- Full report: `docs/stage-113-queenstown-hero-replacement-attribution.md`.


## Stage 114 — Destination hero inventory and browser-loading audit (1 January 2027)

- Playwright audited 11 live destination pages at 1440×900; Queenstown was separately verified in Stage 113. Audit run `53201639635` passed; site validation `53201639602` passed; Pages deployment `53201637604` was in progress at recording time.
- Eight photographic heroes (Tokyo, New York City, Mexico City, Dublin, Sydney, Rio de Janeiro, Cape Town and Marrakech) decoded successfully in Chromium.
- Bangkok, Paris and Rome use intentional gradient/solid hero backgrounds, with no photographic asset. Audit script now explicitly labels these as `gradient-or-solid` instead of silently treating an empty image list as a photo pass.
- No broken photographic hero was detected. Next visual opportunity: source and compare candidate photos for Bangkok, Paris and Rome before deciding whether to replace their designed gradients. No production images changed in this stage.
- Evidence: [11 destination browser screenshots](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53201639635/artifacts/18426641167). Full report: `docs/stage-114-destination-hero-inventory-audit.md`.
- Overall website readiness remains **68%**.


## Stage 115 — Bangkok photographic hero candidate research and browser test (1 January 2027)

- Candidate: `Wat Arun 2023.jpg`, photographer Radek Kucharski, captured 25 November 2023, original 6,711×3,775 px, CC BY 2.0. Commons source page confirms author, date, dimensions, Flickr source and licence: https://commons.wikimedia.org/wiki/File:Wat_Arun_2023.jpg.
- Browser workflow `53202063052` passed. Candidate decoded at desktop/tablet/mobile (1440×900, 768×1024, 390×844); hero dimensions 1440×620, 768×544, 390×557; heading stayed within bounds.
- Human review of captured screenshots: illuminated Wat Arun and riverfront are recognisable, composition suits the current dark hero treatment, and mobile crop remains legible/recognisable.
- Decision: candidate passes technical and initial visual screening; production approval remains pending visible attribution/licence integration. Candidate applied only in test browser. Bangkok production gradient, CSS and social metadata unchanged.
- Evidence: [Bangkok responsive candidate screenshots](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53202063052/artifacts/18426092819). Full report: `docs/stage-115-bangkok-hero-candidate.md`.
- Overall website readiness remains **68%**.


## Stage 116 — Bangkok production hero replacement and attribution (1 January 2027)

- Replaced Bangkok's gradient hero with Radek Kucharski's `Wat Arun 2023.jpg` (6,711×3,775 px), CC BY 2.0.
- Added visible photographer/source attribution and linked the Wikimedia Commons file page and CC BY 2.0 licence. Updated Open Graph and Twitter large-image metadata to the same photo.
- Browser workflow `53202775615`, site validation `53202775656` and Pages deployment `53202774938` all succeeded.
- Browser checks at 1440×900, 768×1024 and 390×844 confirmed successful image decoding, visible attribution and both links, and heading within hero bounds. Evidence: [Bangkok production screenshots](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53202775615/artifacts/18426044942).
- **Bangkok hero approved and deployed.** Overall website readiness: **69%**.
- Full report: `docs/stage-116-bangkok-hero-production-replacement.md`.


## Stage 117 — Paris hero candidate research and responsive browser test (1 January 2027)

- Candidate: `Eiffel Tower at evening.jpg`, photographer Javier Vieras, captured 4 March 2013, original 4,889×3,238 px, CC BY 2.0. Commons source confirms photographer, date, original Flickr source and licence: https://commons.wikimedia.org/wiki/File:Eiffel_Tower_at_evening.jpg.
- Browser workflow `53203023390` passed; site validation `53203018353` passed; Pages workflow `53203021430` passed. Candidate decoded at desktop/tablet/mobile (1440×900, 768×1024, 390×844); hero dimensions 1440×620, 768×544, 390×557; heading stayed within bounds.
- Evidence: [Paris candidate screenshots](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53203023390/artifacts/18427335451).
- Candidate passes technical responsive loading/layout checks. Production approval pending human screenshot review of Eiffel Tower prominence and mobile crop, followed by visible photographer/source/CC BY 2.0 attribution integration. Paris production gradient and metadata unchanged.
- Full report: `docs/stage-117-paris-hero-candidate.md`. Overall website readiness remains **69%**.


## Stage 118 — Paris production hero replacement and attribution (1 January 2027)

- Human screenshot review confirmed the Eiffel Tower remains prominent and recognisable in desktop and mobile crops.
- Replaced Paris gradient hero with Javier Vieras' `Eiffel Tower at evening.jpg` (4,889×3,238 px), CC BY 2.0.
- Added visible photographer/source attribution and linked Commons source and CC BY 2.0 licence. Updated Open Graph and Twitter large-image metadata.
- Browser workflow `53205116055`, site validation `53205116037` and Pages deployment `53205114715` all succeeded.
- Browser checks at 1440×900, 768×1024 and 390×844 confirmed image decoding, visible attribution and both links, and heading within hero bounds. Evidence: [Paris production screenshots](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53205116055/artifacts/18426848467).
- **Paris hero approved and deployed.** Overall website readiness: **70%**.
- Full report: `docs/stage-118-paris-hero-production-replacement.md`.
