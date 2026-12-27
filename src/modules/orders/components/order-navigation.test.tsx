import { orderFixture as order } from "@/test/order-fixture";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Box } from "lucide-react";
import { describe, expect, it, vi } from "vitest";
import { OrderCardSkeleton } from "./order-card-skeleton";
import { OrderTrackingModal } from "./order-tracking-modal";
import { OrdersTabs } from "./orders-tabs";

describe("Order navigation components", () => {
  it("changes tabs and highlights the active tab", async () => {
    const user = userEvent.setup();
    const onTabChange = vi.fn();
    const tabs = [
      { key: "ALL", label: "Todas", icon: Box },
      { key: "SHIPPED", label: "En camino", icon: Box },
    ];
    render(
      <OrdersTabs tabs={tabs} activeTab="ALL" onTabChange={onTabChange} />
    );

    expect(screen.getByRole("button", { name: "Todas" })).toHaveClass(
      "border-white"
    );
    await user.click(screen.getByRole("button", { name: "En camino" }));
    expect(onTabChange).toHaveBeenCalledWith("SHIPPED");
  });

  it("shows tracking steps and closes the modal", async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<OrderTrackingModal order={order} onClose={onClose} />);

    expect(
      screen.getByRole("heading", { name: "Seguimiento" })
    ).toBeInTheDocument();
    expect(screen.getByText("Pedido confirmado")).toBeInTheDocument();
    expect(screen.getByText("En camino")).toBeInTheDocument();
    expect(
      screen.getByRole("link", { name: "Hablar con soporte por WhatsApp" })
    ).toBeInTheDocument();

    await user.click(screen.getByRole("button"));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it("shows cancellation and pending explanations", () => {
    const { rerender } = render(
      <OrderTrackingModal
        order={{ ...order, status: "CANCELLED" }}
        onClose={vi.fn()}
      />
    );
    expect(screen.getByText(/Esta orden fue cancelada/)).toBeInTheDocument();

    rerender(
      <OrderTrackingModal
        order={{ ...order, status: "PENDING" }}
        onClose={vi.fn()}
      />
    );
    expect(screen.getByText(/pendiente de confirmación/)).toBeInTheDocument();
  });

  it("renders the requested number of order skeletons", () => {
    const { container } = render(<OrderCardSkeleton count={3} />);

    expect(container.firstChild?.childNodes).toHaveLength(3);
  });
});
