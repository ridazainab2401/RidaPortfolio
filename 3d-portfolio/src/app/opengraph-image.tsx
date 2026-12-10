import { ImageResponse } from "next/og";
import { config } from "@/data/config";

export const alt = "Rida Zainab — Full-Stack & AI Developer";
export const size = { width: 800, height: 600 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", width: "100%", height: "100%", padding: 64, background: "#0f172a", color: "#f8fafc" }}>
      <div style={{ fontSize: 64, fontWeight: 700 }}>{config.author}</div>
      <div style={{ fontSize: 30, marginTop: 24, color: "#38bdf8" }}>{config.tagline}</div>
      <div style={{ fontSize: 22, marginTop: 48 }}>Full-stack applications · AI · Automation</div>
      <div style={{ fontSize: 20, marginTop: 16, color: "#94a3b8" }}>NUST · Islamabad, Pakistan</div>
    </div>,
    size,
  );
}
