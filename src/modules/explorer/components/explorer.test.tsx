import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Explorer } from "./explorer";

const { push, toggleLike } = vi.hoisted(() => ({
  push: vi.fn(),
  toggleLike: vi.fn(),
}));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/modules/favorites/hooks/use-favorites", () => ({
  useFavorites: () => ({ ids: ["perfume-1"], toggle: toggleLike }),
}));
vi.mock("@/modules/perfumes/components/filters/filter-button", () => ({
  FilterButton: () => <button type="button">Filtros</button>,
}));
vi.mock("@/modules/perfumes/components/perfume-grid", () => ({
  PerfumeGrid: ({ perfumes }: { perfumes: unknown[] }) => (
    <div data-testid="perfume-grid">{perfumes.length} resultados</div>
  ),
}));

describe("Explorer", () => {
  beforeEach(() => push.mockReset());

  it("renders the result summary and searches while preserving active filters", async () => {
    const user = userEvent.setup();
    render(
      <Explorer
        perfumes={[{ id: "perfume-1" } as never]}
        total={1}
        gender="FEMALE"
        priceMax="100"
      />
    );

    expect(
      screen.getByRole("heading", { name: "Explorar perfumes" })
    ).toBeInTheDocument();
    expect(screen.getByText("1 perfumes")).toBeInTheDocument();
    expect(screen.getByTestId("perfume-grid")).toHaveTextContent(
      "1 resultados"
    );

    await user.type(
      screen.getByPlaceholderText("Buscar perfumes..."),
      "  floral  "
    );
    fireEvent.submit(screen.getByRole("search"));

    expect(push).toHaveBeenCalledWith(
      "/explorer?search=floral&gender=FEMALE&priceMax=100"
    );
  });

  it("shows the current search in the heading", () => {
    render(<Explorer perfumes={[]} total={0} search="cítrico" />);

    expect(
      screen.getByRole("heading", { name: 'Resultados para "cítrico"' })
    ).toBeInTheDocument();
  });
});
