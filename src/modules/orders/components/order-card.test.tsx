import { orderFixture as order } from "@/test/order-fixture";
import type { OrderStatus } from "@prisma/client";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { OrderCard } from "./order-card";
import { OrderItemCard } from "./order-item-card";
import { OrderStatusBadge } from "./order-status-badge";

describe("OrderCard", () => {
  it("renders an order item with its decant size and totals", () => {
    render(<OrderItemCard item={order.items[0]} />);

    expect(
      screen.getByRole("heading", { name: "Sauvage" })
    ).toBeInTheDocument();
    expect(screen.getByText("10ml")).toBeInTheDocument();
    expect(screen.getByText("2 x", { exact: false })).toBeInTheDocument();
  });

  it.each([
    ["PENDING", "Pendiente"],
    ["CONFIRMED", "Confirmado"],
    ["SHIPPED", "En camino"],
    ["DELIVERED", "Entregado"],
    ["CANCELLED", "Cancelado"],
  ] as [OrderStatus, string][])("renders the %s status", (status, label) => {
    render(<OrderStatusBadge status={status} />);

    expect(screen.getByText(label)).toBeInTheDocument();
  });

  it("tracks an order and provides a support link", async () => {
    const user = userEvent.setup();
    const onTrack = vi.fn();
    render(<OrderCard order={order} onTrack={onTrack} />);

    expect(
      screen.getByRole("heading", { name: "Orden #12345678" })
    ).toBeInTheDocument();
    expect(screen.getByText("Pago móvil - USD")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Soporte" })).toHaveAttribute(
      "href",
      expect.stringContaining("https://wa.me/")
    );

    await user.click(screen.getByRole("button", { name: "Rastrear" }));
    expect(onTrack).toHaveBeenCalledWith(order);
  });
});
