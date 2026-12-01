# Project Rules — Majestic Cleaning Services

- Editable business content lives in `src/data/*.ts` (company, services, areas, reviews, faq, social links); keep it framework-agnostic.
- Estimate form posts `FormData` to `/api/estimate` (Vercel Serverless Function using Resend); keep all API keys server-side only.
- All SMS links go through `src/lib/sms.ts` so analytics (`sms_click`) fires consistently. Never use `tel:` links.
- Light mode only (`color-scheme: light`); never add dark mode.
- Non-essential analytics/tracking scripts (GTM, GA4, Meta Pixel) must only load after explicit user cookie consent.
