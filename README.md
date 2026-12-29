# CICAN TRAVEL

**See the world differently.**

CICAN TRAVEL is a worldwide travel discovery and planning platform. Its hybrid experience combines destination discovery with original, practical travel guides.

## Platform model

- **Discover:** explore destinations worldwide.
- **Experiences:** curated activities, tours and attractions, with approved Viator affiliate links when verified.
- **Stays:** accommodation discovery, with approved Trip.com affiliate links when verified.
- **Plan:** original destination guides, itineraries and useful visitor information.

CICAN TRAVEL is a discovery and referral platform, not a travel agency or booking engine. Bookings, payments, availability and supplier terms remain with the relevant provider.

## Technical foundation

- Static HTML, CSS and JavaScript.
- Designed for GitHub Pages.
- No backend, account system, payment processing or inventory database.
- Mobile-first, accessible navigation and lightweight interactions.

## Publishing and partner integrity

Affiliate links will only be added after the exact tracking URL and the applicable partner promotional rules have been checked. Affiliate relationships will be disclosed clearly. Interim affiliate disclosure and privacy pages have been added; both still require operator identity/contact details and a final review against actual operations before launch. Do not invent prices, availability, ratings, discounts, commissions or booking status. Do not scrape partner inventory or reuse images/text without permission.

## Project structure

- `index.html` — homepage
- `assets/css/styles.css` — responsive visual system
- `assets/js/app.js` — navigation and destination search interaction
- `destinations/` — worldwide destination directory and researched city guides
- `guides/` — future editorial guides

## Status

Stage 1: worldwide homepage and static front-end foundation created. Stage 2: worldwide destination directory, regional filters, destination search handoff and 12 destination page foundations created. Stage 3: Dublin upgraded to a researched editorial guide with city highlights, neighbourhood orientation, transport guidance, practical planning notes, a two-day itinerary and links to official visitor sources. Stage 4: Paris and Rome upgraded to researched editorial guides with city highlights, neighbourhood orientation, transport guidance, practical planning notes, two-day itineraries and official visitor/transport links. Stage 5: Tokyo and Bangkok upgraded to researched editorial guides with city highlights, neighbourhood orientation, transport guidance, practical planning notes, two-day itineraries and official visitor/transport links. Stage 6: New York City and Mexico City upgraded to researched editorial guides with highlights, neighbourhoods, transport guidance, practical notes, two-day itineraries and official visitor sources. Stage 7: Sydney and Queenstown upgraded to researched editorial guides with highlights, local area orientation, transport guidance, practical visitor notes, two-day itineraries and official visitor/transport sources. Stage 8: Rio de Janeiro and Cape Town upgraded to researched editorial guides with highlights, neighbourhoods, transport guidance, practical visitor and safety notes, two-day itineraries and official visitor/transport sources. Marrakech upgraded to a researched editorial guide with city highlights, neighbourhoods, transport guidance, practical visitor notes, a two-day itinerary and official visitor/heritage sources. A repository audit confirmed that all 12 destination pages now contain full guide sections and two-day itineraries; no destination placeholder pages remain in the current 12-city catalogue. Stage 9: Marrakech guide completed and all 12 destination pages re-fetched and checked for their key guide sections and closing HTML tags. Stage 10: homepage discovery links and outdated guide messaging corrected; destination directory description updated; interim affiliate disclosure and privacy pages added. Stage 11: repository source review confirms the main pages, directory scripts, and responsive navigation CSS are present. Stage 12: GitHub Actions confirms the GitHub Pages build and deployment for commit `cf141d7416d21257a921b16d33aaa4b648dcca4b` completed successfully, including build, artifact upload and deployment jobs. Added `sitemap.xml` for the homepage, destination directory, all 12 destination guides and interim legal pages, plus `robots.txt` referencing the sitemap. Re-fetched all 12 guide pages and checked their closing HTML tags, core sections and common relative asset/legal links; inspected homepage and directory search/filter scripts and mobile navigation CSS. Cleaned duplicate destination hero CSS rules and removed an invalid overridden image URL. The latest GitHub Actions run for commit `904eb1ce9ac8e428c56a21481c3cede9547bc726` completed successfully: build, artifact upload, deployment and build-status reporting all passed. This successful deployment includes the sitemap, robots file, CSS cleanup and this status documentation. Live page rendering, external image/link availability and real-device mobile interaction remain unverified because the live host could not be reached by the available test environment. The interim legal pages still require the operator's legal identity/contact details and final review. Affiliate tracking links remain disabled until exact URLs and partner terms are verified. No analytics or production consent setup has been confirmed.


