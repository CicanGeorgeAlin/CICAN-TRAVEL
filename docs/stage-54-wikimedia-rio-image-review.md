# Stage 54 — Wikimedia Commons Rio image retrieval and licence review

Date: 29 December 2026

## Objective
Find a usable inspection route after the Pexels and Unsplash image CDNs remained inaccessible. Evaluate a publicly documented Rio image as an alternative research candidate, without changing production CSS.

## Pexels retrieval retry
- Rechecked the Pexels preferred candidate (photo 37022041; Jonathan Borba; page lists 7670 × 5116).
- Attempted the predictable Pexels CDN path `https://images.pexels.com/photos/37022041/pexels-photo-37022041.jpeg`, including a resized variant.
- The image URL remained inaccessible through the available web inspection and container download routes. Pexels candidate remains metadata-only; no pixels inspected.

## Wikimedia Commons candidate — visually inspected
- File page: https://commons.wikimedia.org/wiki/File:Botafogo_Beach_Aerial_View_and_Sugarloaf_Mountain.jpg
- Photographer/author: Donatas Dabravolskas.
- Description: Botafogo Beach aerial view and Sugarloaf Mountain, Rio de Janeiro.
- Original file dimensions: **3,709 × 2,473 pixels**, landscape, 6.63 MB.
- The file preview was successfully returned by image search and visually inspected. It shows the curved Botafogo shoreline, bay with boats, urban foreground and Sugarloaf Mountain / surrounding hills.
- Commons page records the work as own work, dated 26 March 2021, with camera location -22.945620, -43.185679.
- Licence: **Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)**. Reuse requires appropriate credit, licence link and indication of changes; adaptations must be shared under the same or a compatible licence. The file page states that the photographer is the copyright holder.
- Exact file metadata and licence are on the Commons page; see the linked source above.

## Crop assessment
- Landscape 3:2 dimensions are a better format match for the existing wide Rio hero than the portrait Jonathan Borba Unsplash candidate.
- Actual image is now visible, but no rendered preview of the site's desktop/mobile hero crop was produced. The image's mountain and broad bay are visible in the source preview; responsive focal-point suitability remains pending.
- The CC BY-SA share-alike obligation is a material condition. Before use, confirm the site's asset use/derivative treatment can comply and add clear credit and licence information. Do not treat “free” as unrestricted.
- No production CSS URL changed and no new live attribution was added.

## Decision
- **Wikimedia Commons image is a visually inspected, source-and-licence documented candidate; not yet approved for production.**
- **Pexels 37022041 remains source-page metadata verified, pixel inspection pending.**
- Existing Rio hero remains unchanged.

## Deployment and readiness
- Stage 53 report, register and README contents were previously verified. The latest Pages run for README SHA `50ed8cef865399ac0ed2e50207954d7c3cf4833f` remained pending when checked; the Stage 53 report/register runs were cancelled. Do not claim Stage 53 deployment succeeded.
- Overall website readiness remains **66%**. Stage 54 improves the evidence available for one candidate but does not close the responsive-crop or licence-compliance gate.

## Next milestone
Create an actual local preview of the Commons original at the website's wide desktop and narrow mobile hero dimensions, assess focal positioning and contrast, and decide whether the CC BY-SA conditions are acceptable before any production change.
