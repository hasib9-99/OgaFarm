# OgaFarm - Client Feedback Changes (2026-12-24)

## Summary
Applied the client feedback Hasib forwarded, except the items waiting for someone's answer (see "Waiting for").

## Changes
- Homepage: a real maize field photo replaces the drawn field. The sun still rises with the verbs and the OgaFarm van still crosses the field. The old crop lean and "tap to throw grain" effects are gone, because the field is now a photo.
- Solutions, Farm Workers: photo of two farm workers harvesting leafy greens. The client asked for sesame, yam or goat farm workers; no free photo of those that looked professional was found.
- Solutions, Local Market Discovery: interactive map of Nigeria with 13 example cities joined like a web. The cities are examples, not live OgaFarm markets.
- Solutions, Digital Storefronts: drawn picture with WhatsApp, Facebook, Instagram, TikTok, X and YouTube around "Your store". YouTube added to the text.
- Partners: added Luzingu (https://www.luzingu.app/) with its logo and the client's text. New text for SwiftPort Express and De-young Comprehensive College. SwiftPort logo now shows in full.
- Emails: Partnership@farmoga.com and Marketing@farmoga.com shown in Partners and Contact. "Become a Strategic Partner" writes to Partnership@ with Marketing@ in copy.
- Join: Strategic Partner now goes to Partnership@farmoga.com; other roles still go to info@farmoga.com. New statement under the button. The contact form sends partnership enquiries to Partnership@.
- Consultants: "Join as a Consultant" opens a "Download the OgaFarm app" window. With no store link yet, it says the app is coming soon and offers "Register my interest".
- Subscription plans: built but hidden (`SHOW_PRICING = false` in `src/data.js`). Monthly N5,000 with 60-day introductory trial, Half-yearly N25,000, Annual N40,000. Preview: http://localhost:5173/?preview=pricing

## Waiting for
- Bijoy and Arafin: confirm the plans, and whether the 60-day trial is only for the monthly plan.
- App store links: paste into `APP_LINKS` in `src/data.js`.
- Legal team: Privacy, Terms, Cookie and Trust and Safety documents.
- Uche: decision on the short registration form (needs a form or backend service and an email service).

## Code
- New: `components/MarketMap.jsx`, `components/SocialTiles.jsx`, `components/AppDialog.jsx`, `sections/Pricing.jsx`, `public/partners/luzingu.png`. `components/FieldScene.jsx` rewritten without canvas.
- Previous source: `backup/2026-12-24-before-client-feedback/`. Not committed to Git.
- Photos load from Unsplash: homepage photo-1655131468751-c4210f1c4c5e, farm workers photo-1746014929708-fcb859fd3185.

## Verification
- `npm run build` passed. Lint shows only the known fast-refresh notes.
- Chrome at 360, 390, 768, 1024, 1280 (reduced motion), 1440 and 1920 px: no page errors, broken images or sideways scrolling.
- Checked the email links, the app window and the map.
- Not tested: real phones, Safari, Firefox, and whether the new mailboxes receive mail.