Stage 13: Added canonical URL, Open Graph title/description/site metadata and Twitter summary-card metadata to the homepage, worldwide destination directory, all 12 destination guides and both interim legal pages. Existing page titles and descriptions were reused; destination content and partner integrations were not changed. Metadata is source-verified in GitHub; social preview rendering and live canonical fetches still require browser/platform testing. The newest GitHub Pages deployment is pending verification.
\n\n### Stage 16 — Homepage accessibility and keyboard navigation\n- Improved mobile navigation keyboard handling: focus moves into the opened menu; Escape closes it and restores focus to the menu button.\n- Added visible keyboard focus indicators for interactive elements.\n- Added accessible live status feedback to homepage destination search.\n- Added an explicit accessible label and button type to the mobile navigation control.\n- Verified the source changes in GitHub; GitHub Pages deployment workflow completed successfully for the homepage, CSS and JavaScript changes.\n- Browser, screen-reader and physical mobile-device testing remain outstanding.\n\n### Stage 17 — Destination directory accessibility\n- Region filter buttons now expose their selected state through `aria-pressed`.\n- Destination result counts are announced through an atomic live status region.\n- The directory's existing search and region filtering logic is retained.\n- Source-level verification only; browser and assistive-technology testing remain outstanding.\n\n\n### Stage 18 — Destination guide accessibility audit\n- Audited all 12 destination guide HTML files: each has one H1, one main landmark, English document language, one canonical URL, no duplicate IDs and no broken in-page fragment links.\n- Added visible keyboard focus indicators to the shared city-guide stylesheet and the Dublin guide stylesheet, covering all destination pages.\n- Stage 17 directory accessibility source checks passed and its GitHub Pages deployment completed successfully.\n- Browser, screen-reader and real-device testing remain outstanding; source checks are not a WCAG certification.\n

### Stage 19 — Directory JavaScript functional source check
- Verified the Stage 18 GitHub Pages deployment completed successfully.
- Functional source review identified and corrected escaped newline characters in the destination directory filter handler that would have prevented the script from parsing.
- Re-fetched the corrected directory script and validated JavaScript syntax for the homepage, directory and destination catalogue scripts. All three passed syntax checks.
- This confirms syntax only; interactive browser testing remains outstanding.


### Stage 20 — Internal navigation and deployment audit
- Confirmed the Stage 19 directory JavaScript correction and README update deployed successfully through GitHub Actions.
- Audited local HTML links and script/stylesheet references across the homepage, destination directory, all 12 destination guides and both interim legal pages. All 16 pages had zero unresolved local targets against the repository file inventory.
- This was a repository-source path audit, not a live HTTP status check. External URLs, image availability and rendered browser behaviour remain unverified.


### Stage 21 — Production readiness checklist
- Confirmed the Stage 20 GitHub Pages workflow completed successfully: build, build-status report and deployment jobs all passed for commit `9729b25dd08b0f743ba4f00aa19177082d478a5c`.
- Added `docs/production-readiness-checklist.md`, separating repository/deployment checks already evidenced from legal, partner, image-rights, external-link and live browser/device checks still outstanding.
- The checklist explicitly keeps Viator and Trip.com monetisation inactive until account-specific links, current terms, disclosure and tracking are verified.
- No live browser, mobile-device or screen-reader test is claimed in this stage.


