# OgaFarm - Email Window (2026-12-30)

## Summary
Email buttons now open a window with a choice of Gmail, Outlook, Yahoo Mail, the email app, WhatsApp or copy. Before, they did nothing on a computer without an email app. This covers every email link and the contact form. Reported by Hasib for "Register interest by email".

## Cause
The buttons used `mailto:` links. On Hasib's computer Windows passes these to Chrome, which did not open any email service.

## How it works
`App.jsx` catches every `mailto:` link and opens `EmailDialog.jsx`. New email links need no extra work. The site still sends and stores nothing itself: the visitor presses Send in their own email or WhatsApp. WhatsApp messages go to the general OgaFarm number.

## Files
- `src/components/EmailDialog.jsx` (new), `src/App.jsx`, `src/sections/Contact.jsx`, `src/faq.js`

## Verification
- `npm run build` passed. Checked in Chrome at 390 and 1440 px: every email link, the contact form, the address, subject and text in each option, copy, and closing.
- Not tested: signed-in Gmail, Outlook and Yahoo accounts.
