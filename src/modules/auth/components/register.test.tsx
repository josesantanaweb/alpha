import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { loginWithGoogle, register } from "@/lib/api/auth";
import { Register } from "./register";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  useSearchParams: () => new URLSearchParams("redirect=checkout"),
}));

vi.mock("@/lib/api/auth", () => ({
  loginWithGoogle: vi.fn(),
  register: vi.fn(),
}));

describe("Register", () => {
  beforeEach(() => {
    push.mockReset();
    vi.mocked(register).mockReset();
    vi.mocked(loginWithGoogle).mockReset();
  });

  it("shows validation errors without submitting an empty form", async () => {
    const user = userEvent.setup();
    render(<Register />);

    await user.click(screen.getByRole("button", { name: "Regístrate" }));

    expect(screen.getByText("El nombre es requerido")).toBeInTheDocument();
    expect(
      screen.getByText("El correo electrónico es requerido")
    ).toBeInTheDocument();
    expect(
      screen.getByText("La contraseña debe tener al menos 6 caracteres")
    ).toBeInTheDocument();
    expect(register).not.toHaveBeenCalled();
  });

  it("registers the user and preserves the checkout destination", async () => {
    const user = userEvent.setup();
    vi.mocked(register).mockResolvedValue({ success: true, status: 201 });
    render(<Register />);

    await user.type(screen.getByLabelText("Nombre"), "Ana");
    await user.type(
      screen.getByLabelText("Correo electrónico"),
      "ana@example.com"
    );
    await user.type(screen.getByLabelText("Contraseña"), "secreto");
    await user.click(screen.getByRole("button", { name: "Regístrate" }));

    await waitFor(() => {
      expect(register).toHaveBeenCalledWith(
        "Ana",
        "ana@example.com",
        "secreto"
      );
      expect(push).toHaveBeenCalledWith("/checkout");
    });
  });

  it("starts Google registration", async () => {
    const user = userEvent.setup();
    render(<Register />);

    await user.click(
      screen.getByRole("button", { name: /Regístrate con Google/ })
    );

    expect(loginWithGoogle).toHaveBeenCalledOnce();
  });
});