### Stage 22 — External link hygiene audit
- Reviewed anchor links across all 16 HTML pages at source level.
- Found no plain-HTTP anchor destinations, placeholder `#`/JavaScript links, or external new-tab links missing `rel="noopener"`.
- Added `docs/external-link-audit.md` documenting the scope, findings and limits of this check.
- External URL reachability, redirects, page freshness and third-party image rights remain unverified; this stage does not claim an HTTP availability test.
- No Viator or Trip.com affiliate tracking links were activated.


### Stage 23 — Destination catalogue integrity audit
- Verified the destination catalogue contains 12 complete records and each slug maps to an existing guide page.
- Confirmed the six directory region filters match the region values used by the catalogue.
- Confirmed directory search covers destination name, country, region and tag; introductory text is not currently part of search matching.
- Added `docs/destination-catalogue-audit.md` with scope, results, deployment verification and testing limitations.
- Confirmed Stage 22 GitHub Pages deployment completed successfully for commit `b4b3ac04f4cd28cb18439a61a49195747459fd3f`; build, build-status and deploy jobs passed.
- This stage is a source-level catalogue check, not a live browser, screen-reader or physical-device test.


### Stage 24 — Image and visual-asset audit
- Reviewed all 16 HTML pages and shared homepage/destination CSS for image references.
- Found 3 HTML images, all with descriptive non-empty alt text and lazy loading, plus 12 CSS background image references.
- Confirmed the current destination catalogue does not store image URLs.
- Added `docs/image-asset-register.md` listing the 15 external image references and recording the licensing/attribution evidence still required.
- Image URLs, visual accuracy and commercial-use permissions were not verified; this source inventory is not a rights clearance or browser test.
- Confirmed Stage 23 GitHub Pages workflow completed successfully for commit `d848c4fe79f63b63670a64c3b8eeb5b963e2936e`.


### Stage 25 — Commercial launch and partner activation audit
- Confirmed the Stage 24 documentation deployment completed successfully through GitHub Actions.
- Reviewed the interim affiliate disclosure, privacy notice, partner integration plan, production readiness checklist and image asset register.
- Removed an over-broad statement that a visitor's price cannot be increased by a provider's affiliate commission. The disclosure now says the provider sets prices and booking conditions and CICAN TRAVEL does not control them.
- Added `docs/commercial-launch-activation-worksheet.md` to capture the operator identity/contact details, partner account approvals and terms, exact dashboard-generated tracking links, attribution tests, image-rights evidence, privacy/analytics review and final launch checks.
- No owner identity, partner approval, tracking URL, image licence or legal compliance status has been invented or marked complete. Affiliate monetisation remains inactive. Browser/device testing and legal review remain outstanding.


### Stage 26 — Destination guide freshness and source-maintenance audit
- Confirmed the Stage 25 commercial activation worksheet, affiliate disclosure correction and README were deployed successfully.
- Fetched all 12 destination guides and counted their external source links. Each guide contains official or destination-information references, ranging from 11 to 14 links.
- Identified that the guides do not have a consistent visible content-review date. This source inventory did not verify every external link or re-check every operational fact, fare, route, opening condition or itinerary detail.
- Added `docs/destination-guide-freshness-register.md` with the per-destination source-link counts, explicit recheck status and an evidence-first editorial review procedure.
- No guide has been marked freshly reviewed or currently accurate without a completed source-by-source check. A Dublin pilot review is a suitable next editorial milestone.


