import { ImageResponse } from "next/og";

export const alt = "Suvvada — Ashok Kumar Suvvada, Full-Stack Engineer";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#FAF9F6",
          padding: "72px 84px",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 12,
              background: "#141413",
              color: "#FAF9F6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
              fontWeight: 700,
            }}
          >
            S
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: 24,
                fontWeight: 700,
                color: "#141413",
                letterSpacing: "-0.02em",
              }}
            >
              Suvvada
            </span>
            <span style={{ fontSize: 16, color: "#57534E" }}>
              Ashok Kumar Suvvada
            </span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
          <div
            style={{
              fontSize: 56,
              fontWeight: 600,
              color: "#141413",
              lineHeight: 1.12,
              letterSpacing: "-0.03em",
              maxWidth: 940,
            }}
          >
            Full-stack web applications, built end to end.
          </div>
          <div
            style={{
              fontSize: 25,
              color: "#57534E",
              lineHeight: 1.45,
              maxWidth: 820,
            }}
          >
            React, Next.js, Node.js, PostgreSQL, API integrations, and cloud
            deployment.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #E6E3DC",
            paddingTop: 26,
            fontSize: 20,
            color: "#57534E",
          }}
        >
          <span>Open for freelance projects &amp; collaborations</span>
          <span style={{ color: "#1D4ED8", fontWeight: 600 }}>ashok.dev</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
