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
| `src/data.js` | **Most lists and card text:** menu, hero verbs, ecosystem roles, values, problems, solutions, consultancy areas, partners, join roles, contact categories |
| `src/App.jsx` | Section order, plus the shared state: which solution is open and which join role is picked |
| `src/sections/*.jsx` | One file per page section, in page order: Hero, Ecosystem, About, Vision, Problems, Solutions, Consultants, Leadership, Partners, Join, Contact. Headings and longer paragraphs are written here |
| `src/components/FieldScene.jsx` | The animated maize field behind the hero (canvas) |
| `src/components/` | Navbar, Footer, FloatingButtons, BrandIcons (social links) |
| `src/motion.jsx` | Shared animation helpers: `SproutHeading`, `GrowImage`, `useSeen`, `useReducedMotion`, `scrollToId` |
| `src/index.css` | Colours and fonts (`@theme`), shared classes (`wrap`, `title`, `btn`, `field-input`), keyframes |
| `public/partners/` | Partner logos |

## Design

- Colours: `forest-dark` / `forest` (brand green), `lime`, `maize` (yellow), `clay` (red soil), `mist` (pale green). Change them in `src/index.css`.
- Fonts: Bricolage Grotesque for headings, Hanken Grotesk for text. Loaded in `index.html`.
- Headings use one colour, with no small labels or numbers above them.

## What is interactive

- **Hero:** the six verbs ripen the crop and raise the sun; "Deliver" sends a truck. The crop leans away from the pointer, and tapping it throws grain. The verbs play once, then stop.
- **Ecosystem:** pick a role to light up its connections (`roles` and `roleLinks` in `data.js`).
- **Problems:** each row opens and links to its answer (`problemAnswers`, same order as `problems`).
- **Solutions:** tabs, arrow buttons and keyboard arrows.
- **Core values:** cycle on their own and pause on hover, focus or tap.
- **Consultants:** sideways rail with arrow buttons.
- **Partners:** moving category list with a pause button.
- **Join:** picking a role changes the summary and the email. `joinDetails` must stay in the same order as `registrationOptions`.
- **Contact:** checks fields and shows which mailbox the message goes to.

## Rules to keep

- Every animation must respect "reduce motion" (`useReducedMotion` or the CSS block at the end of `index.css`).
- Layout choices Hasib asked for: benefits card left and partner cards right; full-width partnerships intro; partner images fill their cards; value cards in 2 columns; all 7 core values visible; office card under the contact form.
- Contact and Join only open an email draft (`mailto:`). Nothing is sent or stored by the site.
- After each change, add an entry to `../doc/HISTORY.md`, update this file if the structure changed, and record it in `C:\Ray-Brain` following its `CLAUDE.md`.

## Known gaps

See "Open items" in `../doc/HISTORY.md`.
