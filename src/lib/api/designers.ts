import type { Designer } from "@prisma/client";
import { API_ROUTES } from "@/constants";
import type { ApiResult } from "@/modules/shared/types";
import type {
  CreateDesignerInput,
  UpdateDesignerPayload,
} from "@/modules/designers/schema";
import {
  createResource,
  deleteResource,
  deleteResources,
  updateResource,
} from "./crud";

export async function getDesigners(): Promise<
  Pick<Designer, "id" | "name" | "image">[]
> {
  const response = await fetch(`${API_ROUTES.DESIGNERS}?limit=50`);

  if (!response.ok) {
    throw new Error("Error al obtener los diseñadores.");
  }

  const json = await response.json();
  return json.data;
}

export function createDesigner(
  data: CreateDesignerInput
): Promise<ApiResult<Designer>> {
  return createResource(
    API_ROUTES.DESIGNERS,
    data,
    "Error al crear el diseñador."
  );
}

export function updateDesigner(
  id: string,
  data: UpdateDesignerPayload
): Promise<ApiResult<Designer>> {
  return updateResource(
    API_ROUTES.DESIGNERS,
    id,
    data,
    "Error al actualizar el diseñador."
  );
}

export function deleteDesigner(id: string): Promise<ApiResult<null>> {
  return deleteResource(
    API_ROUTES.DESIGNERS,
    id,
    "Error al eliminar el diseñador."
  );
}

export function deleteDesigners(ids: string[]): Promise<ApiResult<null>> {
  return deleteResources(
    API_ROUTES.DESIGNERS,
    ids,
    "Error al eliminar los diseñadores."
  );
}
