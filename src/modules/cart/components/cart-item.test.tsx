import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { CartItemData } from "../types";
import { CartItem } from "./cart-item";
import { QuantityStepper } from "./quantity-stepper";

const item: CartItemData = {
  id: "item-1",
  perfumeId: "perfume-1",
  quantity: 2,
  perfume: {
    id: "perfume-1",
    name: "Sauvage",
    designer: "Dior",
    image: "/images/sauvage.png",
    price: 80,
    originalPrice: 100,
    ml: 10,
  },
};

describe("Cart item components", () => {
  it("changes quantity through the stepper", async () => {
    const user = userEvent.setup();
    const onIncrease = vi.fn();
    const onDecrease = vi.fn();
    render(
      <QuantityStepper
        id="item-1"
        quantity={2}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
      />
    );

    await user.click(screen.getByRole("button", { name: "Aumentar cantidad" }));
    await user.click(
      screen.getByRole("button", { name: "Disminuir cantidad" })
    );

    expect(onIncrease).toHaveBeenCalledWith("item-1");
    expect(onDecrease).toHaveBeenCalledWith("item-1");
  });

  it("renders item details and forwards quantity and removal actions", async () => {
    const user = userEvent.setup();
    const onIncrease = vi.fn();
    const onDecrease = vi.fn();
    const onRemove = vi.fn();
    render(
      <CartItem
        item={item}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
        onRemove={onRemove}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Sauvage" })
    ).toBeInTheDocument();
    expect(screen.getByText("10ml")).toBeInTheDocument();
    expect(screen.getByText("2")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Aumentar cantidad" }));
    await user.click(
      screen.getByRole("button", { name: "Disminuir cantidad" })
    );
    const buttons = screen.getAllByRole("button");
    await user.click(buttons[buttons.length - 1]);

    expect(onIncrease).toHaveBeenCalledWith("item-1");
    expect(onDecrease).toHaveBeenCalledWith("item-1");
    expect(onRemove).toHaveBeenCalledWith("item-1");
  });
});
