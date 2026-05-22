# Hearth & Hall

A cinematic, medieval-cozy storefront template for handcrafted furniture. Built
as a portfolio piece — not a functional ecommerce. Focus is on the visual
direction, transitions, and atmosphere.

## Stack

- **Vite + React 19 + TypeScript**
- **Tailwind CSS v4** (tokens in `src/styles/globals.css`)
- **React Router v7** (data router, `createBrowserRouter`)
- **GSAP + ScrollTrigger + @gsap/react** (hero parallax, category hero, gallery)
- **Lenis** (inertial smooth scroll, paused for reduced-motion users)
- Web Audio (ambient toggle: tavern + hearth)

## Routes

- `/` — home (cinematic hero, category showcase, manifesto, featured products)
- `/category/:slug` — `thrones | banquet-hall | workshop | hearth`
- `/products/:slug` — product detail with editorial info + gallery + related
- `/about` — workshop history, four artisans, materials, commissions CTA

## Asset folders (drop your own images here)

```
public/
├── favicon.svg                  ← brand icon shown in browser tab
├── images/
│   ├── hero/workshop.png        ← home hero (1792x1024)
│   ├── categories/<slug>.png    ← one per hall   (1024x1792)
│   ├── products/<slug>.png      ← one per piece  (1024x1792)
│   └── about/
│       ├── workshop-wide.png    ← about hero     (1792x1024)
│       └── <artisan>.png        ← thomas/inez/matthias/beatrice (1024x1792)
└── audio/
    ├── tavern.mp3               ← ambient layer 1 (distant tavern crowd)
    └── fire.mp3                 ← ambient layer 2 (hearth crackling)
```

If an image file is missing, the `<CinematicImage>` component shows a dark
wood-textured placeholder with the piece's name in italic. Nothing breaks.

## Local development

```bash
npm install
npm run dev
```

Vite defaults to <http://localhost:5173>.

## Production build

```bash
npm run build       # tsc -b + vite build → outputs to dist/
npm run preview     # serves dist/ locally to sanity-check
```

## Deploying to Vercel

1. Push this repo to GitHub.
2. In Vercel: **New Project → Import** the repo.
3. Vercel auto-detects Vite. The `vercel.json` in the root handles:
   - SPA fallback so deep links (e.g. `/category/thrones`) survive a refresh.
   - Long cache on hashed build assets (`/assets/*`), short cache on
     user-replaceable assets (`/images/*`, `/audio/*`).
4. Click **Deploy**. First build takes ~40s.

No environment variables to set — everything is static.

## Notes on the visual direction

- Display: Cormorant Garamond italic for the storytelling beats.
- Body: Spectral for paragraphs.
- Accent: Cinzel uppercase with wide tracking for eyebrows / labels.
- Palette tokens live in `src/styles/globals.css` under `@theme`:
  `parchment-*`, `wood-*`, `iron-*`, `candle-*`, plus `forest` and
  `burgundy` accents.
- The candle "&" used in the wordmark and footer seal is the `.amp` utility
  in `globals.css`.

## What this template intentionally does *not* do

- No cart, no checkout, no payments.
- No CMS — products live in `src/data/products.ts`.
- No auth, no backend, no API routes.
- No page transitions — earlier iterations had a castle-shutters + key turn
  and then a candle-coloured sweep with the section title; both were removed
  because they didn't read alongside the rest of the design.
