import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { TablePagination } from "./table-pagination";

const PROPS = {
  pageCount: 3,
  pageIndex: 1,
  pageOptions: [0, 1, 2],
  canPreviousPage: true,
  canNextPage: true,
  onPrevious: vi.fn(),
  onNext: vi.fn(),
  onPageChange: vi.fn(),
};

describe("TablePagination", () => {
  it("renders pages and calls navigation callbacks", async () => {
    const user = userEvent.setup();
    const props = {
      ...PROPS,
      onPrevious: vi.fn(),
      onNext: vi.fn(),
      onPageChange: vi.fn(),
    };
    render(<TablePagination {...props} />);

    await user.click(screen.getByRole("button", { name: "Página anterior" }));
    await user.click(screen.getByRole("button", { name: "Página siguiente" }));
    await user.click(screen.getByRole("button", { name: "3" }));

    expect(props.onPrevious).toHaveBeenCalledOnce();
    expect(props.onNext).toHaveBeenCalledOnce();
    expect(props.onPageChange).toHaveBeenCalledWith(2);
    expect(screen.getByRole("button", { name: "2" })).toHaveAttribute(
      "aria-current",
      "true"
    );
  });

  it("renders nothing for a single page", () => {
    const { container } = render(
      <TablePagination {...PROPS} pageCount={1} pageOptions={[0]} />
    );

    expect(container).toBeEmptyDOMElement();
  });
});
