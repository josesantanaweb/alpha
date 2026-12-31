import {
  PRICING_DEFAULT_BOTTLE_BASE_COST,
  PRICING_DEFAULT_BOTTLE_CAPACITY_ML,
  PRICING_DEFAULT_CONSOLIDATED_FREIGHT,
  PRICING_DEFAULT_DECANTS,
  PRICING_DEFAULT_DOMESTIC_SHIPPING,
  PRICING_DEFAULT_HYBRID_DECANT_BOTTLES,
  PRICING_DEFAULT_HYBRID_FULL_BOTTLES,
  PRICING_DEFAULT_TARGET_MARGIN,
  PRICING_DEFAULT_WASTAGE_ML,
  PRICING_PERCENTAGE_BASE,
} from "@/constants";
import type {
  PricingCalculatorInput,
  PricingDecantInput,
  PricingPerfumeOption,
} from "../types";
import { roundPricingValue } from "./calculate-pricing";

export function createInitialPricingInput(): PricingCalculatorInput {
  return {
    perfumeId: null,
    bottleCapacityMl: PRICING_DEFAULT_BOTTLE_CAPACITY_ML,
    bottleBaseCost: PRICING_DEFAULT_BOTTLE_BASE_COST,
    domesticShipping: PRICING_DEFAULT_DOMESTIC_SHIPPING,
    consolidatedFreight: PRICING_DEFAULT_CONSOLIDATED_FREIGHT,
    wastageMl: PRICING_DEFAULT_WASTAGE_ML,
    targetMarginPercentage: PRICING_DEFAULT_TARGET_MARGIN,
    bottlePriceOverride: null,
    supplies: [],
    decants: createDefaultDecantInputs(),
    hybridFullBottles: PRICING_DEFAULT_HYBRID_FULL_BOTTLES,
    hybridDecantBottles: PRICING_DEFAULT_HYBRID_DECANT_BOTTLES,
  };
}

export function distributeDecantAllocations(
  decants: PricingDecantInput[]
): PricingDecantInput[] {
  if (decants.length === 0) return decants;

  const share = roundPricingValue(PRICING_PERCENTAGE_BASE / decants.length);
  return decants.map((decant, index) => ({
    ...decant,
    allocationPercentage:
      index === decants.length - 1
        ? roundPricingValue(PRICING_PERCENTAGE_BASE - share * index)
        : share,
  }));
}

export function createDefaultDecantInputs(): PricingDecantInput[] {
  return PRICING_DEFAULT_DECANTS.map((decant) => ({ ...decant }));
}

export function createPerfumeDecantInputs(
  perfume: PricingPerfumeOption
): PricingDecantInput[] {
  if (perfume.decants.length === 0) return createDefaultDecantInputs();

  return distributeDecantAllocations(
    perfume.decants.map((decant) => ({
      key: decant.id,
      catalogId: decant.id,
      ml: decant.ml,
      allocationPercentage: 0,
      manualSupplyCost: 0,
      priceOverride: decant.price,
      apply: false,
    }))
  );
}
