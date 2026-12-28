import { Prisma, type Perfume } from "@prisma/client";
import { API_ROUTES } from "@/constants";
import type { ApiResult } from "@/modules/shared/types";
import type {
  CreatePerfumeInput,
  UpdatePerfumePayload,
} from "@/modules/perfumes/schema";
import { getAuthHeaders } from "./auth-headers";
import { deleteResources } from "./crud";

export interface GetPerfumesParams {
  search?: string;
  accord?: string;
  designer?: string;
  tag?: string;
  gender?: string;
  type?: string;
  priceMin?: number;
  priceMax?: number;
  limit?: number;
  offset?: number;
}

export async function getPerfumes(
  params: GetPerfumesParams = {}
): Promise<
  Prisma.PerfumeGetPayload<{ include: { designer: true; accords: true } }>[]
> {
  const searchParams = new URLSearchParams();

  if (params.limit) searchParams.set("limit", String(params.limit));
  if (params.offset) searchParams.set("offset", String(params.offset));
  if (params.search) searchParams.set("search", params.search);
  if (params.accord) searchParams.set("accord", params.accord);
  if (params.designer) searchParams.set("designer", params.designer);
  if (params.tag) searchParams.set("tag", params.tag);
  if (params.gender) searchParams.set("gender", params.gender);
  if (params.type) searchParams.set("type", params.type);
  if (params.priceMin) searchParams.set("priceMin", String(params.priceMin));
  if (params.priceMax) searchParams.set("priceMax", String(params.priceMax));

  const response = await fetch(
    `${API_ROUTES.PERFUMES}?${searchParams.toString()}`
  );

  if (!response.ok) {
    throw new Error("Error al obtener los perfumes.");
  }

  const json = await response.json();
  return json.data;
}

export async function createPerfume(
  data: CreatePerfumeInput
): Promise<ApiResult<Perfume>> {
  try {
    const response = await fetch(API_ROUTES.PERFUMES, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(),
      },
      body: JSON.stringify(data),
    });
    const json = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: json.message ?? "Error al crear el perfume.",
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

export async function updatePerfume(
  id: string,
  data: UpdatePerfumePayload
): Promise<ApiResult<Perfume>> {
  try {
    const response = await fetch(
      `${API_ROUTES.PERFUMES}/${encodeURIComponent(id)}`,
      {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify(data),
      }
    );
    const json = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: json.message ?? "Error al actualizar el perfume.",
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

export async function deletePerfume(id: string): Promise<ApiResult<null>> {
  try {
    const response = await fetch(
      `${API_ROUTES.PERFUMES}/${encodeURIComponent(id)}`,
      { method: "DELETE", headers: getAuthHeaders() }
    );
    const json = await response.json().catch(() => ({}));

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: json.message ?? "Error al eliminar el perfume.",
      };
    }

    return {
      success: true,
      status: response.status,
      data: null,
      message: json.message ?? "Perfume eliminado con éxito.",
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "No pudimos conectar con el servidor. Inténtalo de nuevo.",
    };
  }
}

export function deletePerfumes(ids: string[]): Promise<ApiResult<null>> {
  return deleteResources(
    API_ROUTES.PERFUMES,
    ids,
    "Error al eliminar los perfumes."
  );
}
