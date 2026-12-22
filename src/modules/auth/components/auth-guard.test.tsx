import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AuthGuard } from "./auth-guard";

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

describe("AuthGuard", () => {
  beforeEach(() => {
    authState.user = null;
    authState.isLoading = false;
    push.mockReset();
  });

  it("redirects unauthenticated users", () => {
    const { container } = render(
      <AuthGuard>
        <div>Contenido privado</div>
      </AuthGuard>
    );

    expect(push).toHaveBeenCalledWith("/login");
    expect(container).toBeEmptyDOMElement();
  });

  it("renders children for authenticated users", () => {
    authState.user = { role: "USER" };
    render(
      <AuthGuard>
        <div>Contenido privado</div>
      </AuthGuard>
    );

    expect(screen.getByText("Contenido privado")).toBeInTheDocument();
    expect(push).not.toHaveBeenCalled();
  });
});
