import type { ApiResult } from "@/modules/shared/types";

async function requestResource<T>(
  url: string,
  method: "POST" | "PUT",
  data: unknown,
  errorMessage: string
): Promise<ApiResult<T>> {
  try {
    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await response.json().catch(() => ({}));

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
  errorMessage: string
): Promise<ApiResult<T>> {
  return requestResource<T>(url, "POST", data, errorMessage);
}

export function updateResource<T>(
  url: string,
  id: string,
  data: unknown,
  errorMessage: string
): Promise<ApiResult<T>> {
  return requestResource<T>(
    `${url}/${encodeURIComponent(id)}`,
    "PUT",
    data,
    errorMessage
  );
}

export async function deleteResource(
  url: string,
  id: string,
  errorMessage: string
): Promise<ApiResult<null>> {
  try {
    const response = await fetch(`${url}/${encodeURIComponent(id)}`, {
      method: "DELETE",
    });
    const json = await response.json().catch(() => ({}));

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
