# OgaFarm - Mandatory Contact Fields (2026-12-30)

## Summary
On the contact form, phone number and country are now mandatory, together with full name. Mandatory fields are marked with a star. Requested by Hasib.

## Rules now
- Mandatory: full name, email address, phone number, country, message and the privacy tick box. Email and message were already mandatory and were left as they were.
- Optional: state or province.
- Phone must have 7 to 15 digits. A plus sign, spaces, brackets, dots and dashes are allowed.

## Files
- `src/sections/Contact.jsx` (`checks` lists the mandatory fields)

## Verification
- `npm run build` passed. Checked in Chrome at 390 and 1440 px: empty and wrong values show a clear message and the first problem gets the focus; correct values are accepted.
