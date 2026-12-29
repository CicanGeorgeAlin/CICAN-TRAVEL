# Production Readiness Checklist

Status: pre-launch review. This checklist records repository evidence and remaining owner/test actions; it is not a legal certification or a claim that the live site has passed browser testing.

## Confirmed in the repository

- [x] Public GitHub repository and GitHub Pages deployment workflow.
- [x] Worldwide homepage and destination directory.
- [x] Twelve destination guides with highlights, neighbourhoods, transport, practical notes and two-day itineraries.
- [x] Sitemap and robots.txt are present in the repository.
- [x] Canonical, Open Graph and Twitter metadata are present across the 16 reviewed HTML pages.
- [x] Source-level accessibility checks: document language, one H1 and main landmark per page, duplicate-ID and in-page fragment checks; keyboard focus styling; navigation and directory status semantics.
- [x] Homepage, directory and destination catalogue JavaScript passed source syntax checks.
- [x] Internal local link, script and stylesheet path audit across 16 pages: zero unresolved repository targets.
- [x] GitHub Actions run 52542072894 for commit 9729b25dd08b0f743ba4f00aa19177082d478a5c completed successfully. Build, build-status report and deployment jobs all succeeded.

## Required before public commercial launch

- [ ] Add the website operator's full legal identity and a working contact channel to the affiliate disclosure and privacy notice.
- [ ] Review the privacy notice against actual hosting, third-party resource, analytics, cookie, tracking and affiliate practices.
- [ ] Decide whether analytics or any non-essential tracking will be used. If introduced, assess and implement the required consent mechanism before activating it; do not add tracking by assumption.
- [ ] Review current Viator and Trip.com account agreements, eligibility, territory rules, permitted promotion methods, content/image permissions and disclosure requirements.
- [ ] Generate exact partner tracking URLs from the approved account dashboards. Keep all parameters intact and test attribution.
- [ ] Add affiliate links only after the above checks, label them clearly, and use rel="sponsored".
- [ ] Confirm rights and permissions for every externally sourced image and any embedded third-party asset; replace anything without a clear permitted-use basis.
- [ ] Review external links for correct destination, HTTPS, redirects and current relevance.
- [ ] Check all destination facts and practical details for freshness before representing the guides as current travel advice.

## Browser and device verification still outstanding

- [ ] Open the live GitHub Pages site on desktop and mobile and check layout, typography, images and navigation.
- [ ] Test homepage search for empty, exact, partial and unmatched queries.
- [ ] Test directory search, every regional filter, reset behaviour and destination links.
- [ ] Test keyboard-only navigation, visible focus, Escape behaviour and focus restoration.
- [ ] Test with at least one screen reader and inspect announcements for search/filter updates.
- [ ] Check image loading, broken external links, console errors and network failures.
- [ ] Test representative screen sizes and slow/mobile network conditions.
- [ ] Check sitemap.xml and robots.txt on the live host and verify canonical/social preview behaviour.

## Owner input needed

- Operator legal name and public contact details.
- Whether analytics will be used, and which provider if so.
- Exact approved Viator and Trip.com tracking URLs or dashboard-generated embed codes, when ready.
- Confirmation of image licensing/permissions where not already documented.

## Launch decision

The source repository and automated GitHub Pages deployment have passed the checks listed above. The website is **not yet certified production-ready**: legal identity/contact details, actual image permissions, external-link validation and live browser/device/accessibility testing remain open. Affiliate monetisation remains intentionally inactive until the activation gate in `docs/affiliate-integration-plan.md` is satisfied.


## Stage 35 source-level mobile refinements

- [x] Increased mobile homepage menu, destination region-filter and destination-guide navigation touch targets to at least 44 CSS pixels in height.
- [x] Added horizontal scroll snapping to mobile destination-guide navigation while preserving touch scrolling.
- [x] Rechecked all 16 HTML pages for viewport metadata, English document language, exactly one H1, a main landmark, duplicate IDs and broken in-page anchors; all source checks passed.
- [ ] Live mobile browser and physical-device rendering/interaction remains unverified.
- [ ] Screen-reader, keyboard-only, network-throttling, image-loading and browser-console tests remain outstanding.
