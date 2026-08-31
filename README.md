# DevCarters

Marketing site for DevCarters — built with Next.js 16 (App Router), React 19,
TypeScript, and Tailwind CSS v4.

## Stack

- **Framework:** Next.js (App Router, Turbopack)
- **Styling:** Tailwind CSS v4, custom design tokens in `src/app/globals.css`
- **Motion:** Framer Motion (`src/components/ui/reveal.tsx`)
- **Forms:** react-hook-form + Zod validation
- **Email:** Resend (contact form API route)
- **Icons:** lucide-react

## Getting started

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Project structure

```
src/
  app/                  routes (App Router) — one folder per page
    api/contact/        contact form submission handler
  components/
    layout/              navbar, footer
    sections/            page sections (hero, services, work, faq, etc.)
    ui/                  reusable primitives (button, logo, cards, reveal)
    forms/               contact form
  lib/
    data.ts              all site copy — services, work items, FAQs, nav
    validations.ts        Zod schemas
    utils.ts              cn() class helper
```

Site copy and content lives in `src/lib/data.ts` — edit that file to change
services, FAQs, work items, or nav links without touching components.

## Contact form email

The `/api/contact` route works out of the box: without any configuration it
logs submissions to the server console. To actually send email, copy
`.env.example` to `.env.local` and set:

```
RESEND_API_KEY=       # from https://resend.com
CONTACT_EMAIL=        # where submissions should be sent
CONTACT_FROM_EMAIL=   # a verified sending address in Resend
```

## Deploying

The project is a standard Next.js app — deploys as-is to Vercel, or anywhere
that supports Node.js. Set the environment variables above in your host's
dashboard for the contact form to send email in production.

Before going live, update `siteConfig.url` in `src/lib/data.ts` to the real
production domain (used for metadata, sitemap, and robots.txt).
