import { ImageResponse } from "next/og";

// iOS home-screen icon (PNG; iOS ignores SVG icons) — needed there before Web Push can be enabled.
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(<div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#5d4bb7", color: "#ffffff", fontSize: 92, fontWeight: 700, borderRadius: 36 }}>F</div>, size);
}
