import { API_ROUTES } from "@/constants";
import type { ApiResult } from "@/modules/shared/types";
import { getAuthHeaders } from "./auth-headers";

export interface UploadedImage {
  url: string;
  key: string;
}

export async function uploadImage(
  file: File,
  prefix: string
): Promise<ApiResult<UploadedImage>> {
  try {
    const formData = new FormData();
    formData.append("images", file);
    formData.append("prefix", prefix);

    const response = await fetch(API_ROUTES.UPLOADS, {
      method: "POST",
      headers: getAuthHeaders(),
      body: formData,
    });
    const json = await response.json().catch(() => null);

    if (!response.ok) {
      return {
        success: false,
        status: response.status,
        message: json?.message ?? "No pudimos subir la imagen.",
      };
    }

    const uploadedImage = Array.isArray(json) ? json[0] : undefined;
    if (!uploadedImage?.url) {
      return {
        success: false,
        status: 500,
        message: "El servidor no devolvió la URL de la imagen.",
      };
    }

    return {
      success: true,
      status: response.status,
      data: uploadedImage,
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "No pudimos conectar con el servidor. Inténtalo de nuevo.",
    };
  }
}
