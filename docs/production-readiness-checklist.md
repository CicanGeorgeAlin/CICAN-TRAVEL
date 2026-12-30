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


## Site-wide audit findings — 30 December 2026

- [x] Latest GitHub Pages workflow run `52682152383` for head commit `5ebb053bb1c584a593d6a9c9f009d41e60a56332`: build, status-report and deploy jobs all succeeded.
- [x] Source audit across 16 HTML pages: viewport/canonical metadata, one H1 and one main landmark per page; no duplicate IDs or unresolved in-page fragments.
- [x] All inspected `target="_blank"` links include `noopener` or `noreferrer`; homepage inline images have non-empty alt text.
- [x] Replaced literal backslash-n sequences in `assets/css/city-guides.css` and `assets/css/dublin-guide.css`; fetched both files back and confirmed zero remaining literal sequences and preserved focus-visible rules. GitHub Pages run `52684177365` succeeded for the Dublin stylesheet update; run `52684543906` succeeded for the destination stylesheet update.
- [x] Added intentional gradient hero fallbacks for Bangkok, Paris and Rome in `assets/css/city-guides.css`; verified all three selectors by fetching the committed stylesheet. GitHub Pages run `52684543906` succeeded.
- [ ] Complete image source/licence/permission records and verify visual match for all remote assets; Rio Candidate E remains unapproved for production.
- [ ] Complete current factual/source review of the 11 destination guides other than Dublin; Dublin remains partially reviewed.
- [ ] Add operator legal identity and public contact details; review privacy notice against actual data processing and consent requirements.
- [ ] Verify all external links, live sitemap/robots and social previews.
- [ ] Complete real browser desktop/mobile, image/network, keyboard, screen-reader and slow-network tests.
- [ ] Keep affiliate activation disabled until partner approvals/terms, dashboard-generated URLs, attribution tests, disclosures and privacy requirements are complete.

The live site could not be opened from the audit environment because of DNS/access limitations. Do not interpret that as proof of site outage. See `docs/site-wide-audit-2026-12-30.md` for the weighted readiness calculation (**64%**) and full findings.


## Google Search Console readiness — added 30 December 2026

- [x] Repository sitemap contains 16 canonical page URLs.
- [x] robots.txt references the sitemap and allows crawling.
- [x] Canonical tags exist on all 16 reviewed HTML pages.
- [x] No noindex directive found in the 16 reviewed HTML pages.
- [ ] Verify live homepage HTTPS response.
- [ ] Verify live sitemap.xml and robots.txt return HTTP 200 and valid content.
- [ ] Verify representative destination URLs resolve and canonicalise correctly.
- [ ] Complete critical source fixes and deploy them.
- [ ] Verify site ownership in Google Search Console.
- [ ] Submit the sitemap in Search Console.
- [ ] Monitor indexing, crawl errors, canonical selection and search performance.

See `docs/google-search-console-readiness.md` for the submission gate and post-submission procedure. Current status: repository foundations are present, but live host checks could not be completed from the audit environment. Do not claim GSC verification, submission or indexing until confirmed in the account.


## Stage 70 deployment verification — 30 December 2026

- [x] GitHub Pages workflow run `52684543906` for commit `3d286e258686340cca4b8652da56863ae0b37686` completed successfully.
- [ ] Live homepage, destination directory and representative destination guide browser smoke tests remain outstanding; successful workflow completion is not proof of correct browser rendering.


## Stage 71 source audit — 30 December 2026

- [x] Re-fetched all 12 destination guide HTML files, the destination directory, the destination catalogue and both shared interaction scripts from the default branch.
- [x] All 12 destination guides contain exactly one H1; their six internal guide-navigation fragment links resolve; no duplicate IDs were found.
- [x] All inspected external links opened in a new tab include `rel="noopener"` or `rel="noreferrer"`.
- [x] Confirmed each destination hero class has a corresponding CSS selector: Dublin's hero is defined in `dublin-guide.css`; the other 11 are defined in `city-guides.css`.
- [x] Directory catalogue has 12 entries whose slugs match the 12 guide folders. Search/filter implementation and menu/search event handlers were reviewed at source level.
- [ ] All destination guides currently contain no inline `<img>` elements; the hero visuals are CSS backgrounds. This is not automatically a defect, but it means guide image loading, image rights and meaningful image alternatives require a separate asset/visual review.
- [ ] Live browser interaction is still not verified. Source inspection cannot prove that search, filters, menu behaviour, CSS rendering, external resources or responsive layouts work in real browsers.
- [ ] Add automated JS syntax and route/link checks to a repeatable validation workflow; manually inspect the homepage search's region/country matching behaviour and test edge cases.

Stage 71 is a source-level audit only. No production code was changed. The next milestone is a repeatable automated validation pass (JavaScript syntax, catalogue-to-folder route consistency and internal-link resolution), followed by browser/device smoke tests when a reliable live-browser path is available.


## Stage 72 automated source validation — 30 December 2026

- [x] Parsed the three shared JavaScript files (`app.js`, `destinations.js`, `directory.js`) with a JavaScript engine; all three passed syntax validation.
- [x] Compared all 12 destination catalogue slugs with the repository tree; every slug is unique and has a matching `destinations/<slug>/index.html` guide.
- [x] Resolved every local `href` and `src` reference across all 16 HTML pages against the repository tree, including relative parent paths and directory index routes; zero unresolved local references.
- [x] Confirmed 12 destination guide folders and 16 HTML pages in the checked repository tree.
- [ ] This source validation does not test browser behaviour, runtime console errors, remote links, remote image loading, visual layout or assistive technology.
- [ ] Convert these checks into a committed repeatable CI validation script/workflow in a later stage so future changes are checked automatically on every relevant push.

Stage 72 completed as a source-validation pass. No production application code was changed.


## Stage 73 repeatable source validation — 30 December 2026

- [x] Added `scripts/validate-site.mjs` to check JavaScript syntax with Node, destination catalogue slug uniqueness and guide-folder consistency, HTML page inventory, and local `href`/`src` targets.
- [x] Added `.github/workflows/validate.yml` to run the validation script on relevant pushes and pull requests to `main`, and on manual dispatch.
- [x] Fetched both committed files back from the default branch and confirmed their contents are present.
- [ ] GitHub Actions execution for the new validation workflow is not yet confirmed; the commit-run lookup returned no workflow run. Do not mark the automated CI checks as passed until a real run and its job result are visible.
- [ ] Browser/device, external-link, image-rights, destination freshness, legal/privacy and live Google Search Console checks remain outstanding.

