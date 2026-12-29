# Stage 42 — Cape Town and Sydney source verification (29 December 2026)

## Scope
Followed the Stage 41 secondary-source leads for the Cape Town and Sydney CSS hero images. Rechecked the original-source claims against available Unsplash pages, official Unsplash licensing information and independent image-credit records. This is a source-verification review, not legal advice or a complete rights clearance.

## Cape Town

Asset ID: `photo-1580060839134-75a5edca2e99`

### Evidence found
- FitzUniverse's photo-credit register maps this exact CDN identifier to Tobias Reich and the Unsplash page `https://unsplash.com/photos/1GgWbP74phY`, describing an aerial Cape Town view with Table Mountain and the stadium.
- A 2022 publication's image credits also list Tobias Reich and the same Unsplash photo-page identifier.
- A separate BackpackerAtlas image-credit register lists the same exact CDN identifier but says the photographer and original source page are not identified.
- Search results also show this image ID used as a Cape Town visual in a destination carousel example. This confirms reuse of the ID, not ownership or licensing.

### Verification outcome
The exact-ID link to Tobias Reich has two secondary-source references, so it is a stronger lead than Stage 41 alone recorded. However, the Unsplash photo page itself could not be opened by the available inspection route. The conflicting BackpackerAtlas entry reinforces that the photographer attribution should not yet be treated as independently confirmed.

**Status: PROVENANCE LEAD CORROBORATED BY SECONDARY SOURCES; ORIGINAL PAGE NOT DIRECTLY VERIFIED; RIGHTS NOT CLEARED FOR THIS PROJECT.**

## Sydney

Asset ID: `photo-1506973035872-a4ec16b8e8d9`

### Evidence found
- CPD Council's credit page describes the exact identifier as an aerial view of Sydney Harbour with the Opera House, ferries and skyline.
- BackpackerAtlas lists the same identifier as an Australia image and explicitly states that photographer attribution and the original source page are not identifiable from the image URL.
- No exact original Unsplash photo page or photographer was recovered in this stage.

### Verification outcome
The image is repeatedly labelled as Sydney Harbour in third-party credit records, but this does not establish the original photographer or the original source page. The current CDN URL does not itself preserve a source-page URL or acquisition record.

**Status: DESTINATION SUBJECT SECONDARY-SOURCE CORROBORATED; PHOTOGRAPHER AND ORIGINAL PAGE UNRESOLVED; RIGHTS NOT CLEARED FOR THIS PROJECT.**

## Unsplash licensing and API distinction
- Unsplash's published licence states that images may be used for commercial and non-commercial purposes, subject to its exclusions and prohibited uses.
- The Unsplash Terms explain that the licence does not grant rights to trademarks/logos, recognisable people or separately copyrighted works depicted in an image; additional permissions may be required depending on context.
- Unsplash's API guidance requires attribution and hotlinked URLs returned by the API for API uses. The CICAN TRAVEL source reviewed here contains static CDN URLs without evidence that these URLs were obtained through the API. Therefore this review does not assert that the API-specific attribution rule applies to this implementation. The actual acquisition route remains undocumented.
- A CDN URL hosted on images.unsplash.com is a strong clue about the image service, but it does not establish when or how CICAN TRAVEL obtained the image, the original contributor page, or whether the current file corresponds to the third-party attribution.

## Decisions
1. Do not change the Cape Town or Sydney image URLs in this stage; there is not enough verified evidence to justify a replacement or to declare clearance.
2. Do not add a photographer credit to the live website yet. The Cape Town attribution is not independently confirmed at the original page; Sydney's photographer remains unknown.
3. Keep both images marked **RIGHTS UNVERIFIED** in the project register.
4. Continue investigating the other six non-Dublin images and the Dublin hero. For any asset whose source and rights cannot be established, replace it with a new image selected from an authoritative source page and record the page, creator, licence, acquisition date and any required credit before publication.
5. Visually inspect each candidate in its destination context, including recognisable people, logos, artwork and location accuracy, before launch.

## Research references
- Unsplash licence: https://unsplash.com/license
- Unsplash terms: https://unsplash.com/terms
- Unsplash API documentation: https://unsplash.com/documentation
- Unsplash API attribution guidance: https://help.unsplash.com/en/articles/2511315-guideline-attribution
- Unsplash hotlinking guidance: https://help.unsplash.com/en/articles/2511271-guideline-hotlinking-images
- FitzUniverse photo credits: https://fitzuniverse.com/credits.html
- BackpackerAtlas image credits: https://www.backpackeratlas.org/image-credits
- CPD Council photo credits: https://www.cpdcouncil.com.au/credits
- Cook Colorful Cape Town article: https://www.cookcolorful.com/travel-1/2023/5/4/cape-town-south-africa

## Verification limits
The original Cape Town Unsplash page could not be opened. No image file was directly downloaded or visually inspected in this stage. No metadata extraction, photographer contact, permission request, browser rendering, or real-device test was performed. No legal opinion is provided. Neither image is marked rights-cleared.
