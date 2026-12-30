# Finance India — Publisher Store Prototype (front-end only)

Next.js (App Router) + TypeScript prototype for Finance India, *The Quarterly Journal of Finance of Indian Institute of Finance* (ISSN 0970-3772, since 1987).

No backend, database, real login or payment. All sample data is in typed files under `lib/`, and changes (products, cart, demo orders, demo account) are stored in this browser's `localStorage`.

## Run

Requires Node.js 20 or later.

```bash
npm install
npm run dev
```

Open http://localhost:3000. Production check: `npm run build`.

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Latest issue feature, new articles, subscription plans, back volumes, about |
| `/store` | Category & search with type, year, volume, price filters and sorting |
| `/product/[id]` | Cover, authors, sample price label, format choice, add to cart, contents, related items |
| `/subscriptions` | Individual/Institution and India/Abroad switches, comparison, terms |
| `/cart` | Quantities, removal, address for print items, order summary |
| `/checkout` | Demo success and simulated failure |
| `/login`, `/library` | Demo sign-in, orders, subscription expiry, purchased items |
| `/reader/[id]` | Watermarked sample pages, no download button |
| `/about` | Journal history, issue schedule, For Authors, policies, contact |
| `/admin` | Dashboard figures, product add/edit/delete, draft/publish, cover upload preview, orders, customers |

## Notes for Finance India

- Cover images are CSS placeholders; cover artwork can be previewed and saved in Admin.
- Single issue (₹1,500) and article (₹300) prices are **sample prices** pending confirmation.
- Confirmed annual rates: India — Institution ₹6,000, Individual ₹5,000; Abroad — Institution US$/EUR 600, Individual US$/EUR 500.
- Confirmed India back-volume sets: 1987–2012 ₹1,800; 2013–2018 ₹2,400; 2019–2020 ₹3,000; 2021–2023 ₹4,000; 2024–2025 ₹5,000; 2026–2027 ₹6,000.
- Contact: 45A, Knowledge Park III, Greater Noida · subscribe@financeindia.org
