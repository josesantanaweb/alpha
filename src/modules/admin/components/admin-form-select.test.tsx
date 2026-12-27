import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { AdminFormSelect } from "./admin-form-select";

const options = [
  { value: "TOP", label: "Salida" },
  { value: "HEART", label: "Corazón" },
  { value: "BASE", label: "Fondo" },
];

describe("AdminFormSelect", () => {
  it("selects an option and updates the form value", async () => {
    const user = userEvent.setup();
    const { container } = render(
      <AdminFormSelect
        name="stage"
        label="Etapa"
        options={options}
        defaultValue="HEART"
      />
    );

    await user.click(screen.getByRole("combobox", { name: "Etapa" }));
    await user.click(screen.getByRole("option", { name: "Fondo" }));

    expect(screen.getByRole("combobox", { name: "Etapa" })).toHaveTextContent(
      "Fondo"
    );
    expect(
      container.querySelector<HTMLInputElement>('input[name="stage"]')
    ).toHaveValue("BASE");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
  });

  it("opens with the keyboard and closes with Escape", async () => {
    const user = userEvent.setup();
    render(<AdminFormSelect name="stage" label="Etapa" options={options} />);
    const trigger = screen.getByRole("combobox", { name: "Etapa" });

    await user.click(trigger);
    expect(screen.getByRole("listbox", { name: "Etapa" })).toBeInTheDocument();

    await user.keyboard("{Escape}");
    expect(screen.queryByRole("listbox")).not.toBeInTheDocument();
    expect(trigger).toHaveFocus();

    trigger.focus();
    await user.keyboard("{ArrowDown}");
    expect(screen.getByRole("listbox", { name: "Etapa" })).toBeInTheDocument();
  });

  it("shows the placeholder and validation error", () => {
    render(
      <AdminFormSelect
        name="perfumeId"
        label="Perfume"
        options={[]}
        placeholder="Selecciona un perfume"
        error="Selecciona un perfume válido"
        required
      />
    );
    const trigger = screen.getByRole("combobox", { name: "Perfume" });
    const error = screen.getByRole("alert");

    expect(trigger).toHaveTextContent("Selecciona un perfume");
    expect(trigger).toHaveAttribute("aria-required", "true");
    expect(trigger).toHaveAttribute("aria-invalid", "true");
    expect(trigger).toHaveAttribute("aria-describedby", error.id);
  });
});
