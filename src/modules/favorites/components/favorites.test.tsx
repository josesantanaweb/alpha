import type { ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Favorites } from "./favorites";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/modules/favorites/hooks/use-favorites", () => ({
  useFavorites: () => ({
    perfumes: [{ id: "perfume-1", name: "Sauvage" }],
    ids: ["perfume-1"],
    toggle: vi.fn(),
    isLoading: false,
  }),
}));
vi.mock("@/modules/perfumes/components/filters/filter-button", () => ({
  FilterButton: () => <button type="button">Filtros</button>,
}));
vi.mock("@/modules/perfumes/components", () => ({
  PerfumeGrid: ({
    perfumes,
    emptyState,
  }: {
    perfumes: unknown[];
    emptyState: ReactNode;
  }) => (
    <div>
      <span>{perfumes.length} en la cuadrícula</span>
      {emptyState}
    </div>
  ),
}));

describe("Favorites", () => {
  it("renders favorite totals and the empty-state content", async () => {
    const user = userEvent.setup();
    render(<Favorites />);

    expect(
      screen.getByRole("heading", { name: "Mis favoritos" })
    ).toBeInTheDocument();
    expect(screen.getByText("1 perfumes")).toBeInTheDocument();
    expect(screen.getByText("1 en la cuadrícula")).toBeInTheDocument();
    expect(screen.getByText("No tienes favoritos")).toBeInTheDocument();

    const input = screen.getByPlaceholderText("Buscar perfumes...");
    await user.type(input, "Dior");
    expect(input).toHaveValue("Dior");
  });
});
