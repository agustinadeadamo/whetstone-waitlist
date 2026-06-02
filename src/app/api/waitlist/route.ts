import { NextResponse } from "next/server";

/**
 * Server-only waitlist endpoint.
 *
 * Golden rule: AIRTABLE_TOKEN and AIRTABLE_BASE_ID never reach the client.
 * The browser POSTs here; this route talks to Airtable with the token kept
 * server-side. None of these env vars use the NEXT_PUBLIC_ prefix, so they
 * are never inlined into the client bundle.
 */

// Mirror of the qualification options offered in the form. Kept in sync so we
// reject anything the UI couldn't have produced.
const QUALIFICATION_OPTIONS = [
  "I don't know if my answers are actually good",
  "I freeze up even when I know the material",
  "I don't have anyone to practice with",
  "I don't know what they'll ask",
] as const;

// Pragmatic email shape check — the real validation is the confirmation email
// we'd send later. Just enough to reject obvious junk before hitting Airtable.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// ---------------------------------------------------------------------------
// In-memory rate limiting (proportional — no Redis for a waitlist).
//
// Sliding window per client IP. Note: on serverless (Vercel) memory is
// per-instance and ephemeral, so this is best-effort, not a global limit —
// which is fine for a waitlist. It blunts bursty abuse without extra infra.
// ---------------------------------------------------------------------------
const WINDOW_MS = 60_000;
const MAX_PER_WINDOW = 5;

const hits = new Map<string, number[]>();
let lastSweep = 0;

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    // Vercel sets x-forwarded-for; the client IP is the first entry.
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

/** Drop IPs with no fresh timestamps so the Map can't grow unbounded. */
function sweep(now: number): void {
  if (now - lastSweep < WINDOW_MS) return;
  lastSweep = now;
  for (const [ip, timestamps] of hits) {
    const fresh = timestamps.filter((t) => now - t < WINDOW_MS);
    if (fresh.length === 0) {
      hits.delete(ip);
    } else {
      hits.set(ip, fresh);
    }
  }
}

/** Returns true if this request is allowed; records it when it is. */
function rateLimitAllows(ip: string, now: number): boolean {
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_WINDOW) {
    hits.set(ip, recent);
    return false;
  }
  recent.push(now);
  hits.set(ip, recent);
  return true;
}

export async function POST(request: Request) {
  const now = Date.now();
  sweep(now);

  const ip = getClientIp(request);
  if (!rateLimitAllows(ip, now)) {
    return NextResponse.json(
      { error: "Too many requests, please wait a minute and try again." },
      { status: 429, headers: { "Retry-After": String(WINDOW_MS / 1000) } },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const { email, qualification, website } = (body ?? {}) as {
    email?: unknown;
    qualification?: unknown;
    website?: unknown;
  };

  // Honeypot: a hidden field no human fills. If it has any value, a bot did —
  // respond as if it succeeded (so it doesn't retry) but never write anything.
  if (typeof website === "string" && website.trim() !== "") {
    console.warn(`Waitlist: honeypot tripped from ${ip} — dropped silently.`);
    return NextResponse.json({ ok: true }, { status: 200 });
  }

  if (typeof email !== "string" || !EMAIL_RE.test(email.trim())) {
    return NextResponse.json(
      { error: "Please enter a valid email address." },
      { status: 400 },
    );
  }

  if (
    typeof qualification !== "string" ||
    !QUALIFICATION_OPTIONS.includes(
      qualification as (typeof QUALIFICATION_OPTIONS)[number],
    )
  ) {
    return NextResponse.json(
      { error: "Please choose what's hardest about prepping." },
      { status: 400 },
    );
  }

  const token = process.env.AIRTABLE_TOKEN;
  const baseId = process.env.AIRTABLE_BASE_ID;
  const tableName = process.env.AIRTABLE_TABLE_NAME ?? "Waitlist";

  if (!token || !baseId) {
    // Misconfiguration — don't leak which var is missing to the client.
    console.error("Waitlist: missing AIRTABLE_TOKEN or AIRTABLE_BASE_ID.");
    return NextResponse.json(
      { error: "Something went wrong on our end. Please try again later." },
      { status: 500 },
    );
  }

  const endpoint = `https://api.airtable.com/v0/${baseId}/${encodeURIComponent(
    tableName,
  )}`;

  try {
    const airtableResponse = await fetch(endpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        records: [
          {
            fields: {
              email: email.trim(),
              qualification,
              source: "landing",
              created_at: new Date().toISOString(),
            },
          },
        ],
      }),
    });

    if (!airtableResponse.ok) {
      const detail = await airtableResponse.text();
      console.error(
        `Waitlist: Airtable responded ${airtableResponse.status} — ${detail}`,
      );
      return NextResponse.json(
        { error: "Something went wrong on our end. Please try again later." },
        { status: 502 },
      );
    }
  } catch (error) {
    console.error("Waitlist: failed to reach Airtable.", error);
    return NextResponse.json(
      { error: "Something went wrong on our end. Please try again later." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
