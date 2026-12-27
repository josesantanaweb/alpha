import { describe, expect, it } from "vitest";
import { CreateCouponSchema } from "../schema";
import { DiscountType, type CouponData } from "../types";
import { calculateCouponDiscount } from "./calculate-discount";
import { getCouponValidationError } from "./validate-coupon";

const baseCoupon: CouponData = {
  id: "123e4567-e89b-42d3-a456-426614174000",
  code: "AURA20",
  type: DiscountType.PERCENTAGE,
  value: 20,
  minPurchase: null,
  maxUses: null,
  usedCount: 0,
  expiresAt: null,
  isActive: true,
  createdAt: new Date("2026-01-01"),
  updatedAt: new Date("2026-01-01"),
};

describe("coupon discounts", () => {
  it("calculates percentage discounts and rounds to cents", () => {
    expect(calculateCouponDiscount(baseCoupon, 100)).toBe(20);
    expect(calculateCouponDiscount({ ...baseCoupon, value: 10 }, 99.99)).toBe(
      10
    );
  });

  it("caps fixed discounts at the products total", () => {
    expect(
      calculateCouponDiscount(
        { ...baseCoupon, type: DiscountType.FIXED, value: 50 },
        40
      )
    ).toBe(40);
  });

  it("does not discount below the minimum purchase", () => {
    expect(
      calculateCouponDiscount({ ...baseCoupon, minPurchase: 100 }, 99)
    ).toBe(0);
  });
});

describe("coupon validation", () => {
  it("accepts an active and available coupon", () => {
    expect(getCouponValidationError(baseCoupon, 100)).toBeNull();
  });

  it("rejects inactive, expired and exhausted coupons", () => {
    expect(
      getCouponValidationError({ ...baseCoupon, isActive: false }, 100)
    ).toBe("Este cupón está inactivo.");
    expect(
      getCouponValidationError(
        { ...baseCoupon, expiresAt: new Date("2026-01-02") },
        100,
        new Date("2026-01-03")
      )
    ).toBe("Este cupón ha expirado.");
    expect(
      getCouponValidationError(
        { ...baseCoupon, maxUses: 10, usedCount: 10 },
        100
      )
    ).toBe("Este cupón ya alcanzó su límite de usos.");
  });

  it("rejects a purchase below the minimum", () => {
    expect(
      getCouponValidationError({ ...baseCoupon, minPurchase: 100 }, 99)
    ).toContain("compra mínima");
  });
});

describe("CreateCouponSchema", () => {
  it("normalizes codes to uppercase", () => {
    const result = CreateCouponSchema.parse({
      code: "aura20",
      type: DiscountType.PERCENTAGE,
      value: 20,
    });

    expect(result.code).toBe("AURA20");
    expect(result.isActive).toBe(true);
  });

  it("rejects percentages above 100", () => {
    const result = CreateCouponSchema.safeParse({
      code: "INVALIDO",
      type: DiscountType.PERCENTAGE,
      value: 101,
    });

    expect(result.success).toBe(false);
    expect(result.error?.flatten().fieldErrors.value).toContain(
      "El porcentaje no puede superar 100"
    );
  });
});
