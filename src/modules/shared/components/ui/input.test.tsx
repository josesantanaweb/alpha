import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Input } from "./input";

describe("Input", () => {
  it("associates its label and accepts text", async () => {
    const user = userEvent.setup();
    render(<Input label="Correo electrónico" type="email" />);

    const input = screen.getByRole("textbox", { name: "Correo electrónico" });
    await user.type(input, "hola@example.com");

    expect(input).toHaveValue("hola@example.com");
  });

  it("connects validation errors to the input", () => {
    render(<Input label="Correo" error="Introduce un correo válido" />);

    const input = screen.getByRole("textbox", { name: "Correo" });
    const error = screen.getByRole("alert");

    expect(input).toHaveAttribute("aria-invalid", "true");
    expect(input).toHaveAttribute("aria-describedby", error.id);
  });

  it("makes disabled inputs visually distinct", () => {
    render(<Input label="Costo unitario" value="0,00 US$" disabled readOnly />);

    const input = screen.getByRole("textbox", { name: "Costo unitario" });
    expect(input).toBeDisabled();
    expect(input).toHaveClass("disabled:bg-canvas/50", "disabled:opacity-50");
  });

  it("respects a supplied id and renders the right icon", () => {
    render(
      <Input
        id="custom-input"
        label="Búsqueda"
        rightIcon={<span>Icono</span>}
      />
    );

    expect(screen.getByRole("textbox", { name: "Búsqueda" })).toHaveAttribute(
      "id",
      "custom-input"
    );
    expect(screen.getByText("Icono")).toBeInTheDocument();
  });
});
