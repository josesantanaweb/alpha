import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useAuth, type User } from "../store";
import { Login } from "./login";

const { push, replace, loginMock, completeGoogleLoginMock, query } = vi.hoisted(
  () => ({
    push: vi.fn(),
    replace: vi.fn(),
    loginMock: vi.fn(),
    completeGoogleLoginMock: vi.fn(),
    query: { current: "redirect=admin" },
  })
);

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push, replace }),
  useSearchParams: () => new URLSearchParams(query.current),
}));

vi.mock("@/lib/api/auth", () => ({
  login: loginMock,
  loginWithGoogle: vi.fn(),
  completeGoogleLogin: completeGoogleLoginMock,
}));

const buildUser = (role: User["role"]): User => ({
  id: "123e4567-e89b-42d3-a456-426614174000",
  email: "user@aura.com",
  name: "Usuario",
  avatar: null,
  createdAt: "2026-01-01",
  role,
});

describe("Login redirects", () => {
  beforeEach(() => {
    query.current = "redirect=admin";
    push.mockReset();
    replace.mockReset();
    loginMock.mockReset();
    completeGoogleLoginMock.mockReset();
    useAuth.setState({ user: null, token: null, isLoading: false });
  });

  it.each(["ADMIN", "USER"] as const)(
    "redirects a %s after password login",
    async (role) => {
      const user = userEvent.setup();
      loginMock.mockImplementation(async () => {
        useAuth.getState().setSession(buildUser(role), "token");
        return { success: true };
      });
      render(<Login />);

      await user.type(
        screen.getByLabelText("Correo electrónico"),
        "user@aura.com"
      );
      await user.type(screen.getByLabelText("Contraseña"), "aura12345");
      await user.click(screen.getByRole("button", { name: "Iniciar sesión" }));

      await waitFor(() =>
        expect(push).toHaveBeenCalledWith(role === "ADMIN" ? "/admin" : "/")
      );
    }
  );

  it("applies the same admin redirect after Google login", async () => {
    query.current = "token=google-token&redirect=admin";
    completeGoogleLoginMock.mockImplementation(async () => {
      useAuth.getState().setSession(buildUser("ADMIN"), "google-token");
      return true;
    });
    render(<Login />);

    await waitFor(() =>
      expect(completeGoogleLoginMock).toHaveBeenCalledWith("google-token")
    );
    await waitFor(() => expect(replace).toHaveBeenCalledWith("/admin"));
  });
});
