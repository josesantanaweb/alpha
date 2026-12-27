import "server-only";
import { revalidatePath } from "next/cache";
import { Note } from "@prisma/client";
import { db, isPrismaError } from "@/lib/db";
import {
  ApiResult,
  PaginatedResult,
  PaginationParams,
} from "@/modules/shared/types";
import { CreateNoteSchema, UpdateNoteSchema } from "./schema";

export async function getAll(
  params: PaginationParams = {}
): Promise<ApiResult<PaginatedResult<Note>>> {
  const limit = params.limit ?? 10;
  const offset = params.offset ?? 0;

  try {
    const [notes, total] = await Promise.all([
      db.note.findMany({
        orderBy: { name: "asc" },
        take: limit,
        skip: offset,
      }),
      db.note.count(),
    ]);

    const nextOffset = offset + limit;

    return {
      success: true,
      status: 200,
      data: {
        data: notes,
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
        error instanceof Error ? error.message : "Error al obtener las notas.",
    };
  }
}

export async function getAdminList(): Promise<ApiResult<Note[]>> {
  try {
    const notes = await db.note.findMany({
      orderBy: { name: "asc" },
    });
    return { success: true, status: 200, data: notes };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error
          ? error.message
          : "Error al obtener las notas para administración.",
    };
  }
}

export async function getOne(id: string): Promise<ApiResult<Note>> {
  if (!id) {
    return {
      success: false,
      status: 400,
      message: "El ID es requerido.",
    };
  }

  try {
    const note = await db.note.findUnique({
      where: { id },
    });

    if (!note) {
      return {
        success: false,
        status: 404,
        message: "Nota no encontrada.",
      };
    }

    return { success: true, status: 200, data: note };
  } catch (error: unknown) {
    return {
      success: false,
      status: 500,
      message:
        error instanceof Error ? error.message : "Error interno del servidor.",
    };
  }
}

export async function create(rawData: unknown): Promise<ApiResult<Note>> {
  const result = CreateNoteSchema.safeParse(rawData);

  if (!result.success) {
    return {
      success: false,
      status: 400,
      errors: result.error.flatten().fieldErrors,
    };
  }

  try {
    const note = await db.note.create({
      data: {
        ...result.data,
      },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/notes");

    return {
      success: true,
      status: 201,
      data: note,
    };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2002") {
      return {
        success: false,
        status: 409,
        message: "Esa nota ya existe.",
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
): Promise<ApiResult<Note>> {
  const result = UpdateNoteSchema.safeParse({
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
    const updatedNote = await db.note.update({
      where: { id },
      data: updateData,
    });

    revalidatePath("/admin");
    revalidatePath("/admin/notes");

    return { success: true, status: 200, data: updatedNote };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2025") {
      return {
        success: false,
        status: 404,
        message: "Nota no encontrada.",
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
    await db.note.delete({
      where: { id },
    });

    revalidatePath("/admin");
    revalidatePath("/admin/notes");

    return {
      success: true,
      status: 200,
      data: null,
      message: "Nota eliminada con éxito.",
    };
  } catch (error: unknown) {
    if (isPrismaError(error) && error.code === "P2025") {
      return {
        success: false,
        status: 404,
        message: "Nota no encontrada.",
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
