

### Stage 46 — Actual image and hero-crop inspection
- Opened all six candidate Unsplash photo pages and followed their actual image links. All six image CDN URLs returned inaccessible-image errors through the available inspection route; a direct Queenstown image download attempt was also rejected.
- Recorded the six image IDs exposed by the photo pages in `docs/stage-46-actual-image-inspection.md`. No local image files were obtained, so pixels, metadata, resolution, desktop/mobile crops, contrast and depicted third-party elements remain uninspected.
- No candidate is visually approved, no production CSS URL changed and no new live credit was added. Updated the image asset register and added the Stage 46 report.
- Overall website readiness remains **66%** because the visual inspection and production image approval gate is unresolved.


### Stage 47 — Alternative image-preview and manual review workflow
- Confirmed the Stage 46 GitHub Pages deployment succeeded (run 52622163238).
- The six actual candidate image files remained inaccessible through the available inspection/download route. Added a manual review workflow with original photo-page links and a checklist for destination accuracy, licence evidence, sharpness, desktop/mobile crops and third-party elements.
- All six candidates remain pending visual review. No production image URL or live attribution changed. Overall website readiness remains **66%**.


### Stage 48 — Candidate source-page recheck and image-access result
- Reopened all six original Unsplash photo pages and re-confirmed their displayed creator, destination/subject and page-level licence statements.
- Following each image link again produced inaccessible-image errors. Actual pixels, crop, resolution and depicted third-party elements remain uninspected.
- All six candidates remain pending visual review. No production image URL or live attribution changed. Stage 47 deployment was confirmed successful (run 52622392103). Overall website readiness remains **66%**.


### Stage 49 — Alternative image acquisition and first pixel inspection
- Retried image and download links for all six candidates. The Rio de Janeiro Unsplash download link returned the actual portrait photograph; its visible subject matches Sugarloaf Mountain and the waterfront city.
- The portrait format may crop poorly in a wide hero. Dimensions, responsive crop and depicted third-party elements remain to be checked. Rio is conditionally suitable by subject but not production-approved; the other five candidates remain uninspected.
- No production image URL or live attribution changed. Overall website readiness remains **66%**.


### Stage 50 — Rio candidate format and hero-crop assessment
- Confirmed Stage 49 Pages deployment success (run 52623612000).
- Reviewed the existing Rio hero CSS: current production image, dark gradient and `center 48%/cover`. The proposed Jonathan Borba candidate is portrait-oriented and shows Sugarloaf Mountain and the waterfront, but is likely to crop heavily in the wide hero.
- Exact dimensions and actual desktop/mobile crop preview remain unverified. No production image URL or live attribution changed; Rio and the other five candidates remain pending approval. Overall website readiness remains **66%**.


### Stage 51 — Rio landscape-oriented hero candidate research
- Confirmed the Stage 50 README Pages run succeeded (run 52623878187). The Stage 50 image-register and report runs were cancelled by later Pages runs; do not treat those cancelled runs as successful individual deployments.
- Researched two new Rio Sugarloaf/Guanabara Bay landscape candidate pages: Jonathan Borba and Gustavo Sánchez. Both pages identify the photographer and Rio subject and display the Unsplash License statement.
- The image CDN files could not be inspected, so actual orientation, dimensions, pixels and responsive crops remain unverified. Both candidates are research leads only, not production-approved.
- No production CSS URL or live attribution changed. Overall website readiness remains **66%**.


### Stage 52 — Rio landscape candidate image-access and inspection attempt
- Reopened both shortlisted Unsplash photo pages and confirmed their displayed creators, Rio/Sugarloaf descriptions and page-level Unsplash License statements.
- Followed both image links and attempted both download links; the image CDN files and downloads were inaccessible. A direct container download attempt also failed. No local image pixels or dimensions could be inspected.
- Both candidates remain source-page verified but pixel-inspection pending. No production image URL or live attribution changed. Overall website readiness remains **66%**.


