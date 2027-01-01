import type { NoteStage, PerfumeType } from "@prisma/client";

export const SIMILAR_ACCORDS_LIMIT = 50;
export const PERFUME_IMPORT_TRANSACTION_TIMEOUT_MS = 30_000;
export const PERFUME_IMAGE_DOWNLOAD_TIMEOUT_MS = 15_000;
export const PERFUME_IMAGE_FILE_DIRECTORY = "public/images/perfumes";
export const PERFUME_IMAGE_PUBLIC_DIRECTORY = "/images/perfumes";
export const PERFUME_IMAGE_WEBP_QUALITY = 85;
export const FRAGRANTICA_IMAGE_BASE_URL =
  "https://fimgs.net/mdimg/perfume-thumbs/dark-375x500";

export const PERFUME_TYPE_LABELS: Record<PerfumeType, string> = {
  ARABIC: "Árabe",
  DESIGNER: "Diseñador",
  NICHE: "Nicho",
};

export const NOTE_STAGE_LABELS: Record<NoteStage, string> = {
  TOP: "Salida",
  HEART: "Corazón",
  BASE: "Fondo",
};
