import type { ReactElement } from "react";
import { TrendingUp } from "lucide-react";
import { formatPrice } from "@/modules/shared/utils";
import type { AdminMonthlySale } from "../types";

interface AdminSalesChartProps {
  sales: AdminMonthlySale[];
}

export const AdminSalesChart = ({
  sales,
}: AdminSalesChartProps): ReactElement => {
  const periodTotal = sales.reduce((total, month) => total + month.total, 0);
  const maxTotal = Math.max(...sales.map((month) => month.total), 0);

  return (
    <section className="border-stroke bg-surface rounded-xl border p-5 sm:p-6">
      <header className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-white">
            Evolución de ventas
          </h2>
          <p className="mt-1 text-xs text-white/40">
            Ingresos de los últimos seis meses
          </p>
        </div>
        <div className="text-right">
          <p className="text-xl font-semibold tracking-tight text-white">
            {formatPrice(periodTotal)}
          </p>
          <p className="text-foreground mt-1 flex items-center justify-end gap-1 text-xs">
            <TrendingUp size={13} aria-hidden="true" />
            Ventas del periodo
          </p>
        </div>
      </header>

      <div className="relative mt-8">
        <div className="border-stroke pointer-events-none absolute inset-x-0 top-1/4 border-t border-dashed" />
        <div className="border-stroke pointer-events-none absolute inset-x-0 top-2/4 border-t border-dashed" />
        <div className="border-stroke pointer-events-none absolute inset-x-0 top-3/4 border-t border-dashed" />
        <div className="relative flex h-60 items-end gap-2 sm:gap-4">
          {sales.map((month) => {
            const height =
              month.total > 0 && maxTotal > 0
                ? Math.max((month.total / maxTotal) * 100, 7)
                : 1;
            const accessibleValue = `${month.fullLabel}: ${formatPrice(month.total)}`;

            return (
              <div
                key={month.key}
                className="flex h-full min-w-0 flex-1 flex-col items-center"
              >
                <div className="flex min-h-0 w-full flex-1 items-end justify-center">
                  <div
                    role="img"
                    aria-label={accessibleValue}
                    title={accessibleValue}
                    style={{ height: `${height}%` }}
                    className="border-stroke from-surface to-body/75 hover:to-body w-full max-w-12 rounded-t-md border bg-gradient-to-t transition-colors"
                  />
                </div>
                <span className="mt-3 w-full truncate text-center text-[11px] text-white/40">
                  {month.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
