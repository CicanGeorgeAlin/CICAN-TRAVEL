# Stage 115 — Bangkok photographic hero candidate research and responsive browser test

Date: 1 January 2027

## Candidate selected for testing
- File: `Wat Arun 2023.jpg`
- Photographer: Radek Kucharski
- Capture date: 25 November 2023
- Original dimensions: 6,711 × 3,775 px (approximately 16:9)
- Source: https://commons.wikimedia.org/wiki/File:Wat_Arun_2023.jpg
- Original Flickr source: https://www.flickr.com/photos/137294100@N08/54051366516/
- Licence: Creative Commons Attribution 2.0 Generic (CC BY 2.0)
- The Commons record confirms the source, author, capture date, original dimensions and CC BY 2.0 review/verification.

## Test method and results
- Playwright opened the live Bangkok guide and applied the candidate only within the browser session. No production source, CSS or social metadata was modified.
- Tested desktop 1440×900, tablet 768×1024 and mobile 390×844.
- Browser workflow run `53202063052` — success.
- Site validation run `53202058762` — success.
- Candidate decoded successfully at all three viewport sizes at 6,711 × 3,775 px.
- Hero dimensions: desktop 1440×620, tablet 768×544, mobile 390×557. Heading remained within hero bounds.
- Screenshots artifact: [Bangkok responsive candidate evidence](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53202063052/artifacts/18426092819).
- Human screenshot inspection found the illuminated Wat Arun and riverfront composition visually appropriate in the current dark-gradient hero treatment. Mobile crop remains recognisable.

## Decision
- **Candidate EQUIVALENT (Wat Arun 2023) passes technical and initial visual screening.**
- Not yet approved for production. Before replacing the Bangkok gradient, add visible photographer/source/licence attribution and test its placement; verify the image credit against the exact source metadata at deployment.
- No production Bangkok files changed. The gradient remains in place.
- Overall website readiness remains **68%**; candidate research and browser qualification do not by themselves constitute a production change.