### Stage 53 — Alternative image-host route: Pexels Rio candidate review
- Tested Pexels after the shortlisted Unsplash CDN image files remained inaccessible.
- Found a strong metadata lead from Jonathan Borba: Rio/Botafogo Bay, 7670 × 5116 pixels (approximately 3:2), with a Free licence label on the Pexels page. Two 4:3 alternatives were also recorded.
- Pexels' official licence page permits free use and modification subject to restrictions; depicted third-party rights still require review.
- The preferred image-file URL also remained inaccessible. Actual pixels, crop, sharpness and depicted elements are unverified. No production image URL or live attribution changed. Overall website readiness remains **66%**.


### Stage 54 — Wikimedia Commons Rio image retrieval and licence review
- Retried direct Pexels CDN retrieval for photo 37022041; the image remained inaccessible.
- Found and visually inspected a Wikimedia Commons photograph by Donatas Dabravolskas showing Botafogo Beach, bay, boats, city and Sugarloaf Mountain. Original file is 3,709 × 2,473 px (landscape).
- Commons file page records CC BY-SA 4.0. Credit, licence link and change indication are required; adaptations must remain under the same or compatible licence. This needs compatibility review before use.
- The image is a candidate only: website desktop/mobile crop has not been tested. No production image URL or live attribution changed. Overall website readiness remains **66%**.


### Stage 55 — Rio Commons hero crop assessment
- Reopened the Wikimedia Commons original file and visually confirmed Botafogo Bay, the city foreground and Sugarloaf Mountain.
- The 3:2 landscape source is plausible for desktop, but the actual 16:9 CSS crop and mobile viewport crop were not rendered. A narrow mobile cover crop will remove substantial side context; overlay contrast remains untested.
- CC BY-SA 4.0 attribution and share-alike obligations remain an approval gate. No production image URL or live attribution changed; the existing Rio hero remains unchanged.
- Overall website readiness remains **66%**.


### Stage 56 — Rio Commons licence implications and adoption decision
- Rechecked the Commons file page and official Creative Commons BY-SA 4.0 deed/FAQ. Commercial reuse is permitted with attribution; ShareAlike applies to adaptations, and an unmodified image included in a collection does not automatically relicense the entire collection.
- Whether a crop or presentation is an adaptation depends on copyright law and the facts. CSS cover cropping is not classified conclusively here.
- Prepared, but did not publish, a creator/source/licence/change attribution line.
- The image is not rejected on licence grounds, but remains **not production-approved** pending real desktop/mobile crop validation, attribution implementation and review of any adaptation. No production CSS URL changed; existing Rio hero remains unchanged.
- Overall website readiness remains **66%**. See `docs/stage-56-rio-commons-licence-decision.md`.


### Stage 57 — Rio Commons larger preview and responsive crop reassessment
- Reopened the 1,280 × 853 Commons preview and visually confirmed the Botafogo Bay shoreline, boats, city and Sugarloaf Mountain. The original file is 3,709 × 2,473 px by Donatas Dabravolskas, CC BY-SA 4.0.
- Located the actual Rio guide and reviewed its content-driven hero layout. The 3:2 source is plausible for desktop, but actual desktop crop is not browser-tested; the narrow mobile layout is likely to lose substantial side context.
- No local original file or rendered responsive screenshots were produced. Attribution, licence-link, change indication and ShareAlike adaptation review remain open.
- No production image URL or live credit changed. Existing Rio hero unchanged. Overall website readiness remains **66%**. See [Stage 57 report](docs/stage-57-rio-commons-responsive-preview-review.md).


### Stage 58 — Rio alternatives with simpler reuse terms
- Found and visually inspected a new preferred candidate: Wilfredo Rodríguez, [Sugarloaf Mountain, Rio de Janeiro, Brazil](https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain,_Rio_de_Janeiro,_Brazil.jpg), original 7,482 × 4,629 px, CC0 1.0. Its 1,280 × 792 preview shows Sugarloaf on the right, with bay and distant city/hills on the left.
- Also reviewed Luis Rizo's public-domain [Botafogo panorama](https://commons.wikimedia.org/wiki/File:Botafogo180o_M.jpg), 2,451 × 637 px. It depicts the bay, beach, city and Sugarloaf, but its shallow format is less flexible for mobile.
- Candidate A is preferred for the next preview test, not yet approved for production. Original-file retrieval and real desktop/mobile crop validation remain outstanding. No production CSS or live attribution changed. Overall website readiness remains **66%**. See [Stage 58 report](docs/stage-58-rio-cc0-alternative-research.md).


