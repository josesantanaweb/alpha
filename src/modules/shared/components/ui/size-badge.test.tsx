import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { SizeBadge } from "./size-badge";

describe("SizeBadge", () => {
  it("renders the provided size", () => {
    render(<SizeBadge size="100 ml" />);

    expect(screen.getByText("100 ml")).toBeInTheDocument();
  });
});
