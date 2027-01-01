import { mkdir } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import sharp from "sharp";
import {
  FRAGRANTICA_IMAGE_BASE_URL,
  PERFUME_IMAGE_DOWNLOAD_TIMEOUT_MS,
  PERFUME_IMAGE_FILE_DIRECTORY,
  PERFUME_IMAGE_PUBLIC_DIRECTORY,
  PERFUME_IMAGE_WEBP_QUALITY,
} from "@/constants";

export function getFragranticaImageUrl(sourceUrl: string): string {
  const url = new URL(sourceUrl);
  const isFragrantica = ["fragrantica.com", "fragrantica.es"].some(
    (domain) => url.hostname === domain || url.hostname.endsWith(`.${domain}`)
  );

  if (!isFragrantica) {
    throw new Error("La fuente de la imagen debe ser una URL de Fragrantica.");
  }

  const match = url.pathname.match(/-(\d+)\.html\/?$/);
  if (!match) {
    throw new Error("La URL de Fragrantica no contiene un ID de perfume válido.");
  }

  return `${FRAGRANTICA_IMAGE_BASE_URL}.${match[1]}.webp`;
}

export async function downloadPerfumeImage(
  sourceUrl: string,
  slug: string
): Promise<string> {
  const response = await fetch(getFragranticaImageUrl(sourceUrl), {
    signal: AbortSignal.timeout(PERFUME_IMAGE_DOWNLOAD_TIMEOUT_MS),
  });

  if (!response.ok) {
    throw new Error(
      `No se pudo descargar la imagen de Fragrantica (${response.status}).`
    );
  }

  const outputPath = resolve(
    process.cwd(),
    PERFUME_IMAGE_FILE_DIRECTORY,
    `${slug}.webp`
  );
  await mkdir(dirname(outputPath), { recursive: true });
  await sharp(Buffer.from(await response.arrayBuffer()))
    .webp({ quality: PERFUME_IMAGE_WEBP_QUALITY })
    .toFile(outputPath);

  return `${PERFUME_IMAGE_PUBLIC_DIRECTORY}/${slug}.webp`;
}
