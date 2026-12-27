import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Box, Boxes, LogOut } from "lucide-react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { logout } from "@/lib/api/auth";
import { useAdminStore } from "@/modules/shared/stores/use-admin-store";
import { LOGOUT_ITEM, type Item } from "../../types";
import { AdminSidebar } from "./admin-sidebar";
import { AdminSidebarItem } from "./admin-sidebar-item";
import { AdminSidebarMenu } from "./admin-sidebar-menu";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  usePathname: () => "/admin",
  useRouter: () => ({ push }),
}));
vi.mock("@/lib/api/auth", () => ({ logout: vi.fn() }));

const dashboardItem: Item = { label: "Dashboard", icon: Box, path: "/admin" };
const catalogItem: Item = {
  label: "Catálogo",
  icon: Boxes,
  submenu: [{ label: "Perfumes", icon: Box, path: "/admin/perfumes" }],
};

describe("Admin sidebar components", () => {
  beforeEach(() => {
    push.mockReset();
    vi.mocked(logout).mockReset();
    useAdminStore.setState({ collapseSidebar: false });
  });

  it("navigates and marks the active item", async () => {
    const user = userEvent.setup();
    const toggleDropdown = vi.fn();
    const { rerender } = render(
      <AdminSidebarItem
        item={dashboardItem}
        isOpen={false}
        toggleDropdown={toggleDropdown}
        isCollapse={false}
      />
    );

    expect(screen.getByRole("button", { name: "Dashboard" })).toHaveAttribute(
      "aria-current",
      "page"
    );

    rerender(
      <AdminSidebarItem
        item={{ ...dashboardItem, path: "/admin/orders", label: "Órdenes" }}
        isOpen={false}
        toggleDropdown={toggleDropdown}
        isCollapse={false}
      />
    );
    await user.click(screen.getByRole("button", { name: "Órdenes" }));
    expect(push).toHaveBeenCalledWith("/admin/orders");
  });

  it("opens submenus and logs out", async () => {
    const user = userEvent.setup();
    const toggleDropdown = vi.fn();
    const { rerender } = render(
      <AdminSidebarItem
        item={catalogItem}
        isOpen
        toggleDropdown={toggleDropdown}
        isCollapse={false}
      />
    );

    await user.click(screen.getByRole("button", { name: "Catálogo" }));
    expect(toggleDropdown).toHaveBeenCalledWith("Catálogo");
    await user.click(screen.getByRole("button", { name: "Perfumes" }));
    expect(push).toHaveBeenCalledWith("/admin/perfumes");

    rerender(
      <AdminSidebarItem
        item={LOGOUT_ITEM}
        isOpen={false}
        toggleDropdown={toggleDropdown}
        isCollapse={false}
      />
    );
    await user.click(screen.getByRole("button", { name: "Salir" }));
    expect(logout).toHaveBeenCalledOnce();
  });

  it("renders the menu and its logout entry", () => {
    render(
      <AdminSidebarMenu
        menuItems={[dashboardItem]}
        openDropdowns={new Set()}
        toggleDropdown={vi.fn()}
        isCollapse={false}
        logoutItem={{ label: "Salir", icon: LogOut, path: "/api/auth/logout" }}
      />
    );

    expect(screen.getByText("Menú")).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Dashboard" })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Salir" })).toBeInTheDocument();
  });

  it("renders the collapsed sidebar", () => {
    useAdminStore.setState({ collapseSidebar: true });
    const { container } = render(<AdminSidebar />);

    expect(container.querySelector("aside")).toHaveClass("w-20");
    expect(
      screen.getByRole("button", { name: "Dashboard" })
    ).toBeInTheDocument();
  });
});
