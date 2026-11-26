# Renuka Tailors website

Responsive marketing website for Renuka Tailors in Meerut.

## Run locally

```sh
npm install
npm run dev
```

`npm run build` runs TypeScript checks, creates the production site, generates route-specific HTML metadata, and writes the sitemap and robots file. Canonical URLs and sitemap entries use `https://www.renukatailors.in`.

## Website structure

- `src/App.tsx` — navigation, homepage sections and site footer.
- `src/styles.css` — shared design system and responsive layouts.
- `src/data/business.ts` — business details, phone numbers, location and map links.
- `src/BookingPage.tsx` — appointment request prepared for WhatsApp; not submitted automatically.
- `src/components/FeedbackForm.tsx` — private feedback prepared for WhatsApp; the site does not store form details.
- `src/ServicePages.tsx` — service pages and visual-reference lookbook.
- `src/StorePages.tsx` — About, contact and location pages.
- `public/images` — locally hosted licensed photographs and `IMAGE_CREDITS.md`.

The workspace has no product inventory, customer review feed, or appointment backend. The lookbook images are labeled visual references and do not represent shop stock or completed customer work. The website does not publish prices or reviews.

## Before deployment

Confirm the displayed phone numbers and WhatsApp availability. Replace the visual-reference photos with approved Renuka Tailors photos when available. Review the privacy and terms text before publishing.

## Vercel routing and 404 responses

`npm run build` writes a route-specific HTML head under `dist/__seo/` for each sitemap page. `vercel.json` rewrites each supported URL to its matching file, preserving the React app while returning the correct title, description, canonical, and social metadata in the initial response. `/gallery` permanently redirects to `/collections`. Unknown paths fall through to `public/404.html`, which Vercel serves with HTTP 404 and `noindex, nofollow`; the React wildcard route keeps the branded fallback for client-side navigation. When adding, removing, or renaming a public route, update `src/data/seoPages.json` and its exact rewrite in `vercel.json`.
