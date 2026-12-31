# Queenstown hero — CSS cover geometry and responsive risk assessment

**Stage:** 89  
**Date:** 31 December 2026  
**Status:** SOURCE AND CSS REVIEW COMPLETE; LIVE BROWSER RENDER NOT AVAILABLE

## Source recheck

The Commons source page was reopened and the original upload was displayed again in the image viewer. It confirms the photograph's subject and composition: Queenstown's built-up area is concentrated across the lower-left and lower-centre; two wooded peninsulas extend into Lake Wakatipu across the middle; open lake and the mountain range fill the upper and right background.

The Commons page identifies the original as 4,000 × 3,000 pixels, 4.95 MB, and released into the public domain by its author. The exact upload URL can be opened in the inspection viewer. A direct download into the working container failed again. The inspection viewer's access is not a local project asset or proof of browser delivery from the production site.

## Current CSS facts

Repository source inspection confirms:

- `.directory-hero` is content-height-driven; it has padding but no fixed height or aspect ratio.
- Desktop padding is `105px 10vw 90px`.
- At widths up to 760px, mobile padding is `80px 7vw 65px`.
- `.queenstown-hero` uses the current Unsplash background with `center 48%/cover` and a left-to-right dark gradient.
- The hero content includes a large two-line heading, a description, destination tags and a guide-jump link. These contribute to the actual section height.
- No Queenstown-specific mobile background position or separate mobile asset is currently defined.
- The same existing Unsplash image is still referenced by the Queenstown Open Graph and Twitter image metadata.

## Why the earlier 16:9 / 4:5 crop windows are only illustrations

The 16:9 and 4:5 calculations in Stage 88 describe hypothetical crop windows. They do not model the actual CSS `background-size: cover` result for this page.

For a 4,000 × 3,000 source in a container of width W and height H:

- If W/H is wider than 4:3, `cover` scales to container width. Visible source height is approximately `4000 × H/W`; top/bottom are cropped.
- If W/H is narrower than 4:3, `cover` scales to container height. Visible source width is approximately `3000 × W/H`; left/right are cropped.

Because the hero's height depends on rendered text wrapping, font loading, viewport width and padding, the exact source crop cannot be calculated from the CSS padding alone. The narrow mobile layout may show substantially less than the 60% source width assumed by a simple 4:5 illustration if the hero becomes tall.

## Practical QA matrix for the actual page

| Test viewport | What must be recorded | Acceptance question |
|---|---|---|
| 1440 × 900 desktop | Actual hero element width/height, screenshot, visible source bounds | Are town, lake, peninsulas and mountains recognisable without the text masking them? |
| 768 × 1024 tablet | Actual hero element width/height, screenshot, visible source bounds | Does the crop transition remain balanced near the mobile breakpoint? |
| 390 × 844 mobile | Actual hero element width/height, screenshot, visible source bounds | Is enough town and lake retained, and does the heading avoid obscuring the subject? |
| 360 × 800 narrow mobile | Actual hero element width/height, screenshot, visible source bounds | Does wrapping increase hero height enough to cause a severe horizontal crop? |

For each viewport, record the browser, date, viewport, computed hero dimensions, background image request status and screenshot. Sample the text/background composite and calculate contrast after any overlay adjustment.

## Recommendation

Do not lock a mobile `background-position` from the 4:5 crop illustration. The next valid visual test requires the original image as a local file or a reliable browser rendering environment that can display the candidate inside the actual page. If the single background cannot preserve both town and lake at narrow widths, use a separately art-directed mobile crop or an image element with responsive sources after testing.

## Decision

This is a repository-level CSS geometry review, not a live visual test. The candidate remains preferred but **NOT APPROVED FOR PRODUCTION**. No CSS, HTML, social metadata, visible credit or image asset was changed. The current hero stays in place.
