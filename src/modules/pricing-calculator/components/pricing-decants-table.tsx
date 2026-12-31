"use client";

import type { ReactElement } from "react";
import { Plus, Trash2 } from "lucide-react";
import { PRICING_PERCENTAGE_BASE } from "@/constants";
import { Button, Input } from "@/modules/shared/components";
import { formatPrice } from "@/modules/shared/utils";
import type { PricingDecantInput, PricingDecantResult } from "../types";
import { roundPricingValue } from "../utils";

interface PricingDecantsTableProps {
  decants: PricingDecantInput[];
  results: PricingDecantResult[] | null;
  onChange: (key: string, changes: Partial<PricingDecantInput>) => void;
  onAdd: () => void;
  onRemove: (key: string) => void;
}

export function PricingDecantsTable({
  decants,
  results,
  onChange,
  onAdd,
  onRemove,
}: PricingDecantsTableProps): ReactElement {
  const resultsByKey = new Map(results?.map((result) => [result.key, result]));
  const allocation = roundPricingValue(
    decants.reduce((total, decant) => total + decant.allocationPercentage, 0)
  );

  return (
    <section className="bg-surface border-stroke rounded-xl border p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="font-semibold text-white">Simulador de decants</h2>
          <p className="text-body mt-1 text-xs">
            La distribución reparte el volumen usable entre las medidas.
          </p>
        </div>
        <Button variant="outline" size="sm" type="button" onClick={onAdd}>
          <Plus aria-hidden="true" />
          Agregar medida
        </Button>
      </div>

      <div className="border-stroke mt-5 overflow-x-auto rounded-lg border">
        <table className="w-full min-w-325 text-left text-sm">
          <thead className="bg-canvas/50 text-body text-xs uppercase">
            <tr>
              <th className="px-3 py-3">Medida</th>
              <th className="px-3 py-3">Distribución</th>
              <th className="px-3 py-3">Unidades</th>
              <th className="px-3 py-3">Costo frasco / ud.</th>
              <th className="px-3 py-3">Insumo manual / ud.</th>
              <th className="px-3 py-3">Costo total / ud.</th>
              <th className="px-3 py-3">Sugerido</th>
              <th className="px-3 py-3">Precio venta</th>
              <th className="px-3 py-3">Margen</th>
              <th className="px-3 py-3">Ganancia</th>
              <th className="px-3 py-3">Aplicar</th>
              <th className="px-3 py-3" aria-label="Acciones" />
            </tr>
          </thead>
          <tbody>
            {decants.map((decant) => {
              const result = resultsByKey.get(decant.key);
              return (
                <tr key={decant.key} className="border-stroke border-t">
                  <td className="px-3 py-3">
                    <Input
                      aria-label="Medida del decant en ml"
                      type="number"
                      inputMode="decimal"
                      inputSize="sm"
                      min="0.01"
                      step="0.01"
                      value={decant.ml}
                      onChange={(event) =>
                        onChange(decant.key, { ml: Number(event.target.value) })
                      }
                      className="min-w-24"
                    />
                    <span className="text-body mt-1 block text-xs">
                      {decant.catalogId
                        ? "Vinculado al catálogo"
                        : "Solo simulación"}
                    </span>
                  </td>
                  <td className="px-3 py-3">
                    <Input
                      aria-label={`Distribución para ${decant.ml} ml`}
                      type="number"
                      inputMode="decimal"
                      inputSize="sm"
                      min="0"
                      max="100"
                      step="0.01"
                      value={decant.allocationPercentage}
                      onChange={(event) =>
                        onChange(decant.key, {
                          allocationPercentage: Number(event.target.value),
                        })
                      }
                      className="min-w-24"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <strong className="text-white">
                      {result?.units ?? "—"}
                    </strong>
                    {result && result.residualMl > 0 && (
                      <span className="text-body mt-1 block text-xs whitespace-nowrap">
                        Remanente: {result.residualMl} ml
                      </span>
                    )}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {result ? formatPrice(result.unitBottleCost) : "—"}
                  </td>
                  <td className="px-3 py-3">
                    <Input
                      aria-label={`Costo manual para ${decant.ml} ml`}
                      type="number"
                      inputMode="decimal"
                      inputSize="sm"
                      min="0"
                      step="0.01"
                      value={decant.manualSupplyCost}
                      onChange={(event) =>
                        onChange(decant.key, {
                          manualSupplyCost: Number(event.target.value),
                        })
                      }
                      className="min-w-28"
                    />
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {result ? formatPrice(result.unitCost) : "—"}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap text-amber-300">
                    {result ? formatPrice(result.suggestedPrice) : "—"}
                  </td>
                  <td className="px-3 py-3">
                    <Input
                      aria-label={`Precio de venta para ${decant.ml} ml`}
                      type="number"
                      inputMode="decimal"
                      inputSize="sm"
                      min="0.01"
                      step="0.01"
                      value={
                        decant.priceOverride ?? result?.suggestedPrice ?? 0
                      }
                      onChange={(event) =>
                        onChange(decant.key, {
                          priceOverride: Number(event.target.value),
                        })
                      }
                      className="min-w-28"
                    />
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {result ? `${result.marginPercentage}%` : "—"}
                  </td>
                  <td className="px-3 py-3 whitespace-nowrap">
                    {result ? formatPrice(result.profit) : "—"}
                  </td>
                  <td className="px-3 py-3 text-center">
                    <input
                      type="checkbox"
                      aria-label={`Aplicar precio de ${decant.ml} ml al catálogo`}
                      checked={decant.apply}
                      disabled={!decant.catalogId}
                      title={
                        decant.catalogId
                          ? "Actualizar este decant"
                          : "Este tamaño no está asociado al catálogo"
                      }
                      onChange={(event) =>
                        onChange(decant.key, { apply: event.target.checked })
                      }
                      className="h-4 w-4 accent-amber-300 disabled:opacity-30"
                    />
                  </td>
                  <td className="px-3 py-3">
                    <button
                      type="button"
                      aria-label={`Eliminar medida de ${decant.ml} ml`}
                      disabled={decants.length === 1}
                      onClick={() => onRemove(decant.key)}
                      className="text-body hover:bg-error/10 hover:text-error flex h-8 w-8 cursor-pointer items-center justify-center rounded-md disabled:cursor-not-allowed disabled:opacity-30"
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p
        className={
          allocation === PRICING_PERCENTAGE_BASE
            ? "text-body mt-3 text-xs"
            : "text-error mt-3 text-xs"
        }
      >
        Distribución total: {allocation}%. Debe sumar 100%.
      </p>
    </section>
  );
}
