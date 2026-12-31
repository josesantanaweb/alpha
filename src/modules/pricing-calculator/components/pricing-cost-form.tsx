"use client";

import type { ReactElement } from "react";
import { Calculator, PackageSearch } from "lucide-react";
import { Input, Select } from "@/modules/shared/components";
import type {
  PricingCalculatorInput,
  PricingNumericField,
  PricingPerfumeOption,
} from "../types";

interface PricingCostFormProps {
  input: PricingCalculatorInput;
  perfumes: PricingPerfumeOption[];
  onPerfumeChange: (perfumeId: string) => void;
  onNumberChange: (field: PricingNumericField, value: number) => void;
}

export function PricingCostForm({
  input,
  perfumes,
  onPerfumeChange,
  onNumberChange,
}: PricingCostFormProps): ReactElement {
  return (
    <section className="bg-surface border-stroke rounded-xl border p-5">
      <div className="mb-5 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-300/10 text-amber-300">
          <Calculator size={18} aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-semibold text-white">Costo puesto en destino</h2>
          <p className="text-body text-xs">Importes por frasco en USD.</p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="text-sm font-bold text-white uppercase">
            Perfume del catálogo
          </span>
          <Select
            label="Perfume del catálogo"
            options={[
              { value: "", label: "Simulación sin vínculo" },
              ...perfumes.map((perfume) => ({
                value: perfume.id,
                label: perfume.name,
              })),
            ]}
            value={input.perfumeId ?? ""}
            onChange={onPerfumeChange}
            leftIcon={PackageSearch}
            className="w-full"
          />
          <span className="text-body text-xs">
            Precarga capacidad, precio actual y decants asociados.
          </span>
        </div>
        <Input
          label="Capacidad disponible (ml)"
          type="number"
          inputMode="decimal"
          min="0.01"
          step="0.01"
          value={input.bottleCapacityMl}
          onChange={(event) =>
            onNumberChange("bottleCapacityMl", Number(event.target.value))
          }
        />
        <Input
          label="Costo base del frasco"
          type="number"
          inputMode="decimal"
          min="0.01"
          step="0.01"
          value={input.bottleBaseCost}
          onChange={(event) =>
            onNumberChange("bottleBaseCost", Number(event.target.value))
          }
        />
        <Input
          label="Envío doméstico / casillero"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          value={input.domesticShipping}
          onChange={(event) =>
            onNumberChange("domesticShipping", Number(event.target.value))
          }
        />
        <Input
          label="Flete consolidado a Venezuela"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          value={input.consolidatedFreight}
          onChange={(event) =>
            onNumberChange("consolidatedFreight", Number(event.target.value))
          }
        />
        <Input
          label="Merma / evaporación (ml)"
          type="number"
          inputMode="decimal"
          min="0"
          step="0.01"
          value={input.wastageMl}
          onChange={(event) =>
            onNumberChange("wastageMl", Number(event.target.value))
          }
        />
        <Input
          label="Margen objetivo (%)"
          type="number"
          inputMode="decimal"
          min="0"
          max="99.99"
          step="0.01"
          value={input.targetMarginPercentage}
          onChange={(event) =>
            onNumberChange("targetMarginPercentage", Number(event.target.value))
          }
        />
      </div>

      <div className="border-stroke mt-5 grid gap-4 border-t pt-5 sm:grid-cols-2 xl:max-w-xl">
        <Input
          label="Híbrido: frascos completos"
          type="number"
          inputMode="numeric"
          min="0"
          step="1"
          value={input.hybridFullBottles}
          onChange={(event) =>
            onNumberChange("hybridFullBottles", Number(event.target.value))
          }
        />
        <Input
          label="Híbrido: frascos para decants"
          type="number"
          inputMode="numeric"
          min="0"
          step="1"
          value={input.hybridDecantBottles}
          onChange={(event) =>
            onNumberChange("hybridDecantBottles", Number(event.target.value))
          }
        />
      </div>
    </section>
  );
}
