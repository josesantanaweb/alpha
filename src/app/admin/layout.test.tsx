import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import AdminLayout from "./layout";

const { state, verifyTokenMock, getAdminByIdMock, redirectMock } = vi.hoisted(
  () => ({
    state: { token: null as string | null },
    verifyTokenMock: vi.fn(),
    getAdminByIdMock: vi.fn(),
    redirectMock: vi.fn(),
  })
);

vi.mock("next/headers", () => ({
  cookies: async () => ({
    get: () => (state.token ? { value: state.token } : undefined),
  }),
}));

vi.mock("next/navigation", () => ({
  redirect: redirectMock,
}));

vi.mock("@/lib/auth", () => ({ verifyToken: verifyTokenMock }));
vi.mock("@/modules/auth/actions", () => ({
  getAdminById: getAdminByIdMock,
}));
vi.mock("@/modules/auth/components", () => ({
  AdminGuard: ({ children }: { children: React.ReactNode }) => children,
}));
vi.mock("@/modules/admin/components", () => ({
  AdminNavbar: () => <div>Navegación</div>,
  AdminSidebar: () => <div>Menú</div>,
}));

describe("AdminLayout server authorization", () => {
  beforeEach(() => {
    state.token = null;
    verifyTokenMock.mockReset();
    getAdminByIdMock.mockReset();
    redirectMock.mockReset();
    redirectMock.mockImplementation((url: string) => {
      throw new Error(`NEXT_REDIRECT:${url}`);
    });
  });

  it("redirects guests before rendering admin content", async () => {
    await expect(
      AdminLayout({ children: <div>Datos privados</div> })
    ).rejects.toThrow("NEXT_REDIRECT:/login?redirect=admin");

    expect(getAdminByIdMock).not.toHaveBeenCalled();
  });

  it("redirects users without an admin database role", async () => {
    state.token = "valid-jwt";
    verifyTokenMock.mockResolvedValue({ userId: "user-id" });
    getAdminByIdMock.mockResolvedValue(null);

    await expect(
      AdminLayout({ children: <div>Datos privados</div> })
    ).rejects.toThrow("NEXT_REDIRECT:/");

    expect(getAdminByIdMock).toHaveBeenCalledWith("user-id");
  });

  it("renders admin content for a verified administrator", async () => {
    state.token = "valid-jwt";
    verifyTokenMock.mockResolvedValue({ userId: "admin-id" });
    getAdminByIdMock.mockResolvedValue({ id: "admin-id" });

    const content = await AdminLayout({
      children: <div>Datos privados</div>,
    });
    render(content);

    expect(screen.getByText("Datos privados")).toBeInTheDocument();
    expect(redirectMock).not.toHaveBeenCalled();
  });
});
