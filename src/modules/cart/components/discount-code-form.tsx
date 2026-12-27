"use client";

import { useState, type FormEvent, type ReactElement } from "react";
import { CheckCircle2, Loader2, X } from "lucide-react";
import { Button, Input } from "@/modules/shared/components/ui";
import { formatUsd } from "@/modules/shared/utils/format-price";
import { useValidateCoupon } from "@/modules/coupons/hooks";
import { DiscountType } from "@/modules/coupons/types";
import { calculateCouponDiscount } from "@/modules/coupons/utils";
import { useCartStore } from "../store";

type DiscountCodeFormProps = {
  subtotal: number;
};

export const DiscountCodeForm = ({
  subtotal,
}: DiscountCodeFormProps): ReactElement => {
  const appliedCoupon = useCartStore((state) => state.appliedCoupon);
  const setAppliedCoupon = useCartStore((state) => state.setAppliedCoupon);
  const removeCoupon = useCartStore((state) => state.removeCoupon);
  const { mutateAsync, isPending } = useValidateCoupon();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");

  const handleApply = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = code.trim();
    if (!trimmed) return;

    setError("");
    try {
      const coupon = await mutateAsync({ code: trimmed, subtotal });
      setAppliedCoupon(coupon);
      setCode("");
    } catch (validationError: unknown) {
      setError(
        validationError instanceof Error
          ? validationError.message
          : "No pudimos validar el cupón."
      );
    }
  };

  if (appliedCoupon) {
    const discountAmount = calculateCouponDiscount(appliedCoupon, subtotal);
    const isBelowMinimum =
      appliedCoupon.minPurchase !== null &&
      subtotal < appliedCoupon.minPurchase;

    return (
      <div className="flex flex-col gap-2">
        <div
          role="status"
          className="bg-success/10 flex items-center gap-3 rounded-lg px-3 py-2.5"
        >
          <CheckCircle2 className="text-success shrink-0" size={18} />
          <div className="min-w-0 flex-1">
            <p className="text-success text-sm font-semibold">
              Cupón {appliedCoupon.code} aplicado
            </p>
            <p className="text-body text-xs">
              {appliedCoupon.type === DiscountType.PERCENTAGE
                ? `${appliedCoupon.value}% de descuento`
                : `${formatUsd(appliedCoupon.value)} de descuento`}
              {!isBelowMinimum && ` · Ahorras ${formatUsd(discountAmount)}`}
            </p>
          </div>
          <button
            type="button"
            aria-label="Quitar cupón"
            onClick={removeCoupon}
            className="text-body hover:text-foreground cursor-pointer p-1"
          >
            <X size={17} />
          </button>
        </div>
        {isBelowMinimum && (
          <p role="alert" className="text-error text-xs">
            Agrega productos para alcanzar la compra mínima de{" "}
            {formatUsd(appliedCoupon.minPurchase ?? 0)} o quita el cupón.
          </p>
        )}
      </div>
    );
  }

  return (
    <form onSubmit={handleApply} className="flex flex-col gap-2">
      <div className="flex items-center gap-3">
        <Input
          value={code}
          onChange={(event) => setCode(event.target.value)}
          placeholder="Código de descuento"
          aria-label="Código de descuento"
          className="h-10 flex-2 text-sm"
          disabled={isPending}
          maxLength={50}
        />
        <Button
          type="submit"
          disabled={!code.trim() || isPending}
          className="h-10 flex-1 text-sm"
        >
          {isPending && <Loader2 className="animate-spin" size={15} />}
          {isPending ? "Validando..." : "Aplicar"}
        </Button>
      </div>
      {error && (
        <p role="alert" className="text-error text-xs">
          {error}
        </p>
      )}
    </form>
  );
};
