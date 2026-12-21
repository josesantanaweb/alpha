import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  it("calls onChange when selected", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Checkbox
        aria-label="Seleccionar pedido"
        checked={false}
        onChange={onChange}
      />
    );

    await user.click(
      screen.getByRole("checkbox", { name: "Seleccionar pedido" })
    );

    expect(onChange).toHaveBeenCalledOnce();
  });

  it("exposes the indeterminate state", () => {
    render(<Checkbox aria-label="Seleccionar todos" indeterminate readOnly />);

    const checkbox = screen.getByRole("checkbox", {
      name: "Seleccionar todos",
    });
    expect(checkbox).toHaveAttribute("aria-checked", "mixed");
    expect(checkbox).toHaveProperty("indeterminate", true);
  });

  it("prevents interaction and shows disabled styles", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    const { container } = render(
      <Checkbox aria-label="No disponible" disabled onChange={onChange} />
    );

    await user.click(screen.getByRole("checkbox", { name: "No disponible" }));

    expect(onChange).not.toHaveBeenCalled();
    expect(container.querySelector("label")).toHaveClass(
      "cursor-not-allowed",
      "opacity-60"
    );
  });
});
