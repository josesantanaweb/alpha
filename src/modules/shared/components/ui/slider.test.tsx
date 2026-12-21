import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { Slider } from "./slider";

describe("Slider", () => {
  it("renders labeled ranges and their visual position", () => {
    const { container } = render(
      <Slider
        min={0}
        max={100}
        minValue={20}
        maxValue={80}
        onMinChange={vi.fn()}
        onMaxChange={vi.fn()}
      />
    );

    expect(screen.getByRole("slider", { name: "Valor mínimo" })).toHaveValue(
      "20"
    );
    expect(screen.getByRole("slider", { name: "Valor máximo" })).toHaveValue(
      "80"
    );
    expect(
      container.querySelector('div[aria-hidden="true"].bg-white')
    ).toHaveStyle({
      left: "20%",
      width: "60%",
    });
  });

  it("keeps at least one unit between minimum and maximum values", () => {
    const onMinChange = vi.fn();
    const onMaxChange = vi.fn();
    render(
      <Slider
        min={0}
        max={100}
        minValue={20}
        maxValue={80}
        onMinChange={onMinChange}
        onMaxChange={onMaxChange}
      />
    );

    fireEvent.change(screen.getByRole("slider", { name: "Valor mínimo" }), {
      target: { value: "90" },
    });
    fireEvent.change(screen.getByRole("slider", { name: "Valor máximo" }), {
      target: { value: "10" },
    });

    expect(onMinChange).toHaveBeenCalledWith(79);
    expect(onMaxChange).toHaveBeenCalledWith(21);
  });

  it("supports custom labels and a zero-width range", () => {
    const { container } = render(
      <Slider
        min={10}
        max={10}
        minValue={10}
        maxValue={10}
        minLabel="Precio mínimo"
        maxLabel="Precio máximo"
        onMinChange={vi.fn()}
        onMaxChange={vi.fn()}
      />
    );

    expect(
      screen.getByRole("slider", { name: "Precio mínimo" })
    ).toBeInTheDocument();
    expect(
      container.querySelector('div[aria-hidden="true"].bg-white')
    ).toHaveStyle({
      left: "0%",
      width: "0%",
    });
  });
});
