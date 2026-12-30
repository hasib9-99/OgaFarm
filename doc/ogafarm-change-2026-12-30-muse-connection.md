# OgaFarm - Muse Connection for the Chatbot (2026-12-30)

## Summary
Prepared the "Ask OgaFarm" chat to use Meta's Muse through the official Meta Model API and a small server. It switches on when the client's API key is added. Until then, or if Muse fails, the built-in FAQ answers are used. Hasib said the client needs Muse for the chatbot.

## Findings (Meta's own pages, 2026-12-30)
- The personal Muse app (muse.ai) has no documented way to be placed on a website. The Meta Model API runs the same family of Muse models and is the way to build it.
- Nigeria, Canada and Bangladesh are not in Meta's list of restricted territories. Meta gives no full list of enabled countries, so signing in is the real test.
- Meta Business Agent is a separate product for WhatsApp.

## How it works
- Browser -> `/api/chat` (`server/chat.js`) -> Muse. The key stays on the server.
- Muse gets the FAQs from `src/faq.js` as its only facts, and can only choose from existing buttons.
- Limits: 15 questions per visitor in 5 minutes, 500 per day, 300 characters per question.
- Chat text is not saved or logged by our server. Meta receives it when Muse is on.

## Files
- `server/chat.js`, `server/index.js` (production server, `npm start`), `vite.config.js`, `.env.example`, `src/faq.js`, `src/components/Assistant.jsx`, `doc/MUSE-SETUP.md`

## Verification
- Tested with a stand-in for Meta's server: normal answer, wrong button, error, unreadable reply, limits, bad requests, and requests from other sites. Chat window checked in Chrome at 390 and 1440 px with Muse on and failing, and at 390 px with Muse off. Build passed. The key name does not appear in the built website.
- Not tested with the real Muse, because there is no key yet. Answer quality and speed must be checked once it is added.
