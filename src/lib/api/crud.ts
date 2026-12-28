import type { ApiResult } from "@/modules/shared/types";
import { getAuthHeaders } from "./auth-headers";

async function requestResource<T>(
  url: string,
  method: "POST" | "PUT",
  data: unknown,
  errorMessage: string,
  token?: string
): Promise<ApiResult<T>> {
  try {
    const response = await fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json",
        ...getAuthHeaders(token),
      },
      body: JSON.stringify(data),
    });
    const json = await response.json().catch(() => ({}));

    if (typeof json === "object" && json !== null && "success" in json) {
      return json as ApiResult<T>;
    }

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: json.message ?? errorMessage,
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

export function createResource<T>(
  url: string,
  data: unknown,
  errorMessage: string,
  token?: string
): Promise<ApiResult<T>> {
  return requestResource<T>(url, "POST", data, errorMessage, token);
}

export function updateResource<T>(
  url: string,
  id: string,
  data: unknown,
  errorMessage: string,
  token?: string
): Promise<ApiResult<T>> {
  return requestResource<T>(
    `${url}/${encodeURIComponent(id)}`,
    "PUT",
    data,
    errorMessage,
    token
  );
}

async function requestDelete(
  url: string,
  errorMessage: string,
  token?: string,
  ids?: string[]
): Promise<ApiResult<null>> {
  try {
    const response = await fetch(url, {
      method: "DELETE",
      headers: {
        ...(ids ? { "Content-Type": "application/json" } : {}),
        ...getAuthHeaders(token),
      },
      ...(ids ? { body: JSON.stringify({ ids }) } : {}),
    });
    const json = await response.json().catch(() => ({}));

    if (typeof json === "object" && json !== null && "success" in json) {
      return json as ApiResult<null>;
    }

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: json.message ?? errorMessage,
      };
    }

    return {
      success: true,
      status: response.status,
      data: null,
      message: json.message,
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "No pudimos conectar con el servidor. Inténtalo de nuevo.",
    };
  }
}

export function deleteResource(
  url: string,
  id: string,
  errorMessage: string,
  token?: string
): Promise<ApiResult<null>> {
  return requestDelete(`${url}/${encodeURIComponent(id)}`, errorMessage, token);
}

export function deleteResources(
  url: string,
  ids: string[],
  errorMessage: string,
  token?: string
): Promise<ApiResult<null>> {
  return requestDelete(url, errorMessage, token, ids);
}
