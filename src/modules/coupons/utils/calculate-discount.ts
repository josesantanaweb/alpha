import { DiscountType } from "../types";

const roundCurrency = (value: number) => Math.round(value * 100) / 100;

export function calculateCouponDiscount(
  coupon: { type: DiscountType; value: number; minPurchase?: number | null },
  subtotal: number
): number {
  if (coupon.minPurchase != null && subtotal < coupon.minPurchase) return 0;

  const discount =
    coupon.type === DiscountType.PERCENTAGE
      ? subtotal * (coupon.value / 100)
      : coupon.value;

  return Math.min(roundCurrency(discount), roundCurrency(subtotal));
}
