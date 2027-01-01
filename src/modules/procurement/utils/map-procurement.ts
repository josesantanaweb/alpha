import type {
  PurchaseItemData,
  PurchaseOrderData,
  PurchaseOrderWithRelations,
} from "../types";
import { getPerfumeImagePath } from "@/modules/perfumes/utils/get-perfume-image-path";

export function toPurchaseItemData(
  item: PurchaseOrderWithRelations["items"][number]
): PurchaseItemData {
  const displayName = item.perfume?.name ?? item.name ?? "Perfume";

  return {
    id: item.id,
    purchaseOrderId: item.purchaseOrderId,
    perfumeId: item.perfumeId,
    name: item.name,
    image:
      item.image ??
      item.perfume?.image ?? getPerfumeImagePath(displayName),
    customImage: item.image,
    productUrl: item.productUrl,
    quantity: item.quantity,
    receivedQuantity: item.receivedQuantity,
    estimatedUnitCost:
      item.estimatedUnitCost == null ? null : Number(item.estimatedUnitCost),
    actualUnitCost:
      item.actualUnitCost == null ? null : Number(item.actualUnitCost),
    displayName,
  };
}

export function toPurchaseOrderData(
  order: PurchaseOrderWithRelations
): PurchaseOrderData {
  return {
    id: order.id,
    supplierName: order.supplierName,
    currency: order.currency,
    status: order.status,
    priority: order.priority,
    expectedAt: order.expectedAt?.toISOString() ?? null,
    orderedAt: order.orderedAt?.toISOString() ?? null,
    receivedAt: order.receivedAt?.toISOString() ?? null,
    domesticShipping: Number(order.domesticShipping),
    consolidatedFreight: Number(order.consolidatedFreight),
    notes: order.notes,
    createdAt: order.createdAt.toISOString(),
    items: order.items.map(toPurchaseItemData),
  };
}
