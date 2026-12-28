import { API_ROUTES } from "@/constants";
import type { ApiResult } from "@/modules/shared/types";
import type {
  ApplyCouponInput,
  CreateCouponInput,
  UpdateCouponInput,
} from "@/modules/coupons/schema";
import type { AppliedCoupon, CouponData } from "@/modules/coupons/types";
import {
  createResource,
  deleteResource,
  deleteResources,
  updateResource,
} from "./crud";

export function createCoupon(
  data: CreateCouponInput,
  token?: string
): Promise<ApiResult<CouponData>> {
  return createResource(
    API_ROUTES.COUPONS,
    data,
    "Error al crear el cupón.",
    token
  );
}

export function updateCoupon(
  id: string,
  data: Omit<UpdateCouponInput, "id">,
  token?: string
): Promise<ApiResult<CouponData>> {
  return updateResource(
    API_ROUTES.COUPONS,
    id,
    data,
    "Error al actualizar el cupón.",
    token
  );
}

export function deleteCoupon(
  id: string,
  token?: string
): Promise<ApiResult<null>> {
  return deleteResource(
    API_ROUTES.COUPONS,
    id,
    "Error al eliminar el cupón.",
    token
  );
}

export async function validateCouponCode(
  data: ApplyCouponInput
): Promise<ApiResult<AppliedCoupon>> {
  try {
    const response = await fetch(API_ROUTES.COUPON_VALIDATE, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const result = (await response.json()) as ApiResult<AppliedCoupon>;
    return result;
  } catch {
    return {
      success: false,
      status: 500,
      message: "No pudimos conectar con el servidor. Inténtalo de nuevo.",
    };
  }
}

export function deleteCoupons(
  ids: string[],
  token?: string
): Promise<ApiResult<null>> {
  return deleteResources(
    API_ROUTES.COUPONS,
    ids,
    "Error al eliminar los cupones.",
    token
  );
}
