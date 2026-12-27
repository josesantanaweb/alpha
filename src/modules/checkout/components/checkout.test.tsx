import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth, type User } from "@/modules/auth/store";
import type { CartItemData } from "@/modules/cart/types";
import { Checkout } from "./checkout";

const { replace, createOrder, cartState, orderState } = vi.hoisted(() => ({
  replace: vi.fn(),
  createOrder: vi.fn(),
  cartState: {
    items: [] as CartItemData[],
    appliedCoupon: null,
    isLoading: false,
  },
  orderState: { isPending: false, isError: false, error: null },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace, back: vi.fn() }),
}));
vi.mock("@/modules/cart/hooks", () => ({ useCart: () => cartState }));
vi.mock("@/modules/cart/components/discount-code-form", () => ({
  DiscountCodeForm: () => <div>Cupón</div>,
}));
vi.mock("../hooks/use-create-order", () => ({
  useCreateOrder: () => ({ mutate: createOrder, ...orderState }),
}));
vi.mock("../utils/whatsapp", () => ({
  buildWhatsAppUrl: () => "https://wa.me/123",
}));

const user: User = {
  id: "user-1",
  email: "ana@example.com",
  name: "Ana",
  avatar: null,
  createdAt: "2024-01-01T00:00:00.000Z",
  role: "USER",
};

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
    decantId: "decant-1",
  },
};

describe("Checkout", () => {
  beforeEach(() => {
    replace.mockReset();
    createOrder.mockReset();
    Object.assign(cartState, {
      items: [item],
      appliedCoupon: null,
      isLoading: false,
    });
    Object.assign(orderState, {
      isPending: false,
      isError: false,
      error: null,
    });
    useAuth.setState({ user, isLoading: false });
  });

  it("redirects unauthenticated users to login", async () => {
    useAuth.setState({ user: null, isLoading: false });
    render(<Checkout />);

    await waitFor(() =>
      expect(replace).toHaveBeenCalledWith("/login?redirect=checkout")
    );
  });

  it("renders loading placeholders", () => {
    useAuth.setState({ isLoading: true });
    const { container } = render(<Checkout />);

    expect(container.querySelectorAll(".animate-pulse")).toHaveLength(3);
  });

  it("submits the order and opens the success modal", async () => {
    const userSession = userEvent.setup();
    createOrder.mockImplementation((_payload, options) => {
      options.onSuccess({
        order: {
          subtotal: 120,
          discount: 20,
          shipping: 5,
          total: 105,
          couponCode: null,
        },
      });
    });
    render(<Checkout />);

    await userSession.type(screen.getByLabelText("Nombre"), "Ana");
    await userSession.type(screen.getByLabelText("Apellido"), "Pérez");
    await userSession.type(
      screen.getByLabelText("Correo electrónico"),
      "ana@example.com"
    );
    await userSession.type(
      screen.getByLabelText("Teléfono / WhatsApp"),
      "+584120000000"
    );
    await userSession.type(screen.getByLabelText("Ciudad / Estado"), "Caracas");
    await userSession.type(
      screen.getByLabelText("Dirección de destino"),
      "Av. Principal"
    );

    const submit = screen.getByRole("button", { name: "Confirmar pedido" });
    await waitFor(() => expect(submit).toBeEnabled());
    await userSession.click(submit);

    expect(createOrder).toHaveBeenCalledWith(
      expect.objectContaining({
        firstName: "Ana",
        items: [{ perfumeId: "perfume-1", decantId: "decant-1", quantity: 2 }],
        subtotal: 120,
        discount: 20,
        total: 105,
      }),
      expect.objectContaining({ onSuccess: expect.any(Function) })
    );
    expect(await screen.findByText(/pedido #10024/)).toBeInTheDocument();
  });
});
