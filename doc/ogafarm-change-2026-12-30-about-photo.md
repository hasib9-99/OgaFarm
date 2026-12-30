# OgaFarm - About Photo Fix (2026-12-30)

## Summary
Fixed the About photo, which could appear as an empty yellow block. It now starts loading earlier, retries twice, and shows the OgaFarm emblem until it is ready. The yellow tint was removed and the photo is cropped closer to the people and wheat. Reported by Hasib with a screenshot.

## Cause
The photo comes from Unsplash. The yellow background was visible whenever the photo was slow or did not load. The same yellow block was reproduced by blocking the photo.

## Also changed
- The chat button has a white edge, because it disappeared on the yellow section.

## Files
- `src/motion.jsx` (`GrowImage`), `src/sections/About.jsx`, `src/components/FloatingButtons.jsx`

## Still open
The site's photos still load from Unsplash. Saving them in `public/` would remove that dependency. Hasib was asked.

## Verification
- `npm run build` passed. Checked in Chrome at 390, 768 and 1440 px, and with the photo blocked.
