import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { StarRating } from "./star-rating";

describe("StarRating", () => {
  it("renders five read-only stars", () => {
    const { container } = render(<StarRating value={3} />);

    expect(container.querySelectorAll("svg")).toHaveLength(5);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
  });

  it("allows selecting a rating when editable", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<StarRating value={2} readOnly={false} onChange={onChange} />);

    await user.click(
      screen.getByRole("button", { name: "Calificar con 4 estrellas" })
    );

    expect(onChange).toHaveBeenCalledWith(4);
  });
});
