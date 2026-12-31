import { API_ROUTES } from "@/constants";
import type { ApiResult } from "@/modules/shared/types";
import type { ApplyCatalogPricingInput } from "@/modules/pricing-calculator/schema";
import type { ApplyCatalogPricingResult } from "@/modules/pricing-calculator/types";
import { getAuthHeaders } from "./auth-headers";

export async function applyCatalogPrices(
  data: ApplyCatalogPricingInput,
  token?: string
): Promise<ApiResult<ApplyCatalogPricingResult>> {
  try {
    const response = await fetch(API_ROUTES.PRICING_CALCULATOR_APPLY, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(token),
      },
      body: JSON.stringify(data),
    });
    const json = (await response
      .json()
      .catch(() => null)) as ApiResult<ApplyCatalogPricingResult> | null;

    if (json && typeof json.success === "boolean") return json;

    return {
      success: false,
      status: response.status,
      message: "No pudimos actualizar los precios.",
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "No pudimos conectar con el servidor. Inténtalo de nuevo.",
    };
  }
}
