# CICAN TRAVEL — site-wide source and deployment audit

Date: 30 December 2026
Scope: current `main` branch, all 16 HTML pages, shared JavaScript/CSS, destination catalogue, legal notices, sitemap/robots, project readiness records and latest GitHub Pages deployment.

## Executive result

**Revised overall readiness estimate: 64%.** The previous working estimate was 66%. The reduction reflects findings from this wider audit: three destination hero classes have no matching background rule, two shared CSS files contain literal backslash-n text where newline separators were intended, and live browser/device verification remains unavailable. This is a weighted readiness estimate, not a measured test score or a claim that the website is 64% coded.

The repository is public and the latest GitHub Pages deployment completed successfully:
- Head commit: `5ebb053bb1c584a593d6a9c9f009d41e60a56332`
- Workflow run: `52682152383`
- Result: completed / success
- Build, build-status and deploy jobs: all completed successfully.
This verifies the GitHub Pages build/deploy pipeline for that commit. It does not prove that every page, image, interaction or viewport renders correctly in a real browser.

## Scope and source checks

- 16 HTML pages reviewed: homepage, destination directory, 12 destination guides, privacy notice and affiliate disclosure.
- All 12 destination guide folders exist and match the 12 catalogue slugs.
- Each of the 16 pages has a viewport declaration, canonical URL, one H1 and one main landmark.
- No duplicate HTML IDs or unresolved in-page fragment targets were found in this pass.
- All checked `target="_blank"` links include `noopener` or `noreferrer`.
- Homepage has three inline images; each has non-empty alt text. Destination hero images are CSS backgrounds, so they do not have HTML alt text.
- The homepage search, menu and year logic were source-reviewed. The directory catalogue and filter/search logic were source-reviewed. No live interactive browser execution was possible.
- Sitemap lists homepage, directory, all 12 destination guides and both legal pages (16 URLs). robots.txt allows crawling and points to that sitemap.
- The existing production checklist records prior source-level checks for local links, script/style paths and HTML structure. This audit did not independently verify every remote external link response.

## Confirmed strengths

1. **Build/deployment:** latest Pages workflow succeeded, including deploy job.
2. **Content structure:** 12 guides have a consistent structure: highlights, neighbourhoods, transport, itinerary and practical sections.
3. **Catalogue/navigation:** all 12 catalogue slugs have matching guide paths; six regional values are represented.
4. **Homepage search:** source logic handles empty input, a unique match, multiple matches and no match. Unique matches navigate to the corresponding guide; multiple matches pass a query to the directory.
5. **Directory:** source logic supports text search, region filtering, result counts and `aria-pressed` state.
6. **Navigation:** mobile menu toggles its expanded state, closes on link selection and supports Escape with focus restoration.
7. **SEO basics:** canonical, Open Graph and Twitter metadata are present on all 16 pages; sitemap and robots files exist in the repository.
8. **External-link safety:** sampled source-wide check found no `target="_blank"` anchor lacking `noopener` or `noreferrer`.

## Findings requiring action

### High priority — shared CSS text corruption
- `assets/css/city-guides.css` contains three literal backslash+n sequences near the trailing keyboard-focus rule.
- `assets/css/dublin-guide.css` contains three literal backslash+n sequences around the focus rule and end of file.
- These are actual two-character sequences, not newline characters. They may cause the adjacent CSS selector/rule to be parsed differently from intended. They do not prove the entire stylesheet fails, but the focus-visible rule is not safe to treat as verified.
- Recommended correction: replace the literal `\\n` text with real line breaks, then run a CSS parser/linter and recheck focus styles in browser.

### High priority — three destination hero backgrounds missing
The guide HTML uses these hero classes, but no matching background rules appear in the shared guide CSS:
- `.bangkok-hero`
- `.paris-hero`
- `.rome-hero`

Those guides therefore fall back to the generic dark hero background rather than the intended destination photography. Add properly sourced/licensed imagery or an intentional designed fallback for each.

### High priority — image rights/provenance
- The existing guide/homepage imagery uses remote Unsplash CDN image URLs.
- The image register and prior audits state original photo pages/photographer/asset-specific permission evidence are not complete for the existing set.
- A CDN URL is not by itself proof that the project has completed its rights and attribution review.
- Rio Candidate E has a Commons source page stating CC0 1.0 and was visually inspected in web previews, but the image has not been downloaded, locally served or tested in the live hero. It is not production-approved.
- Do not replace images or declare rights cleared until source/permission records and visual matching are verified.

### High priority — factual freshness across guides
- Dublin has had a substantial but explicitly partial official-source review.
- The other 11 destination guides have source links but have not been comprehensively checked for current hours, prices, transport, access rules, closures, route conditions and seasonal changes.
- External links were not all freshly HTTP-tested in this audit.
- Keep claims qualified and date-check changeable details before describing the guides as current.