### Stage 27 — Dublin guide evidence review
- Confirmed the Stage 26 freshness-register deployment completed successfully.
- Checked selected Dublin visitor and transport claims against official Trinity, Heritage Ireland, Leap Card, TFI and Dublin Airport sources on 29 December 2026.
- Updated the Dublin guide with current Book of Kells and Dublin Castle closure/reopening notices, clarified Leap Visitor Card coverage/exclusions, and improved airport bus guidance.
- Added `docs/dublin-guide-review.md` and updated the freshness register to mark Dublin as **partially reviewed**, not fully verified.
- Attraction access and visitor terms beyond the selected checks, complete transport timetables/fares, itinerary details, all external link availability, browser rendering and device testing remain outstanding.


### Stage 28 — Dublin attraction visitor-conditions review
- Confirmed Stage 27 deployment succeeded before starting this stage.
- Checked official visitor guidance for Christ Church Cathedral, Saint Patrick's Cathedral, Guinness Storehouse, EPIC, Phoenix Park and the National Gallery of Ireland.
- Updated the Dublin guide to distinguish visitor access from worship, advise checking variable booking hours, give EPIC's approximate visit duration, and separate Phoenix Park's 24-hour park access from facility hours.
- Updated `docs/dublin-guide-review.md` and the freshness register. Dublin remains **partially reviewed**, not fully certified.
- Full itinerary, transport fares/timetables, remaining attraction details, accessibility, live link checks and browser/device testing remain outstanding.


### Stage 29 — Dublin transport and itinerary evidence review
- Confirmed Stage 28 GitHub Pages deployment completed successfully before starting this stage.
- Checked official TFI fare and Leap Card coverage pages, Dublin Airport bus information, Iarnród Éireann DART route/timetable pages and Fingal County Council Howth walking/safety guidance.
- Clarified standard Leap Card versus Leap Visitor Card coverage, added live fare and route references, improved airport terminal/operator guidance, and qualified the Howth cliff-walk itinerary with route suitability and weather cautions.
- Added the Stage 29 evidence record and updated the destination freshness register. Dublin remains **partially reviewed**; no complete guide certification is claimed.
- Current live timetables, fares, service disruptions, trail closures, all itinerary timing, external link availability and browser/device rendering remain to be checked.


### Stage 30 — Dublin neighbourhood and itinerary evidence review
- Confirmed Stage 29 deployment completed successfully before starting this stage.
- Checked Visit Dublin neighbourhood guidance, Dublin City Council visitor transport/walking advice, The Liberties heritage sources, Fingal County Council Howth walking information and National Gallery visitor details.
- Refined six neighbourhood descriptions and their source links; revised Day 2 to avoid overpacking and distinguish the Howth cliff loop from a short harbour visit; added the official 7.8 km / approximately two-hour route description and Gallery visit caveat.
- Added the Stage 30 review record and updated the freshness register. Dublin remains **partially reviewed**, not fully certified.
- Local venue details, all itinerary transfers, route conditions on the day, live link availability and browser/device testing remain outstanding.


### Stage 31 — Dublin guide consistency and editorial audit
- Confirmed Stage 30 GitHub Pages deployment completed successfully before starting this stage.
- Reviewed the complete Dublin guide for section structure, repeated advice, date-sensitive notices, attraction-access wording, neighbourhood descriptions and two-day itinerary sequencing.
- Clarified the seasonal Trinity/Dublin Castle notice expiry and qualified the Dublin Castle itinerary stop so a closed site is not presented as an accessible visit.
- Rechecked guide structure, IDs and source-link attributes; added the Stage 31 review record and updated the freshness register.
- Dublin remains **partially reviewed**. This editorial pass is not a complete factual, legal, accessibility or live-link certification; the seasonal notice needs rechecking after its stated period.


