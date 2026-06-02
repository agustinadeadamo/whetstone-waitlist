import { ImageResponse } from "next/og";

// On-brand social preview, generated at request time. Uses ImageResponse's
// built-in font (no Plus Jakarta embed — proportional for a preview image).
export const alt = "Whetstone — AI-graded interview prep";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "linear-gradient(135deg, #FFE9D6 0%, #ECE6FF 40%, #DEEBF4 80%, #FBE1EA 100%)",
        }}
      >
        {/* Brand row */}
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              width: "96px",
              height: "96px",
              borderRadius: "28px",
              background: "linear-gradient(135deg, #6B5BD6 0%, #5544B8 100%)",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 10px 30px rgba(107,91,214,0.35)",
            }}
          >
            <svg width="54" height="54" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 15.5 12 3l8 12.5-8 5.5-8-5.5Z"
                fill="#ffffff"
                opacity="0.92"
              />
              <path d="M12 3 4 15.5 12 21V3Z" fill="#ffffff" opacity="0.55" />
            </svg>
          </div>
          <div
            style={{
              fontSize: "56px",
              fontWeight: 800,
              color: "#1A1A2E",
              letterSpacing: "-0.02em",
            }}
          >
            Whetstone
          </div>
        </div>

        {/* Headline + tagline + CTA */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: "66px",
              fontWeight: 800,
              color: "#1A1A2E",
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              maxWidth: "960px",
            }}
          >
            You know the answer. But would it pass the interview?
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "28px",
              fontSize: "30px",
              color: "#4B4B5C",
              lineHeight: 1.4,
              maxWidth: "840px",
            }}
          >
            Practice your answers out loud and get AI feedback on exactly what
            you missed.
          </div>
          <div
            style={{
              display: "flex",
              marginTop: "40px",
              alignSelf: "flex-start",
              background: "#6B5BD6",
              color: "#ffffff",
              fontSize: "27px",
              fontWeight: 600,
              padding: "16px 32px",
              borderRadius: "999px",
            }}
          >
            Join the waitlist →
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
