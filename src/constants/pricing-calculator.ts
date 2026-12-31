import type { PricingDecantInput } from "@/modules/pricing-calculator/types";

export const PRICING_DEFAULT_BOTTLE_CAPACITY_ML = 100;
export const PRICING_DEFAULT_BOTTLE_BASE_COST = 30;
export const PRICING_DEFAULT_DOMESTIC_SHIPPING = 5;
export const PRICING_DEFAULT_CONSOLIDATED_FREIGHT = 5;
export const PRICING_DEFAULT_WASTAGE_ML = 5;
export const PRICING_DEFAULT_TARGET_MARGIN = 50;
export const PRICING_DEFAULT_CUSTOM_DECANT_ML = 5;
export const PRICING_DEFAULT_SUPPLY_QUANTITY = 1;
export const PRICING_DEFAULT_HYBRID_FULL_BOTTLES = 1;
export const PRICING_DEFAULT_HYBRID_DECANT_BOTTLES = 1;
export const PRICING_HISTORY_CONTRACT_VERSION = 1;
export const PRICING_MAX_CATALOG_PRICE = 99999999.99;
export const PRICING_MAX_CALCULATOR_VALUE = 1000000;
export const PRICING_ALLOCATION_TOLERANCE = 0.001;
export const PRICING_PERCENTAGE_BASE = 100;

export const PRICING_DEFAULT_DECANTS: PricingDecantInput[] = [
  {
    key: "decant-2ml",
    catalogId: null,
    ml: 2,
    allocationPercentage: 20,
    manualSupplyCost: 0,
    priceOverride: null,
    apply: false,
  },
  {
    key: "decant-5ml",
    catalogId: null,
    ml: 5,
    allocationPercentage: 30,
    manualSupplyCost: 0,
    priceOverride: null,
    apply: false,
  },
  {
    key: "decant-10ml",
    catalogId: null,
    ml: 10,
    allocationPercentage: 50,
    manualSupplyCost: 0,
    priceOverride: null,
    apply: false,
  },
];
