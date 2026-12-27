import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { DiscountType } from "@/modules/coupons/types";
import { useCartStore } from "../store";
import { DiscountCodeForm } from "./discount-code-form";

const { validateCouponCodeMock } = vi.hoisted(() => ({
  validateCouponCodeMock: vi.fn(),
}));

vi.mock("@/lib/api/coupons", () => ({
  validateCouponCode: validateCouponCodeMock,
}));

const renderForm = (subtotal = 200) => {
  const queryClient = new QueryClient({
    defaultOptions: { mutations: { retry: false } },
  });

  return render(
    <QueryClientProvider client={queryClient}>
      <DiscountCodeForm subtotal={subtotal} />
    </QueryClientProvider>
  );
};

describe("DiscountCodeForm", () => {
  beforeEach(() => {
    validateCouponCodeMock.mockReset();
    useCartStore.setState({ items: [], appliedCoupon: null });
  });

  it("validates and applies a coupon", async () => {
    const user = userEvent.setup();
    validateCouponCodeMock.mockResolvedValue({
      success: true,
      status: 200,
      data: {
        code: "AURA20",
        type: DiscountType.PERCENTAGE,
        value: 20,
        minPurchase: null,
        discountAmount: 40,
      },
    });
    renderForm();

    await user.type(screen.getByLabelText("Código de descuento"), "aura20");
    await user.click(screen.getByRole("button", { name: "Aplicar" }));

    expect(await screen.findByRole("status")).toHaveTextContent(
      "Cupón AURA20 aplicado"
    );
    expect(screen.getByRole("status")).toHaveTextContent("Ahorras");
    expect(validateCouponCodeMock).toHaveBeenCalledWith({
      code: "aura20",
      subtotal: 200,
    });
    expect(useCartStore.getState().appliedCoupon?.code).toBe("AURA20");

    await user.click(screen.getByRole("button", { name: "Quitar cupón" }));
    expect(useCartStore.getState().appliedCoupon).toBeNull();
    expect(screen.getByRole("button", { name: "Aplicar" })).toBeVisible();
  });

  it("shows the API validation error", async () => {
    const user = userEvent.setup();
    validateCouponCodeMock.mockResolvedValue({
      success: false,
      status: 400,
      message: "Este cupón ha expirado.",
    });
    renderForm();

    await user.type(screen.getByLabelText("Código de descuento"), "VENCIDO");
    await user.click(screen.getByRole("button", { name: "Aplicar" }));

    expect(await screen.findByRole("alert")).toHaveTextContent(
      "Este cupón ha expirado."
    );
    expect(useCartStore.getState().appliedCoupon).toBeNull();
  });

  it("warns when the cart no longer reaches the minimum purchase", async () => {
    useCartStore.setState({
      appliedCoupon: {
        code: "AURA20",
        type: DiscountType.PERCENTAGE,
        value: 20,
        minPurchase: 300,
        discountAmount: 60,
      },
    });
    renderForm(200);

    expect(await screen.findByRole("alert")).toHaveTextContent("compra mínima");
    await waitFor(() =>
      expect(screen.getByRole("status")).not.toHaveTextContent("Ahorras")
    );
  });
});
