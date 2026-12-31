# Stage 97 — Queenstown hero responsive crop geometry and visual-review gate

**Date:** 31 December 2026  
**Scope:** Mathematical crop screening and review requirements. No production asset or CSS change.

## Candidate E source geometry

Commons records Candidate E as 9,074 × 5,104 pixels (25.28 MB), approximately 1.7774:1, and licensed CC BY 2.0. Its source page identifies Queenstown and attributes the photograph to Vishal Makwana: https://commons.wikimedia.org/wiki/File:Queenstown_from_top_of_the_Gondola.jpg

### Illustrative cover crops

These are geometric calculations for representative viewport ratios, not measured production-page screenshots. Actual CSS `cover` results depend on the hero container's rendered dimensions.

- **16:9 desktop frame:** the source ratio is almost exactly 16:9. At this ratio, a centred cover crop removes effectively no meaningful source content.
- **4:5 portrait frame:** preserving the full 5,104 px source height would show 4,083 px of source width. A centred crop would remove approximately 2,495 px from each side (about 27.5% of the original width on each side).
- Candidate E is well matched to a wide desktop hero, but mobile portrait treatment may discard substantial left/right content. The key town/lake/mountain subject must be checked at the actual mobile crop before approval.

## Candidate F comparison

Commons records Candidate F as 4,742 × 1,545 pixels, approximately 3.07:1: https://commons.wikimedia.org/wiki/File:Lake_Wakatipu_from_Queenstown_gondola.jpg

- It is extremely wide and shallow, so a 16:9 cover crop would remove substantial horizontal content.
- A 4:5 portrait crop would retain only about 1,236 px of its 4,742 px width if the full source height is preserved.
- Commons describes it as a six-photo stitched panorama and identifies CC BY-SA 3.0 and GFDL licensing options.
- Candidate F is therefore a weaker all-device hero candidate than Candidate E.

## Visual-review gate — not yet passed

The current inspection environment did not provide a reliable rendered view of Candidate E's full-resolution pixels or a real browser rendering of the existing Queenstown preview. Therefore this stage does **not** claim to have visually inspected the composition, confirmed focal subject placement, tested actual mobile crops, or checked text contrast.

Before production approval, the reviewer must:
1. Load Candidate E in the existing preview using the original Wikimedia source, or a properly attributed local derivative.
2. Capture actual desktop, tablet and mobile browser screenshots.
3. Confirm Queenstown's built-up area, Lake Wakatipu and relevant mountain context remain recognisable at each viewport.
4. Check the title, description and calls to action against the image for contrast and legibility.
5. Check image loading, alt text, attribution visibility and licence/change notices.
6. Only then decide whether to promote the candidate to production.

## Stage decision

- Candidate E remains the lead candidate for responsive testing.
- Candidate F remains secondary.
- Neither is production-approved.
- No production CSS, page metadata, Open Graph/Twitter image or asset URL changed.
- Overall website readiness remains **67%**.

This stage records reproducible crop geometry and makes the remaining visual inspection requirement explicit; it is not a visual QA pass.
