import type { Supply } from "@prisma/client";
import { API_ROUTES } from "@/constants";
import type { ApiResult } from "@/modules/shared/types";
import type {
  SupplyMovementInput,
  UpdateSupplyPayload,
} from "@/modules/supplies/schema";
import type { SupplyMovementWithRelations } from "@/modules/supplies/types";
import { getAuthHeaders } from "./auth-headers";
import {
  createResource,
  deleteResource,
  deleteResources,
  updateResource,
} from "./crud";

export function createSupply(data: unknown, token?: string) {
  return createResource<Supply>(
    API_ROUTES.SUPPLIES,
    data,
    "No pudimos crear el insumo.",
    token
  );
}

export function updateSupply(
  id: string,
  data: UpdateSupplyPayload,
  token?: string
) {
  return updateResource<Supply>(
    API_ROUTES.SUPPLIES,
    id,
    data,
    "No pudimos actualizar el insumo.",
    token
  );
}

export function deleteSupply(id: string, token?: string) {
  return deleteResource(
    API_ROUTES.SUPPLIES,
    id,
    "No pudimos eliminar el insumo.",
    token
  );
}

export function deleteSupplies(ids: string[], token?: string) {
  return deleteResources(
    API_ROUTES.SUPPLIES,
    ids,
    "No pudimos eliminar los insumos seleccionados.",
    token
  );
}

export async function registerSupplyMovement(
  supplyId: string,
  data: SupplyMovementInput,
  token?: string
): Promise<ApiResult<SupplyMovementWithRelations>> {
  try {
    const response = await fetch(
      `${API_ROUTES.SUPPLIES}/${encodeURIComponent(supplyId)}/movements`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(token),
        },
        body: JSON.stringify(data),
      }
    );
    const json = await response.json().catch(() => ({}));

    if (typeof json === "object" && json !== null && "success" in json) {
      return json as ApiResult<SupplyMovementWithRelations>;
    }
    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: json.message ?? "No pudimos registrar el movimiento.",
        errors: json.errors,
      };
    }

    return { success: true, status: response.status, data: json };
  } catch {
    return {
      success: false,
      status: 500,
      message: "No pudimos conectar con el servidor. Inténtalo de nuevo.",
    };
  }
}
