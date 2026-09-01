# DevCarters

Marketing site for DevCarters — built with Next.js 16 (App Router), React 19,
TypeScript, and Tailwind CSS v4.

## Stack

- **Framework:** Next.js (App Router, Turbopack)
- **Styling:** Tailwind CSS v4, custom design tokens in `src/app/globals.css`
- **Motion:** Framer Motion (`src/components/ui/reveal.tsx`)
- **Forms:** react-hook-form + Zod validation
- **Messaging:** WhatsApp deep link (primary), Resend email (fallback)
- **Icons:** lucide-react

## Getting started

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Pages

- `/` — homepage
- `/services` — service breakdown
- `/work`, `/work/[slug]` — case studies (`generateStaticParams`)
- `/about` — studio page
- `/partners` — referral program: how it works, commission tiers, and an
  application form
- `/contact` — project inquiry form

## Project structure

```
src/
  app/                    routes (App Router) — one folder per page
    api/contact/          contact form submission handler
    api/partner/          partner application submission handler
  components/
    layout/                navbar, footer
    sections/               page sections (hero, services, work, faq,
                             partner-*, etc.)
    ui/                      reusable primitives (button, logo, cards,
                             reveal, whatsapp-button)
    forms/                   contact-form, partner-form
  lib/
    data.ts                all site copy — services, work items, FAQs,
                             nav, partner tiers/steps/FAQs
    validations.ts          Zod schemas (contact + partner)
    whatsapp.ts             WhatsApp number + deep-link builder
    utils.ts                cn() class helper
```

Site copy and content lives in `src/lib/data.ts` — edit that file to change
services, FAQs, work items, nav links, or the partner program's commission
tiers without touching components.

## WhatsApp

Both forms (contact and partner application) submit via a `wa.me` deep link
first, with an "email us instead" button as fallback for visitors without
WhatsApp. The floating WhatsApp button in the corner of every page works the
same way. The number lives in `src/lib/whatsapp.ts` (`WHATSAPP_NUMBER`) —
update it before going live.

## Form email (fallback path)

The `/api/contact` and `/api/partner` routes work out of the box: without any
configuration they log submissions to the server console. To actually send
email, copy `.env.example` to `.env.local` and set:

```
RESEND_API_KEY=       # from https://resend.com
CONTACT_EMAIL=        # where submissions should be sent (both forms)
CONTACT_FROM_EMAIL=   # a verified sending address in Resend
```

`CONTACT_EMAIL` defaults to `siteConfig.formNotifyEmail` in `src/lib/data.ts`
if unset. Both routes carry their own in-memory rate limit (5 submissions per
10 minutes per IP).

## Deploying

The project is a standard Next.js app — deploys as-is to Vercel, or anywhere
that supports Node.js. Set the environment variables above in your host's
dashboard for the forms to send email in production.

Before going live, update `siteConfig.url` in `src/lib/data.ts` to the real
production domain (used for metadata, sitemap, and robots.txt), and confirm
`WHATSAPP_NUMBER` in `src/lib/whatsapp.ts` is correct.
