import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "./button";

describe("Button", () => {
  it("renders its children and handles clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(<Button onClick={onClick}>Agregar al carrito</Button>);

    await user.click(
      screen.getByRole("button", { name: "Agregar al carrito" })
    );

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("applies variant, size, and full-width styles", () => {
    render(
      <Button variant="outline" size="sm" fullWidth>
        Explorar
      </Button>
    );

    expect(screen.getByRole("button", { name: "Explorar" })).toHaveClass(
      "border-white",
      "h-9",
      "w-full"
    );
  });

  it("prevents interaction when disabled", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();

    render(
      <Button onClick={onClick} disabled>
        No disponible
      </Button>
    );

    const button = screen.getByRole("button", { name: "No disponible" });
    expect(button).toBeDisabled();

    await user.click(button);
    expect(onClick).not.toHaveBeenCalled();
  });

  it("renders a child element with button styles and props", () => {
    render(
      <Button asChild variant="secondary">
        <a href="/perfumes" aria-label="Ver perfumes">
          Ver catálogo
        </a>
      </Button>
    );

    const link = screen.getByRole("link", { name: "Ver perfumes" });
    expect(link).toHaveAttribute("href", "/perfumes");
    expect(link).toHaveClass("bg-surface");
  });
});
