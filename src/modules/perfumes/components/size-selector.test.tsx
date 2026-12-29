import { perfumeFixture } from "@/test/perfume-fixture";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { BOTTLE_ML } from "@/constants";
import { SizeOption } from "./size-option";
import { SizeSelector } from "./size-selector";

describe("Size selector components", () => {
  it("marks the selected size and invokes its action", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <SizeOption name="10ml" image={null} isSelected onClick={onClick} />
    );

    const button = screen.getByRole("button", { name: "10ml" });
    expect(button).toHaveClass("border-white");
    await user.click(button);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("offers decants and the full bottle", async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(
      <SizeSelector
        perfume={perfumeFixture}
        value={BOTTLE_ML}
        onChange={onChange}
      />
    );

    expect(screen.getByRole("button", { name: "5ml" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "10ml" })).toBeInTheDocument();
    expect(screen.getByRole("img", { name: "5ml" })).toHaveAttribute(
      "src",
      expect.stringContaining("5ml.png")
    );
    expect(screen.getByRole("img", { name: "10ml" })).toHaveAttribute(
      "src",
      expect.stringContaining("10ml.png")
    );
    expect(screen.getByRole("button", { name: `${BOTTLE_ML}ml` })).toHaveClass(
      "border-white"
    );

    await user.click(screen.getByRole("button", { name: "10ml" }));
    expect(onChange).toHaveBeenCalledWith(10);
  });
});
