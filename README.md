# Bishwajit Karmakar — Portfolio

Personal portfolio built with Next.js (App Router), TypeScript and Tailwind CSS v4.
Static project pages plus a working contact form that emails messages to the inbox.

## Run locally

```bash
npm install
cp .env.example .env.local   # then fill in the SMTP values
npm run dev                  # http://localhost:3000
npm test                     # contact-form API tests (no real email is sent)
```

## Editing content

Everything you'll want to change lives in `src/data/`:

| File | What it controls |
|---|---|
| `src/data/site.ts` | Name, headline, intro, email, social links, skills, optional résumé link |
| `src/data/projects.ts` | Every project and its case-study page. Add links via `links: { github, live, demo, docs }` |
| `src/data/research.ts` | Research works. Leave empty for the "coming soon" state; add entries to list them |

Project pages are generated from `projects.ts` at build time (`/projects/<slug>`); the sitemap updates automatically.

**Résumé:** put a PDF at `public/resume.pdf` and set `resume: "/resume.pdf"` in `site.ts`.

## Contact form

`POST /api/contact` validates the message, rejects bots with a hidden honeypot field, rate-limits to
5 messages per IP per 10 minutes, and sends the email through SMTP (nodemailer) with **Reply-To set
to the visitor**, so replying in Gmail answers them directly.

With Gmail: enable 2-Step Verification, create an App Password at
https://myaccount.google.com/apppasswords, and set `SMTP_USER` / `SMTP_PASS` in `.env.local`
(locally) or in your host's environment variables (production). Until SMTP is configured, the form
shows a friendly message pointing visitors to the email address.

## Deploy

Vercel is the simplest option: import the folder, add the environment variables from
`.env.example`, deploy. Any Node host that runs `npm run build && npm start` also works.
