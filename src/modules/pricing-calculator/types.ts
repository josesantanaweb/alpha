import type { SupplyCategory, SupplyUnit } from "@prisma/client";

export interface PricingSupplyOption {
  id: string;
  name: string;
  image: string | null;
  category: SupplyCategory;
  unit: SupplyUnit;
  unitCost: number;
}

export interface PricingDecantOption {
  id: string;
  ml: number;
  price: number;
}

export interface PricingPerfumeOption {
  id: string;
  name: string;
  slug: string;
  price: number;
  remainingMl: number;
  decants: PricingDecantOption[];
}

export interface PricingCalculatorData {
  perfumes: PricingPerfumeOption[];
  supplies: PricingSupplyOption[];
}

export interface PricingSupplyInput {
  supplyId: string;
  quantity: number;
  unitCost: number;
}

export interface PricingDecantInput {
  key: string;
  catalogId: string | null;
  ml: number;
  allocationPercentage: number;
  manualSupplyCost: number;
  priceOverride: number | null;
  apply: boolean;
}

export type PricingNumericField = keyof Pick<
  PricingCalculatorInput,
  | "bottleCapacityMl"
  | "bottleBaseCost"
  | "domesticShipping"
  | "consolidatedFreight"
  | "wastageMl"
  | "targetMarginPercentage"
  | "hybridFullBottles"
  | "hybridDecantBottles"
>;

export interface PricingCalculatorInput {
  perfumeId: string | null;
  bottleCapacityMl: number;
  bottleBaseCost: number;
  domesticShipping: number;
  consolidatedFreight: number;
  wastageMl: number;
  targetMarginPercentage: number;
  bottlePriceOverride: number | null;
  supplies: PricingSupplyInput[];
  decants: PricingDecantInput[];
  hybridFullBottles: number;
  hybridDecantBottles: number;
}

export interface PricingProductResult {
  cost: number;
  suggestedPrice: number;
  price: number;
  revenue: number;
  profit: number;
  marginPercentage: number;
  roiPercentage: number;
}

export interface PricingDecantResult extends PricingProductResult {
  key: string;
  catalogId: string | null;
  ml: number;
  allocationPercentage: number;
  units: number;
  allocatedMl: number;
  residualMl: number;
  unitBottleCost: number;
  unitSupplyCost: number;
  unitCost: number;
  bottleCost: number;
  supplyCost: number;
  apply: boolean;
}

export interface PricingScenarioResult {
  revenue: number;
  cost: number;
  profit: number;
  marginPercentage: number;
  roiPercentage: number;
  bottleCount: number;
}

export interface PricingComparison {
  bottle: PricingScenarioResult;
  decants: PricingScenarioResult;
  hybrid: PricingScenarioResult;
}

export interface PricingCalculationResult {
  landedCostPerBottle: number;
  usableMl: number;
  costPerUsableMl: number;
  sharedSupplyCostPerDecant: number;
  bottle: PricingProductResult;
  decants: PricingDecantResult[];
  decantTotals: PricingScenarioResult;
  comparison: PricingComparison;
}

export interface PricingCalculationSnapshot {
  version: number;
  input: PricingCalculatorInput;
  result: PricingCalculationResult;
}

export interface PricingHistoryEntry {
  id: string;
  perfumeId: string | null;
  createdBy: string;
  createdAt: string;
  snapshot: PricingCalculationSnapshot;
}

export interface ApplyCatalogPricingResult {
  perfumeId: string;
  bottleUpdated: boolean;
  decantsUpdated: number;
}
