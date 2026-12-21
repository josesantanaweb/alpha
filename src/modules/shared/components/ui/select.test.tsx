import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Select } from "./select";

const OPTIONS = [
  { value: "PENDING", label: "Pendiente" },
  { value: "SHIPPED", label: "Enviado" },
];

describe("Select", () => {
  it("opens the listbox and selects a value", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Select
        label="Estado"
        options={OPTIONS}
        value="PENDING"
        onChange={onChange}
      />
    );

    await user.click(screen.getByRole("button", { name: "Estado" }));

    expect(screen.getByRole("listbox", { name: "Estado" })).toBeInTheDocument();
    expect(screen.getByRole("option", { name: "Pendiente" })).toHaveAttribute(
      "aria-selected",
      "true"
    );

    await user.click(screen.getByRole("option", { name: "Enviado" }));

    expect(onChange).toHaveBeenCalledWith("SHIPPED");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("closes with Escape and outside clicks", async () => {
    const user = userEvent.setup();
    render(<Select label="Estado" options={OPTIONS} />);

    const button = screen.getByRole("button", { name: "Estado" });
    await user.click(button);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    await user.click(button);
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("does not open when disabled", async () => {
    const user = userEvent.setup();
    render(<Select label="Estado" options={OPTIONS} disabled />);

    await user.click(screen.getByRole("button", { name: "Estado" }));

    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("shows an empty state when there are no options", async () => {
    const user = userEvent.setup();
    render(<Select label="Estado" options={[]} />);

    await user.click(screen.getByRole("button", { name: "Estado" }));

    expect(screen.getByText("No hay opciones")).toBeInTheDocument();
  });
});
