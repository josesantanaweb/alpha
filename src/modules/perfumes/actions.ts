import "server-only";
import { revalidatePath } from "next/cache";
import { OrderStatus, Perfume, Prisma } from "@prisma/client";
import { SIMILAR_ACCORDS_LIMIT } from "@/constants";
import { db, isPrismaError } from "@/lib/db";
import { ApiResult, PaginatedResult } from "@/modules/shared/types";
import {
  CreatePerfumeSchema,
  UpdatePerfumeSchema,
  type CreatePerfumeInput,
} from "./schema";
import {
  VoteCategory,
  type AdminPerfume,
  type GetPerfumesParams,
  type PerfumeCard,
  type PerfumeWithRelations,
  type SimilarAccordCard,
} from "./types";
import { getPerfumeImagePath } from "./utils/get-perfume-image-path";
import { rankAccordMatches } from "./utils/rank-accord-matches";
import { buildPerfumeWhere } from "./utils/where";

export async function getAll(
  params: GetPerfumesParams = {}
): Promise<ApiResult<PaginatedResult<PerfumeWithRelations>>> {
  const limit = params.limit ?? 10;
  const offset = params.offset ?? 0;

  try {
    const whereConditions = buildPerfumeWhere(params);

    const [perfumes, total] = await Promise.all([
      db.perfume.findMany({
        where: whereConditions,
        orderBy: { name: "asc" },
        include: {
          decants: true,
          accords: { include: { accord: true } },
          designer: true,
          season: true,
          timeOfDay: true,
          longevity: true,
          feeling: true,
          sillage: true,
          projection: true,
          notes: { include: { note: true } },
        },
        take: limit,
        skip: offset,
      }),
      db.perfume.count({ where: whereConditions }),
    ]);

    const nextOffset = offset + limit;

    return {
      success: true,
      status: 200,
      data: {
        data: perfumes,
        total,
        limit,
        offset,
        nextPage: nextOffset < total ? nextOffset : null,
      },
    };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener los perfumes.",
    };
  }
}

export async function getAdminList(): Promise<ApiResult<AdminPerfume[]>> {
  try {
    const perfumes = await db.perfume.findMany({
      include: {
        designer: true,
        decants: true,
        accords: { include: { accord: true } },
        notes: { include: { note: true } },
      },
      orderBy: { createdAt: "desc" },
    });

    return { success: true, status: 200, data: perfumes };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener los perfumes para administración.",
    };
  }
}

export async function getCards(
  params: GetPerfumesParams = {},
  orderBy: Prisma.PerfumeOrderByWithRelationInput = { name: "asc" }
): Promise<ApiResult<PaginatedResult<PerfumeCard>>> {
  const limit = params.limit ?? 10;
  const offset = params.offset ?? 0;

  try {
    const where = buildPerfumeWhere(params);
    const [perfumes, total] = await Promise.all([
      db.perfume.findMany({
        where,
        orderBy,
        include: { designer: true },
        take: limit,
        skip: offset,
      }),
      db.perfume.count({ where }),
    ]);
    const nextOffset = offset + limit;

    return {
      success: true,
      status: 200,
      data: {
        data: perfumes,
        total,
        limit,
        offset,
        nextPage: nextOffset < total ? nextOffset : null,
      },
    };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener las tarjetas de perfumes.",
    };
  }
}

