# OgaFarm - Modern, Animated and Interactive Redesign (2026-12-23)

## Summary
Redesigned the whole landing page at Hasib's request: "make this website modern, animated, and interactive".

## Changes
- New look: Bricolage Grotesque and Hanken Grotesk fonts (replacing Playfair Display and DM Sans); brand green and lime plus maize yellow and red-soil clay.
- Hero: an animated maize field replaces the stock photo. Six clickable verbs (Produce, Sell, Buy, Deliver, Save, Grow) ripen the crop and raise the sun; Deliver sends a truck. The crop leans away from the pointer.
- New ecosystem map: pick one of 11 roles to see its connections. Replaces the scrolling category strip.
- Problems: all 13 are now expandable rows, each linking to where OgaFarm helps. Replaces the "Show all 13" button.
- Solutions: photo wipe between tabs, arrow buttons and keyboard control.
- Consultants: sideways rail with arrow buttons.
- Partners: moving category list with a pause button. Benefits card left and partner cards right were kept.
- Join: pick a role, see what it offers, then open the email.
- Contact: field checks with clear messages, and the receiving mailbox is shown.
- Scroll progress bar, large scroll-driven statement, headline and image reveals. All motion switches off for people who ask for reduced motion.
- Fixed: garbled dash in 4 places; the About photo showed a dark city alley and was replaced with a wheat field.
- New short copy was written for the hero verbs, ecosystem roles and join roles, based on the existing content. Needs Hasib's review.

## Code
- The single `App.jsx` was split into `src/data.js` (lists and card text), `src/sections/`, `src/components/` and `src/motion.jsx`. No new packages.
- Added `CLAUDE.md` in the project and a full `ogafarm-site/README.md` so another AI or developer can continue the work.
- Previous version saved in `backup/2026-12-23-before-modern-redesign/`.

## Verification
- `npm run build` passed. Lint shows only 3 fast-refresh notes about `motion.jsx`.
- Tested in Chrome at 360, 390, 768, 1024, 1280, 1440 and 1920 px wide: no page errors, broken images or sideways scrolling.
- Tested problem links, solution tabs, consultant rail, join roles, form checks and mailbox routing.
- Not tested: real phones, Safari and Firefox.