### High priority — legal/operator details
- Privacy and affiliate-disclosure pages are present and clearly labelled interim.
- Both pages state that the operator's full legal identity and public contact channel still need to be added.
- Privacy notice must be checked against actual hosting, third-party resource, cookies/tracking and analytics practices.
- Do not activate affiliate tracking or analytics until the data-flow and consent review is complete.

### High priority — affiliate monetisation remains inactive
- Viator and Trip.com integration plans exist, but account approval/terms, exact dashboard-generated URLs and attribution tests are not recorded as complete.
- No affiliate booking links are currently active in the destination guides according to the project records.
- Keep monetisation disabled until partner and disclosure activation gates are satisfied.

### Verification gap — live runtime
The audit environment could not resolve the GitHub Pages host or open the live pages; the web inspection route returned inaccessible-page errors and the container reported DNS resolution failure. Therefore these were **not** verified:
- Live HTTP status and page delivery from the public host.
- Actual desktop/mobile layout and responsive image crops.
- Real image loading and external asset failures.
- JavaScript interactions in a browser.
- Browser console errors, network errors, performance or slow-network behaviour.
- Keyboard-only flow, screen-reader announcements or actual focus visibility.
This is an inspection-environment limitation, not proof the public website is offline.

## Function-by-function status

| Area | Source-level result | Runtime status |
|---|---|---|
| Homepage navigation | Present; menu state/Escape logic implemented | Not browser-tested |
| Homepage destination search | Empty/unique/multiple/no-match branches implemented | Not browser-tested |
| Destination directory | 12 catalogue records; region filters and text search implemented | Not browser-tested |
| Destination guide navigation | Six in-page links per guide; no missing fragments in source check | Not browser-tested |
| Destination guide content | 12 structured guides | Dublin partially reviewed; other 11 need deeper freshness checks |
| Hero images | CSS backgrounds; 3 missing destination-specific rules | Image delivery/crop untested |
| Footer/legal links | Present on pages | Not live-click-tested |
| SEO metadata | Canonical/OG/Twitter tags present across 16 pages | Social preview and live sitemap not verified |
| Privacy/disclosure | Interim pages exist | Incomplete operator identity/contact |
| Affiliate links | No active partner links per records | Not activated/tested |
| GitHub Pages deploy | Latest workflow all jobs successful | Public live page response not independently verified |

## Readiness calculation

Weighted audit rubric (weights sum to 100). Scores reflect evidence of readiness, not number of files or stages completed.

| Area | Weight | Earned | Reason |
|---|---:|---:|---|
| Core site build and deployment | 15 | 15 | Latest Pages build and deploy succeeded |
| Navigation, search and directory | 15 | 13 | Logic present and source-reviewed; no browser execution |
| Destination guide structure | 10 | 10 | 12 consistent guides and matching catalogue routes |
| Technical SEO foundations | 8 | 7 | Metadata, sitemap and robots present; live validation outstanding |
| Responsive design and accessibility | 12 | 7 | Source refinements present; CSS text corruption and live/AT testing outstanding |
| Destination factual freshness | 12 | 4 | Dublin partial; remaining 11 not fully checked |
| Image rights and visual assets | 10 | 2 | Provenance/rights gaps; Rio candidate not production-ready |
| Privacy and legal identity | 8 | 2 | Interim notices; operator details and processing review missing |
| Affiliate/commercial activation | 5 | 1 | Integration plan only; partner-specific activation not evidenced |
| QA, device and runtime verification | 5 | 3 | Source checks and deploy pass; live browser/device testing absent |
| **Total** | **100** | **64** | **Current readiness estimate** |

## Recommended order of work

1. Fix the literal backslash-n sequences in both CSS files; validate stylesheet syntax and keyboard focus rules.
2. Add/approve Bangkok, Paris and Rome hero imagery (or intentional non-photo hero styling) and complete the asset-rights register for all images.
3. Perform a real browser smoke test on homepage, directory and one guide at desktop and mobile widths; then repeat across all 16 pages.
4. Test search, region filters, mobile menu, Escape/focus, all local navigation and external-link destinations.
5. Complete factual freshness review for the 11 non-Dublin guides, then finish the remaining Dublin checks.
6. Add operator legal identity and a public contact route; review privacy wording against actual technical data flows.
7. Complete image licensing evidence and verify every external link.
8. Only then consider Viator/Trip.com account-specific links and tracking, with disclosures and consent requirements reviewed first.
9. Run screen-reader/keyboard testing, mobile/slow-network checks, live sitemap/robots verification and a final Pages deployment check.

## Audit conclusion

CICAN TRAVEL has a real, deployable static website foundation: homepage, directory, 12 guides, legal-information pages, basic search/filter/navigation code, SEO metadata and a successful latest Pages deployment. It is not yet a fully verified public travel product or commercial launch. The main remaining risk is not the number of pages; it is unverified image rights, incomplete destination freshness, incomplete operator/legal details and lack of live browser/device/accessibility testing.

No production code was changed as part of this audit. The audit report is a documentation record only.