Stage 73 adds repeatable validation infrastructure; it does not itself prove the script has passed on GitHub Actions or validate browser behaviour.


## Stage 74 GitHub Actions validation verification — 30 December 2026

- [x] Confirmed the new `Site validation` workflow triggered on push.
- [x] First run `52691889193` failed at the validation-script step because the destination-folder regular expression was over-escaped. The job log identified the exact syntax error.
- [x] Corrected the validation script in commit `cd3229dc6ffd27f3d0b5f4e76c929b9e79b84e42`.
- [x] Follow-up run `52691939080` completed with conclusion `success`; all job steps succeeded.
- [x] Job log confirms: three JavaScript files passed syntax checks; 16 HTML pages were found; 12 unique destination slugs matched 12 guide folders; 158 local HTML `href`/`src` references resolved; final validation message reported all source checks passed.
- [ ] This automated source test does not check remote URLs, CSS/image rendering, runtime interactions, browser console/network errors, keyboard/screen-reader behaviour or live-host responses.
- [ ] Repeat validation after future structural changes and add browser/runtime tests when a reliable browser test environment is available.

Stage 74 is complete: the repeatable GitHub Actions validation workflow has passed its corrected run. This does not change the overall website readiness estimate by itself; live browser/device and content/compliance work remains outstanding.


## Stage 75 live-host and deployment verification — 30 December 2026

- [x] Confirmed GitHub Pages build/deployment run `52728534805` for current commit `19f0fd1c759ca06b7ee092c37d06e35e8ee8926a` completed successfully.
- [x] Inspected the deployment jobs: `build`, `deploy` and `report-build-status` all completed with success.
- [x] Re-fetched the repository's `index.html`, `destinations/index.html`, representative Dublin guide, `sitemap.xml` and `robots.txt`; source files are present and sitemap lists 16 URLs. robots.txt allows crawling and references the expected sitemap URL.
- [ ] Live HTTP status, redirects, TLS/host response, served sitemap XML and served robots.txt remain unverified. Direct live-host requests from the audit environment failed at DNS resolution / were inaccessible to the available browser inspection service. This is an environment limitation, not evidence that the site is down.
- [ ] Search Console ownership verification and sitemap submission remain unconfirmed. Do not mark the site ready for GSC submission until live responses are checked in a normal browser or another network environment.
- [ ] Browser visual/interaction testing and verification that the deployed response matches the latest repository content remain outstanding.

Stage 75 is partially complete: GitHub confirms successful deployment, and repository SEO files are structurally present. Live-host verification remains blocked by DNS/access limitations in this audit environment.


## Stage 76 SEO source-validation automation — 30 December 2026

- [x] Extended `scripts/validate-site.mjs` with sitemap XML structural checks.
- [x] Added checks for exactly 16 unique sitemap URLs, expected site origin/path, and matching local repository HTML targets.
- [x] Added canonical consistency checks across all 16 HTML pages against the expected GitHub Pages URL.
- [x] Added robots.txt checks for crawl allowance and exactly one matching sitemap directive.
- [x] Existing JavaScript syntax, HTML inventory, destination catalogue and local href/src checks remain in place.
- [ ] GitHub Actions validation run `52729134901` for commit `ee7283ec61933e5197fa2c859ca465b79958600a` was queued at the time of this record; results must be checked before treating the new checks as passed.
- [ ] These are repository-source checks only. They do not prove live HTTP status, actual Googlebot access, sitemap fetchability or Search Console ownership/submission.

Stage 76 implementation is committed; automated execution is pending.


## Stage 77 — diagnose and repair SEO validator — 30 December 2026

- [x] Inspected failed validation run `52729134901` and identified over-escaped regular-expression literals causing a JavaScript syntax error.
- [x] Corrected the regular-expression literals in commit `501619fe8067383e914dddcc7c13b9478c4ee0e5`.
- [x] Re-ran validation and inspected job output. Existing checks passed, as did sitemap target mapping, canonical consistency and robots.txt reference; sitemap structural check failed because its initial strict pattern did not match the repository's XML formatting.
- [x] Replaced the strict sitemap pattern with structural checks for opening/closing urlset, matching url/loc tag counts and non-empty loc entries.
- [ ] Validation run `52729408860` for the preceding correction was still in progress at the time of this record; final result must be checked before declaring Stage 77 passed.
- [ ] A later correction commit `b4550099bdfee96998c53bbef971125129f8fdb6` further simplified the sitemap structure check. Its workflow run is pending.
- [ ] No live-host HTTP or Google Search Console verification is implied by these repository tests.

Stage 77 remains in verification until the latest Site validation run completes successfully.


## Stage 78 — SEO validation workflow passed — 30 December 2026

- [x] Confirmed Site validation run `52729453015` completed successfully for commit `b4550099bdfee96998c53bbef971125129f8fdb6`.
- [x] Inspected the completed job log. All checks passed:
  - JavaScript syntax: 3 shared scripts.
  - HTML page inventory: 16 pages.
  - Destination catalogue: 12 unique slugs matched to 12 guide folders.
  - Local HTML href/src references: 158 checked, no unresolved references.
  - Sitemap structure: passed.
  - Sitemap inventory: 16 unique URLs.
  - Sitemap targets: all mapped to repository HTML pages.
  - Canonical URL consistency: all 16 HTML pages.
  - robots.txt crawl allowance and exact sitemap reference: passed.
- [x] Confirmed log ends with `All CICAN TRAVEL source checks passed.`
- [ ] These checks validate repository content only. Live-host HTTP status, deployed response, browser rendering, Googlebot access, Search Console ownership and sitemap submission remain unverified.

Stage 78 automated source-validation milestone: passed. Overall production readiness does not increase from this source-only result.


## Stage 79 — latest deployment and live-access investigation — 30 December 2026

- [x] Confirmed successful SEO source validation in run `52729453015` for commit `b4550099bdfee96998c53bbef971125129f8fdb6`; the detailed job log records all checks passing.
- [x] Confirmed the next Pages deployment workflow was triggered for checklist commit `eae32210395cfa8bea5962438fc854210dc2f7e5`. It was still in progress/queued during this audit; do not treat that run as deployed until completed successfully.
- [x] Retried live URL inspection for homepage, sitemap and robots.txt. The web inspection service reports the GitHub Pages host is not accessible from this environment; exact live HTTP status and response bodies remain unknown.
- [x] Searched for the exact public site URL; no search-index result provided independent evidence of availability.
- [ ] No independent HTTP probe from an external browser/network was available in this audit. Repository file presence and a successful Pages workflow do not prove the live URL returns HTTP 200.
- [ ] Google Search Console ownership, sitemap submission and indexing remain unconfirmed.

