import "server-only";
import { revalidatePath } from "next/cache";
import { Decant } from "@prisma/client";
import { db, isPrismaError } from "@/lib/db";
import {
  ApiResult,
  PaginatedResult,
  PaginationParams,
} from "@/modules/shared/types";
import { CreateDecantSchema, UpdateDecantSchema } from "./schema";
import type { DecantWithPerfume } from "./types";
import { getDecantImagePath } from "./utils/get-decant-image-path";

export async function getAll(
  params: PaginationParams = {}
): Promise<ApiResult<PaginatedResult<Decant>>> {
  const limit = params.limit ?? 10;
  const offset = params.offset ?? 0;

  try {
    const [decants, total] = await Promise.all([
      db.decant.findMany({
        include: {
          perfume: true,
        },
        take: limit,
        skip: offset,
      }),
      db.decant.count(),
    ]);

    const nextOffset = offset + limit;

    return {
      success: true,
      status: 200,
      data: {
        data: decants,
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
          : "Error al obtener los decants.",
    };
  }
}

export async function getAdminList(): Promise<ApiResult<DecantWithPerfume[]>> {
  try {
    const decants = await db.decant.findMany({
      include: { perfume: true },
      orderBy: [{ perfume: { name: "asc" } }, { ml: "asc" }],
    });
    return { success: true, status: 200, data: decants };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener los decants para administración.",
    };
  }
}

export async function getOne(id: string): Promise<ApiResult<Decant>> {
  if (!id) {
    return {
      success: false,
      status: 400,
      message: "El ID es requerido.",
    };
  }

  try {
    const decant = await db.decant.findUnique({
      where: { id },
      include: {
        perfume: true,
      },
    });

    if (!decant) {
      return {
        success: false,
        status: 404,
        message: "Decant no encontrado.",
      };
    }

    return { success: true, status: 200, data: decant };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function create(rawData: unknown): Promise<ApiResult<Decant>> {
  const result = CreateDecantSchema.safeParse(rawData);

  if (!result.success) {
    return {
      success: false,
      status: 400,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const decant = await db.decant.create({
      data: {
        ...result.data,
        image: getDecantImagePath(result.data.ml),
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/perfumes");
    revalidatePath("/admin/decants");

    return {
      success: true,
      status: 201,
      data: decant,
    };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese decant ya existe.",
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
): Promise<ApiResult<Decant>> {
  const result = UpdateDecantSchema.safeParse({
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
    const { id: validatedId, ...updateData } = result.data;
    void validatedId;
    const updatedDecant = await db.decant.update({
      where: { id },
      data: {
        ...updateData,
        ...(updateData.ml !== undefined && {
          image: getDecantImagePath(updateData.ml),
        }),
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/perfumes");
    revalidatePath("/admin/decants");

    return { success: true, status: 200, data: updatedDecant };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese tamaño de decant ya existe para el perfume.",
      };
    }

    if (isPrismaError(error) && error.code === "P2025") {
      return {
        success: false,
        status: 404,
        message: "Decant no encontrado.",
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
    await db.decant.delete({
      where: { id },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/perfumes");
    revalidatePath("/admin/decants");

    return {
      success: true,
      status: 200,
      data: null,
      message: "Decant eliminado con éxito.",
    };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2025") {
      return {
        success: false,
        status: 404,
        message: "Decant no encontrado.",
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
          "No se puede eliminar el decant porque tiene carritos u órdenes asociados.",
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

export async function removeMany(ids: string[]): Promise<ApiResult<null>> {
  if (ids.length === 0) {
    return {
      success: false,
      status: 400,
      message: "Selecciona al menos un decant.",
    };
  }

  try {
    await db.decant.deleteMany({ where: { id: { in: ids } } });
    revalidatePath("/admin");
    revalidatePath("/admin/perfumes");
    revalidatePath("/admin/decants");

    return {
      success: true,
      status: 200,
      data: null,
      message: "Decants eliminados con éxito.",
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
          "No se pueden eliminar los decants seleccionados porque tienen carritos u órdenes asociados.",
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
