import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Badge } from "./badge";

describe("Badge", () => {
  it("handles clicks and exposes its selected state", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Badge label="Árabe" active onClick={onClick} />);

    const badge = screen.getByRole("button", { name: "Árabe" });
    expect(badge).toHaveAttribute("aria-pressed", "true");
    expect(badge).toHaveClass("bg-white");

    await user.click(badge);
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("does not expose a pressed state when it is not interactive", () => {
    render(<Badge label="100 ml" />);

    expect(screen.getByRole("button", { name: "100 ml" })).not.toHaveAttribute(
      "aria-pressed"
    );
  });
});
