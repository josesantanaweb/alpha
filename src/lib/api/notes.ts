import type { Note } from "@prisma/client";
import { API_ROUTES } from "@/constants";
import type { ApiResult } from "@/modules/shared/types";
import type {
  CreateNoteInput,
  UpdateNotePayload,
} from "@/modules/notes/schema";
import { createResource, deleteResource, updateResource } from "./crud";

export function createNote(data: CreateNoteInput): Promise<ApiResult<Note>> {
  return createResource(API_ROUTES.NOTES, data, "Error al crear la nota.");
}

export function updateNote(
  id: string,
  data: UpdateNotePayload
): Promise<ApiResult<Note>> {
  return updateResource(
    API_ROUTES.NOTES,
    id,
    data,
    "Error al actualizar la nota."
  );
}

export function deleteNote(id: string): Promise<ApiResult<null>> {
  return deleteResource(API_ROUTES.NOTES, id, "Error al eliminar la nota.");
}
