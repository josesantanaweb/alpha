"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import { applyCatalogPrices } from "@/lib/api/pricing-calculator";
import { useAuth } from "@/modules/auth/store";
import type { ApplyCatalogPricingInput } from "../schema";

export function useApplyPricing() {
  const queryClient = useQueryClient();
  const token = useAuth((state) => state.token);

  return useMutation({
    mutationFn: async (data: ApplyCatalogPricingInput) => {
      if (!token) throw new Error("Debes iniciar sesión como administrador.");

      const result = await applyCatalogPrices(data, token);
      if (!result.success) {
        throw new Error(result.message ?? "No pudimos actualizar los precios.");
      }
      return result.data;
    },
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["perfumes"] }),
        queryClient.invalidateQueries({ queryKey: ["decants"] }),
      ]);
    },
  });
}
