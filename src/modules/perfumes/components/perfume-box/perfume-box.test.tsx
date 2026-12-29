import { perfumeCardFixture } from "@/test/perfume-fixture";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { PerfumeBadge } from "./perfume-badge";
import { PerfumeBox } from "./perfume-box";
import { PerfumeBoxSkeleton } from "./perfume-box-skeleton";
import { PerfumePrice } from "./perfume-price";

describe("PerfumeBox components", () => {
  it("renders a badge only when a label is provided", () => {
    const { container, rerender } = render(<PerfumeBadge label="Nuevo" />);
    expect(screen.getByText("Nuevo")).toBeInTheDocument();

    rerender(<PerfumeBadge label={null} />);
    expect(container).toBeEmptyDOMElement();
  });

  it("renders regular and discounted prices", () => {
    const { rerender } = render(<PerfumePrice price={100} discount={20} />);
    expect(screen.getByText("80,00 US$")).toBeInTheDocument();
    expect(screen.getByText("100,00 US$")).toHaveClass("line-through");

    rerender(<PerfumePrice price={100} discount={null} />);
    expect(screen.getByText("100,00 US$")).not.toHaveClass("line-through");
  });

  it("links the perfume and forwards its favorite action", async () => {
    const user = userEvent.setup();
    const onLikeToggle = vi.fn();
    render(
      <PerfumeBox
        perfume={perfumeCardFixture}
        perfumeBadge="Nuevo"
        liked={false}
        onLikeToggle={onLikeToggle}
      />
    );

    expect(screen.getAllByRole("link", { name: /Sauvage/ })[0]).toHaveAttribute(
      "href",
      "/perfume/sauvage"
    );
    await user.click(screen.getByRole("button"));
    expect(onLikeToggle).toHaveBeenCalledOnce();
  });

  it("hides the rating when it is zero", () => {
    render(
      <PerfumeBox
        perfume={{ ...perfumeCardFixture, rating: 0 }}
        liked={false}
        onLikeToggle={vi.fn()}
      />
    );

    expect(screen.queryByText("0.0")).not.toBeInTheDocument();
  });

  it("renders the decorative glow and grain texture", () => {
    const { container } = render(
      <PerfumeBox
        perfume={perfumeCardFixture}
        liked={false}
        onLikeToggle={vi.fn()}
      />
    );

    expect(container.querySelector(".perfume-card-glow")).toBeInTheDocument();
    expect(container.querySelector(".perfume-card-texture")).toHaveAttribute(
      "aria-hidden",
      "true"
    );
  });

  it("renders an accessible-hidden loading skeleton", () => {
    const { container } = render(<PerfumeBoxSkeleton />);

    expect(container.firstChild).toHaveAttribute("aria-hidden", "true");
    expect(container.querySelectorAll(".skeleton-shimmer")).toHaveLength(6);
  });
});
