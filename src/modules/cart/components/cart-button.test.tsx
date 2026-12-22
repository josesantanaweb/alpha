import type { ComponentProps, ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CartButton } from "./cart-button";

const { setCartDrawerOpen } = vi.hoisted(() => ({
  setCartDrawerOpen: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({}),
}));

vi.mock("@/modules/cart/hooks/use-cart", () => ({
  useCart: () => ({ items: [{ quantity: 2 }, { quantity: 1 }] }),
}));

vi.mock("@/modules/shared/stores/use-ui-store", () => ({
  useApp: () => ({ setCartDrawerOpen }),
}));

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children: ReactNode }) => children,
  motion: {
    div: ({ children }: ComponentProps<"div">) => <div>{children}</div>,
    span: ({ children, className }: ComponentProps<"span">) => (
      <span className={className}>{children}</span>
    ),
  },
}));

describe("CartButton", () => {
  it("shows the item count and opens the cart drawer", async () => {
    const user = userEvent.setup();
    render(<CartButton />);

    expect(screen.getByText("3")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Ver carrito" }));

    expect(setCartDrawerOpen).toHaveBeenCalledWith(true);
  });
});
