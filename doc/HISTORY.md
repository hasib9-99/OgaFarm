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

### 2026-12-30 - Email opens Gmail directly
- What changed: Email buttons, email links and the contact form now open Gmail directly in a new tab with the message filled in. The window with several choices was removed. Phones open their own email app.
- Why: Hasib wants only Gmail and no popup.
- Files: `gmail.js`, `App.jsx`, `Contact.jsx`, `faq.js`; `EmailDialog.jsx` removed
- Checked: build passed; Chrome on phone and desktop sizes.
- Note: `ogafarm-change-2026-12-30-gmail-direct.md`

### 2026-12-30 - Email window
- What changed: Email buttons now open a window with a choice of Gmail, Outlook, Yahoo Mail, the email app, WhatsApp or copy. Before, they did nothing on a computer without an email app. This covers every email link and the contact form.
- Why: Hasib clicked "Register interest by email" and nothing happened.
- Files: `EmailDialog.jsx`, `App.jsx`, `Contact.jsx`, `faq.js`
- Checked: build passed; Chrome on phone and desktop sizes.
- Note: `ogafarm-change-2026-12-30-email-window.md`

### 2026-12-30 - Ready for the app store links
- What changed: People register by email while the app is not ready, and the Join card now says the app is coming soon. When a Google Play or App Store link is added to `APP_LINKS`, the store buttons appear by themselves and email becomes the second choice.
- Why: the app is not ready yet; Hasib will add the links later.
- Files: `data.js`, `Join.jsx`, `AppDialog.jsx`, `faq.js`
- Checked: build passed; Chrome with and without sample links.
- Note: `ogafarm-change-2026-12-30-store-links.md`

### 2026-12-30 - Market map click
- What changed: Removed the box and the moving circle that appeared when a city on the market map was clicked. The selected city still turns red and shows its connections. Also moved the Benin City label below its pin, because it covered Lagos and made Lagos select the wrong city.
- Why: Hasib does not want this effect.
- Files: `MarketMap.jsx`, `index.css`
- Checked: build passed; Chrome on phone and desktop sizes.
- Note: `ogafarm-change-2026-12-30-map-click.md`

### 2026-12-30 - About photo fix
- What changed: Fixed the About photo, which could appear as an empty yellow block. It now starts loading earlier, retries twice, and shows the OgaFarm emblem until it is ready. The yellow tint was removed and the photo is cropped closer to the people and wheat.
- Why: Hasib reported the empty yellow block.
- Files: `motion.jsx`, `About.jsx`, `FloatingButtons.jsx`
- Checked: build passed; Chrome at 3 widths and with the photo blocked.
- Note: `ogafarm-change-2026-12-30-about-photo.md`

### 2026-12-30 - Muse connection for the chatbot
- What changed: Prepared the "Ask OgaFarm" chat to use Meta's Muse through the official Meta Model API and a small server. It switches on when the client's API key is added. Until then, or if Muse fails, the built-in FAQ answers are used.
- Why: the client needs Muse.
- Files: `server/`, `vite.config.js`, `.env.example`, `package.json`, `faq.js`, `Assistant.jsx`, `doc/MUSE-SETUP.md`
- Checked: with a stand-in for Meta's server; not yet with the real Muse.
- Note: `ogafarm-change-2026-12-30-muse-connection.md`

### 2026-12-30 - FAQ assistant
- What changed: Added an "Ask OgaFarm" chat button and window beside the WhatsApp button. It answers 22 draft FAQs, offers a button for the next step (open a section, choose a role, WhatsApp or email), and sends unknown questions to the team.
- Why: Hasib asked for a chatbot that answers FAQ questions.
- Files: `faq.js`, `Assistant.jsx`, `FloatingButtons.jsx`, `App.jsx`, `Footer.jsx`, `doc/OGAFARM-FAQ-DRAFT.md`
- Checked: 49 test questions; build passed; Chrome at 3 widths.
- Note: `ogafarm-change-2026-12-30-faq-assistant.md`

### 2026-12-30 - Mandatory contact fields
- What changed: On the contact form, phone number and country are now mandatory, together with full name. Mandatory fields are marked with a star.
- Why: Hasib asked for it.
- Files: `Contact.jsx`
- Checked: build passed; form checks tested in Chrome on phone and desktop sizes.
- Note: `ogafarm-change-2026-12-30-contact-mandatory.md`

### 2026-12-30 - Logo in the connection map
- What changed: The centre of the "See who you can connect with" map now shows the official OgaFarm logo. It still had the old temporary leaf.
- Files: `Ecosystem.jsx`
- Checked: build passed; Chrome at 1280 and 1440 px.
- Note: `ogafarm-change-2026-12-30-map-logo.md`

### 2026-12-30 - Full team posters on the page
- What changed: The leadership section now shows the complete posters of Uche, Vanessa, Mahelia and Tosin directly on the page instead of cropped portraits. Selecting a poster enlarges it.
- Why: Hasib asked for the full images.
- Files: `Leadership.jsx`, `data.js`, `public/team/`
- Checked: build passed; Chrome at 3 widths.
- Note: `ogafarm-change-2026-12-30-full-posters.md`

