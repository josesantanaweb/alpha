import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AddToCart } from "./add-to-cart";

const { addItem } = vi.hoisted(() => ({ addItem: vi.fn() }));

vi.mock("@/modules/cart/store", () => ({
  useCartStore: (selector: (state: { addItem: typeof addItem }) => unknown) =>
    selector({ addItem }),
}));

vi.mock("@/modules/favorites/components/favorite-button", () => ({
  FavoriteButton: () => <div data-testid="favorite-button" />,
}));

const PERFUME = {
  id: "perfume-1",
  name: "Aura",
  designer: "Maison",
  image: "/perfume.jpg",
  price: 100,
  originalPrice: 120,
};

describe("AddToCart", () => {
  beforeEach(() => {
    addItem.mockReset();
  });

  it("adds the selected perfume and shows confirmation", async () => {
    const user = userEvent.setup();
    render(<AddToCart perfumeId="perfume-1" perfume={PERFUME} />);

    await user.click(
      screen.getByRole("button", { name: "Agregar al carrito" })
    );

    expect(addItem).toHaveBeenCalledWith("perfume-1", PERFUME);
    expect(await screen.findByText("Agregado")).toBeInTheDocument();
    expect(screen.getByTestId("favorite-button")).toBeInTheDocument();
  });

  it("disables the action and does not add unavailable products", async () => {
    const user = userEvent.setup();
    render(<AddToCart perfumeId="perfume-1" perfume={PERFUME} disabled />);

    const button = screen.getByRole("button", { name: "Agregar al carrito" });
    expect(button).toBeDisabled();
    await user.click(button);

    expect(addItem).not.toHaveBeenCalled();
    expect(screen.queryByText("Agregado")).not.toBeInTheDocument();
  });
});
