import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "G1ASS Store — Luxury Cross-Border AI Commerce";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          background: "linear-gradient(135deg, #09090b 0%, #18181b 50%, #09090b 100%)",
          fontFamily: "system-ui, sans-serif",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Decorative glow */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            left: "50%",
            transform: "translateX(-50%)",
            width: "600px",
            height: "400px",
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(200,169,126,0.15) 0%, transparent 70%)",
          }}
        />

        {/* Gold accent line */}
        <div
          style={{
            display: "flex",
            width: "80px",
            height: "3px",
            background: "linear-gradient(90deg, transparent, #c8a97e, transparent)",
            marginBottom: "24px",
            borderRadius: "2px",
          }}
        />

        {/* Brand name */}
        <div
          style={{
            display: "flex",
            fontSize: "80px",
            fontWeight: 800,
            letterSpacing: "-3px",
            color: "#fafafa",
            marginBottom: "8px",
          }}
        >
          G1ASS
        </div>

        {/* Tagline */}
        <div
          style={{
            display: "flex",
            fontSize: "20px",
            fontWeight: 500,
            letterSpacing: "6px",
            textTransform: "uppercase" as const,
            color: "#c8a97e",
            marginBottom: "32px",
          }}
        >
          STORE
        </div>

        {/* Description */}
        <div
          style={{
            display: "flex",
            fontSize: "22px",
            fontWeight: 400,
            color: "#a1a1aa",
            maxWidth: "600px",
            textAlign: "center" as const,
            lineHeight: 1.5,
          }}
        >
          Luxury Cross-Border AI-Driven E-Commerce
        </div>

        {/* Bottom accent */}
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            fontSize: "13px",
            fontWeight: 600,
            letterSpacing: "3px",
            textTransform: "uppercase" as const,
            color: "#52525b",
          }}
        >
          Where Obsidian Meets Glass
        </div>

        {/* Corner accents */}
        <div
          style={{
            position: "absolute",
            top: "30px",
            left: "30px",
            width: "40px",
            height: "40px",
            borderTop: "2px solid rgba(200,169,126,0.3)",
            borderLeft: "2px solid rgba(200,169,126,0.3)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "30px",
            right: "30px",
            width: "40px",
            height: "40px",
            borderBottom: "2px solid rgba(200,169,126,0.3)",
            borderRight: "2px solid rgba(200,169,126,0.3)",
          }}
        />
      </div>
    ),
    {
      ...size,
    }
  );
}
