"use client";

import type { ReactElement } from "react";
import { Package } from "lucide-react";
import { Input } from "@/modules/shared/components";
import { formatPrice } from "@/modules/shared/utils";
import type { PricingProductResult } from "../types";

interface PricingBottleResultProps {
  result: PricingProductResult | null;
  priceOverride: number | null;
  canApply: boolean;
  apply: boolean;
  onPriceChange: (price: number) => void;
  onApplyChange: (apply: boolean) => void;
}

export function PricingBottleResult({
  result,
  priceOverride,
  canApply,
  apply,
  onPriceChange,
  onApplyChange,
}: PricingBottleResultProps): ReactElement {
  return (
    <section className="bg-surface border-stroke rounded-xl border p-5">
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-300/10 text-amber-300">
          <Package size={18} aria-hidden="true" />
        </span>
        <div>
          <h2 className="font-semibold text-white">Frasco completo</h2>
          <p className="text-body text-xs">Venta de una unidad.</p>
        </div>
      </div>

      <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div>
          <p className="text-body text-xs uppercase">Costo puesto</p>
          <p className="mt-1 text-xl font-semibold">
            {result ? formatPrice(result.cost) : "—"}
          </p>
        </div>
        <div>
          <p className="text-body text-xs uppercase">Precio sugerido</p>
          <p className="mt-1 text-xl font-semibold text-amber-300">
            {result ? formatPrice(result.suggestedPrice) : "—"}
          </p>
        </div>
        <div>
          <p className="text-body text-xs uppercase">Ganancia neta</p>
          <p className="mt-1 text-xl font-semibold">
            {result ? formatPrice(result.profit) : "—"}
          </p>
        </div>
        <div>
          <p className="text-body text-xs uppercase">ROI</p>
          <p className="mt-1 text-xl font-semibold">
            {result ? `${result.roiPercentage}%` : "—"}
          </p>
        </div>
      </div>

      <div className="border-stroke mt-5 grid items-end gap-4 border-t pt-5 sm:grid-cols-2 xl:max-w-xl">
        <Input
          label="Precio de venta"
          type="number"
          inputMode="decimal"
          min="0.01"
          step="0.01"
          value={priceOverride ?? result?.suggestedPrice ?? 0}
          onChange={(event) => onPriceChange(Number(event.target.value))}
        />
        <div className="flex h-12 items-center justify-between gap-3">
          <span className="text-body text-sm">
            Margen actual:{" "}
            <strong className="text-white">
              {result ? `${result.marginPercentage}%` : "—"}
            </strong>
          </span>
          <label className="flex cursor-pointer items-center gap-2 text-sm whitespace-nowrap">
            <input
              type="checkbox"
              checked={apply}
              disabled={!canApply}
              onChange={(event) => onApplyChange(event.target.checked)}
              className="h-4 w-4 accent-amber-300 disabled:opacity-30"
            />
            Aplicar al frasco
          </label>
        </div>
      </div>
    </section>
  );
}
