# OgaFarm - Full Team Posters on the Page (2026-12-30)

## Summary
The leadership section now shows the complete posters of Uche, Vanessa, Mahelia and Tosin directly on the page instead of cropped portraits. Selecting a poster enlarges it. Hasib asked for the full images.

## Changes
- Name and job title stay under each poster. On phones the description and bullet points also appear below, because the poster text is too small to read there.
- The cropped portrait files were removed. Only the `name-poster.webp` files remain in `public/team/`.

## Files
- `src/sections/Leadership.jsx`, `src/data.js` (`director`, `team`), `public/team/`

## Verification
- `npm run build` passed. Checked in Chrome at 390, 768 and 1440 px: posters show whole, enlarge, close and reopen.