### Stage 32 — Dublin external-source and link verification
- Confirmed the Stage 31 GitHub Pages workflow completed successfully before starting this stage.
- Checked all 28 external-link occurrences across 26 unique URLs in the Dublin guide using the available web-checking environment. No explicit not-found page was observed; the Irish Rail route-timetable URL redirects to its current `/en-ie/` page.
- Confirmed official source pages are reachable for the linked Dublin attractions, visitor organisations, transport providers and local authorities.
- Distinguished the 7.8 km Visit Dublin Howth Cliff Path Loop from Fingal County Council’s separately described 6 km Cliff Path map; updated the guide to prevent readers treating the route distances as interchangeable.
- Added the Stage 32 review record and updated the destination freshness register. Dublin remains **partially reviewed**; link resolution does not certify all factual claims, live operating conditions, booking flows, mobile rendering or accessibility.


### Stage 33 — Dublin final evidence and visitor-information review
- Confirmed Stage 32 GitHub Pages deployment completed successfully before starting this stage.
- Checked current official visitor pages for Dublin Castle, Christ Church Cathedral, Saint Patrick's Cathedral, Guinness Storehouse, Phoenix Park, the National Gallery of Ireland and EPIC, and revisited official TFI/Leap Card guidance.
- Added Dublin Castle's published 4 January 2027 reopening hours and last admission with a changeability caveat; corrected its Heritage Ireland URL to the current canonical page.
- Clarified Christ Church tour last admission, Saint Patrick's Cathedral's published wheelchair-accessibility information, Guinness Storehouse's December/January Saturday last-admission variation and Phoenix Park facility-hour differences.
- Recorded EPIC's conflicting last-entry statements on its official page; the guide deliberately directs visitors to confirm the ticket slot instead of asserting one fixed time.
- Updated the Stage 33 evidence record and freshness register. Dublin remains **partially reviewed**; live service conditions, browser/device and assistive-technology testing remain outstanding.


### Stage 34 — Dublin visitor accessibility and practical journey audit
- Confirmed the Stage 33 GitHub Pages deployment completed successfully before starting this stage.
- Checked official accessibility information for Trinity / Book of Kells, Christ Church Cathedral, the National Gallery of Ireland, Saint Patrick’s Cathedral, TFI bus and Luas services, Irish Rail DART/commuter stations, the TFI Journey Planner and wheelchair-accessible taxi information.
- Updated the Dublin guide with venue-specific access facilities and limitations, bus and tram access details, rail assistance notice requirements, and a dedicated accessible journey-planning note.
- Explicitly distinguished access within a venue from the accessibility of the approach, street route, stop or complete itinerary. No continuous step-free route is claimed.
- Added `docs/dublin-accessibility-journey-audit.md` and updated the Dublin review record and destination freshness register.
- No on-site audit, real journey, live lift-status check, screen-reader test or physical-device test was performed. Dublin remains **partially reviewed**; live service and device testing remain outstanding.


### Stage 35 — Dublin live visitor experience and mobile usability audit
- Reviewed the homepage, destination directory, shared CSS/JavaScript, Dublin guide styles and representative destination guides.
- Improved mobile touch targets: homepage menu control, destination region-filter buttons and horizontal in-guide navigation links now have minimum 44 CSS-pixel heights (menu width 64 px). Added horizontal scroll snapping to mobile guide navigation while retaining native touch scrolling.
- Rechecked all 16 HTML pages: viewport metadata, English language, exactly one H1 and one main landmark on every page; zero duplicate IDs and zero broken in-page anchors. All 12 destination guides contain the shared in-page navigation.
- Attempted live GitHub Pages inspection for the homepage, directory, Dublin guide, sitemap and robots file; the host was not accessible through the available inspection route. This is recorded as unverified, not as evidence that the site is offline.
- No real browser, physical mobile device, screen-reader, network-throttling or browser-console test is claimed. A detailed follow-up test plan is in `docs/stage-35-mobile-usability-audit.md`.
- Estimated overall website completion: **61%**. This is a project-readiness estimate, not a stage count or a claim of production readiness. Evidence reviews for 11 destinations, legal/operator details, image permissions and live/device validation remain outstanding.


