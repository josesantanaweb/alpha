import type { ReactElement } from "react";
import type { OrderStatus } from "@prisma/client";
import { orderStatusLabel } from "@/modules/orders/utils/order-labels";
import type { AdminOrderStatusSummary as StatusSummary } from "../types";

interface AdminOrderStatusSummaryProps {
  statuses: StatusSummary[];
  totalOrders: number;
}

const STATUS_STYLES: Record<OrderStatus, { dot: string; bar: string }> = {
  PENDING: { dot: "bg-amber-400", bar: "bg-amber-400" },
  CONFIRMED: { dot: "bg-sky-400", bar: "bg-sky-400" },
  SHIPPED: { dot: "bg-violet-400", bar: "bg-violet-400" },
  DELIVERED: { dot: "bg-emerald-400", bar: "bg-emerald-400" },
  CANCELLED: { dot: "bg-error", bar: "bg-error" },
};

export const AdminOrderStatusSummary = ({
  statuses,
  totalOrders,
}: AdminOrderStatusSummaryProps): ReactElement => {
  return (
    <section className="border-stroke bg-surface rounded-xl border p-5 sm:p-6">
      <header className="flex items-start justify-between gap-4">
        <div>
          <h2 className="text-sm font-semibold text-white">
            Estado de pedidos
          </h2>
          <p className="mt-1 text-xs text-white/40">Distribución histórica</p>
        </div>
        <span className="border-stroke rounded-full border bg-white/3 px-2.5 py-1 text-xs text-white/55">
          {totalOrders} total
        </span>
      </header>

      <div className="mt-7 flex flex-col gap-5">
        {statuses.map(({ status, count, percentage }) => (
          <div key={status}>
            <div className="flex items-center justify-between gap-4 text-xs">
              <span className="flex items-center gap-2 text-white/65">
                <span
                  className={`h-2 w-2 rounded-full ${STATUS_STYLES[status].dot}`}
                />
                {orderStatusLabel(status)}
              </span>
              <span className="font-medium text-white">
                {count}
                <span className="ml-2 font-normal text-white/30">
                  {percentage}%
                </span>
              </span>
            </div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/5">
              <div
                className={`h-full rounded-full ${STATUS_STYLES[status].bar}`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
