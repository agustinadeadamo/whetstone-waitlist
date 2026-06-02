"use client";

import { useState } from "react";

// Full-text values — must match the options validated server-side in
// src/app/api/waitlist/route.ts. The API contract is unchanged: we POST
// { email, qualification } and the route adds source/created_at.
const QUALIFICATION_OPTIONS = [
  "I don't know if my answers are actually good",
  "I freeze up even when I know the material",
  "I don't have anyone to practice with",
  "I don't know what they'll ask",
] as const;

type Status = "idle" | "submitting" | "success" | "error";

export function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [qualification, setQualification] = useState("");
  // Honeypot: hidden from humans, but bots tend to fill every field. If this
  // ever has a value, the server drops the submission silently.
  const [website, setWebsite] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/waitlist", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, qualification, website }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          error?: string;
        } | null;
        setErrorMessage(
          data?.error ?? "Something went wrong. Please try again.",
        );
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMessage(
        "Couldn't reach the server. Check your connection and try again.",
      );
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="form-card">
        <div className="form-success">
          <div className="badge-ok">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none">
              <path
                d="m5 12 5 5L20 6"
                stroke="#6E9A5E"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <h3>You&apos;re on the list.</h3>
          <p>
            Thanks — you&apos;ll be among the first in. I read every answer to
            that question, so thank you for that too.
          </p>
        </div>
      </div>
    );
  }

  const isSubmitting = status === "submitting";

  return (
    <div className="form-card">
      <form className="form-body" onSubmit={handleSubmit} noValidate>
        {/* Honeypot — visually and programmatically hidden. Real users never
            see, focus, or fill it; bots that fill every field get dropped. */}
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: "-9999px",
            width: "1px",
            height: "1px",
            overflow: "hidden",
            opacity: 0,
          }}
        >
          <label htmlFor="website">Website</label>
          <input
            type="text"
            id="website"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="email">Email</label>
          <input
            className="input"
            type="email"
            id="email"
            name="email"
            placeholder="you@domain.com"
            required
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            disabled={isSubmitting}
          />
        </div>

        <div className="field">
          <fieldset disabled={isSubmitting}>
            <legend>
              What&apos;s hardest about prepping for technical interviews?
            </legend>
            <div className="choices">
              {QUALIFICATION_OPTIONS.map((option) => (
                <label key={option} className="choice">
                  <input
                    type="radio"
                    name="qualification"
                    value={option}
                    checked={qualification === option}
                    onChange={(event) => setQualification(event.target.value)}
                    required
                  />
                  {option}
                </label>
              ))}
            </div>
          </fieldset>
        </div>

        {status === "error" && (
          <p className="form-error" role="alert">
            {errorMessage}
          </p>
        )}

        <button
          type="submit"
          className="btn btn--primary btn--block btn--lg"
          disabled={isSubmitting}
        >
          {isSubmitting ? "Joining…" : "Join the waitlist"}
          {!isSubmitting && <span className="arr">→</span>}
        </button>

        <p className="form-note">
          No spam. One email when it&apos;s ready, plus the occasional build
          update.
        </p>
      </form>
    </div>
  );
}
