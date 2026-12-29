# Stage 57 — Rio Commons image preview and responsive crop re-assessment

Date: 29 December 2026

## Objective
Revisit the Donatas Dabravolskas Wikimedia Commons photograph using a larger preview and inspect the actual Rio guide structure before deciding whether it can replace the current hero.

## Source and image inspection
- Reopened the exact Commons file page: https://commons.wikimedia.org/wiki/File:Botafogo_Beach_Aerial_View_and_Sugarloaf_Mountain.jpg
- Followed the 1,280 × 853 pixel preview link. The preview rendered and was visually inspected.
- The visible composition includes Botafogo Bay, the curved Botafogo shoreline, boats, surrounding urban buildings, Sugarloaf Mountain and the surrounding hills. The subject is a credible Rio de Janeiro hero image.
- Commons records the original file as 3,709 × 2,473 pixels (6.63 MB), author Donatas Dabravolskas, own work, captured 26 March 2021, licensed CC BY-SA 4.0.
- The 1,280 px preview is adequate to assess composition and focal placement, but it does not replace checking the original file's delivered dimensions and sharpness in the production browser.

## Actual guide and CSS review
- Located the actual page at `destinations/rio-de-janeiro/index.html`; its hero is `.directory-hero.destination-hero.rio-hero`.
- The guide loads `assets/css/destinations.css` and `assets/css/city-guides.css`.
- The current `.rio-hero` rule uses a dark left-to-right gradient, the existing Unsplash background image, and `center 48%/cover`.
- The shared `.directory-hero` styling is content-driven with substantial vertical padding; the mobile stylesheet reduces that padding. The hero is not defined as a fixed 16:9 image frame.

## Responsive crop assessment
- **Desktop:** the source is landscape 3:2, but the hero can be much wider than 3:2. With `background-size: cover`, a wide container will crop vertically. The central bay and Sugarloaf remain the key focal elements in the source preview, but the exact peak/foreground crop and headline contrast have not been tested in a browser at the real desktop dimensions.
- **Mobile:** a narrow content-driven hero can crop the source substantially from the left and right. Sugarloaf sits near the central region and is likely to remain visible, but much of the wider shoreline and city context may be lost. This is a reason to test a mobile-specific focal position or image treatment before adoption, not a basis to claim it works.
- No local source file was obtained; the direct 1,280 px download route failed. Therefore no pixel-accurate local crop files or rendered desktop/mobile screenshots were generated.

## Licence and attribution gate
- The Commons file page continues to record CC BY-SA 4.0. Appropriate creator credit, a link to the licence and an accurate change notice are required. Adaptations must be shared under the same or a compatible licence.
- Suggested credit for a future unmodified use: “Botafogo Beach Aerial View and Sugarloaf Mountain” by Donatas Dabravolskas, via Wikimedia Commons, licensed under CC BY-SA 4.0. Changes: none.
- Do not publish “Changes: none” if the image is cropped or otherwise modified. Review whether the specific treatment constitutes an adaptation and whether ShareAlike obligations are met.

## Decision
- **Source/subject:** visually verified at 1,280 × 853 preview resolution.
- **Desktop crop:** plausible but not browser-tested.
- **Mobile crop:** focal point likely survives, but contextual loss is significant and untested.
- **Licence:** documented, but production attribution and adaptation review remain outstanding.
- **Production:** NOT APPROVED. The existing Rio hero remains unchanged; no production CSS URL or live attribution was changed.

## Readiness and deployment
Overall website readiness remains **66%**. Stage 57 improves source-image inspection but does not close the responsive rendering or licence-compliance gates. No GitHub Pages deployment success is claimed in this report.

## Sources
- Wikimedia Commons file page: https://commons.wikimedia.org/wiki/File:Botafogo_Beach_Aerial_View_and_Sugarloaf_Mountain.jpg
- Creative Commons CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/

## Next milestone
Stage 58: continue the Rio image decision by seeking a candidate with directly inspectable pixels and simpler reuse terms, or establish a real browser-based responsive preview and complete the attribution/adaptation review before any production change.
