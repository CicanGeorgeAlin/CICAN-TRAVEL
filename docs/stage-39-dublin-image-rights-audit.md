# Stage 39 — Dublin visual asset and image-rights audit

**Review date:** 29 December 2026  
**Scope:** Dublin destination guide HTML and its directly linked stylesheets; existing project-wide image register.

## Findings

- The Dublin guide HTML contains **no inline `<img>` elements**. Its hero photograph is implemented as one CSS background image in `assets/css/dublin-guide.css`.
- The CSS references the Unsplash image CDN asset `photo-1590089415225-401ed6f9db8e`, with responsive-style crop/quality parameters (`w=2200&q=88`).
- The background is decorative: the guide's visible heading and introductory text independently identify Dublin. CSS backgrounds do not expose an HTML `alt` attribute; this is appropriate only while the image remains decorative rather than conveying unique information.
- The Dublin source code does not record the original Unsplash photo-page URL, photographer, description, download date, licence evidence, permission record or attribution links.
- The image CDN hostname and photo identifier do **not** by themselves establish who made the photograph, what it depicts, whether it accurately represents Dublin, or whether the project's intended commercial use is cleared.

## Rights and attribution status

**Status: UNVERIFIED — do not treat as rights-cleared.**

No photographer attribution or source-photo permalink could be reliably matched from the repository's current asset reference during this audit. No licence or permission is marked verified. The project-wide register already records the same provenance gap for its wider image collection.

Unsplash's published attribution guidance distinguishes ordinary licence requirements from its API-specific attribution expectations. Because the repository currently hotlinks an Unsplash CDN URL and does not document whether the image was obtained through an API workflow or another route, this audit does not make a blanket legal conclusion. The project should retain the original photo page and applicable licence/permission evidence, and follow any conditions attached to the actual acquisition route.

## Actions and acceptance criteria

1. Keep this asset explicitly flagged as unverified in the image register.
2. Before commercial launch, identify the exact source photo page and photographer; save the applicable licence/permission evidence and access date.
3. Add a visible photo credit and photographer/Unsplash links where required by the applicable licence, API terms or acquisition route.
4. If the source cannot be established, replace the image with a documented, rights-cleared photograph or a founder-owned image with recorded consent/provenance.
5. If the image becomes an informative content image rather than a decorative background, implement it as semantic HTML with accurate alternative text.
6. Review visual accuracy separately: an image being served by Unsplash does not establish that it depicts Dublin.

## Verification limits

This was a source-code and provenance audit. It did not download or visually inspect the remote image, verify its HTTP response, identify the photographer, confirm the image depicts Dublin, obtain legal advice, or establish commercial-use permission. No browser, screen-reader or physical-device test was performed.

## External reference

Unsplash's own guidance explains how its Visual Search can help locate an original photo and photographer, and publishes separate attribution guidance. These are research routes, not evidence that this particular image has been cleared:
- https://help.unsplash.com/en/articles/4680447-visual-search
- https://help.unsplash.com/en/articles/2511315-guideline-attribution
- https://unsplash.com/documentation
