import { z } from "zod";
import { createSlug } from "@/modules/shared/utils";

const CreateDesignerSchemaBase = z.object({
  name: z.string().min(2, "El nombre debe tener al menos 2 caracteres").max(50),
  slug: z
    .string()
    .min(2, "El slug debe tener al menos 2 caracteres")
    .max(50)
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "El slug solo puede contener letras minúsculas, números y guiones"
    )
    .optional(),
  image: z
    .string()
    .refine(
      (value) => value.startsWith("/") || URL.canParse(value),
      "URL o ruta local inválida"
    )
    .optional()
    .nullable(),
  description: z.string().optional().nullable(),
  showInHome: z.coerce.boolean().default(false),
});

export const CreateDesignerSchema = CreateDesignerSchemaBase.transform(
  (data) => ({
    ...data,
    slug: data.slug || createSlug(data.name),
  })
);

export const UpdateDesignerSchema = CreateDesignerSchemaBase.partial().extend({
  id: z.string().uuid("ID inválido"),
});

export type CreateDesignerInput = z.infer<typeof CreateDesignerSchema>;
export type UpdateDesignerInput = z.infer<typeof UpdateDesignerSchema>;
export type UpdateDesignerPayload = Omit<UpdateDesignerInput, "id">;