### Stage 59 — Rio CC0 original retrieval and crop feasibility test
- Reverified the Wilfredor Commons source page: original 7,482 × 4,629 px JPEG, own work, 3 June 2023, CC0 1.0, marked Quality image.
- Attempts to download the original upload and 3,840 px thumbnail both failed through the available route. No local crop images or browser screenshots were produced.
- Rechecked the actual Rio guide and responsive CSS. Its hero is content-driven rather than fixed 16:9. The source ratio is approximately 1.616:1; hypothetical 16:9 and 4:5 cover calculations illustrate likely desktop feasibility and mobile side-crop risk, but are not rendered-site measurements.
- Candidate remains pending; no production CSS or image URL changed. Overall website readiness remains **66%**. See [Stage 59 report](docs/stage-59-rio-cc0-retrieval-crop-feasibility.md).


### Stage 60 — Alternative Rio CC0 candidates: visual review
- Opened two additional Wikimedia Commons CC0 1.0 preview images.
- Candidate A: Wilfredor's *Misty bay with the Sugarloaf at dawn*, 2,500 × 1,667 px; atmospheric but subdued and with less city context.
- Candidate B: Wilfredor's *Rio skyline and Cristo Redentor from Sugarloaf Mountain*, 8,025 × 4,834 px; the preview shows a broad city/bay panorama and is the preferred next crop-test candidate.
- Both source pages identify own work and CC0 1.0. No local original file, browser crop or production change yet. Neither candidate is approved for production. Overall website readiness remains **66%**. See [Stage 60 report](docs/stage-60-rio-alternative-cc0-visual-review.md).


### Stage 61 — Rio Candidate B high-resolution preview
- Reopened Wilfredor's Commons file page: own work, 3 June 2023, 8,025 × 4,834 px original, CC0 1.0, Featured Picture and Quality image classifications.
- Opened its 3,840 × 2,313 px preview. The wide panorama includes Christ the Redeemer on the upper-left ridge, sunset, city, bay, boats and forested foreground.
- Original and preview download routes failed; no local image bytes or rendered desktop/mobile crop screenshots. Rechecked actual content-driven Rio hero CSS (desktop 105px 10vw 90px padding; mobile 80px 7vw 65px); no fixed aspect ratio.
- Candidate B remains preferred but is not production-approved. Existing image URL unchanged. Overall website readiness remains **66%**. See [Stage 61 report](docs/stage-61-rio-candidate-b-high-resolution-preview.md).


### Stage 62 — Rio Candidate B delivery and responsive-preview route test
- Reopened the Commons page and opened its 1,280 px and 3,840 px previews in the web image viewer. Both show the wide Rio panorama; the page confirms 8,025 × 4,834 px original, Wilfredor own work and CC0 1.0.
- Direct thumbnail open and both container downloads failed. The live Rio guide also could not be opened through the available inspection route; this does not prove the site is offline.
- Rechecked actual content-driven hero CSS and mobile padding. Desktop composition remains plausible; centred mobile cover may lose left ridge or right bay/city context. No actual rendered crop, contrast or delivery test.
- Candidate B remains preferred but not production-approved. No production URL changed. Overall website readiness remains **66%**. See [Stage 62 report](docs/stage-62-rio-responsive-preview-route-test.md).


### Stage 63 — Alternate Rio panorama acquisition and visual screening
- Candidate C: Wilfredor's [Panoramic view of Rio de Janeiro](https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro.jpg), 13,526 × 5,520 px, CC0 1.0; opened 3,840 px preview. Broad coastal city/bay panorama; very wide aspect ratio creates mobile crop risk.
- Candidate D: Wilfredor's [Panoramic view at dusk from Sugarloaf Mountain](https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro_at_dusk_from_Sugarloaf_Mountain,_Brazil.jpg), 11,687 × 5,050 px, CC0 1.0; opened 3,840 px preview. Strong dusk mountain/bay scene, but dark lower half is a contrast concern.
- Candidate C preferred for further crop work; D secondary. Preview links worked in the web image viewer, but local download and direct upload routes failed due to runtime DNS/network access. No local image or browser crop test. No production change. Overall website readiness remains **66%**. See [Stage 63 report](docs/stage-63-rio-alternate-panorama-acquisition.md).


