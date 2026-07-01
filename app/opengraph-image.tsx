import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Open Graph image, generated at build time from the "Ink & Cobalt" brand tokens.
// Replace with a bespoke asset later if desired.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f5f2ec",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              display: "flex",
              width: 56,
              height: 56,
              borderRadius: 14,
              backgroundColor: "#3b47c4",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 7.5a3.5 3.5 0 1 1 3.5 3.5" />
              <path d="M15 16.5a3.5 3.5 0 1 1 -3.5 -3.5" />
            </svg>
          </div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700, color: "#1a1a1f" }}>
            {site.name}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 64,
              lineHeight: 1.05,
              color: "#1a1a1f",
              maxWidth: "900px",
              letterSpacing: "-0.02em",
            }}
          >
            Websites and web apps for real businesses.
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#57544e" }}>
            {site.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 24,
            color: "#6b675f",
          }}
        >
          <div style={{ display: "flex", width: 12, height: 12, borderRadius: 6, backgroundColor: "#3b47c4" }} />
          <div style={{ display: "flex" }}>A warm, modern digital studio built by an engineer</div>
        </div>
      </div>
    ),
    size,
  );
}
