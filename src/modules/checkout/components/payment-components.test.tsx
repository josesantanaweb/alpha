import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PaymentCurrency, PaymentProvider } from "../types";
import { PaymentMethodSelector } from "./payment-method-selector";
import { PaymentNotice } from "./payment-notice";
import { PaymentPreferenceSelector } from "./payment-preference-selector";
import { UsdPaymentOptions } from "./usd-payment-options";
import { VesPaymentOptions } from "./ves-payment-options";

describe("Payment components", () => {
  it("renders default and custom payment notices", () => {
    const { rerender } = render(<PaymentNotice />);
    expect(screen.getByText(/No realizarás ningún pago/)).toBeInTheDocument();

    rerender(<PaymentNotice>Pago al recibir</PaymentNotice>);
    expect(screen.getByText("Pago al recibir")).toBeInTheDocument();
  });

  it("selects mobile payment in bolívares", async () => {
    const user = userEvent.setup();
    const onProviderChange = vi.fn();
    render(
      <VesPaymentOptions
        provider={PaymentProvider.MOBILE_PAYMENT}
        onProviderChange={onProviderChange}
      />
    );

    await user.click(screen.getByRole("radio", { name: "Pago Móvil" }));
    expect(onProviderChange).toHaveBeenCalledWith(
      PaymentProvider.MOBILE_PAYMENT
    );
  });

  it("selects a dollar provider", async () => {
    const user = userEvent.setup();
    const onProviderChange = vi.fn();
    render(
      <UsdPaymentOptions
        provider={PaymentProvider.BINANCE}
        onProviderChange={onProviderChange}
      />
    );

    await user.click(screen.getByRole("radio", { name: "Zinli" }));
    expect(onProviderChange).toHaveBeenCalledWith(PaymentProvider.ZINLI);
  });

  it("shows providers according to the selected currency", () => {
    const { rerender } = render(
      <PaymentMethodSelector
        currency={PaymentCurrency.VES}
        provider={PaymentProvider.MOBILE_PAYMENT}
        onProviderChange={vi.fn()}
      />
    );
    expect(
      screen.getByRole("radio", { name: "Pago Móvil" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("radio", { name: "Binance Pay" })
    ).not.toBeInTheDocument();

    rerender(
      <PaymentMethodSelector
        currency={PaymentCurrency.USD}
        provider={PaymentProvider.BINANCE}
        onProviderChange={vi.fn()}
      />
    );
    expect(
      screen.getByRole("radio", { name: "Binance Pay" })
    ).toBeInTheDocument();
  });

  it("resets the provider when currency changes", async () => {
    const user = userEvent.setup();
    const onCurrencyChange = vi.fn();
    const onProviderChange = vi.fn();
    render(
      <PaymentPreferenceSelector
        currency={PaymentCurrency.VES}
        provider={PaymentProvider.MOBILE_PAYMENT}
        onCurrencyChange={onCurrencyChange}
        onProviderChange={onProviderChange}
      />
    );

    await user.click(screen.getByRole("radio", { name: "Dólares" }));

    expect(onCurrencyChange).toHaveBeenCalledWith(PaymentCurrency.USD);
    expect(onProviderChange).toHaveBeenCalledWith(PaymentProvider.BINANCE);
  });
});