Stage 79 conclusion: source validation is green; live deployment/accessibility remains unverified due tool/network access limitations. Do not mark the GSC submission gate as passed.


## Stage 80 — verify latest Pages deployment — 30 December 2026

- [x] Confirmed Pages workflow run `52729717377` for commit `11c59bf9ccb5a641d71845faf370f4f8b638b2f9` completed with overall conclusion `success`.
- [x] Inspected the individual jobs: `build`, `report-build-status`, and `deploy` all completed successfully. The `Build with Jekyll` and `Deploy to GitHub Pages` steps both report success.
- [x] Confirmed that the earlier Pages run `52729586037` was superseded/cancelled during deployment; the later run above is the successful deployment for the Stage 79 checklist commit.
- [ ] Independent public HTTP checks remain unavailable: direct inspection attempts for the homepage, sitemap and robots.txt still report that the GitHub Pages host is inaccessible from this audit environment. This is not evidence that the site is offline.
- [ ] Browser rendering, live asset loading, live sitemap response and Google Search Console ownership/submission remain unverified.

Stage 80 conclusion: the latest GitHub Pages build and deployment are confirmed successful. The public site's live HTTP behaviour still needs an independent external check. GSC submission gate remains pending; overall readiness estimate remains 64%.


## Stage 80 — GitHub Pages deployment confirmation — 30 December 2026

- [x] Checked the latest Pages workflow for Stage 79 checklist commit `11c59bf9ccb5a641d71845faf370f4f8b638b2f9`.
- [x] Pages workflow run `52729717377` completed with all three jobs successful: `build`, `deploy`, and `report-build-status`.
- [x] The successful deploy job confirms GitHub Pages accepted and deployed the artifact for the Stage 79 commit.
- [x] Earlier Pages run `52729586037` was superseded/cancelled during overlapping deployment activity; the later run `52729717377` is the successful deployment evidence.
- [ ] This deployment success does not independently confirm the public site's HTTP response, TLS, redirects, rendered page behaviour, sitemap or robots response from an external client.
- [ ] Google Search Console ownership verification, sitemap submission and indexing remain unconfirmed.

Stage 80 conclusion: GitHub Pages deployment is confirmed successful for the Stage 79 commit. Public live-host accessibility and Search Console readiness still require an independent external check.


## Stage 81 — independent live-site HTTP verification — 30 December 2026

- [x] Extended `scripts/validate-site.mjs` with optional live checks using Node's built-in HTTPS fetch from a GitHub Actions runner.
- [x] Live checks are enabled on pushes and skipped for pull requests to avoid testing an unpublished preview as the production site.
- [x] Added bounded retries to allow time for GitHub Pages deployment to finish.
- [x] Updated `.github/workflows/validate.yml` to enable live checks for push-triggered runs.
- [x] Successful workflow run `52731484036` for commit `1549cdcc7d6bc26dad3499cd688e3e761fb80b6d`.
- [x] Runner independently received HTTP 200 from the live homepage: `https://cicangeorgealin.github.io/CICAN-TRAVEL/`; expected HTML title and H1 were present.
- [x] Runner independently received HTTP 200 from live `sitemap.xml`; expected urlset structure and 16 location entries were present.
- [x] Runner independently received HTTP 200 from live `robots.txt`; crawl allowance and exact sitemap directive were present.
- [x] All prior source checks passed in the same run: JavaScript syntax, 16-page inventory, 12 destination routes, 158 local references, sitemap inventory and targets, 16 canonical URLs and robots source rules.
- [ ] This is a live HTTP/content smoke test, not a full visual browser, responsive, keyboard, screen-reader, performance or cross-device test.
- [ ] Google Search Console ownership verification, sitemap submission and indexing remain unconfirmed.

Stage 81 conclusion: the production homepage, sitemap and robots.txt are now independently confirmed accessible with HTTP 200 from a GitHub-hosted runner. This clears the basic technical live-access gate for proceeding with Search Console ownership verification and sitemap submission; it does not prove Google has indexed the pages.


## Stage 82 — Google Search Console launch preparation — 30 December 2026

- [x] Reviewed Google's current official ownership verification guidance and sitemap report instructions.
- [x] Confirmed the correct property scope for this GitHub Pages project is the URL-prefix property `https://cicangeorgealin.github.io/CICAN-TRAVEL/`.
- [x] Inspected the current root `index.html`: no `google-site-verification` meta tag is present.
- [x] Added `docs/google-search-console-launch.md` with the exact property URL, HTML-tag verification procedure, sitemap submission steps, representative URL inspections and completion criteria.
- [x] Confirmed the current public sitemap URL and its 16-entry source inventory; Stage 81 runner test independently returned HTTP 200 for sitemap and robots.txt.
- [x] Pages deployment for Stage 81 code commit `1549cdcc7d6bc26dad3499cd688e3e761fb80b6d` has its `deploy` job completed successfully in run `52731552057`; report-build-status was still running when checked.
- [ ] Ownership verification is not performed or confirmed in this workflow. The unique Google-provided HTML meta tag is account-specific and must be obtained from the user's Search Console verification wizard before inserting it. No placeholder token was added.
- [ ] Sitemap submission, Search Console processing status, URL inspections and Google indexing remain unconfirmed.

Stage 82 conclusion: the launch procedure and exact property/sitemap details are documented. The remaining ownership step requires the user's unique Google verification tag from Search Console; do not claim verification or submission until the user completes the account-side action and evidence is checked.


## Stage 83 — Google Search Console HTML file published — 30 December 2026

- [x] Received the user's Google-provided verification file and preserved its exact one-line content.
- [x] Published it at the repository root under the exact required filename: `googleafc25749e78b58e9.html`.
- [x] Commit: `4aeaf48dcb9e32b7a43ef65cd98baf0b5fc0f6a4`.
- [x] GitHub Pages deployment run `52732000507` completed successfully (build, deploy and report-build-status).
- [x] Initial validator failure was diagnosed: it incorrectly counted Google's verification file as a seventeenth ordinary HTML page and required a canonical URL for it. This was a validator classification issue, not a missing verification file.

## Stage 84 — Verification-file validation and ownership confirmation — 30 December 2026

