# OgaFarm - Partner Card Image Full-Bleed Fix (2026-12-23)

## Summary
Adjusted partner logo display so logos/images fill the card area instead of sitting inside a padded white box.

## Changes
- Featured partner cards: logo area now uses full-bleed `object-cover` image (fills the card image panel) with hover zoom; removed padded white logo box.
- Footer partner strip: logos also use filled/cover containers for consistent look.

## Verification
- `npm run build` passed.
