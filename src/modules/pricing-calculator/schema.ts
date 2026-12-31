import { z } from "zod";
import {
  PRICING_ALLOCATION_TOLERANCE,
  PRICING_MAX_CALCULATOR_VALUE,
  PRICING_MAX_CATALOG_PRICE,
  PRICING_PERCENTAGE_BASE,
} from "@/constants";

const calculatorNumber = z
  .number()
  .finite()
  .nonnegative("El valor no puede ser negativo")
  .max(PRICING_MAX_CALCULATOR_VALUE, "El valor es demasiado grande");

const priceOverride = z
  .number()
  .finite()
  .positive("El precio debe ser mayor a 0")
  .max(PRICING_MAX_CATALOG_PRICE, "El precio es demasiado grande")
  .nullable();

export const PricingSupplyInputSchema = z.object({
  supplyId: z.string().uuid("Insumo inválido"),
  quantity: calculatorNumber.positive("La cantidad debe ser mayor a 0"),
  unitCost: calculatorNumber,
});

export const PricingDecantInputSchema = z.object({
  key: z.string().min(1),
  catalogId: z.string().uuid("Decant inválido").nullable(),
  ml: calculatorNumber.positive("La medida debe ser mayor a 0"),
  allocationPercentage: calculatorNumber.max(
    PRICING_PERCENTAGE_BASE,
    "La distribución no puede superar 100%"
  ),
  manualSupplyCost: calculatorNumber,
  priceOverride,
  apply: z.boolean(),
});

export const PricingCalculatorInputSchema = z
  .object({
    perfumeId: z.string().uuid("Perfume inválido").nullable(),
    bottleCapacityMl: calculatorNumber.positive(
      "La capacidad debe ser mayor a 0"
    ),
    bottleBaseCost: calculatorNumber.positive(
      "El costo base debe ser mayor a 0"
    ),
    domesticShipping: calculatorNumber,
    consolidatedFreight: calculatorNumber,
    wastageMl: calculatorNumber,
    targetMarginPercentage: calculatorNumber.lt(
      PRICING_PERCENTAGE_BASE,
      "El margen debe ser menor a 100%"
    ),
    bottlePriceOverride: priceOverride,
    supplies: z.array(PricingSupplyInputSchema),
    decants: z
      .array(PricingDecantInputSchema)
      .min(1, "Agrega al menos un decant"),
    hybridFullBottles: calculatorNumber.int(
      "La cantidad de frascos debe ser entera"
    ),
    hybridDecantBottles: calculatorNumber.int(
      "La cantidad de frascos debe ser entera"
    ),
  })
  .superRefine((input, context) => {
    if (input.wastageMl >= input.bottleCapacityMl) {
      context.addIssue({
        code: "custom",
        path: ["wastageMl"],
        message: "La merma debe ser menor que la capacidad del frasco",
      });
    }

    const allocation = input.decants.reduce(
      (total, decant) => total + decant.allocationPercentage,
      0
    );
    if (
      Math.abs(allocation - PRICING_PERCENTAGE_BASE) >
      PRICING_ALLOCATION_TOLERANCE
    ) {
      context.addIssue({
        code: "custom",
        path: ["decants"],
        message: "La distribución de decants debe sumar 100%",
      });
    }

    const decantKeys = new Set(input.decants.map((decant) => decant.key));
    if (decantKeys.size !== input.decants.length) {
      context.addIssue({
        code: "custom",
        path: ["decants"],
        message: "Cada decant debe tener un identificador único",
      });
    }

    if (input.hybridFullBottles + input.hybridDecantBottles === 0) {
      context.addIssue({
        code: "custom",
        path: ["hybridFullBottles"],
        message: "El escenario híbrido necesita al menos un frasco",
      });
    }
  });

export const ApplyCatalogPricingSchema = z
  .object({
    perfumeId: z.string().uuid("Perfume inválido"),
    bottlePrice: z
      .number()
      .finite()
      .positive("El precio del frasco debe ser mayor a 0")
      .max(
        PRICING_MAX_CATALOG_PRICE,
        "El precio del frasco es demasiado grande"
      )
      .nullable()
      .optional(),
    decants: z
      .array(
        z.object({
          id: z.string().uuid("Decant inválido"),
          price: z
            .number()
            .finite()
            .positive("El precio del decant debe ser mayor a 0")
            .max(
              PRICING_MAX_CATALOG_PRICE,
              "El precio del decant es demasiado grande"
            ),
        })
      )
      .max(PRICING_PERCENTAGE_BASE, "Hay demasiados decants seleccionados"),
  })
  .superRefine((input, context) => {
    if (input.bottlePrice == null && input.decants.length === 0) {
      context.addIssue({
        code: "custom",
        path: ["decants"],
        message: "Selecciona al menos un precio para actualizar",
      });
    }

    const ids = new Set(input.decants.map((decant) => decant.id));
    if (ids.size !== input.decants.length) {
      context.addIssue({
        code: "custom",
        path: ["decants"],
        message: "Hay decants duplicados",
      });
    }
  });

export type PricingCalculatorInputDto = z.infer<
  typeof PricingCalculatorInputSchema
>;
export type ApplyCatalogPricingInput = z.infer<
  typeof ApplyCatalogPricingSchema
>;
