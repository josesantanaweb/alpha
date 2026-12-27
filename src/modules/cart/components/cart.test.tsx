import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useApp } from "@/modules/shared/stores/use-ui-store";
import type { CartItemData } from "../types";
import { Cart } from "./cart";

const { push, increase, decrease, remove, cartState } = vi.hoisted(() => ({
  push: vi.fn(),
  increase: vi.fn(),
  decrease: vi.fn(),
  remove: vi.fn(),
  cartState: {
    items: [] as CartItemData[],
    appliedCoupon: null,
    isLoading: false,
    isLoggedIn: false,
  },
}));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("../hooks/use-cart", () => ({
  useCart: () => ({ ...cartState, increase, decrease, remove }),
}));
vi.mock("./cart-checkout-panel", () => ({
  CartCheckoutPanel: ({ onCheckout }: { onCheckout: () => void }) => (
    <button type="button" onClick={onCheckout}>
      Ver mi pedido
    </button>
  ),
}));

const item: CartItemData = {
  id: "item-1",
  perfumeId: "perfume-1",
  quantity: 1,
  perfume: {
    id: "perfume-1",
    name: "Sauvage",
    designer: "Dior",
    image: "/images/sauvage.png",
    price: 80,
    originalPrice: 100,
  },
};

describe("Cart", () => {
  beforeEach(() => {
    push.mockReset();
    Object.assign(cartState, {
      items: [],
      appliedCoupon: null,
      isLoading: false,
      isLoggedIn: false,
    });
    useApp.setState({ isCartDrawerOpen: true });
  });

  it("renders the empty state", () => {
    render(<Cart />);

    expect(screen.getByText("Tu carrito está vacío")).toBeInTheDocument();
  });

  it("shows loading skeletons", () => {
    cartState.isLoading = true;
    const { container } = render(<Cart />);

    expect(container.querySelectorAll(".animate-pulse")).toHaveLength(9);
  });

  it("redirects guests to login with checkout as the destination", async () => {
    const user = userEvent.setup();
    cartState.items = [item];
    render(<Cart />);

    await user.click(screen.getByRole("button", { name: "Ver mi pedido" }));

    expect(push).toHaveBeenCalledWith("/login?redirect=checkout");
    expect(useApp.getState().isCartDrawerOpen).toBe(false);
  });

  it("redirects authenticated users to checkout", async () => {
    const user = userEvent.setup();
    cartState.items = [item];
    cartState.isLoggedIn = true;
    render(<Cart />);

    await user.click(screen.getByRole("button", { name: "Ver mi pedido" }));

    expect(push).toHaveBeenCalledWith("/checkout");
  });
});
