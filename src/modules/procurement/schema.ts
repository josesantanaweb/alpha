import { z } from "zod";
import {
  PROCUREMENT_BULK_DELETE_LIMIT,
  PROCUREMENT_ITEMS_LIMIT,
} from "@/constants";
import { CreatePerfumeSchema } from "@/modules/perfumes/schema";
import { PurchasePriority } from "./types";

export const CurrencyEnum = z.enum(["VES", "USD"]);
export const PurchasePriorityEnum = z.enum(["LOW", "MEDIUM", "HIGH"]);
export const PurchaseStatusEnum = z.enum([
  "WISHLIST",
  "PLANNED",
  "ORDERED",
  "IN_TRANSIT",
  "PARTIALLY_RECEIVED",
  "RECEIVED",
  "CANCELLED",
]);

const optionalUrl = z.preprocess(
  (value) => (value === "" || value == null ? null : value),
  z
    .string()
    .trim()
    .url("Ingresa una URL válida")
    .max(500, "La URL es demasiado larga")
    .nullable()
    .optional()
);

const optionalImage = z.preprocess(
  (value) => (value === "" || value == null ? null : value),
  z
    .string()
    .trim()
    .max(500, "La ruta de imagen es demasiado larga")
    .refine(
      (value) => value.startsWith("/") || URL.canParse(value),
      "URL o ruta local inválida"
    )
    .nullable()
    .optional()
);

const optionalText = (max: number) =>
  z.preprocess(
    (value) => (value === "" || value == null ? null : value),
    z.string().trim().max(max).nullable().optional()
  );

const optionalDate = z.preprocess(
  (value) => (value === "" || value == null ? null : value),
  z.coerce.date().nullable().optional()
);

const optionalCost = z.preprocess(
  (value) => (value === "" || value == null ? null : value),
  z.coerce.number().min(0).nullable().optional()
);

export const PurchaseOrderItemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "El nombre debe tener al menos 3 caracteres")
    .max(50),
  image: optionalImage,
  productUrl: optionalUrl,
  quantity: z.literal(1).default(1),
  estimatedUnitCost: optionalCost,
});

export const CreatePurchaseOrderSchema = z.object({
  supplierName: z
    .string()
    .trim()
    .min(2, "El proveedor debe tener al menos 2 caracteres")
    .max(150),
  currency: CurrencyEnum.default("USD"),
  priority: PurchasePriorityEnum.default(PurchasePriority.MEDIUM),
  expectedAt: optionalDate,
  domesticShipping: z.coerce.number().min(0).default(0),
  consolidatedFreight: z.coerce.number().min(0).default(0),
  notes: optionalText(2000),
  items: z
    .array(PurchaseOrderItemSchema)
    .length(1, "Cada compra debe contener exactamente un perfume"),
});

export const UpdatePurchaseOrderSchema = CreatePurchaseOrderSchema.extend({
  id: z.string().uuid("ID de compra inválido"),
});

export const UpdatePurchaseStatusSchema = z.object({
  status: PurchaseStatusEnum,
});

export const ReceivePurchaseOrderSchema = z.object({
  items: z
    .array(
      z.object({
        itemId: z.string().uuid("ID de producto inválido"),
        quantity: z.coerce
          .number()
          .int("La cantidad debe ser un número entero")
          .positive("La cantidad debe ser mayor a 0"),
        totalCost: z.coerce.number().min(0, "El costo no puede ser negativo"),
      })
    )
    .min(1, "Agrega al menos una recepción")
    .max(PROCUREMENT_ITEMS_LIMIT)
    .refine(
      (items) => new Set(items.map((item) => item.itemId)).size === items.length,
      "Hay productos duplicados en la recepción"
    ),
});

export const CatalogPurchaseItemSchema = z.object({
  itemId: z.string().uuid("ID de perfume inválido"),
  data: CreatePerfumeSchema,
});

export const DeletePurchaseOrdersSchema = z.object({
  ids: z
    .array(z.string().uuid("ID de compra inválido"))
    .min(1, "Selecciona al menos una compra")
    .max(PROCUREMENT_BULK_DELETE_LIMIT, "El lote supera el límite permitido")
    .refine((ids) => new Set(ids).size === ids.length, "Hay IDs duplicados"),
});

export type CreatePurchaseOrderInput = z.infer<
  typeof CreatePurchaseOrderSchema
>;
export type UpdatePurchaseOrderPayload = CreatePurchaseOrderInput;
export type ReceivePurchaseOrderInput = z.infer<
  typeof ReceivePurchaseOrderSchema
>;
export type CatalogPurchaseItemInput = z.infer<typeof CatalogPurchaseItemSchema>;
