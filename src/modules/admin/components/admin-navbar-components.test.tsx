import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAdminStore } from "@/modules/shared/stores/use-admin-store";
import { useAuth, type User } from "@/modules/auth/store";
import { AdminNavbar } from "./admin-navbar";
import { AdminSidebarToggle } from "./admin-navbar/admin-sidebar-toggle";
import { AdminUserInfo } from "./admin-navbar/admin-user-info";

const admin: User = {
  id: "admin-1",
  email: "admin@example.com",
  name: "Administrador",
  avatar: null,
  createdAt: "2024-01-01T00:00:00.000Z",
  role: "ADMIN",
};

describe("Admin navbar components", () => {
  beforeEach(() => {
    useAuth.setState({ user: admin });
    useAdminStore.setState({ collapseSidebar: false });
  });

  it("exposes the sidebar state and invokes its toggle", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<AdminSidebarToggle isExpanded onToggle={onToggle} />);

    const button = screen.getByRole("button", { name: "Alternar menú" });
    expect(button).toHaveAttribute("aria-expanded", "true");
    await user.click(button);
    expect(onToggle).toHaveBeenCalledOnce();
  });

  it("renders the admin user information", () => {
    render(<AdminUserInfo name="Ana" />);

    expect(
      screen.getByRole("button", { name: "Opciones de usuario" })
    ).toBeInTheDocument();
    expect(screen.getByText("Ana")).toBeInTheDocument();
  });

  it("toggles the shared sidebar state from the navbar", async () => {
    const user = userEvent.setup();
    render(<AdminNavbar />);

    expect(
      screen.getByRole("navigation", { name: "Navegación administrativa" })
    ).toBeInTheDocument();
    expect(screen.getByText("Administrador")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Alternar menú" }));

    expect(useAdminStore.getState().collapseSidebar).toBe(true);
  });
});
