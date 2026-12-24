# OgaFarm - Homepage Sun and Road (2026-12-24)

## Summary
On the homepage, the sun now stays up in the sky instead of coming out of the field, and the delivery van drives on a tarred farm road instead of over the crops. Hasib reported that both looked wrong.

## Changes
- Sun: always clear of the horizon, with a soft glow and no hard edge. It still climbs a little with each verb.
- Road: a drawn tarred road with earth shoulders and lane markings runs across the field, and the van's wheels sit on it.

## Files
- `components/FieldScene.jsx` (new `Road`), `src/index.css` (`.field-sky`, `.field-sun`, `.field-road`, `.field-van`)

## Verification
- `npm run build` passed. Checked in Chrome at 390, 768, 1024, 1440 and 1920 px, with the sun at its lowest and highest.
