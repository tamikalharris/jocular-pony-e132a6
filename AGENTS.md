# AGENTS.md — Architecture Reference

## Project Overview

A marketing/landing page website for Tamika Harris, a licensed life insurance broker, RN, and Navy Veteran based in Texas. Visitors can browse coverage types, learn about niche specialties, and submit a life insurance application or illustration request — all without a phone call.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | TanStack Start (React 19) |
| Routing | TanStack Router (file-based) |
| Build | Vite 7 |
| Styling | Tailwind CSS 4 |
| Backend | Netlify Functions (TypeScript) |
| Forms | Jotform embed (Apply page) + custom React form (IUL) |
| Deployment | Netlify |

## Directory Structure

```
src/
  routes/
    __root.tsx          — Root layout: Nav (sticky header), Footer, global head tags
    index.tsx           — Home page: hero, coverage cards, niche grid, how-it-works
    nurses.tsx          — Life Insurance for Nurses in Texas
    parents.tsx         — Life Insurance for Parents & Families
    child-life.tsx      — Child Life Insurance
    final-expense.tsx   — Final Expense / Burial Insurance
    iul-annuities.tsx   — IUL & Annuities + React illustration request form
    apply.tsx           — Embedded Jotform (form ID: 261586628167166)
  styles.css            — Tailwind imports, Inter font

netlify/
  functions/
    illustration-request.ts  — POST /api/illustration-request — receives IUL/annuity requests
```

## Routing

File-based routing via TanStack Router. The `routeTree.gen` file is auto-generated at build time — never edit it manually. Each route file exports `Route = createFileRoute('/path')({...})`.

## Jotform Integration

The Apply page embeds Jotform `261586628167166` via an `<iframe>`. Jotform handles submission, validation, and data storage for life insurance applications. No local database involved.

## IUL Illustration Request

`/iul-annuities` contains a custom React form. On submit it POSTs to `/api/illustration-request` (Netlify function). The function currently logs the data. To add email delivery, add a `SENDGRID_API_KEY` or `POSTMARK_TOKEN` environment variable and update `illustration-request.ts` accordingly.

## SEO

Each page has unique `<title>` and `<meta name="description">` set via TanStack Router's `head()` API in the route file. Key pages also include inline keyword-rich prose sections targeting phrases like:
- "life insurance for nurses Texas"
- "affordable life insurance Texas"
- "child life insurance Texas"
- "final expense insurance Texas"
- "IUL Texas"

## Styling Conventions

- Tailwind CSS 4 utility classes only — no component library
- Color-coded page themes: teal (nurses), purple (parents), green (child), rose (final expense), indigo (IUL), blue (home/apply)
- Navigation auto-marks active routes using TanStack Router's `activeProps`

## Adding New Pages

1. Create `src/routes/your-page.tsx`
2. Export `Route = createFileRoute('/your-page')({ head: () => ({...}), component: YourPage })`
3. Add a `<Link>` in `__root.tsx` navLinks array if needed
4. Route tree regenerates automatically at build time
