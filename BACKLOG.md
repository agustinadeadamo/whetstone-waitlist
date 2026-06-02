# Backlog

Deliberately deferred work. Nothing here blocks the launch — the landing captures
emails, validates input, and protects the form. These are improvements, recorded so
they are not lost and so the reasoning for deferring them is explicit.

## Design / polish

- **Tighten spacing in the "The science" section.** The big stat numbers (80% / 34%)
  could sit closer to their bars, and the explanatory paragraph could have more
  separation from the divider above it. Cosmetic; a visitor doesn't notice it the way
  the author does after many passes. Adjust in CSS post-launch.

- **Reveal-on-scroll animations.** The design includes section reveal animations that
  were omitted at integration time. The CSS is fail-open (all content shows without
  the JS), so nothing is missing functionally. Add later as a small client-side hook
  if desired. Deferred to keep `page.tsx` a clean server component and to prioritise
  shipping over motion polish.

## Form / security

- **CAPTCHA — evaluated and declined for now.** Considered hCaptcha/reCAPTCHA but
  decided against it: it adds user friction on a waitlist (where the goal is to
  maximise conversion) and the current rate-limit + honeypot already handle the real
  threat (bot spam). Revisit only if spam actually becomes a problem.

- **Rate limiting is in-memory (best-effort).** On Vercel, serverless memory is
  per-instance and ephemeral, so the limit isn't global. This is proportional for a
  waitlist. If this form ever needed a hard global limit, the upgrade path is Upstash
  Redis (the same store the main app uses for its AI endpoint, where per-request cost
  makes a firm limit worth the dependency).

- **Email deduplication.** A repeated email currently creates a second row. This is a
  data-quality nicety, not a security issue. Add an Airtable lookup or a unique
  constraint if duplicate signups become noisy.

## Infrastructure

- **Custom domain.** Currently on the default `*.vercel.app` subdomain. When a custom
  domain is purchased and connected in Vercel, update `metadataBase` in
  `src/app/layout.tsx` so Open Graph / Twitter image URLs resolve absolutely on the
  real domain.

## Measurement (once there is traffic)

- **A/B test the headline.** Hypothesis: the outcome-oriented headline ("would it
  actually pass the interview?") converts better than a feature-oriented one. The
  setup is designed; running it requires enough traffic to reach significance, so it
  waits until the list has meaningful volume. Documented in the case study so the
  intent is on record without faking results.
