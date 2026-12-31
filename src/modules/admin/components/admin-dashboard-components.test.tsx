import { render, screen } from "@testing-library/react";
import { DollarSign } from "lucide-react";
import { describe, expect, it } from "vitest";
import type { AdminOrderRow, AdminPerfumeRow } from "../types";
import { AdminDashboard } from "./admin-dashboard";
import { AdminDashboardMetricCard } from "./admin-dashboard-metric-card";
import { AdminInventoryAlerts } from "./admin-inventory-alerts";
import { AdminOrderStatusSummary } from "./admin-order-status-summary";
import { AdminRecentOrders } from "./admin-recent-orders";
import { AdminSalesChart } from "./admin-sales-chart";

const order: AdminOrderRow = {
  id: "12345678-order",
  image: null,
  name: "Sauvage",
  itemCount: 1,
  contactName: "Ana",
  createdAt: "2026-01-15T12:00:00.000Z",
  status: "DELIVERED",
  total: 100,
  currency: "USD",
};

const perfume = {
  id: "perfume-1",
  image: "/images/sauvage.png",
  name: "Sauvage",
  designer: "Dior",
  stock: 0,
} as AdminPerfumeRow;

describe("Admin dashboard components", () => {
  it("renders a metric card", () => {
    render(
      <AdminDashboardMetricCard
        label="Pedidos totales"
        value="12"
        detail="2 entregados"
        icon={DollarSign}
      />
    );

    expect(screen.getByText("Pedidos totales")).toBeInTheDocument();
    expect(screen.getByText("12")).toBeInTheDocument();
    expect(screen.getByText("2 entregados")).toBeInTheDocument();
  });

  it("renders accessible sales bars", () => {
    render(
      <AdminSalesChart
        sales={[
          { key: "2026-01", label: "ene", fullLabel: "Enero 2026", total: 50 },
          {
            key: "2026-02",
            label: "feb",
            fullLabel: "Febrero 2026",
            total: 100,
          },
        ]}
      />
    );

    expect(screen.getByRole("img", { name: /Enero 2026/ })).toHaveStyle({
      height: "50%",
    });
    expect(screen.getByRole("img", { name: /Febrero 2026/ })).toHaveStyle({
      height: "100%",
    });
  });

  it("renders order status totals and percentages", () => {
    const { container } = render(
      <AdminOrderStatusSummary
        statuses={[{ status: "PENDING", count: 2, percentage: 25 }]}
        totalOrders={8}
      />
    );

    expect(screen.getByText("8 total")).toBeInTheDocument();
    expect(screen.getByText("Pendiente")).toBeInTheDocument();
    expect(screen.getByText("25%")).toBeInTheDocument();
    expect(container.querySelectorAll(".bg-amber-400")[1]).toHaveStyle({
      width: "25%",
    });
  });

  it("renders recent orders in dollars and their empty state", () => {
    const { rerender } = render(
      <AdminRecentOrders orders={[{ ...order, currency: "VES" }]} />
    );
    expect(screen.getByText("Ana")).toBeInTheDocument();
    expect(screen.getByText("#12345678")).toBeInTheDocument();
    expect(screen.getByText("100,00 US$")).toBeInTheDocument();

    rerender(<AdminRecentOrders orders={[]} />);
    expect(
      screen.getByText("Todavía no hay pedidos registrados.")
    ).toBeInTheDocument();
  });

  it("renders inventory alerts and the healthy state", () => {
    const { rerender } = render(<AdminInventoryAlerts perfumes={[perfume]} />);
    expect(
      screen.getByRole("heading", { name: "Sauvage" })
    ).toBeInTheDocument();
    expect(screen.getByText("Agotado")).toBeInTheDocument();

    rerender(<AdminInventoryAlerts perfumes={[]} />);
    expect(screen.getByText("Inventario saludable")).toBeInTheDocument();
  });

  it("assembles the dashboard and its management links", () => {
    render(
      <AdminDashboard
        orders={[order]}
        perfumes={[perfume]}
        supplies={{ purchases: 50, consumed: 20, inventoryValue: 30, lowStock: 1 }}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Resumen general" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Gestionar pedidos" })
    ).toHaveAttribute("href", "/admin/orders");
    expect(
      screen.getByRole("link", { name: "Ver inventario" })
    ).toHaveAttribute("href", "/admin/perfumes");
    expect(screen.getByText("Pedidos totales")).toBeInTheDocument();
    expect(screen.getByText("Margen tras insumos")).toBeInTheDocument();
    expect(screen.getByText("80,00 US$")).toBeInTheDocument();
  });
});
