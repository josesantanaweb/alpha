"use client";

import type { ReactElement } from "react";
import { formatPrice } from "@/modules/shared/utils";
import type { PricingComparison as PricingComparisonData } from "../types";

interface PricingComparisonProps {
  comparison: PricingComparisonData | null;
}

export function PricingComparison({
  comparison,
}: PricingComparisonProps): ReactElement {
  const scenarios = comparison
    ? [
        { name: "Solo frasco", result: comparison.bottle },
        { name: "Decants", result: comparison.decants },
        { name: "Híbrido", result: comparison.hybrid },
      ]
    : [];

  return (
    <section className="bg-surface border-stroke rounded-xl border p-5">
      <h2 className="font-semibold text-white">Comparativa rápida</h2>
      <p className="text-body mt-1 text-xs">
        Frasco y decants usan una botella; híbrido combina las cantidades
        configuradas.
      </p>

      <div className="border-stroke mt-5 overflow-x-auto rounded-lg border">
        <table className="w-full min-w-180 text-left text-sm">
          <thead className="bg-canvas/50 text-body text-xs uppercase">
            <tr>
              <th className="px-4 py-3">Escenario</th>
              <th className="px-4 py-3">Frascos</th>
              <th className="px-4 py-3">Ingresos</th>
              <th className="px-4 py-3">Costos</th>
              <th className="px-4 py-3">Ganancia</th>
              <th className="px-4 py-3">Margen</th>
              <th className="px-4 py-3">ROI</th>
            </tr>
          </thead>
          <tbody>
            {scenarios.map(({ name, result }) => (
              <tr key={name} className="border-stroke border-t">
                <td className="px-4 py-3 font-semibold text-amber-300">
                  {name}
                </td>
                <td className="px-4 py-3">{result.bottleCount}</td>
                <td className="px-4 py-3">{formatPrice(result.revenue)}</td>
                <td className="px-4 py-3">{formatPrice(result.cost)}</td>
                <td className="px-4 py-3 font-semibold">
                  {formatPrice(result.profit)}
                </td>
                <td className="px-4 py-3">{result.marginPercentage}%</td>
                <td className="px-4 py-3">{result.roiPercentage}%</td>
              </tr>
            ))}
            {!comparison && (
              <tr>
                <td colSpan={7} className="text-body px-4 py-10 text-center">
                  Corrige los datos para ver la comparativa.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}
