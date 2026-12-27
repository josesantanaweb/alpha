"use client";

import { useMutation } from "@tanstack/react-query";
import { validateCouponCode } from "@/lib/api/coupons";
import type { ApplyCouponInput } from "../schema";

export const useValidateCoupon = () =>
  useMutation({
    mutationFn: async (data: ApplyCouponInput) => {
      const result = await validateCouponCode(data);
      if (!result.success || !result.data) {
        throw new Error(result.message ?? "No pudimos validar el cupón.");
      }
      return result.data;
    },
  });
