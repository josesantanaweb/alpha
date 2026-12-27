import { z } from "zod";

export const CouponCodeSchema = z
  .string()
  .trim()
  .min(3, "El código debe tener al menos 3 caracteres")
  .max(50, "El código no puede superar 50 caracteres")
  .transform((code) => code.toUpperCase())
  .pipe(
    z
      .string()
      .regex(
        /^[A-Z0-9_-]+$/,
        "Usa solo letras, números, guiones y guiones bajos"
      )
  );

export const DiscountTypeEnum = z.enum(["PERCENTAGE", "FIXED"], {
  errorMap: () => ({ message: "Tipo de descuento inválido" }),
});

const couponFields = {
  code: CouponCodeSchema,
  type: DiscountTypeEnum,
  value: z
    .number({ invalid_type_error: "Ingresa un descuento válido" })
    .positive("El descuento debe ser mayor a 0")
    .max(99999999.99, "El descuento es demasiado grande"),
  minPurchase: z
    .number()
    .nonnegative("La compra mínima no puede ser negativa")
    .nullable()
    .optional(),
  maxUses: z
    .number()
    .int()
    .positive("El límite de usos debe ser mayor a 0")
    .nullable()
    .optional(),
  expiresAt: z.coerce.date().nullable().optional(),
};

function validateCouponValue(
  data: { type?: "PERCENTAGE" | "FIXED"; value?: number },
  context: z.RefinementCtx
) {
  if (
    data.type === "PERCENTAGE" &&
    data.value !== undefined &&
    data.value > 100
  ) {
    context.addIssue({
      code: z.ZodIssueCode.custom,
      path: ["value"],
      message: "El porcentaje no puede superar 100",
    });
  }
}

export const CreateCouponSchema = z
  .object({
    ...couponFields,
    isActive: z.boolean().optional().default(true),
  })
  .superRefine(validateCouponValue);

export const UpdateCouponSchema = z
  .object({
    id: z.string().uuid("ID inválido"),
    code: couponFields.code.optional(),
    type: couponFields.type.optional(),
    value: couponFields.value.optional(),
    minPurchase: couponFields.minPurchase,
    maxUses: couponFields.maxUses,
    expiresAt: couponFields.expiresAt,
    isActive: z.boolean().optional(),
  })
  .superRefine(validateCouponValue);

export const ApplyCouponSchema = z.object({
  code: CouponCodeSchema,
  subtotal: z.number().positive("El total de productos debe ser mayor a 0"),
});

export type CreateCouponInput = z.infer<typeof CreateCouponSchema>;
export type UpdateCouponInput = z.infer<typeof UpdateCouponSchema>;
export type ApplyCouponInput = z.infer<typeof ApplyCouponSchema>;
