import { z } from "zod";

export const CreateNoteSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(30)
    .transform((value) => value.replace(/\s+/g, " ")),
  image: z.string().optional().nullable(),
});

export const UpdateNoteSchema = CreateNoteSchema.partial().extend({
  id: z.string().uuid("ID inválido"),
});

export type CreateNoteInput = z.infer<typeof CreateNoteSchema>;
export type UpdateNoteInput = z.infer<typeof UpdateNoteSchema>;
export type UpdateNotePayload = Omit<UpdateNoteInput, "id">;