### Stage 36 — Dublin final visitor-journey and content verification
- Rechecked selected official visitor information for Trinity / Book of Kells, Dublin Castle, Christ Church, Saint Patrick's Cathedral, Guinness Storehouse, EPIC, Phoenix Park, Howth, Leap Visitor Card, TFI airport routes and National Gallery accessibility.
- Identified and corrected a material visitor-expectation omission: most books have been removed from Trinity's Old Library Long Room during redevelopment, apart from the first four bays. This is now stated in the Trinity highlight card, seasonal visitor notice and Day 1 itinerary.
- Reconfirmed Trinity's 24 December 2026–3 January 2027 closure and 4 January reopening; Dublin Castle's 4 January reopening and published hours; and selected attraction, transport, route and accessibility qualifications.
- Retained EPIC's warning to confirm the ticket slot because its official page contains conflicting last-entry statements. Kept Leap Visitor Card exclusions and airport operator checks explicit.
- Added `docs/stage-36-dublin-visitor-verification.md` and updated the Dublin review and destination freshness register. Dublin remains **partially reviewed**; no on-site itinerary, live transit, booking, browser/device or screen-reader test is claimed.
- Estimated overall website completion: **62%**. This is a project-readiness estimate, not a measured score or production-readiness claim.


### Stage 37 — Dublin final live-link, booking and external-service audit
- Opened official visitor/ticket pages for Trinity / Book of Kells, Dublin Castle, Christ Church Cathedral, Saint Patrick's Cathedral, Guinness Storehouse and EPIC; also checked TFI Journey Planner, Leap Visitor Card and Phoenix Park opening information.
- Replaced the Dublin Castle card's older link with the current Heritage Ireland official booking/visitor page; added direct official booking links for Christ Church Cathedral, Saint Patrick's Cathedral and Guinness Storehouse.
- Verified Christ Church's TicketSolve portal URL from the cathedral's official page, although the ticket portal itself could not be rendered by the available inspection tool.
- Confirmed the Dublin guide distinguishes booking links from visitor-hours and arrival guidance. No ticket was selected or purchased, no payment or login was attempted, and no live journey ETA is claimed.
- EPIC's official page continues to show differing general and FAQ last-entry statements; the guide directs visitors to confirm the exact ticket slot.
- Added docs/stage-37-dublin-booking-link-audit.md and updated the Dublin review and freshness register. Dublin remains **partially reviewed**.
- Estimated overall website completion: **63%**. This is a project-readiness estimate, not a measured score or a production-readiness claim.


### Stage 38 — Dublin visitor experience, itinerary consistency and final content audit
- Reworked the two-day itinerary as a flexible plan rather than a timed checklist; added explicit time buffers for queues, meals, walking and transfers.
- Clarified Day 1 to choose one cathedral and treat a Storehouse/distillery visit as an optional timed-entry addition.
- Reworked Day 2 into a choice between a city-neighbourhood day and a substantial Howth coastal excursion; explicitly warns against squeezing both into one afternoon and reminds visitors to check the return service.
- Rechecked consistency of Trinity Long Room redevelopment, seasonal Trinity/Dublin Castle notices, EPIC last-entry ambiguity, Howth route references, accessibility qualifications and Leap Visitor Card exclusions.
- Added docs/stage-38-dublin-itinerary-content-audit.md and updated the Dublin review and freshness register. Dublin remains **partially reviewed**; no live timetable, booking, physical-route or device test is claimed.
- Estimated overall website completion: **64%**. This is a project-readiness estimate, not a measured score or production-readiness claim.


