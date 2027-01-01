import { describe, expect, it } from "vitest";
import { PurchaseStatus } from "../types";
import {
  canDeletePurchase,
  canTransitionTo,
  getPurchaseTotals,
} from "./purchase-rules";

describe("Purchase status rules", () => {
  it("allows planning, ordering and shipping without touching inventory", () => {
    expect(canTransitionTo(PurchaseStatus.WISHLIST, PurchaseStatus.PLANNED)).toBe(true);
    expect(canTransitionTo(PurchaseStatus.WISHLIST, PurchaseStatus.ORDERED)).toBe(true);
    expect(canTransitionTo(PurchaseStatus.PLANNED, PurchaseStatus.ORDERED)).toBe(true);
    expect(canTransitionTo(PurchaseStatus.ORDERED, PurchaseStatus.IN_TRANSIT)).toBe(true);
  });

  it("rejects skipping directly to a received state", () => {
    expect(canTransitionTo(PurchaseStatus.ORDERED, PurchaseStatus.RECEIVED)).toBe(false);
    expect(canTransitionTo(PurchaseStatus.RECEIVED, PurchaseStatus.CANCELLED)).toBe(false);
  });
});

describe("Purchase deletion and totals", () => {
  it("only deletes eligible orders without receipts", () => {
    expect(
      canDeletePurchase({
        status: PurchaseStatus.WISHLIST,
        items: [{ receivedQuantity: 0 }],
      })
    ).toBe(true);
    expect(
      canDeletePurchase({
        status: PurchaseStatus.RECEIVED,
        items: [{ receivedQuantity: 1 }],
      })
    ).toBe(false);
  });

  it("calculates estimated, actual and pending totals", () => {
    const totals = getPurchaseTotals({
      domesticShipping: 3,
      consolidatedFreight: 2,
      items: [
        {
          quantity: 4,
          receivedQuantity: 2,
          estimatedUnitCost: 10,
          actualUnitCost: 11,
        },
        {
          quantity: 3,
          receivedQuantity: 0,
          estimatedUnitCost: 5,
          actualUnitCost: null,
        },
      ],
    });

    expect(totals).toEqual({ estimated: 60, actual: 22, pendingQuantity: 5 });
  });
});
