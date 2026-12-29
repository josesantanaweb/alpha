import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Rating } from "./rating";

describe("Rating", () => {
  it("formats ratings to one decimal place", () => {
    render(<Rating rating={4.25} />);

    expect(screen.getByText("4.3")).toBeInTheDocument();
  });

  it("hides zero ratings", () => {
    const { container } = render(<Rating rating={0} />);

    expect(container).toBeEmptyDOMElement();
  });

  it("hides non-finite values", () => {
    const { container } = render(<Rating rating={Number.NaN} />);

    expect(container).toBeEmptyDOMElement();
  });
});
