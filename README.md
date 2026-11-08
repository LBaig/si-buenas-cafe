# Si Buenas Café: Website Concept

An **independent, unofficial** website concept for Si Buenas Café (815 NE 13th St, Fort Lauderdale, FL 33304). Built with React, Vite and Bootstrap 5. No backend, no accounts, no checkout.

> Until the owner approves it, keep the demo banner and `noindex` settings on (see **Launch checklist**).

## Run locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build locally
```

## Project structure

```
src/
  config/
    siteConfig.js   name, tagline, address, hours, links, story copy, demo flags
    menuData.js     every menu category, item, description and price
    images.js       every photo slot (file path + alt text)
  components/       Navbar, Hero, Favorites, Menu, Story, Visit, Footer, Photo, DemoBanner
  styles/           one CSS file per section + variables.css (colours, fonts)
public/
  images/           drop approved photos here
  favicon.svg, robots.txt
index.html          page title, description, social tags, structured data
netlify.toml        Netlify build settings
```

## Updating content (no layout edits needed)

**Menu:** edit `src/config/menuData.js`. Add, remove or reorder items inside each category. A price is a number (`6.5` shows as `$6.50`); `null` hides it. Items flagged `featured: true` in Signature Drinks also appear in "Our Favorites".

**Hours, address, links, story:** edit `src/config/siteConfig.js`. Also update the matching values in the JSON-LD block in `index.html`.

**Photos:** put files in `public/images/` using the names in `src/config/images.js` (or change the names there). Use only photos the owner approves or you took. Missing files show a plain colour placeholder.

**Colours and fonts:** `src/styles/variables.css` (fonts are loaded in `index.html`).

## Deploy a free demo

**Vercel:** push the project to GitHub, import it at vercel.com/new. Vite is detected automatically (build `npm run build`, output `dist`).

**Netlify:** push to GitHub, "Add new site → Import an existing project". `netlify.toml` already sets the build command and publish folder. Dragging the built `dist` folder onto Netlify Drop also works.

Share the generated link with the owner. Every push to GitHub redeploys.

## QR code for the menu

Link the QR code to `https://YOUR-DOMAIN/#menu`. It opens straight to the menu on any phone with no PDF. Generate the code with any QR tool once the final domain is set.

## Handoff to the owner

1. Transfer the GitHub repo to her account (or send her the project folder), then import it into her own Vercel or Netlify account.
2. In her hosting dashboard: **Domains → Add domain**, enter her domain, and follow the DNS instructions at her registrar. HTTPS is automatic.
3. Teach her the two files she'd edit most: `menuData.js` and `siteConfig.js`. If she wants to edit without code later, a headless CMS (for example Decap CMS or Sanity) can be pointed at these same data files.

## Launch checklist (after owner approval)

- [ ] `siteConfig.js`: set `demo.isUnofficialConcept` to `false` and `demo.showReviewFlags` to `false`
- [ ] `index.html`: delete the `<meta name="robots" content="noindex, nofollow">` line
- [ ] `public/robots.txt`: replace with `User-agent: *` / `Allow: /`
- [ ] Replace every placeholder with approved photos; add a 1200×630 `public/images/og-image.jpg`
- [ ] Confirm every menu item, description and price with the owner
- [ ] Confirm hours, phone and email; update JSON-LD in `index.html`
- [ ] Add `og:url` and a sitemap once the real domain is known
- [ ] Have the owner approve the Our Story text

## What was verified, and what was not

Research was limited: Instagram, Yelp, Apple Maps and Uber Eats block automated reading, so I worked from search snippets and third-party pages.

| Item | Status |
|---|---|
| Address, Instagram URL | Confirmed (your brief, multiple listings) |
| Phone (954) 909-0289, email | Seen on Facebook, Yelp and listing pages; confirm |
| Hours (Tue–Sat 8–4, Sun & Mon 9–3) | From the Instagram bio. Yelp and Apple Maps show different days. **Confirm.** |
| Panela latte with panela cold foam; cachito; pandebono; Colombian and Venezuelan pastries | The Infatuation review, June 2026 |
| Cortado, drip coffee, cold brew, croissants, empanadas, passion fruit smoothie | Mentioned by listings or reviews. Names only. **Confirm.** |
| Arequipe, Coconut and Strawberry Matcha lattes | Names from your brief; recipes unconfirmed |
| **All prices** | **Not verified.** The Uber Eats page could not be read and showed the store closed as of June 19, 2026 (a different Uber Eats URL than yours). Delivery prices are not used as in-store prices. |
| Matcha & Tea category | No items found, so it shows "Awaiting menu details" in demo mode and is hidden when review flags are off |
| Branding | Public posts say the identity draws on Colombia's Eje Cafetero; reviews mention rattan and a bright space |
| Ownership and history | Deliberately not stated. A local guide credits the café to a restaurant group, which you should confirm with the owner before saying anything. |

## Accessibility and performance

Skip link, landmark regions, keyboard-operable navigation, visible focus styles, `aria-current` on the menu tabs, reduced-motion support, lazy-loaded images and map, and only two Google Fonts. Bootstrap's CSS is used for the grid and reset; its JavaScript is not loaded.

## Notes

- Photos from the café's Instagram, Google or Uber Eats should not be used without written permission.
- This site is not affiliated with Si Buenas Café until the owner agrees to it.