export async function getBestSellingCards(
  limit = 6
): Promise<ApiResult<PerfumeCard[]>> {
  try {
    const sales = await db.orderItem.groupBy({
      by: ["perfumeId"],
      where: {
        order: { status: { not: OrderStatus.CANCELLED } },
        perfume: { isPublished: true },
      },
      _sum: { quantity: true },
      orderBy: { _sum: { quantity: "desc" } },
      take: limit,
    });

    if (sales.length === 0) {
      const featured = await getCards({ limit }, { rating: "desc" });
      return featured.success
        ? { success: true, status: 200, data: featured.data.data }
        : featured;
    }

    const perfumeIds = sales.map((sale) => sale.perfumeId);
    const [soldPerfumes, additionalPerfumes] = await Promise.all([
      db.perfume.findMany({
        where: { id: { in: perfumeIds }, isPublished: true },
        include: { designer: true },
      }),
      db.perfume.findMany({
        where: { id: { notIn: perfumeIds }, isPublished: true },
        include: { designer: true },
        orderBy: { rating: "desc" },
        take: Math.max(limit - sales.length, 0),
      }),
    ]);
    const perfumesById = new Map(
      soldPerfumes.map((perfume) => [perfume.id, perfume])
    );
    const orderedPerfumes = perfumeIds.flatMap((id) => {
      const perfume = perfumesById.get(id);
      return perfume ? [perfume] : [];
    });

    return {
      success: true,
      status: 200,
      data: [...orderedPerfumes, ...additionalPerfumes].slice(0, limit),
    };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener los perfumes más vendidos.",
    };
  }
}

export async function getSimilarCards(
  perfume: PerfumeWithRelations,
  limit = 6
): Promise<ApiResult<PerfumeCard[]>> {
  try {
    const accordIds = perfume.accords.map((accord) => accord.accordId);
    const or: Prisma.PerfumeWhereInput[] = [
      { designerId: perfume.designerId },
      { type: perfume.type },
      { gender: perfume.gender },
    ];

    if (accordIds.length > 0) {
      or.push({ accords: { some: { accordId: { in: accordIds } } } });
    }

    const perfumes = await db.perfume.findMany({
      where: { id: { not: perfume.id }, isPublished: true, OR: or },
      include: { designer: true },
      orderBy: { rating: "desc" },
      take: limit,
    });

    return { success: true, status: 200, data: perfumes };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener los perfumes similares.",
    };
  }
}

export async function getSimilarAccordCards(
  perfume: PerfumeWithRelations
): Promise<ApiResult<SimilarAccordCard[]>> {
  const accordIds = perfume.accords.map((accord) => accord.accordId);
  if (accordIds.length === 0) {
    return { success: true, status: 200, data: [] };
  }

  try {
    const perfumes = await db.perfume.findMany({
      where: {
        id: { not: perfume.id },
        isPublished: true,
        accords: { some: { accordId: { in: accordIds } } },
      },
      include: {
        designer: true,
        accords: { include: { accord: true } },
      },
    });

    return {
      success: true,
      status: 200,
      data: rankAccordMatches(perfumes, accordIds).slice(
        0,
        SIMILAR_ACCORDS_LIMIT
      ),
    };
  } catch {
    return {
      success: false,
      status: 500,
      message: "Error al obtener perfumes con acordes similares.",
    };
  }
}

