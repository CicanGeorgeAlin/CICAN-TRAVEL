# Stage 24 — Image and visual-asset register

## Scope

Reviewed all 16 HTML pages and the shared homepage, directory and destination-guide stylesheets on the `main` branch. Also checked the destination catalogue JavaScript for image fields.

## Inventory

The current source contains 15 distinct external image URL references:

### Homepage HTML images (3)

- `https://images.unsplash.com/photo-1516483638261-f4dbaf036963` — descriptive alt text: colourful coastal villages along the Italian Riviera.
- `https://images.unsplash.com/photo-1530789253388-582c481c54b0` — descriptive alt text: traveller looking across a dramatic mountain landscape.
- `https://images.unsplash.com/photo-1611892440504-42a792e24d32` — descriptive alt text: welcoming contemporary hotel room.

All three HTML images include `loading="lazy"` and non-empty alt text.

### CSS background images (12)

- `photo-1470770841072-f978cf4d019e` — homepage hero background.
- `photo-1500530855697-b586d89ba3ee` — homepage discovery background.
- `photo-1571896349842-33c89424de2d` — homepage stay/feature background.
- `photo-1542051841857-5f90071e7989` — Tokyo guide hero.
- `photo-1534430480872-3498386e7856` — New York City guide hero.
- `photo-1518105779142-d975f22f1b0a` — Bangkok guide hero.
- `photo-1506973035872-a4ec16b8e8d9` — Sydney guide hero.
- `photo-1507699622108-4be3abd695ad` — Queenstown guide hero.
- `photo-1483729558449-99ef09a8c325` — Rio de Janeiro guide hero.
- `photo-1580060839134-75a5edca2e99` — Cape Town guide hero.
- `photo-1539020140153-e479b8c22e70` — Marrakech guide hero.
- `photo-1590089415225-401ed6f9db8e` — Dublin guide hero.

CSS background images are decorative in the current implementation and do not have HTML alt attributes. Their associated page headings and content provide the textual destination context.

## Findings

- All 3 HTML `<img>` elements have non-empty alt text.
- No missing-alt HTML image was found across the 16 reviewed pages.
- Destination guide imagery is currently implemented through CSS backgrounds rather than content images.
- The destination catalogue does not currently store per-destination image URLs.
- The 15 external image references use the `images.unsplash.com` host.
- No source file reviewed records the original photographer, original Unsplash photo page, licence evidence, download date, or project-specific permission record for each image.

## Commercial-use gate

The image host alone is not proof that each image has been cleared for this project's intended commercial use. Before monetisation or wider commercial promotion, record the original photo page and applicable licence/permission evidence for every image, confirm any required attribution, and replace any image whose rights cannot be established. Do not treat this register as a legal clearance.

## Verification limits

This was a source-level inventory. It did not fetch or visually inspect the remote image files, test image response status, verify image-to-destination accuracy, or establish licensing. Live browser rendering and device checks remain outstanding.


## Stage 39 — Dublin asset provenance follow-up (29 December 2026)

### Dublin guide asset

- CSS hero background in `assets/css/dublin-guide.css`: `https://images.unsplash.com/photo-1590089415225-401ed6f9db8e?auto=format&fit=crop&w=2200&q=88`.
- Dublin guide HTML contains no inline `<img>` elements; this is one decorative CSS background image.
- Exact original photo-page URL, photographer, description, capture context, acquisition date and project-specific licence/permission evidence are not present in the repository.
- **Rights status: UNVERIFIED.** The CDN host and image ID are not a substitute for the original source page and applicable rights evidence.
- The photograph has not been visually inspected in this stage, so its depiction of Dublin is also unverified.
- Required before commercial launch: identify and record the original source page and photographer, retain the applicable licence/permission evidence, add any required credit/links, or replace it with a documented rights-cleared image.

See `docs/stage-39-dublin-image-rights-audit.md`. This remains a source inventory and provenance follow-up, not a rights clearance.


## Stage 40 — Destination-wide visual asset and provenance follow-up (29 December 2026)

- Inspected all 12 destination guide HTML pages and the shared city-guide CSS. No inline HTML `<img>` elements were found in any destination guide.
- Found eight non-Dublin destination hero backgrounds in `assets/css/city-guides.css`: Tokyo, New York City, Mexico City, Sydney, Queenstown, Rio de Janeiro, Cape Town and Marrakech. Together with Dublin's separately defined hero background, the destination guide set has nine CSS hero image references.
- Bangkok, Paris and Rome have hero class names in HTML but no matching hero-image background rules in the inspected shared city-guide CSS; no hero asset is recorded for them.
- For all eight non-Dublin image URLs, the original photo page, photographer and project-specific licence/permission evidence are absent from the repository. **Rights unverified; destination-image accuracy not visually checked.**
- No new asset is marked cleared. No image was replaced without provenance evidence.

See `docs/stage-40-destination-image-audit.md`. This remains a source inventory, not a rights clearance.


## Stage 41 — External image provenance recovery (29 December 2026)

Exact CDN-ID web searches produced two useful secondary-source trails among the eight non-Dublin destination heroes:

- **Cape Town** (`photo-1580060839134-75a5edca2e99`): FitzUniverse's photo-credit page maps this exact ID to Tobias Reich and `https://unsplash.com/photos/1GgWbP74phY`, describing a Cape Town aerial view. This is a third-party credit lead; the original Unsplash page and licence were not independently verified in this stage.
- **Sydney** (`photo-1506973035872-a4ec16b8e8d9`): BackpackerAtlas and CPD Council both list this exact CDN ID as Sydney imagery. BackpackerAtlas explicitly says the photographer and original source page are not identified.

Exact-ID references for Tokyo, New York City and Rio de Janeiro appeared in unrelated third-party uses but did not establish original source or photographer. No reliable exact-ID provenance was recovered for Mexico City, Queenstown or Marrakech.

**All eight assets remain RIGHTS UNVERIFIED for CICAN TRAVEL.** No original Unsplash page was directly verified, no project-specific licence/permission evidence was obtained, and no image was visually inspected or replaced. Third-party credit pages are research leads only. See `docs/stage-41-image-provenance-recovery.md` for the destination-by-destination record and limitations.


## Stage 42 — Cape Town and Sydney source verification (29 December 2026)

- Rechecked the Cape Town exact-ID lead. FitzUniverse and a 2022 image-credit publication both associate `photo-1580060839134-75a5edca2e99` with Tobias Reich and Unsplash page `1GgWbP74phY`; however, the original Unsplash page could not be opened. BackpackerAtlas lists the same ID but says the photographer/source page are not identified. Attribution remains a secondary-source lead, not a confirmed credit.
- Rechecked Sydney `photo-1506973035872-a4ec16b8e8d9`: CPD Council describes it as Sydney Harbour, while BackpackerAtlas explicitly says the photographer and original source page are unknown. Subject label is secondary-source corroborated; provenance remains unresolved.
- Reviewed Unsplash's official licence, terms, API documentation, attribution and hotlinking guidance. The licence permits commercial use subject to restrictions; depicted trademarks, recognisable people and copyrighted works may need separate permission. API-specific attribution requirements apply to API use; this repository does not establish that the static image URLs came from the API.
- Added `docs/stage-42-cape-town-sydney-source-verification.md` and updated the image register. Both images remain **RIGHTS UNVERIFIED**. No live image credit was added, no asset was replaced, and no direct visual, metadata, browser or device test was performed.
- Estimated overall website completion remains **66%**. Source trails improved, but rights, direct source verification and image suitability remain unresolved. This is a project-readiness estimate, not a measured score or production-readiness claim.
