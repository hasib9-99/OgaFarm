# OgaFarm - Leadership and Team Section (2026-12-24)

## Summary
Uche O. Boniface's title is now "Founder & Executive Director, OgaFarm". The stock photo of someone else was replaced by the OgaFarm emblem until the real portrait arrives. A "Meet the team" area is built and stays hidden until names and photos are added.

## Adding the photos
1. Save each photo in `ogafarm-site/public/team/`.
2. In `src/data.js`, set `DIRECTOR_PHOTO`, and fill in `name` and `photo` for each person in `team` (Director of Logistics, IT Engineer, Risk and Compliance; add one line per extra person).
3. A team member appears only when both name and photo are filled in. Preview: http://localhost:5173/?preview=team

## Planned: AI chatbot (not built)
- Hasib wants an agentic chatbot that answers FAQ questions, and has a "Muse" account. Which Muse product it is has not been confirmed.
- It needs a small server so the account key is never in the website code, an approved FAQ list, and a way to hand over to WhatsApp or email.

## Files
- `src/data.js`, `src/sections/Leadership.jsx`

## Verification
- `npm run build` passed. Checked in Chrome at 390 and 1440 px, with the team area hidden and shown.
