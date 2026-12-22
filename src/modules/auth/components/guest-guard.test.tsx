import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { GuestGuard } from "./guest-guard";

const { authState, push } = vi.hoisted(() => ({
  authState: {
    user: null as { role: string } | null,
    isLoading: false,
  },
  push: vi.fn(),
}));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
}));

vi.mock("@/modules/auth/store", () => ({
  useAuth: () => authState,
}));

describe("GuestGuard", () => {
  beforeEach(() => {
    authState.user = null;
    authState.isLoading = false;
    push.mockReset();
  });

  it("renders children for guests", () => {
    render(
      <GuestGuard>
        <div>Inicio de sesión</div>
      </GuestGuard>
    );

    expect(screen.getByText("Inicio de sesión")).toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();
  });

  it("redirects authenticated users", () => {
    authState.user = { role: "USER" };
    const { container } = render(
      <GuestGuard>
        <div>Inicio de sesión</div>
      </GuestGuard>
    );

    expect(push).toHaveBeenCalledWith("/");
    expect(container).toBeEmptyDOMElement();
  });
});
