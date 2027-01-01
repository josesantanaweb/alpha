import { Prisma } from "@prisma/client";
import type { GetPerfumesParams } from "../types";

export function buildPerfumeWhere(
  params: GetPerfumesParams
): Prisma.PerfumeWhereInput {
  const where: Prisma.PerfumeWhereInput = { isPublished: true };

  if (params.search) {
    where.name = { contains: params.search, mode: "insensitive" };
  }

  if (params.accord) {
    where.accords = {
      some: {
        accord: { name: { equals: params.accord, mode: "insensitive" } },
      },
    };
  }

  if (params.noteId) {
    where.notes = { some: { noteId: params.noteId } };
  }

  if (params.designer) {
    where.designer = {
      name: { equals: params.designer, mode: "insensitive" },
    };
  }

  if (params.tag) {
    where.tags = {
      some: { name: { equals: params.tag, mode: "insensitive" } },
    };
  }

  if (params.gender) {
    where.gender = params.gender as Prisma.EnumGenderFilter["equals"];
  }

  if (params.type) {
    where.type = params.type as Prisma.EnumPerfumeTypeFilter["equals"];
  }

  if (params.priceMin || params.priceMax) {
    where.price = {};
    if (params.priceMin) {
      where.price.gte = Number(params.priceMin);
    }
    if (params.priceMax) {
      where.price.lte = Number(params.priceMax);
    }
  }

  return where;
}