- [x] Updated `scripts/validate-site.mjs` to exclude the Google verification file from the 16-page site inventory while validating its exact filename and content separately.
- [x] Added a live HTTP/content check for the Google verification URL.
- [x] Latest source validation run `52732436068` passed.
- [x] Latest Pages deployment run `52732434179` passed.
- [x] Validation log confirms HTTP 200 and expected content for the live verification file, homepage, sitemap and robots.txt.
- [x] All source checks passed: 3 JavaScript syntax checks, 16 HTML pages, 12 destination routes, 158 local references, sitemap structure and 16 URLs, all sitemap targets, 16 canonical URLs and robots.txt.
- [x] User reports Google Search Console ownership verification is now successful.
- [ ] Sitemap submission inside Search Console has not yet been confirmed.
- [ ] Search Console sitemap processing, URL inspection results and Google indexing remain unconfirmed.

Stage 84 conclusion: the verification file is deployed and independently confirmed live, and the user has confirmed Search Console ownership verification. The next Search Console task is to submit the sitemap and later inspect its processing status. Google indexing and rankings are not implied by ownership verification or sitemap submission.


## Stage 85 — Live sitemap destination coverage — 30 December 2026

- [x] Extended `scripts/validate-site.mjs` to request every URL listed in `sitemap.xml` from the live GitHub Pages host.
- [x] Each URL must return a successful HTTP response and HTML containing a page title and H1.
- [x] Added bounded retries for transient host/deployment timing issues.
- [x] Validation run `52733634573` completed its validation step successfully for commit `75acde60c98cd6e3b159cc035bcc52ebc888731a`.
- [x] All 16 sitemap URLs returned HTTP 200 and expected HTML title/H1 content.
- [x] Existing checks also passed: JavaScript syntax, 16-page inventory, exact Google verification file, 12 destination routes, 158 local references, sitemap XML and URL inventory, sitemap-to-repository targets, 16 canonical URLs and robots.txt.
- [x] Live checks passed for homepage, sitemap, Google verification file and robots.txt.
- [ ] This does not confirm Googlebot fetch, sitemap processing inside Search Console, indexing, ranking, or full visual/browser accessibility.

Stage 85 conclusion: all 16 URLs advertised by the sitemap are independently reachable from the GitHub Actions runner and return expected HTML. This clears a useful site-side availability check; the Search Console "could not be read" report still needs to be rechecked after Google's next processing attempt.


## Stage 86 — Search metadata review and directory snippet improvement — 30 December 2026

- [x] Reviewed title, meta description, robots meta and Open Graph title fields across all 16 HTML pages.
- [x] Confirmed each reviewed page has a distinct title and Open Graph title; no explicit `noindex` robots directive was present in the pages reviewed (default indexing behavior therefore remains in effect unless blocked elsewhere).
- [x] Confirmed the destination directory already described the 12-guide collection and its practical contents in visible page copy.
- [x] Improved the destination directory's search description, Open Graph description and Twitter description to accurately describe the 12 guides, six regions, practical travel information, neighbourhoods, transport tips and two-day itineraries.
- [x] Updated `destinations/index.html` in commit `2b1824b75ff0f27ab77e714f604d18b45dbe6d37`.
- [ ] Deployment and live metadata fetch-back for this commit pending.
- [ ] Google Search Console URL Inspection for homepage, destination directory and selected destination guides remains an account-side task; no inspection or indexing result is claimed.
- [ ] The remaining guide pages still require full factual freshness and source verification; metadata presence alone is not evidence of content quality or rankings.

Stage 86 conclusion: the directory search snippet now better represents its actual guide collection. This is a focused metadata improvement, not evidence of improved rankings or indexing.


## Stage 87 — Destination guide source-link inventory — 30 December 2026

- [x] Reviewed external reference links across all 12 destination guides.
- [x] Every guide contains links to relevant official or authoritative visitor, attraction, transport, heritage, museum, park or government sources.
- [x] Inventory found 178 external-link occurrences and 147 unique URLs across the 12 guides.
- [x] Per-guide inventory:
  - Dublin: 41 occurrences, 37 unique URLs, 18 domains.
  - Paris: 12 occurrences, 10 unique URLs, 8 domains.
  - Rome: 13 occurrences, 12 unique URLs, 7 domains.
  - Tokyo: 14 occurrences, 13 unique URLs, 7 domains.
  - Bangkok: 13 occurrences, 12 unique URLs, 7 domains.
  - New York City: 13 occurrences, 10 unique URLs, 9 domains.
  - Mexico City: 11 occurrences, 7 unique URLs, 5 domains.
  - Sydney: 12 occurrences, 12 unique URLs, 10 domains.
  - Queenstown: 13 occurrences, 7 unique URLs, 6 domains.
  - Rio de Janeiro: 12 occurrences, 11 unique URLs, 5 domains.
  - Cape Town: 11 occurrences, 10 unique URLs, 8 domains.
  - Marrakech: 13 occurrences, 6 unique URLs, 6 domains.
- [x] Identified higher repeated-link counts in Queenstown and Marrakech, and comparatively low unique-source counts in Mexico City and Marrakech, as priorities for deeper editorial review.
- [ ] This was a source-link inventory only. It does not confirm that all 147 URLs currently resolve, that their contents support every associated statement, or that attraction hours, ticket rules, fares, closures and access information are current.
- [ ] Next source audit should verify the most time-sensitive practical claims against the linked official source, record review date and evidence, and replace weak or outdated references where needed.

Stage 87 conclusion: all 12 guides have an external source foundation, but source freshness and claim-level provenance remain incomplete. No readiness increase is awarded for link counting alone.


## Stage 88 — Dublin claim-level visitor information verification — 30 December 2026

