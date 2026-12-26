import type { ReactElement } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ROUTES } from "@/constants";
import { formatDate, formatPrice } from "@/modules/shared/utils";
import { OrderStatusBadge } from "@/modules/orders/components";
import type { AdminOrderRow } from "../types";

interface AdminRecentOrdersProps {
  orders: AdminOrderRow[];
}

export const AdminRecentOrders = ({
  orders,
}: AdminRecentOrdersProps): ReactElement => {
  return (
    <section className="border-stroke bg-surface min-w-0 overflow-hidden rounded-xl border">
      <header className="border-stroke flex items-center justify-between gap-4 border-b px-5 py-5 sm:px-6">
        <div>
          <h2 className="text-sm font-semibold text-white">
            Pedidos recientes
          </h2>
          <p className="mt-1 text-xs text-white/40">
            Última actividad de la tienda
          </p>
        </div>
        <Link
          href={`${ROUTES.ADMIN}/orders`}
          className="text-foreground hover:text-body focus-visible:outline-foreground flex shrink-0 items-center gap-1 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          Ver todos
          <ArrowUpRight size={14} aria-hidden="true" />
        </Link>
      </header>

      <div className="overflow-x-auto">
        <table className="w-full min-w-155 text-left">
          <thead>
            <tr className="border-stroke border-b text-[11px] tracking-wide text-white/35 uppercase">
              <th className="px-5 py-3 font-medium sm:px-6">Cliente</th>
              <th className="px-3 py-3 font-medium">Pedido</th>
              <th className="px-3 py-3 font-medium">Fecha</th>
              <th className="px-3 py-3 font-medium">Total</th>
              <th className="px-5 py-3 font-medium sm:px-6">Estado</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr
                key={order.id}
                className="border-stroke border-b transition-colors last:border-0 hover:bg-white/2"
              >
                <td className="px-5 py-4 sm:px-6">
                  <div className="flex items-center gap-3">
                    <span className="border-stroke bg-canvas text-foreground flex h-8 w-8 shrink-0 items-center justify-center rounded-full border text-xs font-semibold">
                      {order.contactName.charAt(0).toUpperCase()}
                    </span>
                    <span className="max-w-36 truncate text-xs font-medium text-white/80">
                      {order.contactName}
                    </span>
                  </div>
                </td>
                <td className="px-3 py-4 text-xs whitespace-nowrap text-white/45">
                  #{order.id.slice(0, 8).toUpperCase()}
                </td>
                <td className="px-3 py-4 text-xs whitespace-nowrap text-white/45">
                  {formatDate(order.createdAt)}
                </td>
                <td className="px-3 py-4 text-xs font-semibold whitespace-nowrap text-white">
                  {formatPrice(order.total, { currency: order.currency })}
                </td>
                <td className="px-5 py-4 sm:px-6">
                  <OrderStatusBadge status={order.status} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {orders.length === 0 && (
        <p className="px-6 py-12 text-center text-sm text-white/40">
          Todavía no hay pedidos registrados.
        </p>
      )}
    </section>
  );
};
