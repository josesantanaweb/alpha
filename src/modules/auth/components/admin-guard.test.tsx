import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AdminGuard } from "./admin-guard";

const { authState, replace } = vi.hoisted(() => ({
  authState: {
    user: null as { role: "USER" | "ADMIN" } | null,
    isLoading: false,
  },
  replace: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace }),
}));

vi.mock("@/modules/auth/store", () => ({
  useAuth: () => authState,
}));

describe("AdminGuard", () => {
  beforeEach(() => {
    authState.user = null;
    authState.isLoading = false;
    replace.mockReset();
  });

  it("shows a loading state while restoring the session", () => {
    authState.isLoading = true;
    render(
      <AdminGuard>
        <div>Dashboard</div>
      </AdminGuard>
    );

    expect(screen.getByRole("status")).toHaveTextContent(
      "Verificando acceso..."
    );
    expect(screen.queryByText("Dashboard")).not.toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });

  it("redirects guests to admin login", () => {
    const { container } = render(
      <AdminGuard>
        <div>Dashboard</div>
      </AdminGuard>
    );

    expect(replace).toHaveBeenCalledWith("/login?redirect=admin");
    expect(container).toBeEmptyDOMElement();
  });

  it("rejects authenticated non-admin users", () => {
    authState.user = { role: "USER" };
    const { container } = render(
      <AdminGuard>
        <div>Dashboard</div>
      </AdminGuard>
    );

    expect(replace).toHaveBeenCalledWith("/");
    expect(container).toBeEmptyDOMElement();
  });

  it("renders the dashboard for administrators", () => {
    authState.user = { role: "ADMIN" };
    render(
      <AdminGuard>
        <div>Dashboard</div>
      </AdminGuard>
    );

    expect(screen.getByText("Dashboard")).toBeInTheDocument();
    expect(replace).not.toHaveBeenCalled();
  });
});
