export function calculatePurchaseUnitCost(
  quantity: number,
  totalCost: number
): number | null {
  if (
    !Number.isFinite(quantity) ||
    !Number.isFinite(totalCost) ||
    quantity <= 0 ||
    totalCost < 0
  ) {
    return null;
  }

  return totalCost / quantity;
}
