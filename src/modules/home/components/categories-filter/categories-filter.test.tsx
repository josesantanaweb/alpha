import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { CategoriesFilter } from "./categories-filter";
import { CategoriesFilterSkeleton } from "./categories-filter-skeleton";

describe("CategoriesFilter", () => {
  it("renders the default and provided categories", () => {
    render(
      <CategoriesFilter
        categories={[
          { id: "1", name: "Floral", icon: "Flower" },
          { id: "2", name: "Amaderado" },
        ]}
        loading={false}
      />
    );

    for (const category of ["Todos", "Floral", "Amaderado"]) {
      expect(
        screen.getByRole("button", { name: category })
      ).toBeInTheDocument();
    }
  });

  it("shows four loading placeholders", () => {
    const { container } = render(<CategoriesFilter categories={[]} loading />);

    expect(container.querySelectorAll(".skeleton-shimmer")).toHaveLength(8);
    expect(
      screen.queryByRole("button", { name: "Floral" })
    ).not.toBeInTheDocument();
  });

  it("renders the standalone skeleton", () => {
    const { container } = render(<CategoriesFilterSkeleton />);

    expect(container.querySelectorAll(".skeleton-shimmer")).toHaveLength(8);
  });
});
