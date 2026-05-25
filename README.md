# Example Fishing Cooperative — Tourism Site

Premium, cinematic landing page for the **Lamparata** night fishing experience in Monopoli. Built with Next.js, Tailwind CSS, Framer Motion, and **next-intl** (IT default, EN, ES).

## Quick start

```bash
cd apps/tourism-site
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) (Italian by default). English: `/en`, Spanish: `/es`.

## Customize

| What | Where |
|------|--------|
| Logo text | `src/lib/constants.ts` → `LOGO_TEXT` |
| Brand / WhatsApp / phone | `src/lib/constants.ts` |
| Hero image | `public/images/hero.jpg` |
| Menu items | `src/lib/menu.ts` + `src/messages/*.json` |
| Copy (all languages) | `src/messages/it.json`, `en.json`, `es.json` |
| Prices | `src/lib/constants.ts` |

## Booking flow

The booking form builds a **pre-filled WhatsApp URL** (`src/lib/whatsapp.ts`) with date, guests, total, and notes. Set `WHATSAPP_NUMBER` in constants (international format, no `+`).

## Tech stack

- Next.js 16 (App Router)
- Tailwind CSS 4
- Framer Motion
- next-intl
- lucide-react

## Build

```bash
npm run build
npm start
```
