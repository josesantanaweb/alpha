import type { Decant } from "@prisma/client";
import { API_ROUTES } from "@/constants";
import type { ApiResult } from "@/modules/shared/types";
import type {
  CreateDecantInput,
  UpdateDecantPayload,
} from "@/modules/decants/schema";
import {
  createResource,
  deleteResource,
  deleteResources,
  updateResource,
} from "./crud";

export function createDecant(
  data: CreateDecantInput
): Promise<ApiResult<Decant>> {
  return createResource(API_ROUTES.DECANTS, data, "Error al crear el decant.");
}

export function updateDecant(
  id: string,
  data: UpdateDecantPayload
): Promise<ApiResult<Decant>> {
  return updateResource(
    API_ROUTES.DECANTS,
    id,
    data,
    "Error al actualizar el decant."
  );
}

export function deleteDecant(id: string): Promise<ApiResult<null>> {
  return deleteResource(API_ROUTES.DECANTS, id, "Error al eliminar el decant.");
}

export function deleteDecants(ids: string[]): Promise<ApiResult<null>> {
  return deleteResources(
    API_ROUTES.DECANTS,
    ids,
    "Error al eliminar los decants."
  );
}
