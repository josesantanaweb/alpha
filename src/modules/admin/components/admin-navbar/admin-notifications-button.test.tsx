import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { AdminNotificationsButton } from "./admin-notifications-button";

describe("AdminNotificationsButton", () => {
  it("opens the static notifications menu", async () => {
    const user = userEvent.setup();
    render(<AdminNotificationsButton />);

    const button = screen.getByRole("button", {
      name: "Notificaciones, 2 sin leer",
    });
    await user.click(button);

    expect(button).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("menu", { name: "Notificaciones" })).toBeVisible();
    expect(screen.getByText("Nuevo pedido recibido")).toBeVisible();
    expect(screen.getByText("Pago confirmado")).toBeVisible();
  });

  it("closes with Escape and restores focus", async () => {
    const user = userEvent.setup();
    render(<AdminNotificationsButton />);

    const button = screen.getByRole("button", {
      name: "Notificaciones, 2 sin leer",
    });
    await user.click(button);
    await user.keyboard("{Escape}");

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
    expect(button).toHaveFocus();
  });

  it("closes when clicking outside", async () => {
    const user = userEvent.setup();
    render(<AdminNotificationsButton />);

    await user.click(
      screen.getByRole("button", { name: "Notificaciones, 2 sin leer" })
    );
    fireEvent.mouseDown(document.body);

    expect(screen.queryByRole("menu")).not.toBeInTheDocument();
  });
});
