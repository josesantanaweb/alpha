import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Textarea } from "./textarea";

describe("Textarea", () => {
  it("associates its label and accepts text", async () => {
    const user = userEvent.setup();
    render(<Textarea label="Descripción" />);

    const textarea = screen.getByRole("textbox", { name: "Descripción" });
    await user.type(textarea, "Una fragancia intensa");

    expect(textarea).toHaveValue("Una fragancia intensa");
  });

  it("connects validation errors to the textarea", () => {
    render(
      <Textarea label="Comentario" error="El comentario es obligatorio" />
    );

    const textarea = screen.getByRole("textbox", { name: "Comentario" });
    const error = screen.getByRole("alert");

    expect(textarea).toHaveAttribute("aria-invalid", "true");
    expect(textarea).toHaveAttribute("aria-describedby", error.id);
  });

  it("updates the character count for an uncontrolled textarea", async () => {
    const user = userEvent.setup();
    render(<Textarea label="Reseña" maxLength={20} />);

    await user.type(screen.getByRole("textbox", { name: "Reseña" }), "Hola");

    expect(screen.getByText("4/20")).toBeInTheDocument();
  });

  it("uses the controlled value for the character count", () => {
    render(
      <Textarea label="Reseña" value="Contenido" maxLength={30} readOnly />
    );

    expect(screen.getByText("9/30")).toBeInTheDocument();
  });
});
