# Stage 113 — Queenstown hero replacement and licence attribution

Date: 1 January 2027

## Production change
- Replaced the mismatched Auckland skyline hero background on the Queenstown guide with Candidate E: “Queenstown from top of the Gondola.jpg” by Vishal Makwana.
- Added a visible attribution immediately below the hero, linking to the Wikimedia Commons source page and CC BY 2.0 licence.
- Updated the Open Graph and Twitter large-image metadata to the same image source.
- Production changes are limited to the Queenstown guide and its existing hero CSS rule. Other destinations are unchanged.

## Browser verification
- Browser workflow run `53199548119` — success.
- Site validation run `53199548090` — success.
- Pages deployment run `53199546499` — success.
- At desktop (1440×900), tablet (768×1024) and mobile (390×844), Candidate E decoded successfully at 9,074 × 5,104 px.
- The visible attribution was detected at all three viewport sizes. Both the photographer/source link and CC BY 2.0 licence link were visible.
- Hero dimensions remained 1440×611, 768×535 and 390×548 px. Heading remained within hero bounds.
- Evidence artifact: [Queenstown production hero and attribution screenshots](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53199548119/artifacts/18425409129).

## Decision
- **Candidate E approved and deployed as Queenstown production hero**, with visible attribution and licence link.
- The old Auckland skyline image is no longer used for the Queenstown hero or its social image metadata.
- Browser checks confirm image decoding and attribution visibility, not a complete WCAG contrast audit or screen-reader conformance. Those remain part of broader accessibility QA.
- Overall website readiness remains **68%**. The destination-specific image mismatch and attribution gate are closed; wider site readiness work remains.
