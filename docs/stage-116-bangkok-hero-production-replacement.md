# Stage 116 — Bangkok hero replacement, visible attribution and deployment verification

Date: 1 January 2027

## Production change
- Replaced Bangkok's gradient-only hero with `Wat Arun 2023.jpg` by Radek Kucharski.
- Added visible attribution immediately below the hero, linking to the Wikimedia Commons source page and CC BY 2.0 licence.
- Updated Open Graph and Twitter large-image metadata to the same photograph.
- Kept the existing dark overlay, hero layout and responsive sizing.

## Verification
- Browser workflow run `53202775615` — success.
- Site validation run `53202775656` — success.
- Pages deployment run `53202774938` — success.
- At desktop (1440×900), tablet (768×1024) and mobile (390×844), image decoded at 6,711×3,775 px.
- At all three sizes, the attribution was visible, both source/licence links were visible, and the heading remained within the hero.
- Browser screenshot artifact: [Bangkok production hero evidence](https://github.com/CicanGeorgeAlin/CICAN-TRAVEL/actions/runs/53202775615/artifacts/18426044942).

## Decision
- **Bangkok photographic hero approved and deployed.**
- Photographer: Radek Kucharski. Source: `Wat Arun 2023.jpg`. Licence: CC BY 2.0.
- Overall website readiness increases from 68% to **69%**. This closes the Bangkok hero content/provenance task, while other destination, affiliate, accessibility and full-site readiness tasks remain.
