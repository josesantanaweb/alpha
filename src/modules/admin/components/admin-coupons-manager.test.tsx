import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth } from "@/modules/auth/store";
import { DiscountType } from "@/modules/coupons/types";
import { AdminCouponsManager } from "./admin-coupons-manager";

const {
  refreshMock,
  toastSuccessMock,
  createCouponMock,
  updateCouponMock,
  deleteCouponMock,
} = vi.hoisted(() => ({
    refreshMock: vi.fn(),
    toastSuccessMock: vi.fn(),
    createCouponMock: vi.fn(),
    updateCouponMock: vi.fn(),
    deleteCouponMock: vi.fn(),
  }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ refresh: refreshMock }),
}));

vi.mock("react-hot-toast", () => ({
  default: { success: toastSuccessMock },
}));

vi.mock("@/lib/api/coupons", () => ({
  createCoupon: createCouponMock,
  updateCoupon: updateCouponMock,
  deleteCoupon: deleteCouponMock,
  deleteCoupons: vi.fn(),
}));

describe("AdminCouponsManager", () => {
  beforeEach(() => {
    refreshMock.mockReset();
    toastSuccessMock.mockReset();
    createCouponMock.mockReset();
    useAuth.setState({ token: "admin-token" });
  });

  it("creates a percentage coupon with normalized values", async () => {
    const user = userEvent.setup();
    createCouponMock.mockResolvedValue({
      success: true,
      status: 201,
      data: {},
    });
    render(<AdminCouponsManager coupons={[]} />);

    await user.click(screen.getByRole("button", { name: "Agregar cupón" }));
    await user.type(screen.getByLabelText("Código"), "aura20");
    await user.type(screen.getByLabelText("Descuento"), "20");
    await user.type(screen.getByLabelText("Compra mínima (USD)"), "100");
    await user.type(screen.getByLabelText("Límite de usos"), "50");
    await user.click(screen.getByRole("button", { name: "Crear cupón" }));

    await waitFor(() => expect(refreshMock).toHaveBeenCalledOnce());
    expect(createCouponMock).toHaveBeenCalledWith(
      {
        code: "AURA20",
        type: DiscountType.PERCENTAGE,
        value: 20,
        minPurchase: 100,
        maxUses: 50,
        expiresAt: null,
        isActive: true,
      },
      "admin-token"
    );
    expect(toastSuccessMock).toHaveBeenCalledWith(
      "Cupón creado correctamente."
    );
  });
});
