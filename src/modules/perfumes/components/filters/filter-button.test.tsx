import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FilterButton } from "./filter-button";

vi.mock("./filter-sheet", () => ({
  FilterSheet: ({ open, onClose }: { open: boolean; onClose: () => void }) =>
    open ? (
      <div role="dialog">
        <button type="button" onClick={onClose}>
          Cerrar filtros
        </button>
      </div>
    ) : null,
}));

describe("FilterButton", () => {
  it("opens and closes the filter sheet", async () => {
    const user = userEvent.setup();
    render(<FilterButton />);

    await user.click(screen.getByRole("button"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Cerrar filtros" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });
});
