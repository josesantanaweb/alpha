import { PRICING_PERCENTAGE_BASE } from "@/constants";
import { PricingCalculatorInputSchema } from "../schema";
import type {
  PricingCalculationResult,
  PricingCalculatorInput,
  PricingDecantResult,
  PricingProductResult,
  PricingScenarioResult,
} from "../types";

const MONEY_SCALE = 100;
const UNIT_ROUNDING_EPSILON = 1e-9;

export function roundPricingValue(value: number): number {
  return Math.round((value + Number.EPSILON) * MONEY_SCALE) / MONEY_SCALE;
}

export function getSuggestedPrice(
  cost: number,
  marginPercentage: number
): number {
  return roundPricingValue(
    cost / (1 - marginPercentage / PRICING_PERCENTAGE_BASE)
  );
}

export function getSellableUnits(
  allocatedMl: number,
  decantMl: number
): number {
  return Math.max(
    0,
    Math.floor((allocatedMl + UNIT_ROUNDING_EPSILON) / decantMl)
  );
}

function getMarginPercentage(profit: number, revenue: number): number {
  if (revenue <= 0) return 0;
  return roundPricingValue((profit / revenue) * PRICING_PERCENTAGE_BASE);
}

function getRoiPercentage(profit: number, cost: number): number {
  if (cost <= 0) return 0;
  return roundPricingValue((profit / cost) * PRICING_PERCENTAGE_BASE);
}

function buildProductResult(
  cost: number,
  suggestedPrice: number,
  priceOverride: number | null
): PricingProductResult {
  const price = roundPricingValue(priceOverride ?? suggestedPrice);
  const profit = roundPricingValue(price - cost);

  return {
    cost: roundPricingValue(cost),
    suggestedPrice: roundPricingValue(suggestedPrice),
    price,
    revenue: price,
    profit,
    marginPercentage: getMarginPercentage(profit, price),
    roiPercentage: getRoiPercentage(profit, cost),
  };
}

function buildScenario(
  revenue: number,
  cost: number,
  bottleCount: number
): PricingScenarioResult {
  const roundedRevenue = roundPricingValue(revenue);
  const roundedCost = roundPricingValue(cost);
  const profit = roundPricingValue(roundedRevenue - roundedCost);

  return {
    revenue: roundedRevenue,
    cost: roundedCost,
    profit,
    marginPercentage: getMarginPercentage(profit, roundedRevenue),
    roiPercentage: getRoiPercentage(profit, roundedCost),
    bottleCount,
  };
}

export function calculatePricing(
  rawInput: PricingCalculatorInput
): PricingCalculationResult {
  const input = PricingCalculatorInputSchema.parse(rawInput);
  const landedCostPerBottle = roundPricingValue(
    input.bottleBaseCost + input.domesticShipping + input.consolidatedFreight
  );
  const usableMl = input.bottleCapacityMl - input.wastageMl;
  const costPerUsableMl = landedCostPerBottle / usableMl;
  const sharedSupplyCostPerDecant = input.supplies.reduce(
    (total, supply) => total + supply.quantity * supply.unitCost,
    0
  );
  const bottleSuggestedPrice = getSuggestedPrice(
    landedCostPerBottle,
    input.targetMarginPercentage
  );
  const bottle = buildProductResult(
    landedCostPerBottle,
    bottleSuggestedPrice,
    input.bottlePriceOverride
  );

  const decants: PricingDecantResult[] = input.decants.map((decant) => {
    const allocatedMl =
      (usableMl * decant.allocationPercentage) / PRICING_PERCENTAGE_BASE;
    const units = getSellableUnits(allocatedMl, decant.ml);
    const residualMl = Math.max(0, allocatedMl - units * decant.ml);
    const unitBottleCost = costPerUsableMl * decant.ml;
    const unitSupplyCost = sharedSupplyCostPerDecant + decant.manualSupplyCost;
    const unitCost = unitBottleCost + unitSupplyCost;
    const suggestedPrice = getSuggestedPrice(
      unitCost,
      input.targetMarginPercentage
    );
    const product = buildProductResult(
      unitCost,
      suggestedPrice,
      decant.priceOverride
    );
    const revenue = product.price * units;
    const bottleCost =
      (landedCostPerBottle * decant.allocationPercentage) /
      PRICING_PERCENTAGE_BASE;
    const supplyCost = unitSupplyCost * units;
    const totalCost = bottleCost + supplyCost;
    const profit = revenue - totalCost;

    return {
      ...product,
      key: decant.key,
      catalogId: decant.catalogId,
      ml: decant.ml,
      allocationPercentage: decant.allocationPercentage,
      units,
      allocatedMl: roundPricingValue(allocatedMl),
      residualMl: roundPricingValue(residualMl),
      unitBottleCost: roundPricingValue(unitBottleCost),
      unitSupplyCost: roundPricingValue(unitSupplyCost),
      unitCost: roundPricingValue(unitCost),
      bottleCost: roundPricingValue(bottleCost),
      supplyCost: roundPricingValue(supplyCost),
      cost: roundPricingValue(totalCost),
      revenue: roundPricingValue(revenue),
      profit: roundPricingValue(profit),
      marginPercentage: getMarginPercentage(profit, revenue),
      roiPercentage: getRoiPercentage(profit, totalCost),
      apply: decant.apply,
    };
  });

  const decantTotals = buildScenario(
    decants.reduce((total, decant) => total + decant.revenue, 0),
    landedCostPerBottle +
      decants.reduce((total, decant) => total + decant.supplyCost, 0),
    1
  );
  const bottleScenario = buildScenario(bottle.revenue, bottle.cost, 1);
  const hybrid = buildScenario(
    bottleScenario.revenue * input.hybridFullBottles +
      decantTotals.revenue * input.hybridDecantBottles,
    bottleScenario.cost * input.hybridFullBottles +
      decantTotals.cost * input.hybridDecantBottles,
    input.hybridFullBottles + input.hybridDecantBottles
  );

  return {
    landedCostPerBottle,
    usableMl: roundPricingValue(usableMl),
    costPerUsableMl: roundPricingValue(costPerUsableMl),
    sharedSupplyCostPerDecant: roundPricingValue(sharedSupplyCostPerDecant),
    bottle,
    decants,
    decantTotals,
    comparison: {
      bottle: bottleScenario,
      decants: decantTotals,
      hybrid,
    },
  };
}
