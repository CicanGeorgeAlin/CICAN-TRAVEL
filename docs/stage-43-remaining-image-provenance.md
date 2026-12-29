# Stage 43 — Remaining destination image provenance review

**Date:** 29 December 2026  
**Scope:** Six destination hero image IDs in `assets/css/city-guides.css`: Tokyo, New York City, Mexico City, Queenstown, Rio de Janeiro and Marrakech.

## Findings

| Destination | Unsplash CDN photo ID | Evidence found | Provenance status |
|---|---|---|---|
| Tokyo | `photo-1542051841857-5f90071e7989` | A Hugging Face dataset record exposes an Unsplash photo-page URL ending `alY6_OpdwRQ` alongside the exact CDN image URL. A travel page also reuses the exact ID and labels it Tokyo. The original Unsplash page could not be opened by the available inspection route; creator and original-page details were not independently confirmed. | Original-page lead only; unverified |
| New York City | `photo-1534430480872-3498386e7856` | Exact ID appears in multiple third-party uses. One page is a New York City-related context; another uses it as a generic global-footprint image. These reuses do not prove the image's original subject, photographer or source page. | Unresolved |
| Mexico City | `photo-1518105779142-d975f22f1b0a` | No reliable exact-ID source page or creator record found in this search. | Unresolved |
| Queenstown | `photo-1507699622108-4be3abd695ad` | Exact ID appears in a CPD Council credit list described as Auckland skyline/Sky Tower, and in an IEEE history page assigned to Dubrovnik. Another current article describes the exact ID as Auckland's Sky Tower and Viaduct Harbour. This conflicting reuse evidence means the image should not be assumed to depict Queenstown. | Destination mismatch risk; unresolved |
| Rio de Janeiro | `photo-1483729558449-99ef09a8c325` | BackpackerAtlas explicitly lists the exact ID but says photographer attribution and original source page are not identifiable. Other reuse pages associate the ID with Brazil/Rio but are not origin evidence. | Creator/source unresolved |
| Marrakech | `photo-1539020140153-e479b8c22e70` | No reliable exact-ID source page or creator record found in this search. | Unresolved |

## Important register consistency issue

The existing image register's original inventory labels `photo-1518105779142-d975f22f1b0a` as Bangkok, while the current `city-guides.css` selector is `.mexico-city-hero` and uses that exact ID. This Stage 43 review follows the current CSS mapping (Mexico City) and flags the older register label for reconciliation in a separate source-of-truth check. No assumption is made that the image depicts either city.

## Rights and image suitability

- All six images remain **RIGHTS UNVERIFIED for CICAN TRAVEL**.
- A CDN image ID or third-party reuse is not proof of the original photographer, original source page, acquisition route or applicable licence.
- No project-specific licence/permission evidence was obtained.
- No remote image was visually inspected, downloaded for metadata analysis, replaced, or newly credited in the website.
- The original Tokyo Unsplash URL could not be opened by the available inspection route.
- The Queenstown asset has a particularly material destination-accuracy concern because exact-ID third-party credit sources describe it as Auckland and Dubrovnik, not Queenstown.

## Recommended next actions

1. Obtain the actual six rendered image files or open the live page in a browser and inspect the images directly.
2. Use Unsplash Visual Search with each image URL to locate original photo pages; confirm photographer, subject and licence terms from the original page.
3. Replace any destination hero whose subject is inaccurate or whose provenance cannot be sufficiently documented for the intended use.
4. Reconcile the Bangkok/Mexico City label discrepancy in the image register against the current HTML class and CSS mapping.
5. Keep the image-rights gate open until evidence is recorded for every asset.

## Verification limits

This was an exact-ID web research and repository-source review. It was not a legal opinion, licence clearance, direct visual inspection, image metadata analysis, browser/device test or confirmation that every remote image loads.

**Overall website readiness estimate remains 66%.** The Tokyo page URL lead is useful but not independently verified; the other findings mainly expose unresolved provenance and a possible Queenstown subject mismatch. No asset has been cleared or replaced, so the overall percentage is intentionally unchanged.
