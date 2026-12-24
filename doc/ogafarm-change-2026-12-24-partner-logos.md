# OgaFarm - Clearer Partner Logos (2026-12-24)

## Summary
Partner logos are now shown whole and larger, in the footer strip and on the partner cards. Before, they were cropped and too small to read. Hasib reported that the logos were hard to see.

## Changes
- Footer: "Our Partners" is now a row of four large tiles (two per row on phones).
- Partner cards: each logo is shown whole on its own background colour, which fills the card.
- Trimmed the empty space around each logo. The Noli Kitchen version shows only the logo; the phone numbers and slogan beside it in the original banner are not shown.

## Files
- `public/partners/*-trim.webp` (used by the site). The original PNG files are kept beside them.
- `src/data.js` (`logo`, `logoBg`), `sections/Partners.jsx`, `components/Footer.jsx`

## Verification
- `npm run build` passed. Checked in Chrome at 390, 1024 and 1440 px: no broken images or sideways scrolling.
