# Stage 50 — Rio candidate format and hero-crop assessment

**Date:** 29 December 2026  
**Status:** Existing hero rule reviewed; replacement candidate remains pending.

## Deployment checkpoint

Stage 49 README commit `77651c1671f5ec01d2c066bff0989e5f03dade27` completed GitHub Pages deployment successfully in run 52623612000:
https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/52623612000

## Existing Rio production rule

The current `.rio-hero` rule in `assets/css/city-guides.css` uses:
- a dark left-to-right overlay gradient;
- the existing production image `photo-1483729558449-99ef09a8c325`;
- `center 48%/cover` positioning and sizing.

This is the existing site asset, not the Stage 49 candidate.

## Proposed replacement candidate

Source page: https://unsplash.com/photos/city-skyline-with-sugarloaf-mountain-in-rio-de-janeiro-OdROJbhgHQk  
Photographer displayed: Jonathan Borba.  
Candidate image ID: `photo-1777669212830-624abefb22f7`.

Stage 49 retrieved the actual candidate image through the Unsplash download route and recorded a portrait-oriented composition showing Sugarloaf Mountain above waterfront buildings, with water in the foreground. This visually supports the intended Rio subject.

## Crop assessment

A portrait source used in a wide hero container with `background-size: cover` will require substantial vertical-image cropping or will fail to fill the wide container without cropping. The existing `center 48%` position is not validated for this candidate. Without an accessible local image file and a rendered desktop/mobile preview, exact crop loss cannot be measured.

The current candidate therefore has a **format risk** for the existing wide hero treatment. A separate crop-aware layout or a genuinely landscape source may be more appropriate, but no design change is made in this stage.

## What remains unverified

- Exact pixel dimensions and file metadata were not available to the repository inspection workflow.
- No rendered desktop or mobile preview of the candidate in the actual page was completed.
- The full set of depicted third-party elements has not been reviewed.
- No final legal review or production approval has been recorded.

## Decision

**Rio candidate: subject match observed; portrait-format crop risk; pending final visual and rights review.**

No production CSS URL changed. No live attribution was added. The other five candidate files (Queenstown, Tokyo, New York City, Mexico City and Marrakech) remain inaccessible for pixel-level review and pending.

## Overall readiness

Estimated website readiness remains **66%**. The Rio subject check is a useful partial result, but the replacement asset gate is not closed.

## Next milestone

Stage 51: try a landscape-oriented candidate for Rio or build an isolated, non-production preview using the actual candidate file, then compare its desktop and mobile crops with the current hero before deciding whether to replace it.
