import { SupplyCategory, SupplyMovementType, SupplyUnit } from "@prisma/client";
import { z } from "zod";
import {
  SUPPLY_BULK_DELETE_LIMIT,
  SUPPLY_DEFAULT_MIN_STOCK,
} from "@/constants";

export const CreateSupplySchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres")
    .max(100),
  image: z
    .string()
    .trim()
    .max(500, "La ruta de imagen es demasiado larga")
    .refine(
      (value) => value.startsWith("/") || URL.canParse(value),
      "URL o ruta local inválida"
    )
    .optional()
    .nullable(),
  category: z.nativeEnum(SupplyCategory),
  unit: z.nativeEnum(SupplyUnit).default(SupplyUnit.UNIT),
  minStock: z.number().min(0).default(SUPPLY_DEFAULT_MIN_STOCK),
  unitCost: z.number().min(0).default(0),
  isActive: z.boolean().default(true),
});

export const UpdateSupplySchema = CreateSupplySchema.partial().extend({
  id: z.string().uuid("ID inválido"),
});

export const DeleteSuppliesSchema = z.object({
  ids: z
    .array(z.string().uuid("ID de insumo inválido"))
    .min(1, "Selecciona al menos un insumo")
    .max(SUPPLY_BULK_DELETE_LIMIT, "El lote supera el límite permitido")
    .refine((ids) => new Set(ids).size === ids.length, "Hay IDs duplicados"),
});

export const SupplyMovementSchema = z
  .object({
    type: z.nativeEnum(SupplyMovementType),
    quantity: z.number().min(0, "La cantidad no puede ser negativa"),
    unitCost: z.number().min(0).optional().nullable(),
    totalCost: z.number().min(0).optional().nullable(),
    reason: z.string().trim().max(200).optional().nullable(),
    orderId: z.string().uuid("ID de orden inválido").optional().nullable(),
  })
  .superRefine((data, context) => {
    if (data.type !== SupplyMovementType.ADJUSTMENT && data.quantity <= 0) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "La cantidad debe ser mayor a 0",
        path: ["quantity"],
      });
    }

    if (
      data.type === SupplyMovementType.PURCHASE &&
      data.totalCost == null &&
      data.unitCost == null
    ) {
      context.addIssue({
        code: z.ZodIssueCode.custom,
        message: "El costo total de la compra es requerido",
        path: ["totalCost"],
      });
    }
  });

export type CreateSupplyInput = z.infer<typeof CreateSupplySchema>;
export type UpdateSupplyInput = z.infer<typeof UpdateSupplySchema>;
export type UpdateSupplyPayload = Omit<UpdateSupplyInput, "id">;
export type SupplyMovementInput = z.infer<typeof SupplyMovementSchema>;
