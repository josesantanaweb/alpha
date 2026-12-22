import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Rating } from "./rating";

describe("Rating", () => {
  it("formats ratings to one decimal place", () => {
    render(<Rating rating={4.25} />);

    expect(screen.getByText("4.3")).toBeInTheDocument();
  });

  it("normalizes non-finite values", () => {
    render(<Rating rating={Number.NaN} />);

    expect(screen.getByText("0.0")).toBeInTheDocument();
  });
});
