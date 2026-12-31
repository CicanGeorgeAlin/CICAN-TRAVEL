# Stage 95 — Queenstown hero source identity verification

**Date:** 31 December 2026

## Question

Does the photograph currently configured for the Queenstown guide depict Queenstown?

## Production source checked

The current `.queenstown-hero` rule in `assets/css/city-guides.css` uses Unsplash CDN photo ID:

`photo-1507699622108-4be3abd695ad`

The CSS rule remains unchanged during this review.

## Independent source identification

A published photo-credit page by CPD Council identifies this exact Unsplash photo ID as `auckland.jpg` and describes it as “The Auckland skyline and Sky Tower reflected in still water at dusk.” The page maps the same CDN ID to that Auckland description.

Source: https://www.cpdcouncil.com.au/credits

This is strong independent evidence that the current Queenstown hero uses an Auckland photograph, not a Queenstown photograph.

## Replacement research lead

Candidate D remains the preferred Queenstown-specific replacement lead:

- File: “Queenstown and Lake Wakatipu.JPG”
- Commons page: https://commons.wikimedia.org/wiki/File:Queenstown_and_Lake_Wakatipu.JPG
- Original: https://upload.wikimedia.org/wikipedia/commons/d/d3/Queenstown_and_Lake_Wakatipu.JPG
- Author: Floreana (M. Falk), own photograph
- Capture date: 9 March 2012
- Original dimensions: 4,000 × 3,000 pixels (4:3)
- Commons records the author's public-domain dedication.
- The file page describes the viewpoint as the platform next to the Skyline Restaurant.

Commons source: https://commons.wikimedia.org/wiki/File:Queenstown_and_Lake_Wakatipu.JPG

## Decision

- **Current production hero:** subject mismatch evidenced; it should not be treated as an approved Queenstown photograph.
- **Candidate D:** location identity and provenance supported by its Commons record; it remains **NOT APPROVED FOR PRODUCTION** until the deployed preview's image loading, responsive crops, text contrast and final accessibility review are observed in a real browser.
- No production CSS or metadata was changed in this stage. No image bytes were copied into the repository.

## Limits

The CPD Council credit page is independent corroboration for the identity of the current Unsplash image. It is not the photographer's original Unsplash source page. The Commons file record supports Candidate D's identity, date, author and licence statement, but does not by itself prove visual quality at the website's actual viewports.

## Next milestone

Finish the real-browser review of Candidate D. If it passes, acquire the source asset, create and review responsive derivatives, add visible provenance/credit and then make a separately validated production change.
