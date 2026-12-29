# Stage 35 — Dublin live visitor experience and mobile usability audit

**Review date:** 29 December 2026  
**Scope:** Repository-wide responsive/mobile source review, navigation and touch-target refinements, HTML structure checks across all published pages, and live-host verification attempt.

## Source review

Reviewed the homepage, destination directory, shared CSS/JavaScript, Dublin guide styles, and representative city guides. The same shared styles are used by the destination guide collection.

### Changes implemented

1. Increased the mobile homepage menu control to a minimum 44 CSS-pixel height and 64 CSS-pixel width.
2. Increased destination region-filter buttons to a minimum 44 CSS-pixel height with more comfortable mobile padding.
3. Increased the Dublin and shared city-guide in-page navigation links to a minimum 44 CSS-pixel height, with horizontal scroll snapping and native touch scrolling retained.
4. Preserved the existing responsive breakpoints, visual design, desktop layout and reduced-motion handling. No redesign or monetisation changes were made.

### Source-level verification

Checked all 16 HTML pages in the repository: homepage, destination directory, 12 destination guides, affiliate disclosure and privacy notice.

| Check | Result |
|---|---:|
| Pages checked | 16 |
| Viewport metadata present | 16 / 16 |
| English document language present | 16 / 16 |
| Exactly one H1 | 16 / 16 |
| Main landmark present | 16 / 16 |
| Duplicate IDs | 0 |
| Broken in-page fragment targets | 0 |
| Destination guide pages with in-page navigation | 12 / 12 |

The responsive CSS changes were committed to the default branch. The JavaScript interaction code was reviewed; this stage did not change search or filter logic.

## Live-host and device test limitation

Attempted to open the live GitHub Pages homepage, destination directory, Dublin guide, sitemap and robots file using the available live-page inspection environment. The host was not accessible through that inspection route during this review. This is recorded as **not verified**, not as proof that the website is offline.

No real browser session, mobile viewport rendering, physical Android/iPhone test, touch interaction, keyboard session, screen-reader test, network throttling test, image-load check or browser-console inspection was available. Therefore the source checks must not be described as successful live mobile testing.

## Remaining mobile test plan

When a live browser/device test is available, check:
- 320 px, 360 px, 390 px and 430 px viewport widths, plus tablet and desktop.
- Homepage menu open/close, Escape handling, focus restoration and anchor navigation.
- Homepage search: empty, exact city, partial city, country, region, multiple matches and no match.
- Directory search, all six region filters, result announcements, no-result state and destination links.
- Horizontal guide navigation: touch swipe, keyboard focus, sticky behaviour and all section anchors.
- Long guide cards, long link labels, footer wrapping, image loading and accidental horizontal page overflow.
- Reduced-motion preference, keyboard-only navigation and screen-reader announcements.

## Completion assessment

Stage 35 improves source-level mobile usability and confirms consistent document structure across the full 16-page site. It does not complete real-device testing or production launch validation.

**Dublin remains partially reviewed.** The other 11 destination guides still require their own evidence reviews. Legal/operator details, image permissions, external-link reachability and final browser/device/accessibility testing remain open. Affiliate monetisation remains inactive as intended.

## Website completion estimate — 29 December 2026

**Estimated overall website completion: 61%.**

This is a rounded project-readiness estimate, not a count of development stages or a measured test score. It reflects the existence of the static platform, destination directory and 12 guide foundations, balanced against incomplete destination evidence reviews, unresolved legal/image-rights tasks, and outstanding live/device verification. The website is not represented as production-ready.
