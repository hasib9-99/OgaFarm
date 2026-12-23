# OgaFarm - Vision/Core Values Height Alignment Fix (2026-12-23)

## Summary
Fixed unequal left/right height in the Vision/Mission Core Values interactive layout.

## Changes
- Made the two-column values layout stretch to equal height (`items-stretch`, `h-full`, `auto-rows-fr`).
- Removed fixed min-height constraint on spotlight panel so it matches the grid naturally.

## Verification
- `npm run build` passed.
