import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import type { CartItemData } from "@/modules/cart/types";
import { DeliveryMethod } from "../types";
import { CheckoutOrderSummary } from "./checkout-order-summary";
import { OrderItemSummary } from "./order-item-summary";
import { OrderSuccessModal } from "./order-success-modal";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

const item: CartItemData = {
  id: "item-1",
  perfumeId: "perfume-1",
  quantity: 2,
  perfume: {
    id: "perfume-1",
    name: "Sauvage",
    designer: "Dior",
    image: "/images/sauvage.png",
    price: 50,
    originalPrice: 60,
    ml: 10,
  },
};

describe("Checkout summary components", () => {
  beforeEach(() => push.mockReset());

  it("renders item details and its formatted price", () => {
    render(
      <OrderItemSummary
        name="Sauvage"
        brand="Dior"
        size="10 ml"
        image="/images/sauvage.png"
        price={100}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Sauvage" })
    ).toBeInTheDocument();
    expect(screen.getByText("Dior")).toBeInTheDocument();
    expect(screen.getByText("10 ml")).toBeInTheDocument();
    expect(screen.getByText(/100/)).toBeInTheDocument();
  });

  it("renders order items and checkout totals", () => {
    render(
      <CheckoutOrderSummary
        items={[item]}
        subtotal={120}
        discount={20}
        shipping={DeliveryMethod.PICKUP}
        total={100}
        stepNumber={4}
      />
    );

    expect(
      screen.getByRole("heading", { name: "4. Resumen de la Orden" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Sauvage" })
    ).toBeInTheDocument();
    expect(screen.getByText("Retiro en tienda")).toBeInTheDocument();
  });

  it("opens the success modal and navigates home", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const { container, rerender } = render(
      <OrderSuccessModal
        open={false}
        whatsappUrl="https://wa.me/123"
        onClose={onClose}
      />
    );
    expect(screen.queryByText(/pedido #10024/)).not.toBeInTheDocument();

    rerender(
      <OrderSuccessModal
        open
        whatsappUrl="https://wa.me/123"
        onClose={onClose}
      />
    );
    expect(screen.getByRole("link", { name: "Ir a WhatsApp" })).toHaveAttribute(
      "href",
      "https://wa.me/123"
    );
    await user.click(screen.getByRole("button", { name: "Ir al inicio" }));
    expect(push).toHaveBeenCalledWith("/");

    fireEvent.click(container.querySelector(".bg-black\\/60") as Element);
    expect(onClose).toHaveBeenCalledOnce();
  });
});
