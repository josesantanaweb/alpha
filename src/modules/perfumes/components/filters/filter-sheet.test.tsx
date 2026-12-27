import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FilterSheet } from "./filter-sheet";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  useSearchParams: () => new URLSearchParams("gender=MALE&priceMin=10"),
}));
vi.mock("@/modules/designers/hooks/use-designers", () => ({
  useDesigners: () => ({ data: [] }),
}));

describe("FilterSheet", () => {
  beforeEach(() => push.mockReset());

  it("applies selected filters and closes", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<FilterSheet open onClose={onClose} />);

    await user.click(screen.getByRole("button", { name: "Mujer" }));
    await user.click(screen.getByRole("button", { name: "Nicho" }));
    fireEvent.change(screen.getByLabelText("Maximo"), {
      target: { value: "200" },
    });
    await user.click(screen.getByRole("button", { name: "Aplicar" }));

    expect(push).toHaveBeenCalledWith(
      "/explorer?gender=FEMALE&type=NICHE&priceMin=10&priceMax=200"
    );
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("clears filters and closes", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<FilterSheet open onClose={onClose} />);

    await user.click(screen.getByRole("button", { name: "Limpiar" }));

    expect(push).toHaveBeenCalledWith("/explorer");
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("renders nothing while closed", () => {
    render(<FilterSheet open={false} onClose={vi.fn()} />);

    expect(
      screen.queryByRole("heading", { name: "Filtros" })
    ).not.toBeInTheDocument();
  });
});
