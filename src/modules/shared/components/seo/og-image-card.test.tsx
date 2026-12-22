import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OgImageCard } from "./og-image-card";

describe("OgImageCard", () => {
  it("renders the social image content", () => {
    render(
      <OgImageCard eyebrow="PERFUME" title="Aura" subtitle="Una fragancia" />
    );

    expect(screen.getByText("AURA")).toBeInTheDocument();
    expect(screen.getByText("PERFUME")).toBeInTheDocument();
    expect(screen.getByText("Aura")).toBeInTheDocument();
    expect(screen.getByText("Una fragancia")).toBeInTheDocument();
  });

  it("uses smaller typography for long titles", () => {
    const title =
      "Un título de perfume particularmente largo para compartir en redes sociales";
    render(<OgImageCard eyebrow="PERFUME" title={title} subtitle="Detalle" />);

    expect(screen.getByText(title)).toHaveStyle({ fontSize: "52px" });
  });
});