- [x] Compared the Dublin guide's time-sensitive attraction and transport statements with current official source pages.
- [x] Confirmed Trinity's visitor closure from 24 December 2026 to 3 January 2027 and scheduled return on 4 January 2027 against Visit Trinity.
- [x] Confirmed Dublin Castle's reopening on 4 January 2027 and published post-reopening hours (09:45–17:45; last admission 17:15) against Heritage Ireland / OPW.
- [x] Confirmed Christ Church Cathedral's published hours and 45-minute last-tour-admission rule against its official visitor page.
- [x] Confirmed Saint Patrick's Cathedral's published visitor hours, admission information and wheelchair-accessibility statement against its official visit page.
- [x] Confirmed Phoenix Park's 24-hour main-gate access, free park admission, People’s Flower Gardens hours and seasonal Visitor Centre schedule against the official Phoenix Park site.
- [x] Confirmed Guinness Storehouse's indicative opening hours and special December/January Saturday last-admission note against its official arrival page; guide appropriately directs visitors to check booking-date hours.
- [x] Confirmed EPIC's recommended 90-minute visit and published opening information; the official pages show differing last-entry wording (5pm on ticket page versus 4:30pm standard FAQ, with special late-entry ticket conditions). The guide appropriately avoids presenting a single unqualified last-entry time and tells visitors to verify the booking conditions.
- [x] Confirmed TFI Leap Visitor Card coverage and exclusions against Leap Card's official Visitor Card page.
- [x] Found a factual over-caution in the guide's airport transport-card paragraph: it implied airport use depended on ticket/operator without noting the official Leap Card FAQ says the Visitor Card can be used to/from the airport at the start and end of the trip without additional charge.
- [x] Corrected the Dublin guide's Leap Visitor Card paragraph to reflect the official FAQ, while advising visitors to check the current airport route and ticket terms.
- [x] Confirmed the Dublin Bus wheelchair size limit (70cm wide × 120cm long) against TFI's official wheelchair-space guidance.
- [x] Confirmed Irish Rail's current guidance to contact a hub station at least four hours before travel for DART/commuter assistance.
- [ ] This is a focused review of the claims listed above, not a full verification of every statement, all external links, every attraction's date-specific exceptions, or the remaining 11 guides.
- [ ] Live deployment and automated validation for the Dublin edit pending at the time of this record.

Official evidence reviewed:
- Visit Trinity: https://www.visittrinity.ie/book-now/
- Heritage Ireland / OPW Dublin Castle: https://heritageireland.ie/places-to-visit/dublin-castle/
- Christ Church Cathedral: https://christchurchcathedral.ie/opening-hours/
- Saint Patrick's Cathedral: https://www.stpatrickscathedral.ie/visit
- Phoenix Park: https://www.phoenixpark.ie/opening-hours/
- Guinness Storehouse: https://www.guinness-storehouse.com/en/getting-here
- EPIC: https://epicchq.com/visit/tickets-and-tours/ and https://epicchq.com/contact/faqs/
- Leap Visitor Card: https://about.leapcard.ie/leap-visitor-card and https://about.leapcard.ie/faqs
- TFI wheelchair space: https://www.transportforireland.ie/support/booking-a-wheelchair-space/
- Irish Rail accessibility: https://www.irishrail.ie/travel-information/access-dart/

Stage 88 conclusion: the Dublin guide's major reviewed seasonal closures and practical visitor details are consistent with official sources. One Leap Visitor Card airport-travel statement was corrected. No overall readiness increase is awarded until the edit is deployed and broader destination verification continues.


## Stage 89 — Paris visitor-information verification — 30 December 2026

- [x] Checked the Paris guide's landmark, museum, visitor reservation, transport-fare and accessibility claims against official operator pages.
- [x] Eiffel Tower official site currently lists seasonal opening times, ticket rates and advance online ticket availability; the guide's advice to select an official timed visit in advance remains appropriate.
- [x] Louvre official page confirms Tuesday closure, last entry one hour before closing, and recommends timed reservations including for visitors eligible for free admission.
- [x] Notre-Dame official FAQ confirms free entry, optional free timed reservations, published visitor hours and accessibility of the cathedral interior and treasury; warns against paid third-party ticket resellers.
- [x] Musée d'Orsay official visit page confirms current schedules and last-entry details, and states that reception-area renovation works run from 10 March 2026 until summer 2028; access conditions should be checked.
- [x] Île-de-France Mobilités official 2026 fare page and RATP fare page confirm the 2026 Metro-Train-RER full fare is €2.55, reduced fare €1.30, with a new €2.60 full fare from 1 January 2027. The Paris guide does not hardcode fares and directs visitors to current official fare information.
- [x] RATP accessibility information confirms the Paris Metro is not generally wheelchair accessible; only line 14 is independently accessible across the line, with a limited number of other stations. The guide appropriately advises checking station accessibility and alternate modes.
- [x] Updated the Paris guide's Notre-Dame note to explain free entry and optional free official timed reservation, and warn against unofficial paid resellers.
- [x] Updated the Louvre note to state Tuesday closure and recommend timed-entry booking.
- [x] Updated the Musée d'Orsay note to flag reception-area renovations through summer 2028 and advise checking access conditions.
- [x] Commit: `f5484be15db060da45e30c321b83dae5c6590e5c`.
- [ ] Deployment and live metadata/content validation pending.
- [ ] This is a focused claim review, not verification of every Paris guide statement or all 10 unique external URLs.

Official evidence reviewed:
- Eiffel Tower: https://www.toureiffel.paris/en/rates-opening-times and https://ticket.toureiffel.paris/en
- Louvre: https://www.louvre.fr/en/visit/hours-admission/
- Notre-Dame: https://www.notredamedeparis.fr/en/faq/opening-hours/ and https://www.notredamedeparis.fr/en/visit/reservation-free/
- Musée d'Orsay: https://www.musee-orsay.fr/en/visit
- Île-de-France Mobilités: https://www.iledefrance-mobilites.fr/en/tarifs-titre-de-transport-en-commun-2026
- RATP: https://www.ratp.fr/aide-contact/questions/preparer-mon-trajet/information-trafic/gares-stations-accessibles

Stage 89 conclusion: Paris's key visitor access, ticketing and transport notes now reflect official current guidance, with three practical guide improvements committed. This is not a full guide audit or a claim that every Paris source link has been tested.


## Stage 90 — Rome visitor-information verification — 30 December 2026

