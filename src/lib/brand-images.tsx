import { ImageResponse } from "next/og";
import { site } from "@/config/site";

const ACCENT = "#0b6b5c";
const BG = "#f7f6f2";
const INK = "#1a1a17";

function Mark({ size, color }: { size: number; color: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M26 16a10 10 0 1 1-2.93-7.07" stroke={color} strokeWidth="3.2" strokeLinecap="round" />
      <path d="M23.6 3.4v5.9h-5.9" stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="16" cy="16" r="3.2" fill={color} />
    </svg>
  );
}

/** Square app icon: white mark on the accent colour. Rendered to PNG at build time. */
export function iconImage(size: number, rounded = true) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: ACCENT,
          borderRadius: rounded ? size * 0.22 : 0,
        }}
      >
        <Mark size={Math.round(size * 0.68)} color="#ffffff" />
      </div>
    ),
    { width: size, height: size },
  );
}

/** 1200x630 Open Graph image. Rendered to PNG at build time. */
export function ogImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: BG,
          color: INK,
          padding: "72px 80px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <Mark size={72} color={ACCENT} />
          <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: -1 }}>{site.company}</div>
        </div>
        <div style={{ display: "flex", fontSize: 60, fontWeight: 700, lineHeight: 1.12, letterSpacing: -1.5, maxWidth: 1000 }}>
          {site.headline}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: "#57564f" }}>
          <div style={{ width: 14, height: 14, borderRadius: 7, background: "#f2a316" }} />
          First product: Sky Bridge, fast and private remote desktop
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
