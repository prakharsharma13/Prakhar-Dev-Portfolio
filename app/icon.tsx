import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: 8,
          background: "linear-gradient(135deg, #22d3ee, #60a5fa 45%, #8b5cf6)",
          color: "#050505",
          fontSize: 18,
          fontWeight: 700,
        }}
      >
        PS
      </div>
    ),
    { ...size }
  );
}
