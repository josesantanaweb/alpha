import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Header } from "./header";

vi.mock("@/modules/shared/components/cart-button", () => ({
  CartButton: () => <button type="button" aria-label="Ver carrito" />,
}));

vi.mock("@/modules/shared/components/ui/logo", () => ({
  Logo: () => <div data-testid="logo" />,
}));

describe("Header", () => {
  it("renders the menu, logo, and cart controls", () => {
    const { container } = render(<Header />);

    expect(screen.getByRole("banner")).toBeInTheDocument();
    expect(screen.getByTestId("logo")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Ver carrito" })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Abrir menú" })).toHaveAttribute(
      "aria-expanded",
      "false"
    );
    expect(container.querySelector("header")).toHaveClass(
      "fixed",
      "top-0",
      "z-50"
    );
  });

  it("opens the navigation and closes it after selecting a destination", async () => {
    const user = userEvent.setup();
    render(<Header />);

    await user.click(screen.getByRole("button", { name: "Abrir menú" }));

    const navigation = screen.getByRole("navigation", {
      name: "Menú principal",
    });
    expect(within(navigation).getAllByRole("link")).toHaveLength(6);
    expect(screen.getByRole("button", { name: "Cerrar menú" })).toHaveAttribute(
      "aria-expanded",
      "true"
    );

    const explorerLink = within(navigation).getByRole("link", {
      name: "Explorar",
    });
    explorerLink.addEventListener("click", (event) => event.preventDefault());
    await user.click(explorerLink);

    expect(
      screen.queryByRole("navigation", { name: "Menú principal" })
    ).not.toBeInTheDocument();
  });
});
