import { API_ROUTES } from "@/constants";
import type {
  CatalogPurchaseItemInput,
  ReceivePurchaseOrderInput,
  UpdatePurchaseOrderPayload,
} from "@/modules/procurement/schema";
import type {
  PurchaseOrderData,
  PurchaseStatus,
} from "@/modules/procurement/types";
import type { ApiResult } from "@/modules/shared/types";
import { getAuthHeaders } from "./auth-headers";
import {
  createResource,
  deleteResource,
  deleteResources,
  updateResource,
} from "./crud";

export function createPurchaseOrder(data: unknown, token?: string) {
  return createResource<PurchaseOrderData>(
    API_ROUTES.PROCUREMENT,
    data,
    "No pudimos crear la compra.",
    token
  );
}

export function updatePurchaseOrder(
  id: string,
  data: UpdatePurchaseOrderPayload,
  token?: string
) {
  return updateResource<PurchaseOrderData>(
    API_ROUTES.PROCUREMENT,
    id,
    data,
    "No pudimos actualizar la compra.",
    token
  );
}

export function deletePurchaseOrder(id: string, token?: string) {
  return deleteResource(
    API_ROUTES.PROCUREMENT,
    id,
    "No pudimos eliminar la compra.",
    token
  );
}

export function deletePurchaseOrders(ids: string[], token?: string) {
  return deleteResources(
    API_ROUTES.PROCUREMENT,
    ids,
    "No pudimos eliminar las compras.",
    token
  );
}

async function postPurchaseAction<T>(
  id: string,
  action: "status" | "receive" | "catalog",
  data: unknown,
  errorMessage: string,
  token?: string
): Promise<ApiResult<T>> {
  try {
    const response = await fetch(
      `${API_ROUTES.PROCUREMENT}/${encodeURIComponent(id)}/${action}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(token),
        },
        body: JSON.stringify(data),
      }
    );
    const result = (await response.json().catch(() => null)) as ApiResult<T> | null;
    if (result && typeof result.success === "boolean") return result;

    return {
      success: false,
      status: response.status,
      message: errorMessage,
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "No pudimos conectar con el servidor. Inténtalo de nuevo.",
    };
  }
}

export function updatePurchaseOrderStatus(
  id: string,
  status: PurchaseStatus,
  token?: string
) {
  return postPurchaseAction<PurchaseOrderData>(
    id,
    "status",
    { status },
    "No pudimos actualizar el estado.",
    token
  );
}

export function receivePurchaseOrder(
  id: string,
  data: ReceivePurchaseOrderInput,
  token?: string
) {
  return postPurchaseAction<PurchaseOrderData>(
    id,
    "receive",
    data,
    "No pudimos registrar la recepción.",
    token
  );
}

export function catalogPurchaseItem(
  id: string,
  data: CatalogPurchaseItemInput,
  token?: string
) {
  return postPurchaseAction<PurchaseOrderData>(
    id,
    "catalog",
    data,
    "No pudimos añadir el perfume al catálogo.",
    token
  );
}
