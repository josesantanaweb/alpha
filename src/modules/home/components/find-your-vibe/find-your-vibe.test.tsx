import type { Vibe } from "@prisma/client";
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FindYourVibe } from "./find-your-vibe";
import { FindYourVibeItem } from "./find-your-vibe-item";
import { FindYourVibeSkeleton } from "./find-your-vibe-skeleton";

const vibe = {
  id: "vibe-1",
  name: "Noche",
  slug: "noche",
  image: "/images/noche.jpg",
  description: "Para salir",
} as Vibe;

describe("FindYourVibe", () => {
  it("links a vibe to its filtered explorer results", () => {
    render(<FindYourVibeItem {...vibe} />);

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/explorer?tag=noche"
    );
    expect(screen.getByRole("img", { name: "Noche" })).toBeInTheDocument();
    expect(screen.getByText("Para salir")).toBeInTheDocument();
  });

  it("renders the vibe collection", () => {
    render(<FindYourVibe vibes={[vibe]} />);

    expect(
      screen.getByRole("heading", { name: "Encuentra tu vibra" })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Noche" })).toBeInTheDocument();
  });

  it("renders two loading cards", () => {
    const { container } = render(<FindYourVibeSkeleton />);

    expect(container.querySelectorAll(".animate-pulse")).toHaveLength(2);
  });
});
