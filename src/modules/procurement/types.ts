import type { Currency, Prisma } from "@prisma/client";

export const PurchaseStatus = {
  WISHLIST: "WISHLIST",
  PLANNED: "PLANNED",
  ORDERED: "ORDERED",
  IN_TRANSIT: "IN_TRANSIT",
  PARTIALLY_RECEIVED: "PARTIALLY_RECEIVED",
  RECEIVED: "RECEIVED",
  CANCELLED: "CANCELLED",
} as const;

export type PurchaseStatus =
  (typeof PurchaseStatus)[keyof typeof PurchaseStatus];

export const PurchasePriority = {
  LOW: "LOW",
  MEDIUM: "MEDIUM",
  HIGH: "HIGH",
} as const;

export type PurchasePriority =
  (typeof PurchasePriority)[keyof typeof PurchasePriority];

export const PurchaseStatusLabel = {
  WISHLIST: "Idea",
  PLANNED: "Planificada",
  ORDERED: "Pedida",
  IN_TRANSIT: "En tránsito",
  PARTIALLY_RECEIVED: "Recepción parcial",
  RECEIVED: "Recibida",
  CANCELLED: "Cancelada",
} as const;

export const PurchasePriorityLabel = {
  LOW: "Baja",
  MEDIUM: "Media",
  HIGH: "Alta",
} as const;

export type PurchaseOrderWithRelations = Prisma.PurchaseOrderGetPayload<{
  include: {
    items: {
      include: {
        perfume: { select: { id: true; name: true; image: true } };
      };
    };
  };
}>;

export interface PurchaseItemData {
  id: string;
  purchaseOrderId: string;
  perfumeId: string | null;
  name: string | null;
  image: string;
  customImage: string | null;
  productUrl: string | null;
  quantity: number;
  receivedQuantity: number;
  estimatedUnitCost: number | null;
  actualUnitCost: number | null;
  displayName: string;
}

export interface PurchaseOrderData {
  id: string;
  supplierName: string;
  currency: Currency;
  status: PurchaseStatus;
  priority: PurchasePriority;
  expectedAt: string | null;
  orderedAt: string | null;
  receivedAt: string | null;
  domesticShipping: number;
  consolidatedFreight: number;
  notes: string | null;
  createdAt: string;
  items: PurchaseItemData[];
}

export interface PurchaseTotals {
  estimated: number;
  actual: number;
  pendingQuantity: number;
}
