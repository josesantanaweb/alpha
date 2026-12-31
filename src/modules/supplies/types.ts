import { Prisma } from "@prisma/client";

export type SupplyMovementWithRelations = Prisma.SupplyMovementGetPayload<{
  include: {
    supply: { select: { id: true; name: true; unit: true } };
    order: { select: { id: true; contactName: true } };
  };
}>;

export interface SupplyMetrics {
  purchases: number;
  consumed: number;
  inventoryValue: number;
  lowStock: number;
}

export const SupplyCategoryLabel = {
  DECANT_BOTTLE: "Envase de decant",
  GLOVES: "Guantes",
  SYRINGE: "Jeringa",
  BOX: "Caja",
  BAG: "Bolsa",
  STICKERS: "Pegatinas",
  OTHER: "Otro",
} as const;

export const SupplyUnitLabel = {
  UNIT: "unidad",
  PAIR: "par",
  ML: "ml",
} as const;

export const SupplyStatusFilter = {
  ALL: "ALL",
  ACTIVE: "ACTIVE",
  INACTIVE: "INACTIVE",
} as const;

export type SupplyStatusFilter =
  (typeof SupplyStatusFilter)[keyof typeof SupplyStatusFilter];

export const SupplyStockFilter = {
  ALL: "ALL",
  OUT: "OUT",
  LOW: "LOW",
  AVAILABLE: "AVAILABLE",
} as const;

export type SupplyStockFilter =
  (typeof SupplyStockFilter)[keyof typeof SupplyStockFilter];

export const SupplyMovementTypeLabel = {
  PURCHASE: "Compra",
  CONSUMPTION: "Consumo",
  ADJUSTMENT: "Ajuste",
  RETURN: "Devolución",
} as const;
