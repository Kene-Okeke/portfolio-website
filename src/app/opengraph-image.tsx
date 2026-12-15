import { ImageResponse } from "next/og";

export const alt = "Kenechukwu Okeke, Full-Stack Engineer. I build software that ships.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#000",
          color: "#f5f5f7",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 30, color: "#a1a1a6", letterSpacing: -0.5 }}>
          Kenechukwu Okeke · Full-Stack Engineer
        </div>
        <div style={{ display: "flex", fontSize: 92, fontWeight: 700, letterSpacing: -4, marginTop: 18 }}>
          I build software&nbsp;
          <span
            style={{
              backgroundImage: "linear-gradient(92deg, #2997ff, #7a5af8, #e3398b, #ff7a18)",
              backgroundClip: "text",
              color: "transparent",
            }}
          >
            that ships.
          </span>
        </div>
        <div style={{ fontSize: 28, color: "#a1a1a6", marginTop: 30 }}>
          Founder of Vibe Deploy · Shop Eleven · Vibe Agent
        </div>
      </div>
    ),
    size,
  );
}
