import type { PaginationParams } from "@/modules/shared/types";

export interface GetDesignersParams extends PaginationParams {
  showInHome?: boolean;
}
