import { perfumeFixture } from "@/test/perfume-fixture";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { useApp } from "@/modules/shared/stores";
import { Perfume } from "./perfume";

vi.mock("next/navigation", () => ({
  useRouter: () => ({ back: vi.fn() }),
}));
vi.mock("@/modules/favorites/hooks", () => ({
  useFavorites: () => ({ ids: [], toggle: vi.fn() }),
}));
vi.mock("@/modules/shared/components", async (importOriginal) => ({
  ...(await importOriginal<typeof import("@/modules/shared/components")>()),
  TopBar: () => <div>Barra superior</div>,
}));
vi.mock("@/modules/accords/components", () => ({ Accords: () => null }));
vi.mock("@/modules/reviews/components", () => ({ RatingSummary: () => null }));
vi.mock("./about-perfume", () => ({
  AboutPerfume: ({ description }: { description: string }) => (
    <p>{description}</p>
  ),
}));
vi.mock("./experience", () => ({ Experience: () => null }));
vi.mock("./notes", () => ({ Notes: () => null }));
vi.mock("./similar", () => ({ Similar: () => null }));
vi.mock("./add-to-cart", () => ({
  AddToCart: ({
    perfume,
    disabled,
  }: {
    perfume: { price: number; ml?: number };
    disabled?: boolean;
  }) => (
    <div>
      Carrito: {perfume.price} / {perfume.ml ?? "botella"}
      <button disabled={disabled}>Agregar al carrito</button>
    </div>
  ),
}));

describe("Perfume", () => {
  beforeEach(() => {
    useApp.setState({ hideHeader: false, hideBottomNav: false });
  });

  it("updates the displayed price and cart product when selecting a decant", async () => {
    const user = userEvent.setup();
    const { container, unmount } = render(
      <Perfume perfume={perfumeFixture} similarPerfumes={[]} />
    );

    expect(
      screen.getByRole("heading", { name: "Sauvage" })
    ).toBeInTheDocument();
    expect(screen.getByText("Carrito: 100 / botella")).toBeInTheDocument();
    expect(screen.getByText("100,00 US$")).toBeInTheDocument();
    expect(container.querySelector(".perfume-card-glow")).toBeInTheDocument();
    expect(container.querySelector(".perfume-detail-led")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
    expect(container.querySelector(".perfume-card-texture")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
    expect(useApp.getState().hideHeader).toBe(true);
    expect(useApp.getState().hideBottomNav).toBe(true);

    await user.click(screen.getByRole("button", { name: "10ml" }));

    expect(screen.getByText("Carrito: 50 / 10")).toBeInTheDocument();
    expect(screen.getByText("50,00 US$")).toBeInTheDocument();
    unmount();
    expect(useApp.getState().hideHeader).toBe(false);
    expect(useApp.getState().hideBottomNav).toBe(false);
  });

  it("allows an available decant when the bottle is out of stock", async () => {
    const user = userEvent.setup();
    render(
      <Perfume
        perfume={{ ...perfumeFixture, stock: 0 }}
        similarPerfumes={[]}
      />
    );

    const addButton = screen.getByRole("button", {
      name: "Agregar al carrito",
    });
    expect(addButton).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Sin stock en esta presentación"
    );
    expect(screen.getByRole("img", { name: "Sauvage" })).not.toHaveClass(
      "grayscale"
    );

    await user.click(screen.getByRole("button", { name: "10ml" }));

    expect(addButton).toBeEnabled();
    expect(screen.getByRole("img", { name: "Sauvage" })).not.toHaveClass(
      "grayscale"
    );
    expect(screen.getByRole("img", { name: "Sauvage" })).toHaveAttribute(
      "src",
      expect.stringContaining("10ml.png")
    );
    expect(screen.queryByRole("status")).not.toBeInTheDocument();
    expect(screen.getByText("Carrito: 50 / 10")).toBeInTheDocument();
  });

  it("keeps the action disabled when no presentation has stock", async () => {
    const user = userEvent.setup();
    render(
      <Perfume
        perfume={{
          ...perfumeFixture,
          stock: 0,
          decants: perfumeFixture.decants.map((decant) => ({
            ...decant,
            stock: 0,
          })),
        }}
        similarPerfumes={[]}
      />
    );

    const addButton = screen.getByRole("button", {
      name: "Agregar al carrito",
    });
    expect(addButton).toBeDisabled();

    await user.click(screen.getByRole("button", { name: "10ml" }));

    expect(addButton).toBeDisabled();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Sin stock en esta presentación"
    );
  });
});
