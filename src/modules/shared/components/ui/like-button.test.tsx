import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { LikeButton } from "./like-button";

describe("LikeButton", () => {
  it("exposes the liked state and handles toggles", async () => {
    const user = userEvent.setup();
    const onToggle = vi.fn();
    render(<LikeButton liked onToggle={onToggle} />);

    const button = screen.getByRole("button");
    expect(button).toHaveAttribute("aria-pressed", "true");

    await user.click(button);
    expect(onToggle).toHaveBeenCalledOnce();
  });
});
