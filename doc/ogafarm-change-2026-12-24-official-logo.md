# OgaFarm - Official Logo (2026-12-24)

## Summary
Replaced the temporary leaf logo with the official OgaFarm logo in the header, footer, delivery van, app window and browser tab. Hasib supplied two files: `ogafarm-full-logo.png` (full logo) and `OgaFarm-logo.png` (square version).

## Changes
- Header and van: the farmer emblem and the OgaFarm name from the full logo, placed side by side because the stacked logo is unreadable at that height. Colours and shapes are unchanged; the white background was removed.
- Footer: the full logo with its tagline, on a white card because its dark green would not show on the green footer.
- App window, browser tab and phone home-screen icon: the square version, cropped without the "OgaFarm" text below it.

## Files
- `public/brand/`: `emblem.png`, `wordmark.png`, `logo-full.webp`, `app-icon.png`. Also `public/favicon.png` and `public/apple-touch-icon.png`.
- `Navbar.jsx`, `Footer.jsx`, `FieldScene.jsx`, `AppDialog.jsx`, `index.html`. The old `public/favicon.svg` is no longer used.

## Verification
- `npm run build` passed. Checked in Chrome at 360, 390, 1024 and 1440 px: no broken images or sideways scrolling.
- The supplied files are PNG only. A vector file (SVG, AI or PDF) would be better for print and very large sizes.
