import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Dropdown } from "./dropdown";

const OPTIONS = [
  { id: 1, name: "MRW" },
  { id: 2, name: "Zoom" },
];

describe("Dropdown", () => {
  it("opens the listbox and selects an option", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <Dropdown
        label="Agencia de envío"
        options={OPTIONS}
        value={OPTIONS[0]}
        onChange={onChange}
      />
    );

    await user.click(screen.getByRole("button", { name: "Agencia de envío" }));
    const listbox = screen.getByRole("listbox", {
      name: "Agencia de envío",
    });

    expect(screen.getByRole("option", { name: "MRW" })).toHaveAttribute(
      "aria-selected",
      "true"
    );
    await user.click(screen.getByRole("option", { name: "Zoom" }));

    expect(onChange).toHaveBeenCalledWith(OPTIONS[1]);
    expect(listbox).not.toBeInTheDocument();
  });

  it("associates its validation error with the trigger", () => {
    render(
      <Dropdown
        label="Agencia"
        options={OPTIONS}
        error="Selecciona una agencia"
      />
    );

    const button = screen.getByRole("button", { name: "Agencia" });
    const error = screen.getByRole("alert");

    expect(button).toHaveAttribute("aria-describedby", error.id);
  });

  it("closes with Escape and outside clicks", async () => {
    const user = userEvent.setup();
    render(<Dropdown label="Agencia" options={OPTIONS} />);

    const button = screen.getByRole("button", { name: "Agencia" });
    await user.click(button);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    await user.click(button);
    fireEvent.mouseDown(document.body);
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("does not open when disabled and shows an empty state", async () => {
    const user = userEvent.setup();
    const { rerender } = render(
      <Dropdown label="Agencia" options={OPTIONS} disabled />
    );

    await user.click(screen.getByRole("button", { name: "Agencia" }));
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();

    rerender(<Dropdown label="Agencia" options={[]} />);
    await user.click(screen.getByRole("button", { name: "Agencia" }));
    expect(screen.getByText("No hay opciones")).toBeInTheDocument();
  });
});
