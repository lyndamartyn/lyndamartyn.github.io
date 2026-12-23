import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "Lynda Martyn — Product Project Manager";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0a0a0a",
          color: "#f5f5f2",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: "#a8a8a3" }}>
          LYNDA MARTYN — PRODUCT PROJECT MANAGER
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2 }}>
            Turning complex
          </div>
          <div style={{ fontSize: 92, fontWeight: 600, lineHeight: 1.02, letterSpacing: -2 }}>
            operations into flow.
          </div>
        </div>
        <div style={{ display: "flex", fontSize: 28, color: "#a8a8a3" }}>
          Automation & AI · Legal operations · Agile delivery · SaaS
        </div>
      </div>
    ),
    size,
  );
}
