# Stage 117 — Paris hero candidate research and responsive browser test

Date: 1 January 2027

## Candidate
- File: `Eiffel Tower at evening.jpg`
- Photographer: Javier Vieras
- Capture date: 4 March 2013
- Original dimensions: 4,889 × 3,238 px (approximately 3:2)
- Source: https://commons.wikimedia.org/wiki/File:Eiffel_Tower_at_evening.jpg
- Original Flickr source: https://www.flickr.com/photos/78837739@N07/8574905723/
- Licence: Creative Commons Attribution 2.0 Generic (CC BY 2.0)
- Commons record identifies the author, capture date, source, dimensions and CC BY 2.0 licence; licence verification is recorded on the source page.

## Browser test
- Playwright opened the live Paris destination guide and applied the candidate only within the browser session.
- Tested desktop 1440×900, tablet 768×1024 and mobile 390×844.
- Browser workflow run `53203023390` — success.
- Site validation run `53203018353` — success.
- Pages deployment run `53203021430` — success (workflow/test deployment only; no Paris production source changes).
- Candidate decoded at all three viewport sizes at 4,889 × 3,238 px.
- Hero dimensions: desktop 1440×620, tablet 768×544, mobile 390×557. Heading remained within hero bounds.
- Screenshot artifact: [Paris candidate responsive screenshots](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53203023390/artifacts/18427335451).

## Decision
- Candidate passes technical responsive image-loading and layout checks.
- **Production approval remains pending human screenshot review**, particularly tower prominence, surrounding Paris context and mobile crop. This stage's automated pass is not a human visual-composition approval.
- Before any production change, add visible photographer/source attribution and a CC BY 2.0 licence link; then re-test deployed production hero at all three sizes.
- No production Paris files or metadata changed.
- Overall website readiness remains **69%**.
