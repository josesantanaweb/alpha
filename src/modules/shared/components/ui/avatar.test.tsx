import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Avatar } from "./avatar";

describe("Avatar", () => {
  it("renders the image with an accessible name and requested size", () => {
    const { container } = render(
      <Avatar src="/avatar.jpg" name="Ada Lovelace" size={64} />
    );

    expect(
      screen.getByRole("img", { name: "Avatar de Ada Lovelace" })
    ).toBeInTheDocument();
    expect(container.firstChild).toHaveStyle({ width: "64px", height: "64px" });
  });

  it("renders the first initial when no image is available", () => {
    render(<Avatar name=" Grace Hopper " />);

    expect(
      screen.getByRole("img", { name: "Avatar de Grace Hopper" })
    ).toHaveTextContent("G");
  });

  it("uses a fallback initial for an empty name", () => {
    render(<Avatar name="   " />);

    expect(screen.getByRole("img", { name: "Avatar" })).toHaveTextContent("?");
  });
});
