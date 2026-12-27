import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth, type User } from "@/modules/auth/store";
import { NotificationManager } from "./notification-manager";

const { enable, register, subscriptionState } = vi.hoisted(() => ({
  enable: vi.fn(),
  register: vi.fn(),
  subscriptionState: {
    support: true,
    subscribed: false,
    loading: false,
    error: null,
  },
}));

vi.mock("../hooks/use-push-subscription", () => ({
  usePushSubscription: () => ({ ...subscriptionState, enable }),
}));

const admin: User = {
  id: "admin-1",
  email: "admin@example.com",
  name: "Admin",
  avatar: null,
  createdAt: "2024-01-01T00:00:00.000Z",
  role: "ADMIN",
};

describe("NotificationManager", () => {
  beforeEach(() => {
    enable.mockReset().mockResolvedValue(undefined);
    register.mockReset();
    Object.assign(subscriptionState, {
      support: true,
      subscribed: false,
      loading: false,
      error: null,
    });
    useAuth.setState({ user: admin });
    Object.defineProperty(navigator, "serviceWorker", {
      configurable: true,
      value: { register },
    });
  });

  it("registers the service worker and enables notifications for admins", async () => {
    const user = userEvent.setup();
    render(<NotificationManager />);

    await user.click(
      screen.getByRole("button", { name: "Activar notificaciones" })
    );

    expect(register).toHaveBeenCalledWith("/sw.js", { scope: "/" });
    expect(enable).toHaveBeenCalledOnce();
  });

  it("shows the loading state", () => {
    subscriptionState.loading = true;
    render(<NotificationManager />);

    expect(screen.getByRole("button")).toBeDisabled();
  });

  it("renders nothing for non-admin users or existing subscriptions", () => {
    const { container, rerender } = render(<NotificationManager />);
    useAuth.setState({ user: { ...admin, role: "USER" } });
    rerender(<NotificationManager />);
    expect(container).toBeEmptyDOMElement();

    useAuth.setState({ user: admin });
    subscriptionState.subscribed = true;
    rerender(<NotificationManager />);
    expect(container).toBeEmptyDOMElement();
  });
});
