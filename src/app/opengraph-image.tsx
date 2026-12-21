import { ImageResponse } from "next/og";
import { SITE_NAME } from "@/constants/seo";

export const alt = "Aura Perfumes";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#0B0B0E",
        border: "2px solid #D4AF37",
        color: "#FFFFFF",
        display: "flex",
        flexDirection: "column",
        height: "100%",
        justifyContent: "center",
        padding: "64px",
        textAlign: "center",
        width: "100%",
      }}
    >
      <div
        style={{
          color: "#D4AF37",
          display: "flex",
          fontSize: 112,
          fontWeight: 700,
          letterSpacing: 16,
        }}
      >
        AURA
      </div>
      <div style={{ display: "flex", fontSize: 42, marginTop: 24 }}>
        {SITE_NAME}
      </div>
      <div
        style={{
          color: "#A0A0A8",
          display: "flex",
          fontSize: 28,
          marginTop: 32,
        }}
      >
        Encuentra tu próxima fragancia
      </div>
    </div>,
    size
  );
}
