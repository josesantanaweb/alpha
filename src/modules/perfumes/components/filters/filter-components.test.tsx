import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { FilterDesigner } from "./filter-designer";
import { FilterGender } from "./filter-gender";
import { FilterPrice } from "./filter-price";
import { FilterSizes } from "./filter-sizes";
import { FilterType } from "./filter-type";

vi.mock("@/modules/designers/hooks/use-designers", () => ({
  useDesigners: () => ({
    data: [{ id: "designer-1", name: "Dior", image: "/images/dior.png" }],
  }),
}));

describe("Filter components", () => {
  it("selects and clears a designer", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { rerender } = render(
      <FilterDesigner value={null} onChange={onChange} />
    );
    await user.click(screen.getByRole("img", { name: "Dior" }));
    expect(onChange).toHaveBeenCalledWith("Dior");

    onChange.mockReset();
    rerender(<FilterDesigner value="Dior" onChange={onChange} />);
    await user.click(screen.getByRole("img", { name: "Dior" }));
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it("selects and clears a gender", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { rerender } = render(
      <FilterGender value={null} onChange={onChange} />
    );
    await user.click(screen.getByRole("button", { name: "Hombre" }));
    expect(onChange).toHaveBeenCalledWith("MALE");

    onChange.mockReset();
    rerender(<FilterGender value="MALE" onChange={onChange} />);
    await user.click(screen.getByRole("button", { name: "Hombre" }));
    expect(onChange).toHaveBeenCalledWith(null);
  });

  it("selects and clears a perfume type", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<FilterType value={null} onChange={onChange} />);

    await user.click(screen.getByRole("button", { name: "Nicho" }));
    expect(onChange).toHaveBeenCalledWith("NICHE");
  });

  it("forwards minimum and maximum price changes", () => {
    const onMinChange = vi.fn();
    const onMaxChange = vi.fn();
    render(
      <FilterPrice
        min="10"
        max="200"
        onMinChange={onMinChange}
        onMaxChange={onMaxChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Minimo"), {
      target: { value: "20" },
    });
    fireEvent.change(screen.getByLabelText("Maximo"), {
      target: { value: "180" },
    });

    expect(onMinChange).toHaveBeenCalledWith("20");
    expect(onMaxChange).toHaveBeenCalledWith("180");
  });

  it("renders all size badges", () => {
    render(<FilterSizes />);

    for (const size of ["5ml", "10ml", "100ml"]) {
      expect(screen.getByRole("button", { name: size })).toBeInTheDocument();
    }
  });
});
