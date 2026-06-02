# Whetstone — Waitlist Landing

The marketing landing page and waitlist capture for **Whetstone**, an AI-graded
interview trainer. Visitors leave their email and answer one qualifying question;
submissions are stored in Airtable via a server-side API route.

This is a standalone project, separate from the Whetstone application itself — the
two share no code and have different lifecycles (see the case study for the
reasoning behind keeping them as separate repositories rather than a monorepo).

## Stack

- **Next.js** (App Router) + **TypeScript**
- **Tailwind CSS** for utility styling, on top of a CSS-variable design system (the "Stdy" token set: lavender/peach/sage/sky palette, Plus Jakarta Sans, soft shadows and gradients)
- **Airtable** as the waitlist datastore, reached through a server-side route
- Deployed on **Vercel**

Next.js was chosen over a plain static page specifically because the form needs a
server-side endpoint to hold the Airtable token (it must never reach the client).
That single requirement justifies the framework; the rest of the page is otherwise
static.

## Running locally

```bash
npm install
cp .env.example .env.local   # then fill in the values (see below)
npm run dev                  # http://localhost:3000
```

Other scripts:

```bash
npm run build       # production build
npm run typecheck   # tsc --noEmit
npm run lint        # eslint
```

## Environment variables

Copy `.env.example` to `.env.local` and fill in:

| Variable | What it is |
| --- | --- |
| `AIRTABLE_TOKEN` | Airtable Personal Access Token with `data.records:write` scope on the base. **Server-side only — never prefixed with `NEXT_PUBLIC_`.** |
| `AIRTABLE_BASE_ID` | The base ID (starts with `app...`). |
| `AIRTABLE_TABLE_NAME` | The table name inside the base (e.g. `Waitlist`). |

The Airtable table has four columns: `email`, `qualification`, `source`, `created_at`.

> **Secret hygiene:** `.env.local` is gitignored. Do not edit it while an automated
> coding session is attached to the repo — file-tracking can pull secrets into
> context. Fill it in with the session closed.

## How the form works

1. The client form (`src/components/waitlist-form.tsx`) collects the email and the
   qualification answer and `POST`s them to `/api/waitlist`.
2. The route (`src/app/api/waitlist/route.ts`) runs server-side: it rate-limits by
   IP, checks a honeypot field, validates the email format and the qualification
   value against an allow-list, then creates a record in Airtable using the token
   that never leaves the server.
3. Success and error states (including rate-limit messages) are surfaced back to the
   user.

## Deploying

The project deploys to Vercel as a standard Next.js app. Set the three Airtable
environment variables in the Vercel project settings. After a custom domain is
connected, update `metadataBase` in `src/app/layout.tsx` so the Open Graph image and
social previews resolve to absolute URLs on the real domain.

## Project docs

- `CASE_STUDY.md` — the product thinking: hypothesis, audience, design decisions, the science behind the copy, the security reasoning, and the measurement plan.
- `BACKLOG.md` — known follow-ups, deliberately deferred (with the reasoning for why each one is non-blocking).
- `CLAUDE.md` — conventions for working in this repo.
