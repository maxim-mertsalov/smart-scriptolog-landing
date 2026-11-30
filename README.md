# Smart Scriptolog — Main Website (`landing`)

Production website for **Smart Scriptolog** (`https://s-script.site`): B2B sales scripts, AI chatbots, AI speech analytics, LMS/onboarding systems, sales training, multilingual SEO blog, and hybrid client reviews.

## Tech Stack
- **Next.js 15 (App Router)** + React 19 + TypeScript + SCSS Modules
- **Typography:** `Montserrat` (Latin + Cyrillic)
- **CMS:** Sanity.io (Free Tier) via decoupled `src/services/` + `src/lib/cms/` adapters with full local fallbacks
- **Animations:** `motion` (`LazyMotion`) + modular Canvas `InteractiveBackground` (`network` | `grid` | `off`)
- **i18n:** `uk` (root `/`), `ru` (`/ru`), `en` (`/en`) with full UTM/query preservation

## Local Development
```bash
cp .env.example .env.local
npm install
npm run dev
```

## Preview / Staging Protection (`dev` branch on Vercel)
- `NEXT_PUBLIC_ALLOW_INDEX=false` blocks all crawlers (`robots.txt` + `X-Robots-Tag: noindex, nofollow`).
- `SITE_ACCESS_MODE=private` + `PREVIEW_ACCESS_PASSCODE=...` gates the preview deployment behind a clean passcode screen (or shareable magic link `?access=<passcode>`).
- `SITE_ACCESS_MODE=disabled` cleanly disables an old staging deployment.
- `NEXT_PUBLIC_ENABLE_DEV_PANEL=true` enables the floating demo toggle panel to showcase new blocks and interactive backgrounds live.
