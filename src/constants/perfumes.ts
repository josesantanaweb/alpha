import type { NoteStage, PerfumeType } from "@prisma/client";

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
