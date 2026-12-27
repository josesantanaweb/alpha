import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Home } from "./home";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/modules/favorites/hooks/use-favorites", () => ({
  useFavorites: () => ({ ids: [], toggle: vi.fn() }),
}));
vi.mock("@/modules/perfumes/components", () => ({
  BestSellers: () => <div>Más vendidos</div>,
  DesignerMarquee: () => <div>Marcas</div>,
  GenderCards: () => <div>Géneros</div>,
  TrustBadges: () => <div>Confianza</div>,
}));
vi.mock("@/modules/perfumes/components/filters/filter-button", () => ({
  FilterButton: () => <button type="button">Filtros</button>,
}));
vi.mock("./slider-home", () => ({ SliderHome: () => <div>Banners</div> }));
vi.mock("./find-your-vibe", () => ({ FindYourVibe: () => <div>Vibes</div> }));
vi.mock("./aura-plus", () => ({ AuraPlus: () => <div>AURA+</div> }));
vi.mock("./blog", () => ({ Blog: () => <div>Blog</div> }));
vi.mock("./new-perfumes", () => ({ NewPerfumes: () => <div>Novedades</div> }));

describe("Home", () => {
  beforeEach(() => push.mockReset());

  it("renders the home sections", () => {
    render(
      <Home
        banners={[]}
        bestSellers={[]}
        newPerfumes={[]}
        designers={[]}
        vibes={[]}
        posts={[]}
      />
    );

    expect(
      screen.getByRole("heading", { name: "Encuentra tu próximo perfume" })
    ).toBeInTheDocument();
    for (const section of [
      "Banners",
      "Marcas",
      "Más vendidos",
      "Vibes",
      "AURA+",
      "Blog",
      "Novedades",
    ]) {
      expect(screen.getByText(section)).toBeInTheDocument();
    }
  });

  it("redirects a trimmed search to the explorer", async () => {
    const user = userEvent.setup();
    render(
      <Home
        banners={[]}
        bestSellers={[]}
        newPerfumes={[]}
        designers={[]}
        vibes={[]}
        posts={[]}
      />
    );

    await user.type(
      screen.getByPlaceholderText("Buscar perfumes..."),
      "  vainilla  "
    );
    fireEvent.submit(screen.getByRole("search"));

    expect(push).toHaveBeenCalledWith("/explorer?search=vainilla");
  });
});
