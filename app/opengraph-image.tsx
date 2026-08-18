import { ImageResponse } from "next/og";
import { SITE } from "@/constants/site";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = `${SITE.name} - ${SITE.title}`;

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
          padding: 80,
          background: "#050505",
          backgroundImage:
            "radial-gradient(60% 60% at 15% 10%, rgba(96,165,250,0.18), transparent 60%), radial-gradient(50% 60% at 90% 20%, rgba(139,92,246,0.16), transparent 60%)",
          color: "#f5f5f5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 56,
              height: 56,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              borderRadius: 14,
              background: "linear-gradient(135deg, #22d3ee, #60a5fa 45%, #8b5cf6)",
              color: "#050505",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            PS
          </div>
          <span style={{ fontSize: 26, color: "#a1a1aa" }}>{SITE.url.replace("https://", "")}</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <div style={{ fontSize: 40, color: "#a1a1aa" }}>Engineering AI platforms,</div>
          <div style={{ fontSize: 40, color: "#a1a1aa" }}>developer tools & the</div>
          <div style={{ fontSize: 68, fontWeight: 700, letterSpacing: -2 }}>
            systems that ship them.
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 30, fontWeight: 600 }}>{SITE.name}</span>
          <span style={{ fontSize: 24, color: "#a1a1aa" }}>
            Full-Stack / AI Engineer · Katonic AI
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
