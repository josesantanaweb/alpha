import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TopBar } from "./top-bar";

const { sharePage } = vi.hoisted(() => ({
  sharePage: vi.fn(),
}));

vi.mock("@/modules/shared/components/navigation/back-button", () => ({
  BackButton: () => <button type="button" aria-label="Volver" />,
}));

vi.mock("@/modules/cart/components/cart-button", () => ({
  CartButton: () => <button type="button" aria-label="Ver carrito" />,
}));

vi.mock("@/modules/shared/utils/share-page", () => ({
  sharePage,
}));

describe("TopBar", () => {
  beforeEach(() => {
    sharePage.mockReset();
    sharePage.mockResolvedValue("shared");
  });

  it("renders the title and navigation actions", () => {
    render(<TopBar title="Detalle del perfume" />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Detalle del perfume",
      })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Volver" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Compartir" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Ver carrito" })
    ).toBeInTheDocument();
  });

  it("hides share and cart actions in checkout mode", () => {
    render(<TopBar title="Mi pedido" isCheckout />);

    expect(screen.getByRole("heading", { name: "Mi pedido" })).toBeVisible();
    expect(screen.getByRole("button", { name: "Volver" })).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Compartir" })
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Ver carrito" })
    ).not.toBeInTheDocument();
    expect(screen.getAllByRole("button")).toHaveLength(1);
  });

  it("omits the heading when no title is provided", () => {
    render(<TopBar />);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Volver" })).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Ver carrito" })
    ).toBeInTheDocument();
  });

  it("stays fixed at the top when enabled", () => {
    const { container } = render(<TopBar isFixed />);

    expect(container.firstChild).toHaveClass("fixed", "top-0");
  });

  it("shares the current page with its title", async () => {
    const user = userEvent.setup();
    render(<TopBar title="Mi pedido" />);

    await user.click(screen.getByRole("button", { name: "Compartir" }));

    expect(sharePage).toHaveBeenCalledWith("Mi pedido");
  });

  it("announces when the page link is copied", async () => {
    const user = userEvent.setup();
    sharePage.mockResolvedValue("copied");
    render(<TopBar />);

    await user.click(screen.getByRole("button", { name: "Compartir" }));

    expect(screen.getByRole("status")).toHaveTextContent("Enlace copiado");
  });

  it("announces sharing failures", async () => {
    const user = userEvent.setup();
    sharePage.mockRejectedValue(new Error("No disponible"));
    render(<TopBar />);

    await user.click(screen.getByRole("button", { name: "Compartir" }));

    expect(screen.getByRole("status")).toHaveTextContent(
      "No se pudo compartir el enlace"
    );
  });
});
