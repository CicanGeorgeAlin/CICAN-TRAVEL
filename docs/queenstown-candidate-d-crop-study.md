# Queenstown Candidate D — crop geometry study

**Stage:** 88  
**Date:** 31 December 2026  
**Status:** SOURCE-PIXEL REVIEW COMPLETE; RESPONSIVE PAGE CROP NOT TESTED

## Verified source facts

The Wikimedia Commons file page identifies the original as a 4,000 × 3,000 pixel JPEG (4:3), 4.95 MB, titled “Queenstown and Lake Wakatipu.JPG”. It records the photograph as self-photographed by Floreana (M. Falk), dated 9 March 2012, and released into the public domain by its author.

- Commons record: https://commons.wikimedia.org/wiki/File:Queenstown_and_Lake_Wakatipu.JPG
- Original upload: https://upload.wikimedia.org/wikipedia/commons/d/d3/Queenstown_and_Lake_Wakatipu.JPG
- Page-listed preview: 960 × 720 pixels.
- Commons page checksum metadata: SHA-1 `9949d91eaf66fbc6355fbbf18c1fa1a81c53c9f3` (this is the source page's checksum field, not a checksum calculated on a downloaded project file).

The original upload was opened in the image viewer and its pixels were visible. A separate local download attempt failed; therefore no local copy, local crop, optimised derivative or project checksum was produced.

## Crop geometry derived from the source dimensions

The following are exact geometric calculations for the source dimensions, not screenshots of the live website.

### Desktop 16:9 window

- Keep full source width: 4,000 px.
- Required crop height: 2,250 px.
- A vertically centred crop would remove 375 px from the top and 375 px from the bottom.
- This preserves the complete horizontal spread of the town, lake and mountain range, but trims some sky and lower foreground.

### Mobile 4:5 window

- Keep full source height: 3,000 px.
- Required crop width: 2,400 px.
- A centred crop spans source x=800–3,200 and removes 800 px from each side.
- The visible source composition shows the built-up town concentrated toward the left/lower-left and the central peninsula and lake extending across the middle. A centred crop therefore risks losing some of the town's left-side context.
- A left-biased trial crop spanning x=480–2,880 (12%–72% of source width) is a reasonable *test candidate*: it retains more of the town while keeping the central peninsula. It will sacrifice some open water and right-side mountain/lake context.
- A right-biased crop is not recommended as the first mobile test because it is likely to discard too much of the town.

## Implementation recommendation — test only

1. Keep the existing live hero unchanged.
2. When a local original becomes available, create temporary desktop and mobile crop previews using the geometric windows above.
3. Compare centred and left-biased mobile crops with the actual hero text layout. Do not select a final CSS `background-position` from crop arithmetic alone; CSS `cover` positioning depends on the rendered hero container's actual dimensions.
4. If the mobile crop cannot retain a recognisable amount of town and lake without compromising the title, prepare a separate mobile derivative rather than forcing one crop to serve both layouts.
5. Record the final crop coordinates and derivative checksum only after the actual files exist.

## Decision

Candidate D remains the preferred Queenstown-specific source candidate. The desktop geometry looks promising. A left-biased mobile crop is the first test worth performing, but neither crop is approved. No production image URL, CSS, Open Graph/Twitter metadata, page credit or accessibility text is changed by this study.