export async function getOne(
  id: string
): Promise<ApiResult<PerfumeWithRelations>> {
  if (!id) {
    return {
      success: false,
      status: 400,
      message: "El ID es requerido.",
    };
  }

  try {
    const perfume = await db.perfume.findFirst({
      where: { id, isPublished: true },
      include: {
        decants: true,
        accords: { include: { accord: true } },
        designer: true,
        season: true,
        timeOfDay: true,
        longevity: true,
        feeling: true,
        sillage: true,
        projection: true,
        notes: { include: { note: true } },
      },
    });

    if (!perfume) {
      return {
        success: false,
        status: 404,
        message: "Perfume no encontrado.",
      };
    }

    return { success: true, status: 200, data: perfume };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function getBySlug(
  slug: string
): Promise<ApiResult<PerfumeWithRelations>> {
  if (!slug) {
    return {
      success: false,
      status: 400,
      message: "El slug es requerido.",
    };
  }

  try {
    const perfume = await db.perfume.findFirst({
      where: { slug, isPublished: true },
      include: {
        decants: true,
        accords: { include: { accord: true } },
        designer: true,
        season: true,
        timeOfDay: true,
        longevity: true,
        feeling: true,
        sillage: true,
        projection: true,
        notes: { include: { note: true } },
      },
    });

    if (!perfume) {
      return {
        success: false,
        status: 404,
        message: "Perfume no encontrado.",
      };
    }

    return { success: true, status: 200, data: perfume };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function getSitemapEntries(): Promise<
  ApiResult<{ slug: string; image: string | null; updatedAt: Date }[]>
> {
  try {
    const perfumes = await db.perfume.findMany({
      where: { isPublished: true },
      select: { slug: true, image: true, updatedAt: true },
      orderBy: { updatedAt: "desc" },
    });

    return { success: true, status: 200, data: perfumes };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener las URLs de los perfumes.",
    };
  }
}

type PerfumeCreateClient = Pick<Prisma.TransactionClient, "perfume">;

export async function createPerfumeRecord(
  client: PerfumeCreateClient,
  input: CreatePerfumeInput
) {
  const { accordIds, notes, ...perfumeData } = input;
  return client.perfume.create({
    data: {
      ...perfumeData,
      image: perfumeData.image || getPerfumeImagePath(perfumeData.name),
      accords: accordIds?.length
        ? {
            create: accordIds.map((id) => ({ accordId: id, percentage: 50 })),
          }
        : undefined,
      notes: notes?.length
        ? {
            create: notes.map(({ noteId, stage }) => ({ noteId, stage })),
          }
        : undefined,
    },
  });
}

export async function create(rawData: unknown): Promise<ApiResult<Perfume>> {
  const result = CreatePerfumeSchema.safeParse(rawData);

  if (!result.success) {
    return {
      success: false,
      status: 400,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const perfume = await createPerfumeRecord(db, result.data);

    revalidatePath("/admin");
    revalidatePath("/admin/perfumes");

    return {
      success: true,
      status: 201,
      data: perfume,
    };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese perfume ya existe.",
      };
    }

    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function update(
  id: string,
  rawData: unknown
): Promise<ApiResult<Perfume>> {
  const result = UpdatePerfumeSchema.safeParse({
    id,
    ...(rawData as Record<string, unknown>),
  });

  if (!result.success) {
    return {
      success: false,
      status: 400,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const { id, accordIds, notes, ...updateData } = result.data;
    void id;

    const existingPerfume = await db.perfume.findUnique({
      where: { id },
      select: { name: true, image: true },
    });
    const shouldUpdateImage =
      updateData.name !== undefined &&
      updateData.name !== existingPerfume?.name &&
      (updateData.image === undefined ||
        updateData.image === existingPerfume?.image);

    const updatedPerfume = await db.perfume.update({
      where: { id },
      data: {
        ...updateData,
        ...(shouldUpdateImage && updateData.name !== undefined && {
          image: getPerfumeImagePath(updateData.name),
        }),
        ...(accordIds && {
          accords: {
            deleteMany: {},
            create: accordIds.map((accordId) => ({ accordId, percentage: 50 })),
          },
        }),
        ...(notes && {
          notes: {
            deleteMany: {},
            create: notes.map(({ noteId, stage }) => ({ noteId, stage })),
          },
        }),
      },
    });

    revalidatePath("/");
    revalidatePath("/explorer");
    revalidatePath("/favorites");
    revalidatePath("/admin");
    revalidatePath("/admin/perfumes");

    return { success: true, status: 200, data: updatedPerfume };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese nombre o slug de perfume ya existe.",
      };
    }

    if (isPrismaError(error) && error.code === "P2025") {
      return {
        success: false,
        status: 404,
        message: "Perfume no encontrado.",
      };
    }

    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function remove(id: string) {
  if (!id) {
    return {
      success: false,
      status: 400,
      message: "El ID es requerido.",
    };
  }

  try {
    await db.perfume.delete({
      where: { id },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/perfumes");

    return {
      success: true,
      status: 200,
      data: null,
      message: "Perfume eliminado con éxito.",
    };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2025") {
      return {
        success: false,
        status: 404,
        message: "Perfume no encontrado.",
      };
    }

    if (
      isPrismaError(error) &&
      (error.code === "P2003" || error.code === "P2014")
    ) {
      return {
        success: false,
        status: 409,
        message:
          "No se puede eliminar el perfume porque tiene carritos u órdenes asociados.",
      };
    }

    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

/* eslint-disable @typescript-eslint/no-explicit-any */
const CATEGORY_MODEL_MAP: Record<VoteCategory, any> = {
  [VoteCategory.Season]: db.season,
  [VoteCategory.TimeOfDay]: db.timeOfDay,
  [VoteCategory.Longevity]: db.longevity,
  [VoteCategory.Sillage]: db.sillage,
  [VoteCategory.Projection]: db.projection,
  [VoteCategory.Feeling]: db.feeling,
};
/* eslint-enable @typescript-eslint/no-explicit-any */

export async function vote(
  userId: string,
  perfumeId: string,
  category: VoteCategory,
  field: string
): Promise<ApiResult<{ previousField: string | null }>> {
  if (!userId || !perfumeId || !category || !field) {
    return { success: false, status: 400, message: "Parámetros inválidos." };
  }

  const model = CATEGORY_MODEL_MAP[category];
  if (!model) {
    return { success: false, status: 400, message: "Categoría inválida." };
  }

  try {
    // Buscar voto anterior del usuario para esta categoría y perfume
    const existingVote = await db.userVote.findUnique({
      where: {
        userId_perfumeId_category: { userId, perfumeId, category },
      },
    });

    const previousField = existingVote?.field ?? null;

    // Si ya votó lo mismo, no hacer nada
    if (previousField === field) {
      return { success: true, status: 200, data: { previousField } };
    }

    // Construir las operaciones de actualización del modelo agregado
    const updateData: Record<
      string,
      { increment: number } | { decrement: number }
    > = {
      [field]: { increment: 1 },
    };

    // Si había un voto previo, decrementarlo
    if (previousField) {
      updateData[previousField] = { decrement: 1 };
    }

    // Actualizar el modelo agregado (Season, Longevity, etc.)
    await model.upsert({
      where: { perfumeId },
      update: updateData,
      create: {
        perfumeId,
        [field]: 1,
      },
    });

    // Registrar/actualizar el voto del usuario
    await db.userVote.upsert({
      where: {
        userId_perfumeId_category: { userId, perfumeId, category },
      },
      update: { field },
      create: { userId, perfumeId, category, field },
    });

    return { success: true, status: 200, data: { previousField } };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function getUserVotes(
  userId: string,
  perfumeId: string
): Promise<ApiResult<Record<string, string>>> {
  if (!userId || !perfumeId) {
    return { success: false, status: 400, message: "Parámetros inválidos." };
  }

  try {
    const votes = await db.userVote.findMany({
      where: { userId, perfumeId },
    });

    const voteMap: Record<string, string> = {};
    for (const v of votes) {
      voteMap[v.category] = v.field;
    }

    return { success: true, status: 200, data: voteMap };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function removeMany(ids: string[]): Promise<ApiResult<null>> {
  if (ids.length === 0) {
    return {
      success: false,
      status: 400,
      message: "Selecciona al menos un perfume.",
    };
  }

  try {
    await db.perfume.deleteMany({ where: { id: { in: ids } } });
    revalidatePath("/admin");
    revalidatePath("/admin/perfumes");

    return {
      success: true,
      status: 200,
      data: null,
      message: "Perfumes eliminados con éxito.",
    };
  } catch (error: unknown) {
    if (
      isPrismaError(error) &&
      (error.code === "P2003" || error.code === "P2014")
    ) {
      return {
        success: false,
        status: 409,
        message:
          "No se pueden eliminar los perfumes seleccionados porque tienen carritos u órdenes asociados.",
      };
    }

    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}
