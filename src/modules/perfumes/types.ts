import { Prisma } from "@prisma/client";
import { PaginationParams } from "@/modules/shared/types";

export type PerfumeCard = Prisma.PerfumeGetPayload<{
  include: { designer: true };
}>;

export type SimilarAccordCard = PerfumeCard & {
  sharedAccords: { id: string; name: string; percentage: number }[];
  sharedCount: number;
};

export type PerfumeWithAccords = Prisma.PerfumeGetPayload<{
  include: {
    designer: true;
    accords: { include: { accord: true } };
  };
}>;

export type AdminPerfume = Prisma.PerfumeGetPayload<{
  include: {
    designer: true;
    decants: true;
    accords: { include: { accord: true } };
    notes: { include: { note: true } };
  };
}>;

export type PerfumeNoteWithNote = Prisma.PerfumeNoteGetPayload<{
  include: { note: true };
}>;

export type PerfumeWithRelations = Prisma.PerfumeGetPayload<{
  include: {
    decants: true;
    accords: { include: { accord: true } };
    designer: true;
    season: true;
    timeOfDay: true;
    longevity: true;
    feeling: true;
    sillage: true;
    projection: true;
    notes: { include: { note: true } };
  };
}>;

export interface GetPerfumesParams extends PaginationParams {
  search?: string;
  accord?: string;
  noteId?: string;
  designer?: string;
  tag?: string;
  gender?: string;
  type?: string;
  priceMin?: string;
  priceMax?: string;
}

export enum VoteCategory {
  Season = "season",
  TimeOfDay = "timeOfDay",
  Longevity = "longevity",
  Sillage = "sillage",
  Projection = "projection",
  Feeling = "feeling",
}
