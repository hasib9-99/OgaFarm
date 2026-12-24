# OgaFarm website

One-page marketing site for OgaFarm, an agricultural ecosystem by Chatpliance Inc. (Canada) for Nigeria and Africa. This file explains the code to any person or AI working on it.

## Run it

```powershell
npm install
npm run dev      # http://localhost:5173
npm run lint
npm run build    # output in dist/
```

Stack: React 19, Vite 8, Tailwind CSS v4, lucide-react icons. There is no animation library, backend or router.

## Where things are

| Path | What it holds |
|---|---|
| `src/data.js` | **Most lists and card text:** menu, hero verbs, ecosystem roles, values, problems, solutions, consultancy areas, partners, join roles, contact categories. Also the settings: partnership emails, `APP_LINKS`, `SHOW_PRICING`, `plans` |
| `src/App.jsx` | Section order, plus the shared state: which solution is open, which join role is picked, and the app window |
| `src/sections/*.jsx` | One file per page section, in page order: Hero, Ecosystem, About, Vision, Problems, Solutions, Consultants, Leadership, Partners, Pricing (hidden), Join, Contact. Headings and longer paragraphs are written here |
| `src/components/FieldScene.jsx` | Hero scene: real maize field photo, drawn sun, farm road and moving OgaFarm van (styles are in `index.css`) |
| `src/components/MarketMap.jsx`, `SocialTiles.jsx` | Drawn pictures for two solutions, chosen by `visual: 'map'` or `'social'` in `data.js` |
| `src/components/AppDialog.jsx` | "Download the OgaFarm app" window |
| `src/components/` | Navbar, Footer, FloatingButtons, BrandIcons (social links) |
| `src/motion.jsx` | Shared animation helpers: `SproutHeading`, `GrowImage`, `useSeen`, `useReducedMotion`, `scrollToId` |
| `src/index.css` | Colours and fonts (`@theme`), shared classes (`wrap`, `title`, `btn`, `field-input`), keyframes |
| `public/partners/` | Partner logos. The site uses the `-trim.webp` files; the PNG files are the originals |
| `public/team/` | Leadership photos (create when they arrive). Set `DIRECTOR_PHOTO` and `team` in `data.js`; preview the empty team cards at `/?preview=team` |
| `public/brand/` | Official OgaFarm logo: `emblem.png` and `wordmark.png` (header, van), `logo-full.webp` (footer, needs a white background), `app-icon.png` (app window) |

## Design

- Colours: `forest-dark` / `forest` (brand green), `lime`, `maize` (yellow), `clay` (red soil), `mist` (pale green). Change them in `src/index.css`.
- Fonts: Bricolage Grotesque for headings, Hanken Grotesk for text. Loaded in `index.html`.
- Headings use one colour, with no small labels or numbers above them.

## What is interactive

- **Hero:** the six verbs raise the sun and warm the light; "Deliver" sends the van across faster. The scene shifts slightly with the pointer. The verbs play once, then stop.
- **Ecosystem:** pick a role to light up its connections (`roles` and `roleLinks` in `data.js`).
- **Problems:** each row opens and links to its answer (`problemAnswers`, same order as `problems`).
- **Solutions:** tabs, arrow buttons and keyboard arrows. The market map highlights a city's connections on hover, tap or keyboard focus. Its cities are examples.
- **Core values:** cycle on their own and pause on hover, focus or tap.
- **Consultants:** sideways rail with arrow buttons. "Join as a Consultant" opens the app window. Without store links it offers "Register my interest".
- **Partners:** moving category list with a pause button.
- **Join:** picking a role changes the summary and the email. `joinDetails` must stay in the same order as `registrationOptions`. Strategic Partner writes to Partnership@farmoga.com, every other role to info@farmoga.com.
- **Subscription plans:** hidden until confirmed. Preview at `/?preview=pricing`; publish with `SHOW_PRICING = true`.
- **Contact:** checks fields and shows which mailbox the message goes to.

## Rules to keep

- Every animation must respect "reduce motion" (`useReducedMotion` or the CSS block at the end of `index.css`).
- Layout choices Hasib asked for: benefits card left and partner cards right; full-width partnerships intro; partner logos shown whole and large, on a `logoBg` colour that fills the card (never cropped); value cards in 2 columns; all 7 core values visible; office card under the contact form.
- Homepage scene: the sun must stay above the horizon, never coming out of the field, and the van must stay on the road (Hasib's feedback).
- Contact and Join only open an email draft (`mailto:`). Nothing is sent or stored by the site.
- After each change, add an entry to `../doc/HISTORY.md`, update this file if the structure changed, and record it in `C:\Ray-Brain` following its `CLAUDE.md`.

## Known gaps

See "Open items" in `../doc/HISTORY.md`.
