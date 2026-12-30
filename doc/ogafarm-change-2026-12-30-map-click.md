# OgaFarm - Market Map Click (2026-12-30)

## Summary
Removed the box and the moving circle that appeared when a city on the market map was clicked. The selected city still turns red and shows its connections. Requested by Hasib.

Also fixed: the Benin City label covered the Lagos pin, so clicking Lagos selected Benin City. The label is now below its pin.

## Files
- `src/components/MarketMap.jsx`, `src/index.css`

## Verification
- `npm run build` passed. Cities clicked and selected by keyboard in Chrome at 390 and 1440 px: no box, no circle.