### 2026-12-30 - Team photos and posters
- What changed: Added the portrait of Uche O. Boniface and a "Meet the team" area with Vanessa Acha (Director of Logistics), Mahelia Cruz (IT Engineer) and Tosin Oyelade (Governance and Risk Consultant). Each person has a button that opens their full poster.
- Why: Hasib supplied the posters.
- Files: `public/team/`, `data.js`, `Leadership.jsx`
- Checked: build passed; Chrome at 3 widths.
- Note: `ogafarm-change-2026-12-30-team-photos.md`

### 2026-12-30 - Partner names and links
- What changed: Corrected the spelling to "De-Young Comprehensive College" and "Swiftport Express", and added a "Visit" link to the De-Young, Swiftport Express and Noli Kitchen cards.
- Why: correction from Hasib.
- Files: `data.js`
- Checked: links opened; build passed; Chrome on phone and desktop sizes.
- Note: `ogafarm-change-2026-12-30-partner-links.md`

### 2026-12-24 - Leadership and team section
- What changed: Uche O. Boniface's title is now "Founder & Executive Director, OgaFarm". The stock photo of someone else was replaced by the OgaFarm emblem until the real portrait arrives. A "Meet the team" area is built and stays hidden until names and photos are added.
- Why: Hasib will provide photos of the director and the team.
- Files: `data.js`, `Leadership.jsx`
- Checked: build passed; Chrome on phone and desktop sizes.
- Note: `ogafarm-change-2026-12-24-leadership-team.md`

### 2026-12-24 - Homepage sun and road
- What changed: On the homepage, the sun now stays up in the sky instead of coming out of the field, and the delivery van drives on a tarred farm road instead of over the crops.
- Why: Hasib said both looked wrong.
- Files: `FieldScene.jsx`, `index.css`
- Checked: build passed; Chrome at 5 widths.
- Note: `ogafarm-change-2026-12-24-hero-sun-road.md`

### 2026-12-24 - Clearer partner logos
- What changed: Partner logos are now shown whole and larger, in the footer strip and on the partner cards. Before, they were cropped and too small to read.
- Why: Hasib said the logos were hard to see.
- Files: `public/partners/*-trim.webp`, `data.js`, `Partners.jsx`, `Footer.jsx`
- Checked: build passed; Chrome at 3 widths.
- Note: `ogafarm-change-2026-12-24-partner-logos.md`

### 2026-12-24 - Official logo
- What changed: Replaced the temporary leaf logo with the official OgaFarm logo in the header, footer, delivery van, app window and browser tab.
- Why: Hasib supplied the logo files.
- Files: `public/brand/`, `public/favicon.png`, `Navbar.jsx`, `Footer.jsx`, `FieldScene.jsx`, `AppDialog.jsx`, `index.html`
- Checked: build passed; Chrome at 4 widths.
- Note: `ogafarm-change-2026-12-24-official-logo.md`

### 2026-12-24 - Client feedback
- What changed: Applied client feedback: real maize field on the homepage (sun and van kept), new farm workers photo, interactive market map, social media picture, Luzingu partner, new partner text, Partnership@ and Marketing@ emails, Strategic Partner registrations to Partnership@, and an app download window for consultants. Subscription plans are built but hidden.
- Why: feedback from the client, forwarded by Hasib.
- Files: `src/data.js`, `App.jsx`, `index.css`, most of `sections/`, new `Pricing.jsx`, `MarketMap.jsx`, `SocialTiles.jsx`, `AppDialog.jsx`; `FieldScene.jsx` rewritten. Previous version: `backup/2026-12-24-before-client-feedback/`.
- Checked: build passed; tested in Chrome at 7 widths from phone to large desktop.
- Note: `ogafarm-change-2026-12-24-client-feedback.md`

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

- [ ] Bijoy and Arafin to confirm the subscription plans and the 60-day trial, then set `SHOW_PRICING` to true in `src/data.js`.
- [ ] Add the app store links to `APP_LINKS` in `src/data.js`.
- [ ] Uche to decide on the short registration form with acknowledgement emails.
- [ ] Confirm that Partnership@farmoga.com and Marketing@farmoga.com receive mail.
- [ ] Review the new short copy for the hero verbs, ecosystem roles and join roles.
- [ ] Muse chatbot: code is ready. Still needed: the client's API key (`doc/MUSE-SETUP.md`), a test with the real Muse, Uche's approval of `doc/OGAFARM-FAQ-DRAFT.md`, a published privacy policy that covers the chat, and Node.js hosting.
- [ ] Save the Unsplash photos in the project so they do not depend on another website (Hasib was asked on 2026-12-30).
- [ ] Test on real phones, Safari and Firefox.
- [ ] Confirm permission to display the SwiftPort Express logo.
- [ ] Add the Privacy Policy, Terms, Cookie Policy and Trust and Safety pages (legal team is preparing them).
- [ ] Connect the contact and registration forms to a real service (they only open an email draft now).
- [ ] Confirm registration routes, consultancy details, partner branding and contact details before publishing.
