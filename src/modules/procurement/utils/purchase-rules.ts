import { PurchaseStatus, type PurchaseTotals } from "../types";

const transitions: Record<PurchaseStatus, PurchaseStatus[]> = {
  WISHLIST: [
    PurchaseStatus.PLANNED,
    PurchaseStatus.ORDERED,
    PurchaseStatus.CANCELLED,
  ],
  PLANNED: [PurchaseStatus.ORDERED, PurchaseStatus.CANCELLED],
  ORDERED: [PurchaseStatus.IN_TRANSIT, PurchaseStatus.CANCELLED],
  IN_TRANSIT: [PurchaseStatus.CANCELLED],
  PARTIALLY_RECEIVED: [],
  RECEIVED: [],
  CANCELLED: [],
};

export function canTransitionTo(
  current: PurchaseStatus,
  next: PurchaseStatus
): boolean {
  return transitions[current].includes(next);
}

export function canDeletePurchase(order: {
  status: PurchaseStatus;
  items: { receivedQuantity: number }[];
}) {
  return (
    (order.status === PurchaseStatus.WISHLIST ||
      order.status === PurchaseStatus.PLANNED ||
      order.status === PurchaseStatus.CANCELLED) &&
    order.items.every((item) => item.receivedQuantity === 0)
  );
}

export function getPurchaseTotals(order: {
  domesticShipping: number;
  consolidatedFreight: number;
  items: {
    quantity: number;
    receivedQuantity: number;
    estimatedUnitCost: number | null;
    actualUnitCost: number | null;
  }[];
}): PurchaseTotals {
  const shipping = order.domesticShipping + order.consolidatedFreight;

  return {
    estimated:
      order.items.reduce(
        (total, item) =>
          total + (item.estimatedUnitCost ?? 0) * item.quantity,
        0
      ) + shipping,
    actual:
      order.items.reduce(
        (total, item) =>
          total + (item.actualUnitCost ?? 0) * item.receivedQuantity,
        0
      ),
    pendingQuantity: order.items.reduce(
      (total, item) => total + item.quantity - item.receivedQuantity,
      0
    ),
  };
}
