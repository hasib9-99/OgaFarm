# OgaFarm - FAQ Assistant (2026-12-30)

## Summary
Added an "Ask OgaFarm" chat button and window beside the WhatsApp button. It answers 22 draft FAQs, offers a button for the next step (open a section, choose a role, WhatsApp or email), and sends unknown questions to the team. Requested by Hasib.

## What it is and is not
- It matches the visitor's words to approved-style answers in the browser. It is not an AI model yet, has no running cost, and does not send or store the chat.
- It says it is automated and does not give farming or veterinary advice or live prices.
- The answers are a draft. Uche must approve them before publishing: `doc/OGAFARM-FAQ-DRAFT.md`.

## Adding AI later
Replace `findAnswer` in `src/faq.js` with a call to a small server that holds the API key. Never put the key in the website code. Then change the "isn't sent or stored" text in `Assistant.jsx` and the privacy answer in `faq.js`.

## Files
- `src/faq.js` (questions, answers, matching), `src/components/Assistant.jsx` (window), `FloatingButtons.jsx`, `App.jsx`, `Footer.jsx` (space for the third button)
- Source before this change: `backup/2026-12-30-before-chatbot/`

## Verification
- 49 test questions gave the expected answer, including 6 unrelated ones that must be declined. About 45 more were read by hand and wrong matches were corrected. Unusual wording can still get a wrong or no answer.
- `npm run build` passed. Checked in Chrome at 360, 390 and 1440 px: opening, sending, action buttons, Escape key and focus.
