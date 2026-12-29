# Stage 53 — Alternative image-host route: Pexels candidate review

Date: 29 December 2026

## Objective
Test a different image-host and source route after the two Unsplash CDN image files remained inaccessible. The aim is to find a Rio hero candidate with directly documented landscape dimensions and a clear source page.

## Pexels candidates

### Preferred research lead — Jonathan Borba, Botafogo Bay
- Source page: https://www.pexels.com/photo/scenic-view-of-sugarloaf-mountain-in-rio-de-janeiro-37022041/
- Pexels page identifies Jonathan Borba, Rio de Janeiro, and describes Sugarloaf Mountain and Botafogo Bay.
- Page lists dimensions **7670 × 5116**, aspect ratio **3835:2558** (approximately 3:2), and a Free licence label.
- Page date: 10 April 2026.
- This is the strongest metadata match so far for a wide hero because the published dimensions are landscape and higher-resolution than the 4:3 alternative.
- Image-file link could not be opened through the available inspection route, so the pixels and exact crop are not inspected.

### Secondary lead — Jonathan Borba, Sugarloaf and bay
- Source page: https://www.pexels.com/photo/scenic-view-of-sugarloaf-mountain-and-bay-36953266/
- Page identifies Jonathan Borba, Rio de Janeiro, and describes Sugarloaf Mountain with a bay foreground.
- Page lists dimensions **4000 × 3000**, aspect ratio **4:3**, and a Free licence label.
- Page date: 6 April 2026.
- Image-file link could not be opened through the available inspection route.

### Additional secondary lead — Jonathan Borba, Guanabara Bay
- Source page: https://www.pexels.com/photo/picturesque-view-of-sugarloaf-mountain-rio-de-janeiro-36953260/
- Page identifies Jonathan Borba and describes Sugarloaf Mountain and Guanabara Bay.
- Page lists dimensions **4000 × 3000**, aspect ratio **4:3**, and a Free licence label.
- Page date: 6 April 2026.
- Image-file link could not be opened through the available inspection route.

## Licence review
- Pexels' official licence page states that photos/videos can be used for free, attribution is not required, and modification is allowed.
- Restrictions include not selling unaltered copies, not implying endorsement by people or brands depicted, and not redistributing the media on other stock/wallpaper platforms.
- Official licence: https://www.pexels.com/license/
- This platform-level licence summary does not resolve rights in third-party people, brands, artwork or property depicted. The actual pixels remain uninspected.

## Image retrieval test
- Opened all three Pexels source pages and reviewed their visible metadata and image descriptions.
- Followed the preferred candidate's original image link. The image CDN URL was inaccessible through the available inspection route.
- The Pexels source page provides dimensions and aspect ratio as metadata, but this is not a substitute for direct image inspection.
- No local image file was obtained. No responsive crop preview or sharpness/contrast review could be performed.

## Decision
- **Preferred research lead:** Jonathan Borba Pexels image 37022041 (7670 × 5116, approximately 3:2), because its published format is landscape and its source page identifies Botafogo Bay/Rio.
- **Not production-approved:** actual pixels, image framing, desktop/mobile crop, sharpness and depicted third-party elements remain unverified.
- No production CSS URL changed and no new live attribution was added. Existing Rio hero remains unchanged.

## Deployment and readiness
- Stage 52 report, image register and README contents were previously verified in GitHub. Its latest Pages run remained pending at the time checked; later Stage 52 report/register runs were cancelled. Do not claim Stage 52 deployment succeeded.
- Stage 53 is research only and does not close the visual approval gate.
- Overall website readiness remains **66%**.

## Next milestone
Find a route that can retrieve the actual Pexels image file or use a real browser preview. Inspect the 3:2 candidate at full resolution and test wide desktop and narrow mobile crops. Until then, retain the current production hero.
