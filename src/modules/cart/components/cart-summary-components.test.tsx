import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CartAuraPlusCard } from "./cart-aura-plus-card";
import { CartCheckoutPanel } from "./cart-checkout-panel";
import { CartProgress } from "./cart-progress";

vi.mock("@/modules/orders/components/order-summary", () => ({
  OrderSummary: ({ total }: { total: number }) => <p>Total: {total}</p>,
}));
vi.mock("./discount-code-form", () => ({
  DiscountCodeForm: ({ subtotal }: { subtotal: number }) => (
    <p>Base cupón: {subtotal}</p>
  ),
}));

describe("Cart summary components", () => {
  it("renders totals and submits the checkout action", async () => {
    const user = userEvent.setup();
    const onCheckout = vi.fn();
    render(
      <CartCheckoutPanel
        subtotal={100}
        itemsTotal={90}
        discount={10}
        shipping={5}
        total={95}
        onCheckout={onCheckout}
      />
    );

    expect(screen.getByText("Base cupón: 90")).toBeInTheDocument();
    expect(screen.getByText("Total: 95")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Ver mi pedido" }));
    expect(onCheckout).toHaveBeenCalledOnce();
  });

  it("shows the remaining amount for free shipping", () => {
    render(<CartProgress currentTotal={25} freeShippingThreshold={100} />);

    expect(screen.getByText(/más para envío GRATIS/)).toHaveTextContent("75");
  });

  it("caps progress and announces free shipping", () => {
    const { container } = render(
      <CartProgress currentTotal={150} freeShippingThreshold={100} />
    );

    expect(screen.getByText("Ya tienes envío GRATIS")).toBeInTheDocument();
    expect(container.querySelector(".bg-white")).toHaveStyle({ width: "100%" });
  });

  it("renders the Aura+ promotion", () => {
    render(<CartAuraPlusCard />);

    expect(
      screen.getByRole("heading", { name: "Quieres ahorrar un 10%" })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "únete" })).toBeInTheDocument();
  });
});
