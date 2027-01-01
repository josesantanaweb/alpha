import { perfumeCardFixture } from "@/test/perfume-fixture";
import type { Designer } from "@prisma/client";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { BestSellers } from "./best-sellers";
import { DesignerMarquee } from "./designer-marquee";
import { GenderCards } from "./gender-cards";
import { PerfumeGrid } from "./perfume-grid";
import { Similar } from "./similar";

describe("Perfume catalog sections", () => {
  it("duplicates designers for the marquee and handles an empty collection", () => {
    const designer = {
      id: "designer-1",
      name: "Dior",
      image: "/images/dior.png",
    } as Designer;
    const { container, rerender } = render(
      <DesignerMarquee designers={[designer]} />
    );
    expect(screen.getAllByRole("img", { name: "Dior" })).toHaveLength(2);

    rerender(<DesignerMarquee designers={[]} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("links gender cards to filtered results", () => {
    render(<GenderCards />);

    expect(screen.getByRole("link", { name: /Hombre/ })).toHaveAttribute(
      "href",
      "/explorer?gender=MALE"
    );
    expect(screen.getByRole("link", { name: /Mujer/ })).toHaveAttribute(
      "href",
      "/explorer?gender=FEMALE"
    );
  });

  it("renders grid loading, empty and limited states", async () => {
    const user = userEvent.setup();
    const onLikeToggle = vi.fn();
    const secondPerfume = {
      ...perfumeCardFixture,
      id: "perfume-2",
      name: "Aventus",
    };
    const { container, rerender } = render(
      <PerfumeGrid perfumes={[]} isLoading emptyState={null} />
    );
    expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(6);

    rerender(
      <PerfumeGrid
        perfumes={[]}
        isLoading={false}
        emptyState={<p>Sin resultados</p>}
      />
    );
    expect(screen.getByText("Sin resultados")).toBeInTheDocument();

    rerender(
      <PerfumeGrid
        perfumes={[perfumeCardFixture, secondPerfume]}
        isLoading={false}
        limit={1}
        onLikeToggle={onLikeToggle}
      />
    );
    expect(
      screen.getByRole("heading", { name: "Sauvage" })
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Aventus" })
    ).not.toBeInTheDocument();
    await user.click(screen.getByRole("button"));
    expect(onLikeToggle).toHaveBeenCalledWith("perfume-1");
  });

  it("renders best sellers with its explorer link", () => {
    render(<BestSellers perfumes={[perfumeCardFixture]} isLoading={false} />);

    expect(
      screen.getByRole("heading", { name: "Más vendidos" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver todos" })).toHaveAttribute(
      "href",
      "/explorer"
    );
    expect(screen.queryByText("Tendencia")).not.toBeInTheDocument();
  });

  it("renders similar perfumes with its explorer link", () => {
    render(<Similar perfumes={[perfumeCardFixture]} isLoading={false} />);

    expect(
      screen.getByRole("heading", { name: "Similares" })
    ).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver todos" })).toHaveAttribute(
      "href",
      "/explorer"
    );
    expect(screen.queryByText("Tendencia")).not.toBeInTheDocument();
  });

  it("hides the similar section when there are no perfumes", () => {
    const { container } = render(<Similar perfumes={[]} isLoading={false} />);

    expect(container).toBeEmptyDOMElement();
  });
});