- [x] Reviewed the Rome guide's principal attraction, ticketing, public-transport and accessibility claims against current official operator and government pages.
- [x] Colosseum Archaeological Park: confirmed seasonal opening hours and last-entry times are date-dependent; the published 2027 schedule changes across the year. Colosseum entry requires a reserved time slot, with tickets released 30 days before the visit date.
- [x] Combined Colosseum–Forum–Palatine ticket: confirmed the listed full price is €18, reduced price €2 for eligible EU visitors aged 18–24, a 75-minute Colosseum visit, one Colosseum entry at the booked time, and Forum–Palatine entry within the stated 24-hour window around that booking. Guide now describes the time-slot and route rules without implying the ticket is a single unrestricted visit.
- [x] Vatican Museums: confirmed normal Monday–Saturday hours of 08:00–20:00, final entry 18:00, ordinary Sunday closure with a last-Sunday exception, and a published 2026–2027 closure calendar. Official online ticket sales are through the Vatican Museums' own ticket portal; the guide now points visitors to official hours and ticket information.
- [x] St Peter's Basilica: confirmed free general entry, optional paid timed reservation, and published winter opening hours of 07:00–19:00 for 26 October 2026–28 March 2027. Official FAQ confirms dress expectations, security checks and accessible entrance arrangements.
- [x] Pantheon: confirmed daily published opening hours 09:00–19:00, last entry 18:30, current full admission €7 and reduced admission €2, with free-entry categories. Official guidance says tickets are sold through Musei Italiani or on site, visits are in order of arrival and no official skip-the-line option exists; access/ticket sales can be affected by worship.
- [x] ATAC BIT: confirmed current listed price €1.50 and validity of 100 minutes from first validation; on the Metro it covers one journey subject to transfer rules, not unlimited Metro journeys during the validity period.
- [x] ATAC accessibility: confirmed the operator's current statement that 100% of its bus fleet has boarding platforms and wheelchair areas; four Line A stations are exceptions to the stated Metro accessibility provision: Spagna, Barberini, Repubblica and Vittorio Emanuele. The guide now cautions that live lift outages and venue-specific access still need checking.
- [x] Updated the Rome guide with these practical details and direct official links.
- [ ] This is a focused review of the major attractions and transport claims, not verification of every sentence, every external URL, all seasonal exceptions or all accessibility conditions.
- [ ] Live deployment and automated validation pending.

Official evidence reviewed:
- Colosseum opening times and tickets: https://colosseo.it/en/opening-times-and-tickets/
- Colosseum combined ticket: https://colosseo.it/en/tickets/colosseum-roman-forum-palatine/
- Vatican Museums hours and closures: https://www.museivaticani.va/content/museivaticani/en/info/orari-musei-vaticani.html
- Vatican Museums prices and tickets: https://www.museivaticani.va/content/museivaticani/en/organizza-visita/tariffe-e-biglietti.html
- St Peter's opening hours: https://www.basilicasanpietro.va/en/opening-hours
- St Peter's FAQ: https://www.basilicasanpietro.va/en/help/the-basilica
- Pantheon / Ministry of Culture: https://cultura.gov.it/luogo/pantheon
- ATAC BIT: https://www.atac.roma.it/en/tickets-and-passes/bit
- ATAC accessibility: https://www.atac.roma.it/en/utility/transport-accessibility

Stage 90 conclusion: the Rome guide now contains more specific, source-grounded booking, seasonal-hours, ticket-validity and accessibility guidance. The guide remains subject to deployment checks and a wider claim/source audit. No readiness increase is awarded until the changed files pass validation and are confirmed live.


## Stage 91 — Tokyo visitor-information verification — 30 December 2026

- [x] Reviewed the Tokyo guide's museum, major attraction, subway ticket and accessibility notes against official Tokyo visitor, museum and transport operator information.
- [x] Tokyo National Museum: confirmed standard collection exhibition hours of 09:30–17:00, last admission 30 minutes before closing, normal Monday closure with holiday exceptions, and adult collection admission of ¥1,000. Special exhibitions and gallery schedules can differ; guide now links directly to the current hours, admissions and closures page.
- [x] Tokyo Skytree: checked the Tokyo official visitor guide's published schedule, including day/season variation and last entry 60 minutes before closing. Guide now directs visitors to check the date-specific schedule rather than publishing a single fixed daily opening time.
- [x] Tokyo Subway Ticket: confirmed through Toei Transportation that the ticket provides unlimited travel on both Toei Subway and Tokyo Metro for 24, 48 or 72 hours, with published adult prices ¥1,000, ¥1,500 and ¥2,000 respectively. GO TOKYO confirms that JR lines are not covered by the subway pass. Guide now makes this operator boundary explicit.
- [x] Accessibility: checked GO TOKYO's accessibility guide, which describes elevators, accessible toilets and wheelchair spaces on much of the rail network, while advising advance route planning. Guide now cautions that transfers, exits, corridors and individual facilities can complicate a step-free journey.
- [x] Updated the Tokyo guide with the above practical details and direct official links.
- [ ] This is a focused review, not verification of every Tokyo guide claim, all attraction rules, all external URLs, every fare product, all station lift status or date-specific disruption.
- [ ] Live deployment and automated validation pending.

Official evidence reviewed:
- Tokyo National Museum visitor information: https://www.tnm.jp/modules/r_free_page/index.php?id=113&lang=en
- Tokyo National Museum FAQ: https://www.tnm.jp/modules/r_free_page/?id=156&lang=en
- Tokyo Skytree visitor information (GO TOKYO): https://www.gotokyo.org/en/spot/6/index.html
- Tokyo Subway Ticket (Toei Transportation): https://www.kotsu.metro.tokyo.jp/eng/tickets/
- Tokyo subway guide (GO TOKYO): https://www.gotokyo.org/en/plan/getting-around/subways/index.html
- Tokyo accessibility guide (GO TOKYO): https://www.gotokyo.org/en/plan/accessibility/
- Tokyo Metro airport ticket information: https://www.tokyometro.jp/en/ticket/airport_bus/index.html

Stage 91 conclusion: Tokyo's guide now explains key museum opening/admission rules, the scope and current published prices of the tourist subway pass, and practical accessibility caveats. This remains a focused verification, not a complete guide audit. No readiness increase is awarded until the changed files pass validation and are confirmed deployed.


## Stage 92 — Bangkok visitor-information verification — 30 December 2026