### Stage 39 — Dublin visual asset and image-rights audit
- Audited the Dublin guide HTML and its linked stylesheets: no inline `<img>` elements and one CSS hero background image from the Unsplash image CDN.
- Confirmed the repository does not identify the original photo page, photographer, image subject, acquisition date/route or project-specific licence/permission evidence. The asset is explicitly **unverified**, not rights-cleared.
- Updated `docs/image-asset-register.md`, `docs/dublin-guide-review.md` and the destination freshness register; added `docs/stage-39-dublin-image-rights-audit.md`.
- Unsplash's published visual-search and attribution guidance was consulted as a route to further provenance research; it does not establish the rights status of this particular photo.
- No remote image visual inspection, licence confirmation, browser/device test or legal review was performed. Dublin remains **partially reviewed**.
- Estimated overall website completion: **65%**. This is a project-readiness estimate, not a measured score or production-readiness claim.


### Stage 40 — Destination-wide visual asset and provenance audit
- Inspected all 12 destination guide HTML pages and shared destination CSS. No inline HTML `<img>` elements were found in the destination guides.
- Identified eight non-Dublin destination hero image references in `assets/css/city-guides.css`; together with the Dublin hero, nine destination guide hero images are recorded.
- Bangkok, Paris and Rome contain hero classes but have no matching hero-image background rule in the inspected shared city-guide stylesheet.
- Recorded the missing original photo pages, photographer details and project-specific licence/permission evidence for the eight non-Dublin images. Rights and image-to-destination accuracy remain **unverified**; no image was marked cleared or replaced.
- Added `docs/stage-40-destination-image-audit.md` and updated the image register and destination freshness register.
- No remote image visual inspection, licence confirmation, browser/device or assistive-technology test was performed.
- Estimated overall website completion: **66%**. This is a project-readiness estimate, not a measured score or production-readiness claim.


### Stage 41 — External image provenance recovery
- Confirmed the Stage 40 GitHub Pages deployment workflow completed successfully.
- Searched for all eight exact non-Dublin Unsplash CDN photo identifiers. Found a Cape Town secondary-source lead naming Tobias Reich and linking an Unsplash photo page; found Sydney exact-ID cross-references, but the available credit register does not identify the photographer or original source page.
- Other search hits for Tokyo, New York City and Rio were unrelated third-party uses and did not establish original provenance; no reliable exact-ID record was recovered for Mexico City, Queenstown or Marrakech.
- Added `docs/stage-41-image-provenance-recovery.md` and updated the image asset register. All eight images remain **rights unverified**; no original Unsplash page was independently confirmed, no project-specific rights evidence was obtained, and no image was visually inspected or replaced.
- Estimated overall website completion remains **66%**. The research narrowed two leads but did not resolve image rights or visual accuracy, so the percentage is intentionally unchanged. This is a project-readiness estimate, not a measured score or production-readiness claim.


## Stage 42 — Cape Town and Sydney source verification (29 December 2026)

- Rechecked the Cape Town exact-ID lead. FitzUniverse and a 2022 image-credit publication both associate `photo-1580060839134-75a5edca2e99` with Tobias Reich and Unsplash page `1GgWbP74phY`; however, the original Unsplash page could not be opened. BackpackerAtlas lists the same ID but says the photographer/source page are not identified. Attribution remains a secondary-source lead, not a confirmed credit.
- Rechecked Sydney `photo-1506973035872-a4ec16b8e8d9`: CPD Council describes it as Sydney Harbour, while BackpackerAtlas explicitly says the photographer and original source page are unknown. Subject label is secondary-source corroborated; provenance remains unresolved.
- Reviewed Unsplash's official licence, terms, API documentation, attribution and hotlinking guidance. The licence permits commercial use subject to restrictions; depicted trademarks, recognisable people and copyrighted works may need separate permission. API-specific attribution requirements apply to API use; this repository does not establish that the static image URLs came from the API.
- Added `docs/stage-42-cape-town-sydney-source-verification.md` and updated the image register. Both images remain **RIGHTS UNVERIFIED**. No live image credit was added, no asset was replaced, and no direct visual, metadata, browser or device test was performed.
- Estimated overall website completion remains **66%**. Source trails improved, but rights, direct source verification and image suitability remain unresolved. This is a project-readiness estimate, not a measured score or production-readiness claim.
