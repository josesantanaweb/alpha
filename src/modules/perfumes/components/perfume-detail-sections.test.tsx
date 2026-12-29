import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AboutPerfume } from "./about-perfume";
import { Experience } from "./experience";
import { PerfumeImage } from "./perfume-image";
import { TrustBadges } from "./trust-badges";

vi.mock("./votes/vote-section", () => ({
  VoteSection: ({ title }: { title: string }) => <div>{title}</div>,
}));

describe("Perfume detail sections", () => {
  it("expands the perfume description", async () => {
    const user = userEvent.setup();
    render(<AboutPerfume description="Una fragancia fresca." />);

    expect(screen.queryByText("Una fragancia fresca.")).not.toBeInTheDocument();
    await user.click(
      screen.getByRole("button", { name: "Sobre este perfume" })
    );
    expect(screen.getByText("Una fragancia fresca.")).toBeInTheDocument();
  });

  it("renders all experience voting sections", () => {
    render(<Experience perfumeId="perfume-1" />);

    for (const title of [
      "Clima / Estación",
      "Momento del día",
      "Longevidad",
      "Estela",
      "Proyección",
      "Sentimiento",
    ]) {
      expect(screen.getByText(title)).toBeInTheDocument();
    }
  });

  it("uses a fallback perfume image", () => {
    render(<PerfumeImage src={null} alt="Perfume" />);

    expect(screen.getByRole("img", { name: "Perfume" })).toHaveAttribute(
      "src",
      expect.stringContaining("presentation.png")
    );
  });

  it("contains the main image within its fixed display area", () => {
    render(<PerfumeImage src={null} alt="Perfume" />);

    const image = screen.getByRole("img", { name: "Perfume" });
    expect(image).toHaveClass("h-full", "w-full", "object-contain");
    expect(image.parentElement).toHaveClass("h-36", "w-28");
  });

  it("renders all trust badges", () => {
    render(<TrustBadges />);

    expect(
      screen.getByRole("heading", { name: "Perfumes 100 % auténticos" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Envío gratis a partir de $75" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Descubre antes de decidir" })
    ).toBeInTheDocument();
  });
});
