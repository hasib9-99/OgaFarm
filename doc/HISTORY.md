# OgaFarm - History and Changes

The one place to see what changed on the OgaFarm website, and when. Newest first.

- App: `F:\HasibDev\react-project\OgaFarm\ogafarm-site`
- Detailed notes: the `ogafarm-*.md` files in this `doc` folder
- Second-brain record: `C:\Ray-Brain\wiki\project-ogafarm.md`

## How to add a change

Add a new entry at the top of the change list:

```md
### YYYY-MM-DD - Short title
- What changed: ...
- Why (if known): ...
- Files: ...
- Checked: ...
```

Then record the same change in Ray-Brain (raw note, project changelog, log).

## Changes

Times are when each detailed note was saved (Bangladesh time).

### 2026-12-23 - Modern, animated and interactive redesign
- What changed: Redesigned the whole page: animated maize-field hero with six clickable verbs, ecosystem map, expandable problems, solution tabs with photo wipes, consultant rail, role picker, contact form checks, new fonts and colours. Reduced motion respected.
- Also fixed: the garbled dash in 4 places and the wrong About photo.
- Why: Hasib asked for a modern, animated and interactive website.
- Files: `src/` split into `data.js`, `sections/`, `components/`, `motion.jsx`; new `CLAUDE.md` and `README.md`. Previous version: `backup/2026-12-23-before-modern-redesign/`.
- Checked: build passed; tested in Chrome at 7 widths from phone to large desktop.
- Note: `ogafarm-change-2026-12-23-modern-redesign.md`

### 2026-12-23 - History file added
- What changed: Added this file, which brings the 14 separate change notes together. No website code changed.
- Files: `doc/HISTORY.md`
- Note: `ogafarm-change-2026-12-23-history-doc.md`

### 2026-12-23 11:45 - Contact office card moved
- What changed: The Corporate office card moved from the left contact column to under the contact form (right column).
- Note: `ogafarm-history-2026-12-23-contact-office-move.md`

### 2026-12-23 11:41 - Partnerships heading full width
- What changed: The heading "Building stronger connections. Creating greater value." and its description now use the full width.
- Note: `ogafarm-history-2026-12-23-partnerships-fullwidth.md`

### 2026-12-23 11:40 - Strategic Partnerships layout swap
- What changed: The white "Exclusive Member Benefits Programme" card moved to the left and the partner cards to the right. The heading sits above both columns, which are now equal height.
- Note: `ogafarm-history-2026-12-23-partnerships-layout-swap.md`

### 2026-12-23 11:35 - Value cards in 2 columns
- What changed: The "More ways OgaFarm delivers value" cards went from 4 columns to 2.
- Note: `ogafarm-history-2026-12-23-value-cards-2col.md`

### 2026-12-23 11:34 - Core Values remake
- What changed: Replaced the spotlight layout with a card grid showing all 7 values. The highlight moves automatically and pauses on hover or click.
- Why: Feedback on the earlier design. The Vision/Mission redesign was kept.
- Note: `ogafarm-history-2026-12-23-core-values-remake.md`

### 2026-12-23 11:31 - Core Values height fix
- What changed: Fixed the unequal left and right heights. The Core Values remake later replaced this layout.
- Note: `ogafarm-history-2026-12-23-values-height-fix.md`

### 2026-12-23 11:28 - Vision/Mission and Core Values redesign
- What changed: Vision and Mission became interactive cards. Core Values became a spotlight panel with selectable cards, which the Core Values remake later replaced.
- Note: `ogafarm-history-2026-12-23-vision-values-redesign.md`

### 2026-12-23 11:24 - Partner images fill their cards
- What changed: Partner images now fill the card and footer areas instead of sitting in a padded white box.
- Note: `ogafarm-history-2026-12-23-partner-image-full.md`

### 2026-12-23 11:20 - Partner cards redesign
- What changed: Redesigned the SwiftPort Express, De-young Comprehensive College and Noli Kitchen cards with consistent sizing and hover effects.
- Note: `ogafarm-history-2026-12-23-partners-card-redesign.md`

### 2026-12-23 11:16 - Partners and logos added
- What changed: Added the three partner logos, their featured cards and an "Our Partners" strip in the footer.
- Files: `public/partners/`
- Note: `ogafarm-history-2026-12-23-partners.md`

### 2026-12-23 11:12 - "More ways OgaFarm delivers value" redesign
- What changed: New header and card design. All 4 original content blocks were kept.
- Note: `ogafarm-history-2026-12-23-value-cards.md`

### 2026-12-23 11:09 - Modern animations
- What changed: Added the shimmering hero headline, floating shapes, scrolling category strip and hover glow.
- Note: `ogafarm-history-2026-12-23-modern-animations.md`

### 2026-12-23 11:02 - Interactivity
- What changed: Added scroll animations, the "10+" counter, active menu highlighting, a smoother mobile menu, the "Show all 13 challenges" button and a back-to-top button.
- Note: `ogafarm-history-2026-12-23-interactivity.md`

### 2026-12-23 10:51 - First version of the site
- What changed: Built the full landing page from the official content document: Hero, About, Vision/Mission/Values, Problems, Solutions, Consultants, Leadership, Partnerships, Contact, Join and Footer.
- Note: `ogafarm-history-2026-12-23.md`

## Open items

- [ ] Review the new short copy for the hero verbs, ecosystem roles and join roles.
- [ ] Replace the stock Executive Director photo with the approved portrait.
- [ ] Replace the Digital Storefronts photo (it shows Figma, Netflix, Spotify and Discord logos).
- [ ] Test on real phones, Safari and Firefox.
- [ ] Add the official OgaFarm logo.
- [ ] Confirm permission to display the SwiftPort Express logo.
- [ ] Add real Privacy Policy, Terms, Cookie Policy and Trust and Safety pages.
- [ ] Connect the contact and registration forms to a real service (they only open an email draft now).
- [ ] Confirm registration routes, consultancy details, partner branding and contact details before publishing.
- [ ] Put the project in Git so changes can be rolled back.
