import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Logo } from "./logo";

describe("Logo", () => {
  it("links to home and merges custom classes", () => {
    const { container } = render(<Logo className="w-24" />);

    const link = screen.getByRole("link", { name: "Ir al inicio" });
    expect(link).toHaveAttribute("href", "/");
    expect(link).toHaveClass("w-24");
    expect(link.className).not.toContain("undefined");
    expect(container.querySelector("img")).toHaveAttribute("alt", "");
  });
});
