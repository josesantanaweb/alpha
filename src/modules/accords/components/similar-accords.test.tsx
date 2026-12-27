import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { SimilarAccordCard } from "@/modules/perfumes/types";
import { Accords } from "./Accords";
import { SimilarAccords } from "./similar-accords";

vi.stubGlobal("scrollTo", vi.fn());

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn() }),
}));

vi.mock("@/modules/favorites/hooks", () => ({
  useFavorites: () => ({ ids: [], toggle: vi.fn() }),
}));

vi.mock("@/modules/perfumes/components", () => ({
  PerfumeBox: ({
    perfume,
    perfumeBadge,
  }: {
    perfume: SimilarAccordCard;
    perfumeBadge?: string;
  }) => (
    <div>
      {perfume.name} — {perfumeBadge}
    </div>
  ),
}));

const accord = {
  percentage: 80,
  accord: { id: "floral-id", name: "Floral" },
};

const perfume = {
  id: "perfume-id",
  name: "Perfume afín",
  sharedCount: 1,
  sharedAccords: [{ id: "floral-id", name: "Floral", percentage: 80 }],
} as SimilarAccordCard;

describe("Accord similarity screens", () => {
  it("links the detail button to the similar accords page", async () => {
    const user = userEvent.setup();
    render(<Accords accords={[accord]} perfumeSlug="aura-flower" />);

    await user.click(
      screen.getByRole("button", { name: "Acordes principales" })
    );

    expect(
      screen.getByRole("link", { name: "Buscar por acordes similares" })
    ).toHaveAttribute("href", "/acordes/aura-flower");
  });

  it("renders matches with their shared accord details", () => {
    render(
      <SimilarAccords
        sourceName="Aura Flower"
        sourceSlug="aura-flower"
        accords={[accord]}
        perfumes={[perfume]}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Acordes similares" })
    ).toBeInTheDocument();
    expect(screen.getByText("Perfume afín — 1 acorde")).toBeInTheDocument();
    expect(screen.getByText("Comparte:").parentElement).toHaveTextContent(
      "Comparte: Floral"
    );
  });

  it("shows an empty state when no perfumes share the accords", () => {
    render(
      <SimilarAccords
        sourceName="Aura Flower"
        sourceSlug="aura-flower"
        accords={[accord]}
        perfumes={[]}
      />
    );

    expect(
      screen.getByText("No encontramos perfumes con estos acordes")
    ).toBeInTheDocument();
  });
});
