# OgaFarm - History File Added (2026-12-23)

## Summary
Added one readable history file for the project at Hasib's request.

## Changes
- Added `doc/HISTORY.md`, combining the 14 existing change notes, newest first, with a template for new entries and a list of open items.
- No website code changed.

## Findings from the project review
- `ogafarm-site/src/App.jsx` has a garbled dash in 4 places: Solutions intro, Join intro, contact email subject, Join email subject. Not fixed yet.
- The lint tool is oxlint, not ESLint as the Ray-Brain page said.

## Verification
- `vite build` passed (test build to a temporary folder).
- `npm run lint` gave 1 warning: missing `options` dependency in `useInView` (`src/App.jsx:208`).
