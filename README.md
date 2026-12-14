# Moses Oparah, portfolio

Personal site and engineering portfolio: case studies, capabilities, support method, AI work, experience, contact form and a generated PDF resume.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Zod · Resend (REST) · Vitest · Playwright + axe. There is no database: the site is static apart from the contact Server Action.

## Run it

```bash
npm install
npm run dev            # http://localhost:3200
```

Without Resend credentials, the contact form logs messages to the terminal in development.

## Edit the content

All personal facts live in `src/content/`. Pages render only what's there, and empty optional fields are hidden (no placeholder text, no broken links).

| File              | What it holds                                                                                         |
| ----------------- | ----------------------------------------------------------------------------------------------------- |
| `site.ts`         | Name, headline, intro, email, GitHub, **LinkedIn**, **location / timezone**, availability             |
| `projects.ts`     | Case studies: problem, contribution, decisions, architecture, challenges, screenshots                 |
| `capabilities.ts` | Capabilities with honest levels (`demonstrated` / `working` / `developing`) and evidence links        |
| `experience.ts`   | **Employment, certifications, education** (empty until you add verified entries) and independent work |
| `support.ts`      | Troubleshooting method, worked RCA, playbooks, escalation, communication example                      |

`tests/unit/content.test.ts` fails the build if a capability claims `demonstrated` without evidence, an evidence link points at a missing project, a screenshot is missing, or an internal link doesn't resolve.

### Regenerate the resume PDF

The PDF at `public/moses-oparah-resume.pdf` is rendered from `/resume`, so it always matches the site. Rebuild it after changing content:

```bash
npm run build
npm run resume:pdf     # CHROME_PATH=/usr/bin/google-chrome npm run resume:pdf to use system Chrome
```

## Environment variables

See `.env.example`.

| Variable               | Required    | Purpose                                                                                                                 |
| ---------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URLs, sitemap, OG tags. Falls back to Vercel's production URL.                                                |
| `RESEND_API_KEY`       | Production  | Sends contact form email                                                                                                |
| `CONTACT_TO_EMAIL`     | Production  | Inbox that receives messages                                                                                            |
| `CONTACT_FROM_EMAIL`   | Optional    | Sender on a Resend-verified domain. Defaults to Resend's test sender, which only delivers to your Resend account email. |
| `CONTACT_DRY_RUN`      | Optional    | `true` validates but sends nothing (e2e, preview deployments)                                                           |

## Contact form security

- Zod validation on both client (instant feedback) and server (authoritative)
- Honeypot field, plus a minimum fill time checked on the server
- Rate limits: 5 messages per IP per 10 minutes and 40 per hour globally. These are held in memory, so on serverless they apply per instance. Swap `src/lib/rate-limit.ts` for a shared store (e.g. Upstash) if you need strict global limits.
- Plain-text email only (no HTML built from user input). Header values are sanitised. Provider errors are logged server-side and never shown to the visitor.

## Quality checks

```bash
npm run check          # typecheck, lint, format check, unit tests, production build
npm run test:e2e       # Playwright on desktop + mobile, including axe WCAG 2.2 AA on every page
                       # (CHROME_PATH=/usr/bin/google-chrome npm run test:e2e, or `npx playwright install chromium`)
```

## Deploy to Vercel

1. Push the repository to GitHub and import it in Vercel (framework preset: Next.js).
2. Add the environment variables above (Production), and `CONTACT_DRY_RUN=true` for Preview if you don't want preview emails.
3. In Resend, verify your domain and set `CONTACT_FROM_EMAIL` to an address on it.
4. Set `NEXT_PUBLIC_SITE_URL` to your final domain, run `npm run resume:pdf` locally so the PDF footer shows the domain, and commit the PDF.
