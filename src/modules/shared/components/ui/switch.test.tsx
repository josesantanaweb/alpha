import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Switch } from "./switch";

describe("Switch", () => {
  it("toggles and submits its native checkbox value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Switch label="Mostrar en inicio" name="showInHome" onChange={onChange} />);

    const control = screen.getByRole("switch", { name: "Mostrar en inicio" });
    expect(control).not.toBeChecked();

    await user.click(control);

    expect(control).toBeChecked();
    expect(control).toHaveProperty("value", "on");
    expect(onChange).toHaveBeenCalledOnce();
  });

  it("prevents interaction when disabled", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Switch label="No disponible" disabled onChange={onChange} />);

    await user.click(screen.getByRole("switch", { name: "No disponible" }));

    expect(onChange).not.toHaveBeenCalled();
  });
});
