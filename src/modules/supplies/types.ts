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
  OTHER: "Otro",
} as const;

export const SupplyUnitLabel = {
  UNIT: "unidad",
  PAIR: "par",
  ML: "ml",
} as const;

export const SupplyMovementTypeLabel = {
  PURCHASE: "Compra",
  CONSUMPTION: "Consumo",
  ADJUSTMENT: "Ajuste",
  RETURN: "Devolución",
} as const;