### Stage 64 — Rio Candidate C direct preview and crop geometry
- Opened the 960 px and 1,280 px Commons previews for [Panoramic view of Rio de Janeiro](https://commons.wikimedia.org/wiki/File:Panoramic_view_of_Rio_de_Janeiro.jpg). The preview shows a very wide coastal city panorama with dense urban foreground, a prominent rocky mountain form, bay/water and beach/sea.
- Source page confirms Wilfredor own work, 22 June 2024, Rio city/bay/Sugarloaf description and CC0 1.0. Note: file-history dimensions 13,526 × 5,520 differ from EXIF metadata section 14,213 × 6,130; actual bytes needed to resolve.
- Original upload and local thumbnail download failed. Crop calculations on 2.45:1 ratio show hypothetical 16:9 retains ~72.6% width, while 4:5 retains ~32.7%. Not actual site screenshots.
- Candidate remains research-only; no production URL changed. Overall website readiness remains **66%**. See [Stage 64 report](docs/stage-64-rio-candidate-c-preview-and-crop-geometry.md).


### Stage 65 — Rio dusk CC0 candidate with mobile-friendlier framing
- Candidate E: Wilfredor's [Rio de Janeiro at dusk with the Sugarloaf](https://commons.wikimedia.org/wiki/File:Rio_de_Janeiro_at_dusk_with_the_Sugarloaf,_Rio_de_Janeiro.jpg), own work, 19 April 2015, 4,149 × 2,377 px (6.54 MB), CC0 1.0.
- Opened 1,280 × 733 px preview. It shows illuminated Rio cityscape, bay, mountain forms and blue dusk sky. Page confirms the description, camera location and CC0.
- Its ~1.745:1 ratio is more practical for responsive testing than Candidate C's 2.45:1 panorama. Illustrative cover calculations: 16:9 retains ~98.2% width; 4:5 retains ~45.8%. Not live CSS measurements.
- Candidate E is now preferred for the next delivery/crop test, not production-approved. No production URL changed. Overall website readiness remains **66%**. See [Stage 65 report](docs/stage-65-rio-dusk-cc0-candidate.md).


### Stage 65 — Less panoramic Rio CC0 candidate screening
- Candidate E: [Sugarloaf Mountain above the waterfront](https://commons.wikimedia.org/wiki/File:Sugarloaf_Mountain_above_the_waterfront,_Rio_de_Janeiro,_Brazil.jpg), Wilfredor own work, 8,088 × 5,392 px, 3:2, CC0 1.0. Opened 1,280 px preview; prominent Sugarloaf, forested slopes, waterfront and bay. Preferred next hero crop candidate.
- Candidate F: [Sugarloaf Cable Car](https://commons.wikimedia.org/wiki/File:Sugarloaf_Cable_Car,_Rio_de_Janeiro,_Brazil_24.jpg), 6,174 × 3,798 px, CC0 1.0; close-up cable-car cabin with passengers, better for attraction card than main hero.
- Candidate G: [Mountain silhouette at sunset](https://commons.wikimedia.org/wiki/File:Mountain_silhouette_at_sunset_in_Rio_de_Janeiro,_Brazil.jpg), 8,061 × 5,374 px, CC0 1.0; dark foreground, secondary only.
- Candidate E preferred for next crop test. No local files or browser crops; no production URL changed. Overall website readiness remains **66%**. See [Stage 65 report](docs/stage-65-less-panoramic-rio-candidate-review.md).


### Stage 66 — Rio Candidate E high-resolution preview and crop assessment
- Reopened the Commons page: Wilfredor own work, 11 September 2023, 8,088 × 5,392 px original, CC0 1.0.
- Opened 3,840 × 2,560 and 1,280 × 853 previews. The central Sugarloaf Mountain, summit cable station/cables, forested slopes, waterfront buildings and bay are clearly visible.
- Container download failed; no local image bytes or browser crop screenshots.
- Source is 3:2. Hypothetical 16:9 cover crops ~15.6% of source height; 4:5 crops ~40% of source width. Central mountain should remain in a centred mobile crop, with less side context. Not live-render measurements.
- Candidate E advances to controlled non-production preview only; not production-approved. Existing Rio image URL unchanged. Overall website readiness remains **66%**. See [Stage 66 report](docs/stage-66-rio-candidate-e-high-resolution-crop-review.md).


### Stage 67 — Rio Candidate E preview-route reproducibility check
- Re-fetched the Stage 66 report and retried the exact 1,280 px Wikimedia thumbnail URL. The available web inspection route returned an inaccessible-page error; this does not prove the image is unavailable to ordinary browsers.
- Checked the connected tool inventory: no suitable browser-rendering or screenshot-testing tool was exposed. No local image bytes or rendered desktop/mobile screenshots were obtained.
- A source-level mockup or crop calculation would not verify real image delivery, responsive crop, text placement or contrast, so no browser-test claim is made.
- Candidate E remains research-only and **not production-approved**. Existing Rio image URL/CSS remain unchanged. Overall website readiness remains **66%**. See [Stage 67 report](docs/stage-67-rio-preview-route-reproducibility-check.md).


### Site-wide audit — 30 December 2026
- Reviewed all 16 HTML pages, 12 destination routes, shared JavaScript/CSS, legal notices, sitemap/robots and current readiness records.
- Latest GitHub Pages workflow run `52682152383` for commit `5ebb053bb1c584a593d6a9c9f009d41e60a56332` completed successfully; build, report and deploy jobs all succeeded.
- Source checks found one H1/main landmark and viewport/canonical metadata on each page, no duplicate IDs or missing in-page fragment targets, and safe `noopener`/`noreferrer` on all inspected new-tab links.
- Found literal backslash-n text in `assets/css/city-guides.css` and `assets/css/dublin-guide.css`, and no destination-specific hero background rules for Bangkok, Paris or Rome.
- Live browser/device testing could not be completed because the audit environment could not resolve the GitHub Pages host. This does not prove the site is offline.
- Revised overall readiness estimate: **64%**. No production code was changed. Full findings and weighted scoring: [Site-wide audit](docs/site-wide-audit-2026-12-30.md).


### Google Search Console readiness
The repository includes a 16-URL sitemap, a robots.txt sitemap reference and canonical metadata across all 16 reviewed HTML pages. Live-host verification and Search Console ownership/submission have not yet been confirmed. See [Google Search Console readiness](docs/google-search-console-readiness.md) for the exact submission gate and post-submission monitoring plan.


### Stage 95 — Marrakech visitor-information audit
- Rechecked the official Jardin Majorelle visitor notice and Visit Marrakech transport page.
- Updated the guide with the garden's online-only official ticketing rule, published opening hours/last entry and stated accessibility information; added current published airport bus 19 and taxi fare/timetable details, distinguishing the airport fare from the ordinary city-bus fare.
- Added `docs/stage-95-marrakech-visitor-information-audit.md`. This is a focused factual update, not a full destination or live browser/device audit.
- Overall website readiness remains **67%**; legal, image-rights, Search Console, wider accessibility and browser/device verification gates remain open.


### Stage 96 — Sydney visitor-information audit
- Checked official sources for Sydney Opera House standard/stair-free tours, Bondi–Coogee route conditions, Royal Botanic Garden opening/accessibility, Opal fares/contactless rules and Sydney Airport transport.
- Updated `destinations/sydney/index.html` with the standard Opera House tour's stair demands and stair-free alternative, the coastal walk's distance/time/terrain/accessibility limitations, Garden entry/hours/accessibility, current published adult Opal caps and airport station access fee plus bus alternatives.
- Added `docs/stage-96-sydney-visitor-information-audit.md`. This is a focused partial review, not a full Sydney guide certification or browser/device test.
- Overall website readiness remains **67%**; legal/commercial, image-rights, complete destination verification, Search Console and browser/device gates remain open.


### Stage 97 — Queenstown visitor-information audit
- Checked official Orbus fares/payment, Queenstown Airport public bus information, DOC Ben Lomond track guidance, Skyline redevelopment updates and Queenstown Lakes District Council winter road advice.
- Updated `destinations/queenstown/index.html` with current published adult bus fares and accepted payment methods, airport bus fare/payment rules, Ben Lomond distance/duration/elevation and winter equipment warnings, Skyline upper-terminal redevelopment context, and winter road-safety advice.
- Added `docs/stage-97-queenstown-visitor-information-audit.md`. This is a focused partial review, not a full Queenstown guide certification or browser/device test.
- Overall website readiness remains **67%**; legal/commercial, image-rights, complete destination verification, Search Console and browser/device gates remain open.


### Stage 98 — Rio de Janeiro visitor-information audit
- Checked official Corcovado Train ticket/access and works notices, Rio Botanical Garden visiting hours/ticket pricing, MetrôRio fare/contactless payment information and RIOgaleão's metro/BRT transfer guidance.
- Updated `destinations/rio-de-janeiro/index.html` with the Corcovado Train's published adult ticket and schedule information, escalator replacement/capacity/stair restrictions, Botanical Garden foreign visitor admission and opening hours, MetrôRio fare/contactless payment and Galeão BRT/metro connection details.
- Added `docs/stage-98-rio-de-janeiro-visitor-information-audit.md`. This is a focused partial review, not a full Rio guide certification or browser/device test.
- Overall website readiness remains **67%**; legal/commercial, image-rights, complete destination verification, Search Console and browser/device gates remain open.


### Stage 99 — Cape Town visitor-information audit
- Checked official Table Mountain Cableway ticket prices/operating conditions, Robben Island Museum tour fares/schedules/visitor FAQ, City of Cape Town MyCiTi card/payment guidance, Cape Town International Airport authorised transport information and City beach/hiking safety advice.
- Updated `destinations/cape-town/index.html` with current published Cableway online adult fare and weather caveat, Robben Island non-South African ticket prices/seasonal departures/duration/early arrival, MyCiTi MyConnect payment requirements, airport authorised transport advice and specific beach/rip-current/hiking safety guidance.
- Added `docs/stage-99-cape-town-visitor-information-audit.md`. This is a focused partial review, not a full Cape Town guide certification or browser/device test.
- Overall website readiness remains **67%**; legal/commercial, image-rights, complete destination verification, Search Console and browser/device gates remain open.


### Stage 100 — Paris visitor-information audit
- Checked official Eiffel Tower date-specific ticket prices/access, Louvre opening/admission rules, Musée d'Orsay visitor arrangements, Île-de-France 2026/2027 transport fares and the dedicated CDG/Orly airport rail ticket.
- Updated `destinations/paris/index.html` with the Eiffel Tower's 11 January 2027 fare-change warning and access caveat, Louvre EEA/non-EEA admission and booking guidance, Musée d'Orsay renovation/opening reminder, 2026/2027 Metro-Train-RER fare distinction, and €14 airport rail ticket scope.
- Added `docs/stage-100-paris-visitor-information-audit.md`. This is a focused partial review, not a full Paris guide certification or browser/device test.
- Overall website readiness remains **67%**; legal/commercial, image-rights, complete destination verification, Search Console and browser/device gates remain open.


### Stage 101 — Rome visitor-information audit
- Updated the Rome guide using official sources for Colosseum ticketing/hours, Vatican Museums schedules/fares, Trevi Fountain visitor access, ATAC tickets/contactless payment and airport transfers.
- Added `docs/stage-101-rome-visitor-information-audit.md`. This is a focused partial review, not full destination certification or browser/device testing.
- Overall website readiness remains **67%**; production gates remain open.


### Stage 102 — Tokyo visitor-information audit
- Checked official Tokyo National Museum hours/admission/holiday notices, Meiji Jingu seasonal opening, Tokyo Metro/Toei tourist ticket details, GO TOKYO IC-card/contactless guidance and airport overview.
- Updated `destinations/tokyo/index.html` with verified museum hours/price/closure guidance, Meiji Jingu seasonal access, Tokyo Subway Ticket coverage/prices, IC-card options and contactless exclusions. Removed a generic observation-deck last-entry claim that needed venue-specific verification.
- Added `docs/stage-102-tokyo-visitor-information-audit.md` and updated the destination freshness register.
- This is a focused partial review, not full Tokyo guide certification or browser/device testing. Airport fares/routes, Tokyo Skytree ticketing, further attraction details, accessibility and full link checks remain open.
- Overall website readiness remains **67%**; production gates remain open.
