import "server-only";
import { randomUUID } from "node:crypto";
import type { UploadApiResponse } from "cloudinary";
import { cloudinary } from "@/lib/cloudinary";
import type { ApiResult } from "@/modules/shared/types";
import { ALLOWED_MIME_TYPES, MAX_FILE_SIZE, MAX_FILES } from "./schema";

type UploadResult = { url: string; key: string };

function validateFiles(files: File[]): ApiResult<File[]> {
  if (files.length === 0) {
    return {
      success: false,
      status: 400,
      message: "Debe enviar al menos una imagen.",
    };
  }

  if (files.length > MAX_FILES) {
    return {
      success: false,
      status: 400,
      message: `Máximo ${MAX_FILES} imágenes por solicitud.`,
    };
  }

  const invalidType = files.find(
    (f) =>
      !ALLOWED_MIME_TYPES.includes(
        f.type as (typeof ALLOWED_MIME_TYPES)[number]
      )
  );
  if (invalidType) {
    return {
      success: false,
      status: 400,
      message: `Formato no soportado: "${invalidType.type}". Use JPEG, PNG, WebP, AVIF o GIF.`,
    };
  }

  const tooLarge = files.find((f) => f.size > MAX_FILE_SIZE);
  if (tooLarge) {
    return {
      success: false,
      status: 400,
      message: `El archivo "${tooLarge.name}" excede el tamaño máximo de 10 MB.`,
    };
  }

  return { success: true, status: 200, data: files };
}

export async function upload(
  files: File[],
  prefix?: string
): Promise<ApiResult<UploadResult[]>> {
  const validation = validateFiles(files);
  if (!validation.success) return validation;

  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    return {
      success: false,
      status: 500,
      message: "Error de configuración del servidor de archivos.",
    };
  }

  try {
    const results = await Promise.all(
      validation.data.map(async (file) => {
        const buffer = Buffer.from(await file.arrayBuffer());
        const result = await new Promise<UploadApiResponse>(
          (resolve, reject) => {
            const uploadStream = cloudinary.uploader.upload_stream(
              {
                folder: prefix,
                public_id: randomUUID(),
                resource_type: "image",
                overwrite: false,
              },
              (error, uploadResult) => {
                if (error) {
                  reject(new Error(error.message));
                  return;
                }
                if (!uploadResult) {
                  reject(new Error("Cloudinary no devolvió la imagen subida."));
                  return;
                }
                resolve(uploadResult);
              }
            );

            uploadStream.end(buffer);
          }
        );

        return { url: result.secure_url, key: result.public_id };
      })
    );

    return { success: true, status: 201, data: results };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error al subir las imágenes.",
    };
  }
}
