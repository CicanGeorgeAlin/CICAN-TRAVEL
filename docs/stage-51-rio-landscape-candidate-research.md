# Stage 51 — Rio landscape-oriented hero candidate research

Date: 29 December 2026

## Objective
Find landscape-oriented alternatives to the portrait Jonathan Borba Rio candidate reviewed in Stages 49–50. Preserve the existing production hero until a candidate passes actual-pixel, responsive-crop and rights checks.

## Candidates found

1. **Jonathan Borba — Sugarloaf mountain and surrounding hills over bay**
   - Original photo page: https://unsplash.com/photos/sugarloaf-mountain-and-surrounding-hills-over-bay-0o97vB72WAc
   - Page identifies Jonathan Borba, describes Sugarloaf Mountain and surrounding hills over the bay, tags Rio de Janeiro and boats, and displays “Free to use under the Unsplash License.”
   - Page published 20 April 2026.
   - The image link exposed CDN ID `photo-1776722202235-3d5aa98461ba`, but the image file was inaccessible through the available inspection route.

2. **Gustavo Sánchez — Iconic Sugarloaf Mountain overlooking Guanabara Bay**
   - Original photo page: https://unsplash.com/photos/iconic-sugarloaf-mountain-overlooking-guanabara-bay-rio-de-janeiro-7UrkmddRrAU
   - Page identifies Gustavo Sánchez, gives Rio de Janeiro as location, describes Sugarloaf Mountain overlooking Guanabara Bay, and displays “Free to use under the Unsplash License.”
   - Page published 9 October 2025.
   - The image link exposed CDN ID `photo-1759968623753-f62b78634503`, but the image file was inaccessible through the available inspection route.

3. **Diego Costa — Sugarloaf Mountain overlooking Guanabara Bay**
   - Original photo page: https://unsplash.com/photos/sugarloaf-mountain-overlooking-guanabara-bay-rio-de-janeiro-P40XjykprjM
   - Search result metadata identifies Diego Costa and Morro da Urca, Urca, Rio de Janeiro; original page could not be opened in this inspection session. Not promoted as a verified candidate.

## Crop and visual verification
- The current `.rio-hero` uses a dark gradient and `center 48%/cover`. This is a wide hero treatment; a landscape source is a more promising format to test than the portrait candidate, but the two new files' actual aspect ratios and pixel content were not accessible.
- Clicking each of the two accessible Unsplash page image links returned an inaccessible-image error. No local image pixels, dimensions, focal point, resolution or responsive crop could be verified.
- Search/page descriptions are evidence of the photographer's stated subject, not a substitute for inspecting the actual image.

## Decision
- **Shortlist only:** Jonathan Borba's bay landscape and Gustavo Sánchez's Guanabara Bay landscape are credible source-page leads with location/subject metadata and page-level Unsplash License statements.
- **Not approved for production:** neither candidate has passed actual-pixel inspection, aspect-ratio measurement, desktop/mobile crop preview or depicted-element review.
- No production CSS URL changed and no new live attribution was added. Existing Rio hero remains in place.
- Rights assessment remains limited to the page-level Unsplash License statement; this is not project-specific legal clearance and does not resolve rights in any third-party elements depicted.

## Deployment and readiness
- Stage 50 README deployment run 52623878187 completed successfully for commit `1f1b88fa03d9014e7b95a413ecf767504147b9a3`.
- Stage 50 image-register run 52623870519 and report run 52623863966 were cancelled by later Pages runs; the latest README Pages run succeeded. This is recorded as deployment status, not as evidence of visual approval.
- Overall website readiness remains **66%**. The image approval gate remains open.

## Next milestone
Obtain actual image files for the two shortlisted candidates, measure dimensions, inspect pixels and test wide desktop and narrow mobile crops. If the image inspection path remains unavailable, retain the current production hero and keep candidates pending.
