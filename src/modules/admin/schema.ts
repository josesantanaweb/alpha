import { z } from "zod";

export const BulkDeleteSchema = z.object({
  ids: z
    .array(z.string().trim().min(1))
    .min(1)
    .transform((ids) => Array.from(new Set(ids))),
});
