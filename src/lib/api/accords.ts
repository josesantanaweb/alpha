import type { Accord } from "@prisma/client";
import { API_ROUTES } from "@/constants";
import type { ApiResult } from "@/modules/shared/types";
import type {
  CreateAccordInput,
  UpdateAccordInput,
} from "@/modules/accords/schema";
import {
  createResource,
  deleteResource,
  deleteResources,
  updateResource,
} from "./crud";

export async function getAccords(): Promise<Pick<Accord, "id" | "name">[]> {
  const response = await fetch(API_ROUTES.ACCORDS);

  if (!response.ok) {
    throw new Error("Error al obtener los acordes.");
  }

  const json = await response.json();
  return json.data;
}

export function createAccord(
  data: CreateAccordInput
): Promise<ApiResult<Accord>> {
  return createResource(API_ROUTES.ACCORDS, data, "Error al crear el acorde.");
}

export function updateAccord(
  id: string,
  data: Omit<UpdateAccordInput, "id">
): Promise<ApiResult<Accord>> {
  return updateResource(
    API_ROUTES.ACCORDS,
    id,
    data,
    "Error al actualizar el acorde."
  );
}

export function deleteAccord(id: string): Promise<ApiResult<null>> {
  return deleteResource(API_ROUTES.ACCORDS, id, "Error al eliminar el acorde.");
}

export function deleteAccords(ids: string[]): Promise<ApiResult<null>> {
  return deleteResources(
    API_ROUTES.ACCORDS,
    ids,
    "Error al eliminar los acordes."
  );
}
