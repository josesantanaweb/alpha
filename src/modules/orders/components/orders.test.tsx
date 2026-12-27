import { orderFixture as order } from "@/test/order-fixture";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { OrdersPage } from "./orders";

const { ordersState } = vi.hoisted(() => ({
  ordersState: { orders: [] as never[], isLoading: false },
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ back: vi.fn() }),
}));
vi.mock("../hooks/use-orders", () => ({ useOrders: () => ordersState }));

describe("OrdersPage", () => {
  beforeEach(() => {
    ordersState.orders = [];
    ordersState.isLoading = false;
  });

  it("filters orders by status", async () => {
    const user = userEvent.setup();
    render(<OrdersPage orders={[order]} />);

    expect(
      screen.getByRole("heading", { name: "Orden #12345678" })
    ).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Canceladas" }));
    expect(
      screen.getByText("No hay órdenes en esta sección.")
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Orden #12345678" })
    ).not.toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Todas" }));
    expect(
      screen.getByRole("heading", { name: "Orden #12345678" })
    ).toBeInTheDocument();
  });

  it("opens order tracking", async () => {
    const user = userEvent.setup();
    render(<OrdersPage orders={[order]} />);

    await user.click(screen.getByRole("button", { name: "Rastrear" }));
    expect(
      screen.getByRole("heading", { name: "Seguimiento" })
    ).toBeInTheDocument();
  });

  it("renders a loading skeleton", () => {
    ordersState.isLoading = true;
    const { container } = render(<OrdersPage />);

    expect(
      container.querySelectorAll(".skeleton-shimmer").length
    ).toBeGreaterThan(0);
  });
});
