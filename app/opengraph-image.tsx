import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";

export const alt = `${profile.name} — ${profile.headline}`;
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
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080809",
          padding: "72px 84px",
          borderTop: "10px solid #DC0000",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "16px",
            fontSize: 22,
            fontWeight: 700,
            color: "#EF1A2D",
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          {profile.headline}
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 108,
              fontWeight: 800,
              color: "#FFFFFF",
              letterSpacing: "0.02em",
              textTransform: "uppercase",
              lineHeight: 0.94,
            }}
          >
            {profile.name}
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 30,
              fontWeight: 500,
              color: "#A8A8B0",
              marginTop: 28,
              letterSpacing: "0.08em",
              textTransform: "uppercase",
            }}
          >
            {`${profile.location} · Business · Technology · Diplomacy`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: 20,
            color: "#787882",
            letterSpacing: "0.14em",
            textTransform: "uppercase",
          }}
        >
          <span>{profile.email}</span>
          <span>4 MUNs · 94% Grade X · 4 Certifications</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