- [x] Reviewed the Bangkok guide's major temple, rail, river-transport and airport-transfer notes against official venue, operator and airport information.
- [x] Grand Palace and Wat Phra Kaew: confirmed the official visitor page lists foreign admission at ฿500, including Wat Phra Kaew and the Queen Sirikit Museum of Textiles; ticket sales are listed 08:30–15:30. The same official page gives daily visiting hours to 16:30 but also contains a separate notice with an earlier closing time. The guide explicitly flags this inconsistency and directs visitors to the official calendar and same-day access information rather than asserting a single unqualified closing time.
- [x] Grand Palace dress rules: added a reminder to follow the official restrictions on sleeveless tops, short/torn/tight clothing and other listed unsuitable attire.
- [x] Wat Pho: confirmed official visitor hours 08:00–19:30 and foreign admission ฿300; added respectful dress and footwear guidance from the temple's visitor plan.
- [x] Wat Arun: confirmed published daily hours 08:00–18:00 and adult admission ฿200; guide now distinguishes the temple admission from the separate river-crossing ferry.
- [x] BTS and MRT: clarified that they are separate systems with distinct ticketing and fare rules; guide avoids implying a universal integrated card. Links to official route/fare information and the river operator are provided.
- [x] Chao Phraya Express Boat: linked the operator's current timetable, published from 23 November 2026, so visitors can check route, operating-day and fare details rather than relying on stale third-party timetables.
- [x] Suvarnabhumi Airport Rail Link: confirmed the Airport Rail Link station is on Level B1 of the terminal and the airport authority lists operating hours 05:30–24:00. Added these practical details and an official transport link.
- [x] Accessibility: expanded the caution about uneven temple surfaces, thresholds, steps and variable step-free access; advises checking specific venue entrances, lifts and facilities.
- [x] Updated the Bangkok guide with these source-grounded visitor and transport details.
- [ ] This is a focused review, not a complete audit of every Bangkok statement, every attraction closure, all route fares/payment changes, all river piers or all accessibility conditions.
- [ ] Live deployment and automated validation pending.

Official evidence reviewed:
- Grand Palace practical information: https://www.royalgrandpalace.th/en/visit/practical-information/
- Wat Pho visitor plan: https://www.watpho.com/en/contact/plan
- Wat Pho visitor information: https://www.watpho.com/en/home
- Wat Arun visitor information: https://www.wat-arun.com/
- BTS route map and fares: https://www.bts.co.th/eng/routemap.html
- MRT map: https://metro.bemplc.co.th/MRT-System-Map?lang=en
- Chao Phraya Express Boat current timetable: https://www.chaophrayaexpressboat.com/chaophrayaexpressboat?lang=en
- Suvarnabhumi Airport official transport guide: https://suvarnabhumi.airportthai.co.th/service/airport-guide/detail/Transportation_BKK?lang=en

Stage 92 conclusion: Bangkok's guide now gives current official admission and opening information for three major temple sites, flags an inconsistency in the Grand Palace's own published closing information, and improves the precision of rail, river and airport guidance. This remains a focused verification, not a full guide audit. No readiness increase is awarded until the changed files pass validation and are confirmed deployed.


## Stage 93 — New York City visitor-information verification — 30 December 2026

- [x] Reviewed key attraction, public transport, airport transfer and accessibility statements against official National Park Service, venue, MTA/OMNY and airport operator sources.
- [x] Statue of Liberty and Ellis Island: confirmed the islands are accessed only by Statue City Cruises, the NPS-authorised ferry operator. NPS does not charge a separate island admission fee; ferry transport is paid. The official operator lists general admission from $26, with pedestal/crown options requiring specific ticket access. NPS recommends advance purchase and warns against unauthorised ticket sellers. Guide now states these distinctions and links to the NPS and official ferry provider.
- [x] The Metropolitan Museum of Art: confirmed current adult general admission $30, free admission for children 12 and under, and pay-what-you-wish eligibility for New York State residents and qualifying students from NY, NJ and CT. Confirmed Wednesday closure and date-specific opening hours; guide now links directly to the current plan-your-visit page rather than hardcoding hours that may change.
- [x] OMNY / MTA: confirmed standard subway and local bus fare $3.00 and a $35 seven-day cap for subway and local bus travel. Fare-cap benefit requires using the same physical card or device on every ride; a physical bank card and its mobile-wallet version are treated as separate payment methods. The cap does not cover every transit service. Guide now explains the practical payment rule and links to OMNY/MTA.
- [x] JFK: confirmed AirTrain terminal-to-terminal rides are free, while journeys to/from Jamaica or Howard Beach are currently $8.75. AirTrain connects to subway and LIRR; its stations are accessible. Guide now explains the separate AirTrain charge and transfer points.
- [x] LaGuardia: confirmed the Q70 LGA Link is free and connects Terminals B and C to Jackson Heights–Roosevelt Avenue and 74 St–Broadway transit hubs; official airport information also confirms MTA bus accessibility. Guide now gives the free Q70 connection and direct airport link.
- [x] Accessibility: expanded guide advice to use MTA's accessible station map, trip planner and live elevator/escalator status rather than assuming all subway stations are step-free.
- [x] Updated the New York City guide with the above practical details and direct official links.
- [ ] This is a focused review, not a complete audit of every guide statement, every attraction, all seasonal schedules, all borough transit disruptions, Newark airport transfer options or every accessibility route.
- [ ] Live deployment and automated validation pending.

Official evidence reviewed:
- NPS Statue of Liberty fees and authorised ferry: https://www.nps.gov/stli/planyourvisit/fees.htm
- NPS Statue of Liberty visit planning: https://www.nps.gov/stli/planyourvisit/index.htm
- Statue City Cruises: https://statuecitycruises.com/en-us/
- The Met plan your visit: https://www.metmuseum.org/plan-your-visit
- OMNY weekly fare cap: https://omny.info/fares
- MTA subway and bus fares: https://www.mta.info/fares-tolls/subway-bus
- JFK AirTrain: https://www.jfkairport.com/transportation/airtrain
- LaGuardia public transport: https://www.laguardiaairport.com/transportation/public-transport
- MTA accessibility: https://www.mta.info/accessibility

Stage 93 conclusion: New York City's guide now explains the authorised Statue of Liberty ferry and ticket distinctions, The Met's current admission rules, OMNY fare capping, JFK AirTrain charges, LaGuardia's free Q70 bus and practical accessibility checks. This remains a focused verification, not a complete guide audit. No readiness increase is awarded until the changed files pass validation and are confirmed deployed.


## Stage 93 — New York City visitor-information verification — 30 December 2026

