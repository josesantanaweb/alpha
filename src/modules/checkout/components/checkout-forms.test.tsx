import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { DeliveryMethod } from "../types";
import { ContactForm } from "./contact-form";
import { DeliveryMethodSelector } from "./delivery-method-selector";
import { ShippingAddressForm } from "./shipping-address-form";

describe("Checkout forms", () => {
  it("forwards contact field changes and displays errors", () => {
    const onChange = vi.fn();
    render(
      <ContactForm
        values={{ firstName: "", lastName: "", email: "", phone: "" }}
        errors={{ email: "Correo inválido" }}
        onChange={onChange}
      />
    );

    fireEvent.change(screen.getByLabelText("Nombre"), {
      target: { value: "Ana" },
    });
    fireEvent.change(screen.getByLabelText("Apellido"), {
      target: { value: "Pérez" },
    });
    fireEvent.change(screen.getByLabelText("Correo electrónico"), {
      target: { value: "ana@example.com" },
    });
    fireEvent.change(screen.getByLabelText("Teléfono / WhatsApp"), {
      target: { value: "+584120000000" },
    });

    expect(onChange).toHaveBeenCalledWith("firstName", "Ana");
    expect(onChange).toHaveBeenCalledWith("lastName", "Pérez");
    expect(onChange).toHaveBeenCalledWith("email", "ana@example.com");
    expect(onChange).toHaveBeenCalledWith("phone", "+584120000000");
    expect(screen.getByText("Correo inválido")).toBeInTheDocument();
  });

  it("selects a carrier and forwards address changes", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <ShippingAddressForm
        values={{ city: "", address: "" }}
        errors={{}}
        onChange={onChange}
      />
    );

    await user.click(screen.getByRole("button", { name: "Agencia de envío" }));
    await user.click(screen.getByRole("option", { name: "ZOOM" }));
    expect(
      screen.getByRole("button", { name: "Agencia de envío" })
    ).toHaveTextContent("ZOOM");

    fireEvent.change(screen.getByLabelText("Ciudad / Estado"), {
      target: { value: "Caracas" },
    });
    fireEvent.change(screen.getByLabelText("Dirección de destino"), {
      target: { value: "Av. Principal" },
    });
    expect(onChange).toHaveBeenCalledWith("city", "Caracas");
    expect(onChange).toHaveBeenCalledWith("address", "Av. Principal");
  });

  it("selects delivery or store pickup", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <DeliveryMethodSelector
        value={DeliveryMethod.DELIVERY}
        onChange={onChange}
      />
    );

    await user.click(screen.getByRole("button", { name: "Retiro en tienda" }));
    await user.click(screen.getByRole("button", { name: "Delivery" }));

    expect(onChange).toHaveBeenNthCalledWith(1, DeliveryMethod.PICKUP);
    expect(onChange).toHaveBeenNthCalledWith(2, DeliveryMethod.DELIVERY);
  });
});
