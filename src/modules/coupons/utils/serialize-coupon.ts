import type { Coupon } from "@prisma/client";
import type { AppliedCoupon, CouponData } from "../types";
import { calculateCouponDiscount } from "./calculate-discount";

export function serializeCoupon(coupon: Coupon): CouponData {
  return {
    ...coupon,
    value: Number(coupon.value),
    minPurchase:
      coupon.minPurchase === null ? null : Number(coupon.minPurchase),
  };
}

export function toAppliedCoupon(
  coupon: CouponData,
  subtotal: number
): AppliedCoupon {
  return {
    code: coupon.code,
    type: coupon.type,
    value: coupon.value,
    minPurchase: coupon.minPurchase,
    discountAmount: calculateCouponDiscount(coupon, subtotal),
  };
}
