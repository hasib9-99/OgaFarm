# OgaFarm - Team Photos and Posters (2026-12-30)

## Summary
Added the portrait of Uche O. Boniface and a "Meet the team" area with Vanessa Acha (Director of Logistics), Mahelia Cruz (IT Engineer) and Tosin Oyelade (Governance and Risk Consultant). Each person has a button that opens their full poster. Hasib supplied the four posters.

## Changes
- Portraits are cropped from the posters. The text on each poster is written on the page as normal text, because it is too small to read inside a card and search engines cannot read it in a picture.
- "View ...'s poster" opens the complete, unchanged poster.
- The emblem placeholder and the `?preview=team` page were removed because they are no longer needed.

## Files
- `public/team/`: `name.webp` (portrait) and `name-poster.webp` (full poster) for each person
- `src/data.js` (`director`, `team`), `src/sections/Leadership.jsx`

## Adding or changing a person
Add the two pictures to `public/team/` and one entry to `team` in `src/data.js`. A separate original photo gives a sharper portrait than a poster crop.

## Verification
- `npm run build` passed. Checked in Chrome at 390, 768 and 1440 px: posters open, close and reopen; no broken images or sideways scrolling.
