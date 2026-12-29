# Stage 55 — Rio Commons hero crop assessment

Date: 29 December 2026

## Objective
Assess the visually inspected Wikimedia Commons candidate against the current wide Rio hero treatment and determine whether it can replace the existing asset.

## Source and image inspection
- Reopened the exact Commons file page and followed its original-file link. The original image rendered successfully in the web inspection view.
- Source: [Botafogo Beach Aerial View and Sugarloaf Mountain](https://commons.wikimedia.org/wiki/File:Botafogo_Beach_Aerial_View_and_Sugarloaf_Mountain.jpg).
- Author: Donatas Dabravolskas. File page records own work, capture date 26 March 2021, original dimensions 3,709 × 2,473 px, and CC BY-SA 4.0.
- The displayed original clearly shows Botafogo Bay and beach, the city foreground, boats and Sugarloaf Mountain. The landmark is prominent and the subject is appropriate for a Rio de Janeiro guide.
- A separate container download attempt failed, so no local image file was obtained. No generated, locally rendered screenshot of the website's actual desktop/mobile hero was possible.

## Crop assessment
- Existing CSS uses a wide cover background with a dark left-to-right gradient and `center 48%/cover`.
- Source aspect ratio is approximately 1.50:1. A 16:9 hero crop would trim some vertical content while retaining the broad bay and mountain in the source composition. The mountain peak is relatively high in frame, so the exact top crop should be checked in the real rendered component before approval.
- A narrow mobile cover crop would remove substantial left/right context from this landscape image. The bay and Sugarloaf may remain visible depending on the container dimensions and focal positioning, but that cannot be certified without an actual mobile viewport preview.
- The source preview itself is visually clear and the landmark is identifiable. It does not establish text contrast after the site's gradient overlay or the final crop at actual CSS breakpoints.

## Licence gate
- The Commons page states CC BY-SA 4.0 and requires appropriate credit, a link to the licence and indication of changes; adaptations must be shared under the same or a compatible licence.
- The photo is not being adopted in this stage. No production attribution or licence notice was added.
- Before use, decide whether CICAN TRAVEL can meet the share-alike requirements for the image as used and provide the required attribution near the image or in a clearly linked credits page. This is a project decision, not a licence clearance inferred from availability.

## Decision
- **Subject accuracy and source preview: verified.**
- **Desktop crop: plausible, not tested in the live component.**
- **Mobile crop and overlay contrast: unverified.**
- **CC BY-SA compliance: not approved.**
- Existing Rio hero remains unchanged. Do not treat this candidate as production-approved.

## Deployment and readiness
- Stage 54's reported GitHub Pages runs were pending at the previous check. This stage does not claim a successful deployment until the latest Pages run is checked.
- Overall website readiness remains **66%**. The image research has improved evidence for one Rio candidate but has not closed the crop, licence, or broader image-provenance gates.

## Next milestone
Resolve the image-use licence decision and obtain a real desktop/mobile preview in the actual guide layout. If either cannot be completed, retain the existing asset only as an explicitly unverified legacy image and continue researching a candidate with compatible terms.
