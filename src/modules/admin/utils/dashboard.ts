import {
  ADMIN_DASHBOARD_SALES_MONTHS,
  ADMIN_LOW_STOCK_THRESHOLD,
  ADMIN_ORDER_STATUSES,
} from "@/constants";
import type {
  AdminDashboardSummary,
  AdminMonthlySale,
  AdminOrderRow,
  AdminOrderStatusSummary,
  AdminPerfumeRow,
} from "../types";

export function getAdminDashboardSummary(
  orders: AdminOrderRow[],
  perfumes: AdminPerfumeRow[]
): AdminDashboardSummary {
  const completedSales = orders.filter((order) => order.status !== "CANCELLED");

  return {
    totalRevenue: completedSales.reduce(
      (total, order) => total + order.total,
      0
    ),
    totalOrders: orders.length,
    deliveredOrders: orders.filter((order) => order.status === "DELIVERED")
      .length,
    pendingOrders: orders.filter((order) => order.status === "PENDING").length,
    totalPerfumes: perfumes.length,
    lowStockPerfumes: perfumes.filter(
      (perfume) => perfume.stock <= ADMIN_LOW_STOCK_THRESHOLD
    ).length,
  };
}

export function getAdminMonthlySales(
  orders: AdminOrderRow[],
  now = new Date()
): AdminMonthlySale[] {
  const firstMonth = new Date(
    now.getFullYear(),
    now.getMonth() - ADMIN_DASHBOARD_SALES_MONTHS + 1,
    1
  );

  const months = Array.from(
    { length: ADMIN_DASHBOARD_SALES_MONTHS },
    (_, index) => {
      const date = new Date(
        firstMonth.getFullYear(),
        firstMonth.getMonth() + index,
        1
      );
      const key = `${date.getFullYear()}-${date.getMonth()}`;
      const monthLabel = new Intl.DateTimeFormat("es-VE", {
        month: "short",
      }).format(date);

      return {
        key,
        label: `${monthLabel.charAt(0).toUpperCase()}${monthLabel.slice(1).replace(".", "")}`,
        fullLabel: new Intl.DateTimeFormat("es-VE", {
          month: "long",
          year: "numeric",
        }).format(date),
        total: 0,
      };
    }
  );

  const monthTotals = new Map(months.map((month) => [month.key, month]));

  for (const order of orders) {
    if (order.status === "CANCELLED") continue;

    const date = new Date(order.createdAt);
    const month = monthTotals.get(`${date.getFullYear()}-${date.getMonth()}`);

    if (month) month.total += order.total;
  }

  return months;
}

export function getAdminOrderStatusSummary(
  orders: AdminOrderRow[]
): AdminOrderStatusSummary[] {
  return ADMIN_ORDER_STATUSES.map((status) => {
    const count = orders.filter((order) => order.status === status).length;

    return {
      status,
      count,
      percentage:
        orders.length > 0 ? Math.round((count / orders.length) * 100) : 0,
    };
  });
}

export function getAdminLowStockPerfumes(
  perfumes: AdminPerfumeRow[]
): AdminPerfumeRow[] {
  return perfumes
    .filter((perfume) => perfume.stock <= ADMIN_LOW_STOCK_THRESHOLD)
    .sort((a, b) => a.stock - b.stock);
}
