# Stage 52 — Rio landscape candidate image-access and inspection attempt

Date: 29 December 2026

## Objective
Retrieve and inspect the two shortlisted Rio landscape candidate image files from Stage 51, including dimensions, actual pixels and likely wide/mobile crop behaviour.

## Source-page recheck
Reopened both original Unsplash photo pages:
- Jonathan Borba: https://unsplash.com/photos/sugarloaf-mountain-and-surrounding-hills-over-bay-0o97vB72WAc
  - The page names Jonathan Borba, describes a green Rio de Janeiro hill/bay scene with boats, tags Sugarloaf Mountain and displays “Free to use under the Unsplash License.”
  - Its image link points to CDN ID `photo-1776722202235-3d5aa98461ba`.
- Gustavo Sánchez: https://unsplash.com/photos/iconic-sugarloaf-mountain-overlooking-guanabara-bay-rio-de-janeiro-7UrkmddRrAU
  - The page names Gustavo Sánchez, identifies Rio de Janeiro, describes Sugarloaf Mountain overlooking Guanabara Bay and displays “Free to use under the Unsplash License.”
  - Its image link points to CDN ID `photo-1759968623753-f62b78634503`.

## Retrieval and pixel inspection
- Followed each page's image link and attempted to open the resulting `images.unsplash.com` URLs. Both image-file requests returned inaccessible-image errors through the available web inspection route.
- Attempted the Unsplash download links for both candidates; they were also inaccessible through the available inspection route.
- Attempted a direct download of the Jonathan Borba image using the available container download route; it failed.
- No local image file was obtained. Therefore actual pixel content, intrinsic dimensions, aspect ratio, resolution, sharpness, horizon/focal placement, desktop crop, mobile crop and depicted third-party elements remain unverified.

## Decision
- Both remain **SOURCE-PAGE VERIFIED / PIXEL INSPECTION PENDING**.
- The page-level licence statement is evidence of the Unsplash licence displayed on each source page; it is not project-specific legal clearance and does not resolve rights in third-party elements depicted.
- No production CSS URL changed and no new live attribution was added. Existing Rio hero remains unchanged.
- No crop suitability conclusion can be made from page text or CDN identifiers alone.

## Deployment and readiness
- Stage 51's README Pages run 52624264621 remained pending at the time checked. Its earlier report run 52624243950 was still in progress; image-register run 52624258898 was cancelled. These statuses are not represented as successful deployments.
- Stage 52 records the access limitation and evidence gathered; it does not close the visual approval gate.
- Overall website readiness remains **66%**.

## Next milestone
Use a working browser or local image retrieval route to obtain both actual image files. Inspect them at full resolution and preview the real hero crop at desktop and mobile breakpoints. Until then, keep the current production image.
