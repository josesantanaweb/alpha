import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { RadioOption } from "./radio-option";

describe("RadioOption", () => {
  it("exposes its active state using radio semantics", () => {
    render(<RadioOption label="Binance" isActive />);

    const option = screen.getByRole("radio", { name: "Binance" });
    expect(option).toHaveAttribute("aria-checked", "true");
    expect(option).toHaveClass("border-white");
  });

  it("handles selection", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<RadioOption label="Zinli" onClick={onClick} />);

    const option = screen.getByRole("radio", { name: "Zinli" });
    expect(option).toHaveAttribute("aria-checked", "false");

    await user.click(option);
    expect(onClick).toHaveBeenCalledOnce();
  });
});
