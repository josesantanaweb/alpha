import "server-only";
import { revalidatePath } from "next/cache";
import { Designer } from "@prisma/client";
import { db, isPrismaError } from "@/lib/db";
import { ApiResult, PaginatedResult } from "@/modules/shared/types";
import { CreateDesignerSchema, UpdateDesignerSchema } from "./schema";
import type { GetDesignersParams } from "./types";
import { getDesignerImagePath } from "./utils";

export async function getAll(
  params: GetDesignersParams = {}
): Promise<ApiResult<PaginatedResult<Designer>>> {
  const limit = params.limit ?? 10;
  const offset = params.offset ?? 0;
  const where = { showInHome: params.showInHome };

  try {
    const [designers, total] = await Promise.all([
      db.designer.findMany({
        where,
        take: limit,
        skip: offset,
      }),
      db.designer.count({ where }),
    ]);

    const nextOffset = offset + limit;

    return {
      success: true,
      status: 200,
      data: {
        data: designers,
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
          : "Error al obtener los diseñadores.",
    };
  }
}

export async function getAdminList(): Promise<ApiResult<Designer[]>> {
  try {
    const designers = await db.designer.findMany({ orderBy: { name: "asc" } });
    return { success: true, status: 200, data: designers };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener los diseñadores para administración.",
    };
  }
}

export async function getOne(id: string): Promise<ApiResult<Designer>> {
  if (!id) {
    return {
      success: false,
      status: 400,
      message: "El ID es requerido.",
    };
  }

  try {
    const designer = await db.designer.findUnique({
      where: { id },
    });

    if (!designer) {
      return {
        success: false,
        status: 404,
        message: "Diseñador no encontrado.",
      };
    }

    return { success: true, status: 200, data: designer };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function create(rawData: unknown): Promise<ApiResult<Designer>> {
  const result = CreateDesignerSchema.safeParse(rawData);
  if (!result.success) {
    return {
      success: false,
      status: 400,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const designer = await db.designer.create({
      data: {
        ...result.data,
        image: result.data.image || getDesignerImagePath(result.data.name),
      },
    });

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/designers");

    return {
      success: true,
      status: 201,
      data: designer,
    };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese nombre o slug de diseñador ya existe.",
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

export async function update(id: string, rawData: unknown) {
  const result = UpdateDesignerSchema.safeParse({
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

    const existingDesigner = await db.designer.findUnique({
      where: { id },
      select: { name: true, image: true },
    });
    const shouldUpdateImage =
      updateData.image === null ||
      (updateData.name !== undefined &&
        updateData.name !== existingDesigner?.name &&
        (updateData.image === undefined ||
          updateData.image === existingDesigner?.image));
    const nextName = updateData.name ?? existingDesigner?.name;

    const designer = await db.designer.update({
      where: { id },
      data: {
        ...updateData,
        ...(shouldUpdateImage && nextName !== undefined && {
          image: getDesignerImagePath(nextName),
        }),
      },
    });

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/designers");

    return { success: true, status: 200, data: designer };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Ese nombre o slug de diseñador ya existe.",
      };
    }
    if (isPrismaError(error) && error.code === "P2025") {
      return {
        success: false,
        status: 404,
        message: "Diseñador no encontrado.",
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
    await db.designer.delete({
      where: { id },
    });

    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/designers");

    return {
      success: true,
      status: 200,
      message: "Diseñador eliminado con éxito.",
    };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2025") {
      return {
        success: false,
        status: 404,
        message: "Diseñador no encontrado.",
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
          "No se puede eliminar el diseñador porque tiene perfumes asociados.",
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
      message: "Selecciona al menos un diseñador.",
    };
  }

  try {
    await db.designer.deleteMany({ where: { id: { in: ids } } });
    revalidatePath("/");
    revalidatePath("/admin");
    revalidatePath("/admin/designers");

    return {
      success: true,
      status: 200,
      data: null,
      message: "Diseñadores eliminados con éxito.",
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
          "No se pueden eliminar los diseñadores seleccionados porque tienen perfumes asociados.",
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
