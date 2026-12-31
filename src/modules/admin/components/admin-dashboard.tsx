import type { ReactElement } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Boxes,
  Clock3,
  DollarSign,
  Package,
  ShoppingBag,
  ShoppingCart,
  TrendingUp,
  Wallet,
} from "lucide-react";
import {
  ADMIN_DASHBOARD_LOW_STOCK_LIMIT,
  ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT,
  ROUTES,
} from "@/constants";
import { formatPrice } from "@/modules/shared/utils";
import type { SupplyMetrics } from "@/modules/supplies/types";
import type { AdminOrderRow, AdminPerfumeRow } from "../types";
import {
  getAdminDashboardSummary,
  getAdminLowStockPerfumes,
  getAdminMonthlySales,
  getAdminOrderStatusSummary,
} from "../utils";
import { AdminDashboardMetricCard } from "./admin-dashboard-metric-card";
import { AdminInventoryAlerts } from "./admin-inventory-alerts";
import { AdminOrderStatusSummary } from "./admin-order-status-summary";
import { AdminRecentOrders } from "./admin-recent-orders";
import { AdminSalesChart } from "./admin-sales-chart";

interface AdminDashboardProps {
  orders: AdminOrderRow[];
  perfumes: AdminPerfumeRow[];
  supplies?: SupplyMetrics;
}

export const AdminDashboard = ({
  orders,
  perfumes,
  supplies,
}: AdminDashboardProps): ReactElement => {
  const summary = getAdminDashboardSummary(orders, perfumes, supplies);
  const monthlySales = getAdminMonthlySales(orders);
  const statusSummary = getAdminOrderStatusSummary(orders);
  const recentOrders = orders.slice(0, ADMIN_DASHBOARD_RECENT_ORDERS_LIMIT);
  const lowStockPerfumes = getAdminLowStockPerfumes(perfumes).slice(
    0,
    ADMIN_DASHBOARD_LOW_STOCK_LIMIT
  );

  const metrics = [
    {
      label: "Ingresos acumulados",
      value: formatPrice(summary.totalRevenue),
      detail: "Pedidos no cancelados",
      icon: DollarSign,
    },
    {
      label: "Pedidos totales",
      value: summary.totalOrders.toLocaleString("es-VE"),
      detail: `${summary.deliveredOrders} entregados`,
      icon: ShoppingBag,
    },
    {
      label: "Pedidos pendientes",
      value: summary.pendingOrders.toLocaleString("es-VE"),
      detail: "Esperando confirmación",
      icon: Clock3,
    },
    {
      label: "Catálogo de perfumes",
      value: summary.totalPerfumes.toLocaleString("es-VE"),
      detail: `${summary.lowStockPerfumes} con stock bajo`,
      icon: Boxes,
    },
    {
      label: "Compras de insumos",
      value: formatPrice(summary.supplyPurchases),
      detail: "Salidas de caja por reposición",
      icon: ShoppingCart,
    },
    {
      label: "Insumos consumidos",
      value: formatPrice(summary.supplyConsumed),
      detail: "Costo asociado a las ventas",
      icon: Package,
    },
    {
      label: "Inventario de insumos",
      value: formatPrice(summary.supplyInventoryValue),
      detail: `${summary.lowStockSupplies} con stock bajo`,
      icon: Wallet,
    },
    {
      label: "Margen tras insumos",
      value: formatPrice(summary.marginAfterSupplies),
      detail: "Ventas menos insumos consumidos",
      icon: TrendingUp,
    },
  ];

  return (
    <div className="mx-auto flex w-full max-w-400 flex-col gap-6">
      <header className="border-stroke bg-surface relative overflow-hidden rounded-xl border px-5 py-6 sm:px-7 sm:py-7">
        <div className="bg-body/7 pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full blur-3xl" />
        <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-foreground text-[11px] font-semibold tracking-[0.2em] uppercase">
              Aura / Dashboard
            </p>
            <h1 className="mt-2 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Resumen general
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-6 text-white/45">
              Supervisa el rendimiento de la tienda y detecta lo que necesita tu
              atención.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              href={`${ROUTES.ADMIN}/orders`}
              className="border-stroke focus-visible:outline-foreground flex h-10 items-center justify-center gap-2 rounded-lg border bg-white/3 px-4 text-xs font-medium text-white/70 transition-colors hover:bg-white/6 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Gestionar pedidos
            </Link>
            <Link
              href={`${ROUTES.ADMIN}/perfumes`}
              className="bg-foreground text-canvas hover:bg-foreground/80 focus-visible:outline-foreground flex h-10 items-center justify-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              Ver inventario
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <section
        aria-label="Métricas principales"
        className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
      >
        {metrics.map((metric) => (
          <AdminDashboardMetricCard key={metric.label} {...metric} />
        ))}
      </section>

      <div className="grid min-w-0 gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.75fr)]">
        <AdminSalesChart sales={monthlySales} />
        <AdminOrderStatusSummary
          statuses={statusSummary}
          totalOrders={summary.totalOrders}
        />
      </div>

      <div className="grid min-w-0 items-start gap-6 xl:grid-cols-[minmax(0,1.65fr)_minmax(300px,0.75fr)]">
        <AdminRecentOrders orders={recentOrders} />
        <AdminInventoryAlerts perfumes={lowStockPerfumes} />
      </div>
    </div>
  );
};
