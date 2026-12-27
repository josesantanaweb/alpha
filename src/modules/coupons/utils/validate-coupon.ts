import { formatUsd } from "@/modules/shared/utils/format-price";
import type { CouponData } from "../types";

export function getCouponValidationError(
  coupon: CouponData | null,
  subtotal: number,
  now = new Date()
): string | null {
  if (!coupon) return "El cupón no existe.";
  if (!coupon.isActive) return "Este cupón está inactivo.";
  if (coupon.expiresAt && coupon.expiresAt <= now) {
    return "Este cupón ha expirado.";
  }
  if (coupon.maxUses !== null && coupon.usedCount >= coupon.maxUses) {
    return "Este cupón ya alcanzó su límite de usos.";
  }
  if (coupon.minPurchase !== null && subtotal < coupon.minPurchase) {
    return `Este cupón requiere una compra mínima de ${formatUsd(coupon.minPurchase)}.`;
  }

  return null;
}
