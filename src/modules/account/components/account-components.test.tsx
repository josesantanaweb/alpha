import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Circle } from "lucide-react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { logout } from "@/lib/api/auth";
import { useAuth, type User } from "@/modules/auth/store";
import { AccountHeader } from "./account-header";
import { AccountMenuItem } from "./account-menu-item";
import { AccountMenuSection } from "./account-menu-section";
import { Account } from "./account-page";

vi.mock("@/lib/api/auth", () => ({ logout: vi.fn() }));

const user: User = {
  id: "user-1",
  email: "ana@example.com",
  name: "Ana",
  avatar: null,
  createdAt: "2024-06-01T12:00:00.000Z",
  role: "USER",
};

describe("Account components", () => {
  beforeEach(() => {
    vi.mocked(logout).mockReset();
    useAuth.setState({ user: null });
  });

  it("renders the account header only for an authenticated user", () => {
    const { container, rerender } = render(<AccountHeader />);
    expect(container).toBeEmptyDOMElement();

    useAuth.setState({ user });
    rerender(<AccountHeader />);

    expect(screen.getByRole("heading", { name: "Ana" })).toBeInTheDocument();
    expect(screen.getByText("Miembro desde 2024")).toBeInTheDocument();
  });

  it("renders menu links and invokes actions for button items", async () => {
    const userSession = userEvent.setup();
    const onClick = vi.fn();
    const { rerender } = render(
      <AccountMenuItem
        item={{
          key: "profile",
          label: "Mi perfil",
          icon: Circle,
          href: "/account",
        }}
      />
    );

    expect(screen.getByRole("link", { name: "Mi perfil" })).toHaveAttribute(
      "href",
      "/account"
    );

    rerender(
      <AccountMenuItem
        item={{
          key: "logout",
          label: "Cerrar sesión",
          icon: Circle,
          danger: true,
        }}
        onClick={onClick}
      />
    );
    await userSession.click(
      screen.getByRole("button", { name: "Cerrar sesión" })
    );

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("marks disabled menu items as upcoming", () => {
    render(
      <AccountMenuItem
        item={{
          key: "points",
          label: "Mis puntos",
          icon: Circle,
          disabled: true,
        }}
      />
    );

    expect(screen.getByText("Próximamente")).toBeInTheDocument();
  });

  it("groups menu children under their section title", () => {
    render(
      <AccountMenuSection title="Ayuda">
        <span>Soporte</span>
      </AccountMenuSection>
    );

    expect(screen.getByRole("heading", { name: "Ayuda" })).toBeInTheDocument();
    expect(screen.getByText("Soporte")).toBeInTheDocument();
  });

  it("logs out from the account page", async () => {
    const userSession = userEvent.setup();
    useAuth.setState({ user });
    render(<Account />);

    await userSession.click(
      screen.getByRole("button", { name: "Cerrar sesión" })
    );

    expect(logout).toHaveBeenCalledOnce();
    expect(
      screen.getByRole("heading", { name: "Administrar" })
    ).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Ayuda" })).toBeInTheDocument();
  });
});
