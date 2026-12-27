import type { Coupon } from "@prisma/client";

export const DiscountType = {
  PERCENTAGE: "PERCENTAGE",
  FIXED: "FIXED",
} as const;

export type DiscountType = (typeof DiscountType)[keyof typeof DiscountType];

export type CouponData = Omit<Coupon, "value" | "minPurchase"> & {
  value: number;
  minPurchase: number | null;
};

export type AppliedCoupon = Pick<
  CouponData,
  "code" | "type" | "value" | "minPurchase"
> & {
  discountAmount: number;
};
