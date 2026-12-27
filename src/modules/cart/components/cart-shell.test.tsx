import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useApp } from "@/modules/shared/stores/use-ui-store";
import { CartDrawer } from "./cart-drawer";
import { CartHeader } from "./cart-header";
import { CartItemSkeleton } from "./cart-item-skeleton";

vi.mock("./cart", () => ({ Cart: () => <div>Contenido del carrito</div> }));

describe("Cart shell components", () => {
  beforeEach(() => {
    useApp.setState({ isCartDrawerOpen: false });
    document.body.style.overflow = "";
  });

  it("closes the cart from the header", async () => {
    const user = userEvent.setup();
    useApp.setState({ isCartDrawerOpen: true });
    render(<CartHeader />);

    expect(
      screen.getByRole("heading", { name: "Mi Carrito" })
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button"));
    expect(useApp.getState().isCartDrawerOpen).toBe(false);
  });

  it("locks body scroll while the drawer is open and closes on the overlay", () => {
    const { container, rerender } = render(<CartDrawer />);
    expect(screen.queryByText("Contenido del carrito")).not.toBeInTheDocument();

    useApp.setState({ isCartDrawerOpen: true });
    rerender(<CartDrawer />);
    expect(screen.getByText("Contenido del carrito")).toBeInTheDocument();
    expect(document.body.style.overflow).toBe("hidden");

    fireEvent.click(container.querySelector(".backdrop-blur-sm") as Element);
    expect(useApp.getState().isCartDrawerOpen).toBe(false);
  });

  it("renders the requested number of item skeletons", () => {
    const { container } = render(<CartItemSkeleton count={2} />);

    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelectorAll(".animate-pulse")).toHaveLength(6);
  });
});
