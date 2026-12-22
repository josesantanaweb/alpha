import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { OrderSummary } from "./order-summary";

describe("OrderSummary", () => {
  it("renders totals, discounts, and free shipping", () => {
    render(
      <OrderSummary subtotal={100} discount={10} shipping={0} total={90} />
    );

    expect(screen.getByText("Resumen")).toBeInTheDocument();
    expect(screen.getByText("Gratis")).toBeInTheDocument();
    expect(screen.getByText("Descuento:")).toBeInTheDocument();
    expect(
      screen.getByText(
        (_, element) => element?.textContent === "-10,00\u00a0US$"
      )
    ).toBeInTheDocument();
    expect(
      screen.getByText(
        (_, element) =>
          element?.textContent?.replace(/\s/g, " ") === "90,00 US$"
      )
    ).toBeInTheDocument();
  });

  it("renders pickup and checkout variants", () => {
    render(
      <OrderSummary
        subtotal={100}
        discount={0}
        shipping="PICKUP"
        total={100}
        isCheckout
      />
    );

    expect(screen.getByText("Retiro en tienda")).toBeInTheDocument();
    expect(screen.queryByText("Resumen")).not.toBeInTheDocument();
    expect(screen.queryByText("Descuento:")).not.toBeInTheDocument();
  });
});
