import { z } from "zod";

export const CreateDecantSchema = z.object({
  price: z.number().positive("El precio debe ser mayor a 0"),
  ml: z
    .number()
    .int("Los mililitros deben ser un número entero")
    .positive("Los mililitros deben ser mayores a 0"),
  stock: z
    .number()
    .int("El stock debe ser un número entero")
    .min(0, "El stock debe ser mayor o igual a 0"),
  image: z.string().url("URL inválida").optional().nullable(),
  perfumeId: z.string().uuid("ID inválido"),
});

export const UpdateDecantSchema = CreateDecantSchema.partial().extend({
  id: z.string().uuid("ID inválido"),
});

export type CreateDecantInput = z.infer<typeof CreateDecantSchema>;
export type UpdateDecantInput = z.infer<typeof UpdateDecantSchema>;
export type UpdateDecantPayload = Omit<UpdateDecantInput, "id">;
