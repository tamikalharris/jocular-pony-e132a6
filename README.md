# Tamika Harris — Life Insurance Website

A professional, multi-page life insurance website for Tamika Harris, Licensed Life Insurance Broker, RN, and Navy Veteran based in Texas.

## What This Site Does

People searching Google for life insurance in Texas can find this site, browse coverage options, and submit a request — all without needing to call anyone. Tamika receives the information and handles the application process on the back end.

## Key Technologies

- **TanStack Start** — React-based full-stack framework with file-based routing
- **Tailwind CSS 4** — Utility-first styling
- **Netlify Functions** — Serverless backend (illustration request handler)
- **Jotform** — Embedded on the Apply page to collect life insurance applications

## Pages

| Route | Purpose |
|---|---|
| `/` | Home — coverage overview, who Tamika helps, SEO content |
| `/nurses` | Life Insurance for Nurses in Texas (Tamika's niche) |
| `/parents` | Life Insurance for Parents & Families |
| `/child-life` | Child Life Insurance |
| `/final-expense` | Final Expense / Burial Insurance |
| `/iul-annuities` | IUL & Annuities with illustration request form |
| `/apply` | Embedded Jotform application |

## Running Locally

```bash
npm install
npm run dev
```

The app runs on `http://localhost:3000`.

For Netlify features (Functions, etc.), use the Netlify CLI:

```bash
netlify dev --port 8889
```
