import type { ReactElement } from "react";

interface OgImageCardProps {
  eyebrow: string;
  title: string;
  subtitle: string;
}

export const OgImageCard = ({
  eyebrow,
  title,
  subtitle,
}: OgImageCardProps): ReactElement => (
  <div
    style={{
      background: "#0B0B0E",
      border: "2px solid #D4AF37",
      color: "#FFFFFF",
      display: "flex",
      flexDirection: "column",
      height: "100%",
      justifyContent: "space-between",
      padding: "64px",
      width: "100%",
    }}
  >
    <div
      style={{
        color: "#D4AF37",
        display: "flex",
        fontSize: 32,
        fontWeight: 700,
        letterSpacing: 8,
      }}
    >
      AURA
    </div>
    <div style={{ display: "flex", flexDirection: "column" }}>
      <div
        style={{
          color: "#D4AF37",
          display: "flex",
          fontSize: 28,
          marginBottom: 20,
        }}
      >
        {eyebrow}
      </div>
      <div
        style={{
          display: "flex",
          fontSize: title.length > 60 ? 52 : 68,
          fontWeight: 700,
          lineHeight: 1.15,
        }}
      >
        {title}
      </div>
      <div
        style={{
          color: "#A0A0A8",
          display: "flex",
          fontSize: 28,
          marginTop: 24,
        }}
      >
        {subtitle}
      </div>
    </div>
  </div>
);
