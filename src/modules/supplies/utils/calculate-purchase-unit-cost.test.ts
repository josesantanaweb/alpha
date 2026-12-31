import { describe, expect, it } from "vitest";
import { calculatePurchaseUnitCost } from "./calculate-purchase-unit-cost";

describe("calculatePurchaseUnitCost", () => {
  it("divides the package total by its quantity without premature rounding", () => {
    expect(calculatePurchaseUnitCost(6, 7)).toBe(7 / 6);
  });

  it("supports free packages", () => {
    expect(calculatePurchaseUnitCost(6, 0)).toBe(0);
  });

  it("rejects missing quantities and invalid values", () => {
    expect(calculatePurchaseUnitCost(0, 7)).toBeNull();
    expect(calculatePurchaseUnitCost(-1, 7)).toBeNull();
    expect(calculatePurchaseUnitCost(6, -1)).toBeNull();
    expect(calculatePurchaseUnitCost(Number.NaN, 7)).toBeNull();
  });
});
