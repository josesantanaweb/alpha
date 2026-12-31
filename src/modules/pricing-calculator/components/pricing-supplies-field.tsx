"use client";

import type { ReactElement } from "react";
import { Package } from "lucide-react";
import { PRICING_DEFAULT_SUPPLY_QUANTITY } from "@/constants";
import { Input } from "@/modules/shared/components";
import { formatPrice } from "@/modules/shared/utils";
import { SupplyImage } from "@/modules/supplies/components";
import { SupplyCategoryLabel, SupplyUnitLabel } from "@/modules/supplies/types";
import type { PricingSupplyInput, PricingSupplyOption } from "../types";

interface PricingSuppliesFieldProps {
  supplies: PricingSupplyOption[];
  selected: PricingSupplyInput[];
  onChange: (supplies: PricingSupplyInput[]) => void;
}

export function PricingSuppliesField({
  supplies,
  selected,
  onChange,
}: PricingSuppliesFieldProps): ReactElement {
  const selectedById = new Map(
    selected.map((supply) => [supply.supplyId, supply])
  );
  const total = selected.reduce(
    (sum, supply) => sum + supply.quantity * supply.unitCost,
    0
  );

  const toggleSupply = (supply: PricingSupplyOption, checked: boolean) => {
    if (checked) {
      onChange([
        ...selected,
        {
          supplyId: supply.id,
          quantity: PRICING_DEFAULT_SUPPLY_QUANTITY,
          unitCost: supply.unitCost,
        },
      ]);
      return;
    }

    onChange(selected.filter((item) => item.supplyId !== supply.id));
  };

  const updateQuantity = (supplyId: string, quantity: number) => {
    onChange(
      selected.map((supply) =>
        supply.supplyId === supplyId ? { ...supply, quantity } : supply
      )
    );
  };

  return (
    <section className="bg-surface border-stroke rounded-xl border p-5">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-300/10 text-amber-300">
            <Package size={18} aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-semibold text-white">Insumos por decant</h2>
            <p className="text-body text-xs">
              Usa el costo unitario promedio registrado en inventario.
            </p>
          </div>
        </div>
        <p className="text-sm text-amber-300">
          Total por unidad: <strong>{formatPrice(total)}</strong>
        </p>
      </div>

      {supplies.length === 0 ? (
        <p className="text-body mt-5 text-sm">
          No hay insumos activos. Puedes usar el costo manual de cada decant.
        </p>
      ) : (
        <div className="border-stroke mt-5 overflow-x-auto rounded-lg border">
          <table className="w-full min-w-170 text-left text-sm">
            <thead className="bg-canvas/50 text-body text-xs uppercase">
              <tr>
                <th className="px-4 py-3">Usar</th>
                <th className="px-4 py-3">Insumo</th>
                <th className="px-4 py-3">Costo unitario</th>
                <th className="px-4 py-3">Cantidad / decant</th>
                <th className="px-4 py-3 text-right">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {supplies.map((supply) => {
                const current = selectedById.get(supply.id);
                return (
                  <tr key={supply.id} className="border-stroke border-t">
                    <td className="px-4 py-3">
                      <input
                        type="checkbox"
                        aria-label={`Usar ${supply.name}`}
                        checked={Boolean(current)}
                        onChange={(event) =>
                          toggleSupply(supply, event.target.checked)
                        }
                        className="h-4 w-4 accent-amber-300"
                      />
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <SupplyImage
                          name={supply.name}
                          image={supply.image}
                          size={40}
                        />
                        <div>
                          <p className="font-medium text-white">
                            {supply.name}
                          </p>
                          <p className="text-body text-xs">
                            {SupplyCategoryLabel[supply.category]} ·{" "}
                            {SupplyUnitLabel[supply.unit]}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      {formatPrice(supply.unitCost)}
                      {supply.unitCost === 0 && (
                        <span className="mt-1 block text-xs text-amber-300">
                          Revisa su costo en inventario
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <Input
                        aria-label={`Cantidad de ${supply.name} por decant`}
                        type="number"
                        inputMode="decimal"
                        inputSize="sm"
                        min="0.01"
                        step="0.01"
                        disabled={!current}
                        value={
                          current?.quantity ?? PRICING_DEFAULT_SUPPLY_QUANTITY
                        }
                        onChange={(event) =>
                          updateQuantity(supply.id, Number(event.target.value))
                        }
                        className="min-w-24"
                      />
                    </td>
                    <td className="px-4 py-3 text-right font-medium">
                      {formatPrice(
                        current ? current.quantity * current.unitCost : 0
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
