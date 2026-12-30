# OgaFarm - Ready for the App Store Links (2026-12-30)

## Summary
People register by email while the app is not ready, and the Join card now says the app is coming soon. When a Google Play or App Store link is added to `APP_LINKS`, the store buttons appear by themselves and email becomes the second choice. Requested by Hasib.

## When the app is ready
Open `ogafarm-site/src/data.js`, find `APP_LINKS` and paste the links between the quotes. One or both can be filled:

```js
export const APP_LINKS = { android: 'GOOGLE PLAY LINK', ios: 'APP STORE LINK' }
```

This changes the Join card, the app window and the chatbot answers about the app and registration. Strategic partners still register by email.

## Files
- `src/data.js`, `src/sections/Join.jsx`, `src/components/AppDialog.jsx`, `src/faq.js`

## Verification
- `npm run build` passed. Checked in Chrome at 390 and 1440 px without links, and with sample links in a separate test copy.
