import { describe, expect, it } from "vitest";
import { ZodError } from "zod";
import type { PricingCalculatorInput } from "../types";
import {
  calculatePricing,
  getSellableUnits,
  getSuggestedPrice,
} from "./calculate-pricing";

const baseInput: PricingCalculatorInput = {
  perfumeId: null,
  bottleCapacityMl: 100,
  bottleBaseCost: 30,
  domesticShipping: 5,
  consolidatedFreight: 5,
  wastageMl: 5,
  targetMarginPercentage: 50,
  bottlePriceOverride: null,
  supplies: [],
  decants: [
    {
      key: "5ml",
      catalogId: null,
      ml: 5,
      allocationPercentage: 100,
      manualSupplyCost: 0,
      priceOverride: null,
      apply: false,
    },
  ],
  hybridFullBottles: 1,
  hybridDecantBottles: 1,
};

describe("calculatePricing", () => {
  it("suma costo base, envío doméstico y flete por frasco", () => {
    const result = calculatePricing(baseInput);

    expect(result.landedCostPerBottle).toBe(40);
    expect(result.bottle.cost).toBe(40);
  });

  it("calcula margen sobre venta, ganancia y ROI del frasco", () => {
    const result = calculatePricing(baseInput);

    expect(result.bottle.suggestedPrice).toBe(80);
    expect(result.bottle.profit).toBe(40);
    expect(result.bottle.marginPercentage).toBe(50);
    expect(result.bottle.roiPercentage).toBe(100);
    expect(getSuggestedPrice(40, 50)).toBe(80);
  });

  it("respeta un precio manual y recalcula sus métricas", () => {
    const result = calculatePricing({
      ...baseInput,
      bottlePriceOverride: 100,
    });

    expect(result.bottle.price).toBe(100);
    expect(result.bottle.suggestedPrice).toBe(80);
    expect(result.bottle.profit).toBe(60);
    expect(result.bottle.marginPercentage).toBe(60);
    expect(result.bottle.roiPercentage).toBe(150);
  });

  it("descuenta la merma antes de calcular unidades vendibles", () => {
    const result = calculatePricing(baseInput);
    const decant = result.decants[0];

    expect(result.usableMl).toBe(95);
    expect(decant.units).toBe(19);
    expect(decant.residualMl).toBe(0);
    expect(getSellableUnits(95, 5)).toBe(19);
  });

  it("prorratea el frasco por ml usable y suma insumos por decant", () => {
    const result = calculatePricing({
      ...baseInput,
      supplies: [
        {
          supplyId: "4d2b8ca3-c706-49a4-b7e8-33a1e39056fb",
          quantity: 2,
          unitCost: 0.5,
        },
      ],
      decants: baseInput.decants.map((decant) => ({
        ...decant,
        manualSupplyCost: 0.25,
      })),
    });
    const decant = result.decants[0];

    expect(decant.unitBottleCost).toBe(2.11);
    expect(decant.unitSupplyCost).toBe(1.25);
    expect(decant.unitCost).toBe(3.36);
    expect(decant.suggestedPrice).toBe(6.71);
    expect(decant.units).toBe(19);
    expect(decant.supplyCost).toBe(23.75);
  });

  it("distribuye el volumen entre medidas sin duplicar capacidad", () => {
    const result = calculatePricing({
      ...baseInput,
      wastageMl: 0,
      decants: [
        {
          ...baseInput.decants[0],
          key: "2ml",
          ml: 2,
          allocationPercentage: 50,
        },
        {
          ...baseInput.decants[0],
          key: "5ml",
          ml: 5,
          allocationPercentage: 50,
        },
      ],
    });

    expect(result.decants[0].units).toBe(25);
    expect(result.decants[1].units).toBe(10);
    expect(result.decants[0].bottleCost).toBe(20);
    expect(result.decants[1].bottleCost).toBe(20);
    expect(result.decantTotals.cost).toBe(40);
  });

  it("conserva el costo del remanente no vendible en el escenario", () => {
    const result = calculatePricing({
      ...baseInput,
      decants: baseInput.decants.map((decant) => ({
        ...decant,
        ml: 10,
      })),
    });
    const decant = result.decants[0];

    expect(decant.units).toBe(9);
    expect(decant.residualMl).toBe(5);
    expect(decant.bottleCost).toBe(40);
    expect(decant.cost).toBe(40);
    expect(result.decantTotals.cost).toBe(40);
  });

  it("mantiene precios y márgenes independientes por decant", () => {
    const result = calculatePricing({
      ...baseInput,
      decants: [
        {
          ...baseInput.decants[0],
          key: "2ml",
          ml: 2,
          allocationPercentage: 50,
        },
        {
          ...baseInput.decants[0],
          key: "5ml",
          ml: 5,
          allocationPercentage: 50,
          priceOverride: 12,
        },
      ],
    });

    expect(result.decants[0].price).toBe(result.decants[0].suggestedPrice);
    expect(result.decants[1].price).toBe(12);
    expect(result.decants[1].marginPercentage).not.toBe(
      result.decants[0].marginPercentage
    );
  });

  it("combina frascos completos y decants en el escenario híbrido", () => {
    const result = calculatePricing({
      ...baseInput,
      hybridFullBottles: 2,
      hybridDecantBottles: 3,
    });

    expect(result.comparison.hybrid.bottleCount).toBe(5);
    expect(result.comparison.hybrid.revenue).toBeCloseTo(
      result.comparison.bottle.revenue * 2 +
        result.comparison.decants.revenue * 3,
      2
    );
    expect(result.comparison.hybrid.cost).toBe(200);
  });

  it("rechaza márgenes de 100% y distribuciones incompletas", () => {
    expect(() =>
      calculatePricing({ ...baseInput, targetMarginPercentage: 100 })
    ).toThrow(ZodError);
    expect(() =>
      calculatePricing({
        ...baseInput,
        decants: baseInput.decants.map((decant) => ({
          ...decant,
          allocationPercentage: 90,
        })),
      })
    ).toThrow("La distribución de decants debe sumar 100%");
  });

  it("rechaza mermas que consumen toda la capacidad", () => {
    expect(() => calculatePricing({ ...baseInput, wastageMl: 100 })).toThrow(
      "La merma debe ser menor que la capacidad del frasco"
    );
  });
});
