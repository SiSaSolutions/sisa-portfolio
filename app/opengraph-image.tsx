import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const alt = `${site.name} — ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Placeholder Open Graph image, generated at build time from brand tokens.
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
          backgroundColor: "#0b0b0d",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700, color: "#f4f1ea" }}>
            {site.name}
          </div>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700, color: "#d8a24e" }}>
            .
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div
            style={{
              display: "flex",
              fontSize: 68,
              lineHeight: 1.05,
              color: "#f4f1ea",
              maxWidth: "900px",
              letterSpacing: "-0.02em",
            }}
          >
            Websites and web apps for real businesses.
          </div>
          <div style={{ display: "flex", fontSize: 30, color: "#a5a29b" }}>
            {site.tagline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 24,
            color: "#706d67",
          }}
        >
          <div style={{ display: "flex", width: 12, height: 12, borderRadius: 6, backgroundColor: "#d8a24e" }} />
          <div style={{ display: "flex" }}>Senior software engineer · Independent web developer</div>
        </div>
      </div>
    ),
    size,
  );
}