- [x] Reviewed key attraction, public transport, airport transfer and accessibility statements against official National Park Service, venue, MTA/OMNY and airport operator sources.
- [x] Statue of Liberty and Ellis Island: confirmed the islands are accessed only by Statue City Cruises, the NPS-authorised ferry operator. NPS does not charge a separate island admission fee; ferry transport is paid. The official operator lists general admission from $26, with pedestal/crown options requiring specific ticket access. NPS recommends advance purchase and warns against unauthorised ticket sellers. Guide now states these distinctions and links to the NPS and official ferry provider.
- [x] The Metropolitan Museum of Art: confirmed current adult general admission $30, free admission for children 12 and under, and pay-what-you-wish eligibility for New York State residents and qualifying students from NY, NJ and CT. Confirmed Wednesday closure and date-specific opening hours; guide now links directly to the current plan-your-visit page rather than hardcoding hours that may change.
- [x] OMNY / MTA: confirmed standard subway and local bus fare $3.00 and a $35 seven-day cap for subway and local bus travel. Fare-cap benefit requires using the same physical card or device on every ride; a physical bank card and its mobile-wallet version are treated as separate payment methods. The cap does not cover every transit service. Guide now explains the practical payment rule and links to OMNY/MTA.
- [x] JFK: confirmed AirTrain terminal-to-terminal rides are free, while journeys to/from Jamaica or Howard Beach are currently $8.75. AirTrain connects to subway and LIRR; its stations are accessible. Guide now explains the separate AirTrain charge and transfer points.
- [x] LaGuardia: confirmed the Q70 LGA Link is free and connects Terminals B and C to Jackson Heights–Roosevelt Avenue and 74 St–Broadway transit hubs; official airport information also confirms MTA bus accessibility. Guide now gives the free Q70 connection and direct airport link.
- [x] Accessibility: expanded guide advice to use MTA's accessible station map, trip planner and live elevator/escalator status rather than assuming all subway stations are step-free.
- [x] Updated the New York City guide with the above practical details and direct official links.
- [ ] This is a focused review, not a complete audit of every guide statement, every attraction, all seasonal schedules, all borough transit disruptions, Newark airport transfer options or every accessibility route.
- [ ] Live deployment and automated validation pending.

Official evidence reviewed:
- NPS Statue of Liberty fees and authorised ferry: https://www.nps.gov/stli/planyourvisit/fees.htm
- NPS Statue of Liberty visit planning: https://www.nps.gov/stli/planyourvisit/index.htm
- Statue City Cruises: https://statuecitycruises.com/en-us/
- The Met plan your visit: https://www.metmuseum.org/plan-your-visit
- OMNY weekly fare cap: https://omny.info/fares
- OMNY fare cap FAQ: https://omny.info/faq/fare-cap
- MTA subway and bus fares: https://www.mta.info/fares-tolls/subway-bus
- JFK AirTrain: https://www.jfkairport.com/transportation/airtrain
- LaGuardia public transport: https://www.laguardiaairport.com/transportation/public-transport
- MTA accessibility: https://www.mta.info/accessibility

Stage 93 conclusion: New York City's guide now explains the authorised Statue of Liberty ferry and ticket distinctions, The Met's current admission rules, OMNY fare capping, JFK AirTrain charges, LaGuardia's free Q70 bus and practical accessibility checks. This remains a focused verification, not a complete guide audit. No readiness increase is awarded until the changed files pass validation and are confirmed deployed.


## Stage 94 — Mexico City visitor-information verification — 30 December 2026

- [x] Reviewed major museum/archaeological-site hours, visitor charges, transport fare and airport access statements against official INAH, museum, Metro and airport sources.
- [x] Templo Mayor: INAH's current visitor listing gives Tuesday–Sunday 09:00–17:00 and admission MXN $105 for Mexican visitors / MXN $210 for foreign visitors. The museum and archaeological zone are presented as one visit; the site is normally closed Mondays. Guide now links to the English INAH listing.
- [x] National Museum of Anthropology: INAH lists Tuesday–Sunday 09:00–18:00 and admission MXN $105 national / MXN $210 foreign visitors. The official listing includes accessibility services. Guide now provides the schedule and foreign admission, with a direct source link.
- [x] Chapultepec Castle / National Museum of History: INAH lists Tuesday–Sunday 09:00–17:00 and MXN $105 national / MXN $210 foreign admission. Guide now notes Monday closure and the elevated approach to the castle.
- [x] Frida Kahlo Museum: confirmed weekday-specific hours and Monday closure on the museum's official site; the museum directs visitors to its own official ticket portal and notes that some areas are wheelchair accessible. Guide now warns that accessibility is partial rather than implying full step-free access, and links to the official ticket portal.
- [x] Mexico City Metro: official network information lists a MXN $5 single-journey fare and different opening hours by weekday: Monday–Friday 05:00–24:00, Saturday 06:00–24:00, Sundays/holidays 07:00–24:00. Guide now states these current published details and links to the Metro's official service page and map.
- [x] AICM airport access: confirmed Metro Terminal Aérea station is by Terminal 1 and AICM's published Metro fare is MXN $5. Official airport information lists Metrobús access at both terminals.
- [x] Airport Metrobús distinction: AICM's 2026 notices distinguish the Quetzalcóatl route between Amajac and the airport (MXN $30) from the inter-terminal Metrobús service (MXN $6 per trip from 16 November 2026). Guide now flags the distinction and warns that boarding points can change during airport works.
- [x] Updated the Mexico City guide with official attraction, transport, airport and accessibility information.
- [ ] This is a focused review, not a complete audit of every guide statement, all attraction temporary closures, every transport operator's current fare/payment arrangements, every airport transfer option or all accessibility routes.
- [ ] Live deployment and automated validation pending.

Official evidence reviewed:
- Templo Mayor / INAH English visitor listing: https://lugares.inah.gob.mx/en/node/5573
- National Museum of Anthropology / INAH: https://lugares.inah.gob.mx/es/node/4237
- Chapultepec Castle / INAH: https://lugares.inah.gob.mx/es/node/4682
- Frida Kahlo Museum: https://www.museofridakahlo.org.mx/
- Official Frida Kahlo ticket portal: https://boletos.museofridakahlo.org.mx/es/tickets/museo-frida-kahlo-cdmx
- Mexico City Metro network and fare: https://www.metro.cdmx.gob.mx/mapa-de-la-red-google
- AICM Metro access: https://www.aicm.com.mx/passengers/services/service-providers/transportation/metro
- AICM Metrobús airport route: https://www.aicm.com.mx/pasajeros-del-aibjcm-pueden-llegar-a-su-vuelo-en-metrobus/24-02-2026
- AICM inter-terminal Metrobús fare notice (16 November 2026): https://www.aicm.com.mx/a-partir-del-16-de-noviembre-de-2026-el-servicio-de-metrobus-entre-terminales-del-aibjcm-cuesta-6-00-pesos

Stage 94 conclusion: Mexico City's guide now contains specific official hours and admission for three major INAH sites, the Frida Kahlo Museum's current timed-entry and partial-accessibility caveats, Metro fare and hours, and an important distinction between two airport Metrobús fares. This remains a focused verification, not a complete guide audit. No readiness increase is awarded until the changed files pass validation and are confirmed deployed.
