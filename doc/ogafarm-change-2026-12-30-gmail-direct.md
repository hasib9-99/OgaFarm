# OgaFarm - Email Opens Gmail Directly (2026-12-30)

## Summary
Email buttons, email links and the contact form now open Gmail directly in a new tab with the message filled in. The window with several choices was removed. Phones open their own email app. Requested by Hasib. This replaces the email window added earlier the same day.

## Files
- `src/gmail.js` (new), `src/App.jsx`, `src/sections/Contact.jsx`, `src/faq.js`; `EmailDialog.jsx` removed

## Verification
- `npm run build` passed. Every email link and the contact form checked in Chrome at 390 and 1440 px for the right address, subject and message.
- Not tested inside a signed-in Gmail account.
