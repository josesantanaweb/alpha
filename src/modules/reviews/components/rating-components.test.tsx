import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { RatingAverage } from "./rating-average";
import { RatingAverageSkeleton } from "./rating-average-skeleton";
import { RatingBreakdown } from "./rating-breakdown";
import { RatingBreakdownSkeleton } from "./rating-breakdown-skeleton";
import { ReviewCardSkeleton } from "./review-card-skeleton";

describe("Rating components", () => {
  it("renders the average and review count", () => {
    render(<RatingAverage rating={4.45} reviewCount={12} />);

    expect(screen.getByRole("heading", { name: "4.5" })).toBeInTheDocument();
    expect(screen.getByText("12 Reseñas")).toBeInTheDocument();
  });

  it("renders all rating breakdown bars", () => {
    const { container } = render(<RatingBreakdown distribution={{ 5: 60 }} />);

    expect(container.querySelectorAll(".bg-yellow-500")).toHaveLength(5);
    expect(container.querySelector(".bg-yellow-500")).toHaveStyle({
      width: "60%",
    });
  });

  it("renders the rating average skeleton", () => {
    const { container } = render(<RatingAverageSkeleton />);

    expect(container.querySelectorAll(".skeleton-shimmer")).toHaveLength(7);
  });

  it("renders five rating breakdown skeleton rows", () => {
    const { container } = render(<RatingBreakdownSkeleton />);

    expect(container.querySelectorAll(".skeleton-shimmer")).toHaveLength(10);
  });

  it("renders a review card skeleton", () => {
    const { container } = render(<ReviewCardSkeleton />);

    expect(container.querySelectorAll(".skeleton-shimmer")).toHaveLength(10);
  });
});
