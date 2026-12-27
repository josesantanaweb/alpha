import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import type { AdminOrderRow } from "../types";
import { AdminOrdersTable } from "./admin-orders-table";

const orders: AdminOrderRow[] = [
  {
    id: "12345678-order",
    image: null,
    name: "Sauvage",
    itemCount: 2,
    contactName: "Ana",
    createdAt: "2026-01-15T12:00:00.000Z",
    status: "SHIPPED",
    total: 100,
    currency: "USD",
  },
  {
    id: "87654321-order",
    image: null,
    name: "Aventus",
    itemCount: 1,
    contactName: "Luis",
    createdAt: "2026-01-16T12:00:00.000Z",
    status: "PENDING",
    total: 120,
    currency: "USD",
  },
];

describe("AdminOrdersTable", () => {
  it("renders orders and filters them globally", async () => {
    const user = userEvent.setup();
    render(<AdminOrdersTable orders={orders} />);

    expect(screen.getByText("Sauvage")).toBeInTheDocument();
    expect(screen.getByText("+1 más")).toBeInTheDocument();
    expect(screen.getByText("Aventus")).toBeInTheDocument();

    await user.type(screen.getByPlaceholderText("Buscar órdenes..."), "Ana");

    await waitFor(() => {
      expect(screen.getByText("Sauvage")).toBeInTheDocument();
      expect(screen.queryByText("Aventus")).not.toBeInTheDocument();
    });
  });

  it("renders an empty table", () => {
    render(<AdminOrdersTable orders={[]} />);

    expect(screen.getByText("No se encontraron órdenes.")).toBeInTheDocument();
  });
});
