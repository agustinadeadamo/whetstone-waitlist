# Case Study — Whetstone Waitlist Landing

A short account of how this landing page was built, and *why* each decision was made.
The point of the document is the reasoning, not the result — the landing itself is a
single page; the thinking behind it is what it's meant to show.

---

## 1. The problem and the hypothesis

Whetstone is an AI-graded interview trainer. Before investing more build time in the
full product, I wanted to validate one thing:

> **Hypothesis:** developers preparing for technical interviews feel a specific pain —
> *"I study and I know the material, but I freeze when I have to produce an answer out
> loud, and I have no way to tell whether what I'd actually say is good enough."* And
> they are looking for something to fix it.

A landing page with a waitlist is the cheapest way to test that: if people give their
email and tell me their hardest prep problem, the pain is real and worth building for.

## 2. Audience: one, not three

I was tempted to address developers in technical interviews, career switchers, *and*
bootcamp students at once. I deliberately chose **one primary audience: developers
prepping for technical interviews.**

The reasoning:

- A page that speaks to three audiences speaks well to none — the copy goes generic,
  and generic doesn't convert.
- It's the audience I understand from the inside, so the copy is authentic rather than
  guessed.
- It's coherent with my own profile (I'm building the solution to a problem I have),
  which strengthens the portfolio narrative.
- The core pain ("I freeze even when I know it") is shared, so career switchers and
  bootcamp students preparing for the same interviews still feel included — I just
  didn't design for the average of all three.

## 3. The single goal

One page, one action: **capture an email plus one qualification answer.** The
qualification question does double duty — it's also the validation instrument.

The question — *"What's hardest about prepping for technical interviews?"* — has four
options mapped to hypotheses about the pain:

- *I don't know if my answers are actually good*
- *I freeze up even when I know the material*
- *I don't have anyone to practice with*
- *I don't know what they'll ask*

If the first two dominate, the hypothesis holds and the product is aimed at the right
pain. That's evidence-based product direction rather than assumption.

## 4. Copy grounded in research, not marketing claims

Two product claims are backed by real cognitive-science research, which is what makes
the copy credible rather than promotional.

- **Why writing your answer beats re-reading it — the testing effect.** Actively
  retrieving an answer from memory builds far stronger long-term memory than passive
  review. In a landmark study (Roediger & Karpicke, 2006), learners who recalled
  material retained ~80% a week later versus ~34% for those who only re-read it. A
  review across hundreds of studies (Dunlosky et al., 2013) rated retrieval practice
  and spaced repetition as the only two "high-utility" techniques, while re-reading
  and highlighting rated "low utility." Whetstone is built on the two high-utility
  ones; most prep tools rely on the low-utility ones. That contrast is the core of
  the "The science" section, with the 80/34 numbers as the visual protagonist.

- **Why visible progress matters — the progress principle.** Visible progress is one
  of the most reliable motivators in learning (Amabile & Kramer): seeing how far
  you've come sustains effort when willpower runs out. This is both a personal truth
  (I'm a visual learner and lose motivation without visible progress) and a
  documented principle — which is exactly how the founder section frames it.

Grounding the claims in sources is a product decision: it differentiates Whetstone
from flashcard tools that only test recognition, and it signals rigor.

## 5. Design process

The visual design was iterated in a design tool and then handed off to code,
preserving the working form logic. Several rounds of critical review drove it:

- **Hero hierarchy.** The first hero had too many elements competing at full
  intensity — a giant headline *and* an equally loud product mockup. Reducing the
  headline size and calming the mockup (fewer floating badges, fewer items) made the
  headline the clear protagonist and the mockup its support.
- **Headline legibility.** An accent colour on the headline's punchline had poor
  contrast on the near-white background — the three most important words were the
  least readable. Fixed by using a high-contrast colour.
- **Card richness.** Flat white step cards were replaced with the design system's
  soft gradient cards, which read as warmer and more finished.
- **Vertical rhythm.** Section paddings stack where two sections meet, doubling the
  gap; this was tightened, and made roughly half as large on mobile as on desktop, so
  the page feels connected on a phone.

The tooling split itself was a deliberate choice: a design tool for fast visual
iteration, a coding tool for the logic, bridged by a handoff — the right tool for each
part of the problem, rather than doing everything in code.

## 6. Architecture decisions

- **Separate repository, not a monorepo.** The landing and the application share no
  code and evolve on different schedules. A monorepo (with its extra tooling) would
  be complexity without benefit. Two repos is simpler and more honest about what they
  are. If they ever genuinely share a component system, that's the moment to
  reconsider — not before.
- **Next.js, justified by one requirement.** A plain static page would have been
  enough *except* that the form needs a server-side endpoint to keep the Airtable
  token off the client. That single requirement justifies the framework; the rest of
  the page is static.

## 7. Security — proportional to the risk

A public form needs protection, but the right amount. The threat here is bot spam,
not theft of sensitive data, so the response is proportional:

- **Already present:** server-side email-format validation and qualification
  value validation against an allow-list.
- **Added before launch:** a honeypot field (hidden from humans and screen readers;
  if a bot fills it, the request is silently accepted but not written) and in-memory
  per-IP rate limiting (rejects bursts with a clear 429).
- **Declined:** CAPTCHA — it adds friction on a conversion-focused waitlist, and the
  measures above already address the real threat.
- **Noted honestly:** the in-memory rate limit is best-effort on serverless (per
  instance, not global). Proportional for a waitlist; the upgrade path (Upstash
  Redis) is reserved for the main app's AI endpoint, where per-request cost makes a
  hard limit worth the dependency.

The token is never exposed to the client — the form talks only to its own API route,
which holds the secret server-side.

## 8. Measurement plan

- **Primary metric:** conversion rate (visitors → emails). SaaS landing pages average
  ~3.8%; waitlists convert more easily than purchases, so the target is higher.
- **Hypothesis-validation metric:** the distribution of qualification answers. If the
  two "answer quality / freezing" options dominate, the hypothesis is validated.
- **Source tracking:** each submission records a `source` field, so traffic channels
  (LinkedIn, Threads, etc.) can be compared.
- **A/B test (designed, deferred):** outcome-oriented vs feature-oriented headline.
  The setup is ready; running it waits for traffic volume sufficient for
  significance. The plan is documented now rather than faking results later.

## 9. What was deferred, and why

See `BACKLOG.md`. The short version: shipping a working, measurable landing beats
pixel-perfection. Spacing refinements, scroll animations, CAPTCHA, deduplication, and
the A/B run were all consciously deferred with reasoning, not abandoned. Knowing what
*not* to do yet is part of the work.
