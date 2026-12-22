import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { HelpfulButton } from "./helpful-button";

describe("HelpfulButton", () => {
  it("renders the label and count and handles votes", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <HelpfulButton direction="up" label="Útil" count={4} onClick={onClick} />
    );

    await user.click(screen.getByRole("button", { name: "Útil 4" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("supports the disabled state", () => {
    render(<HelpfulButton direction="down" label="No útil" disabled />);

    expect(screen.getByRole("button", { name: "No útil" })).toBeDisabled();
  });
});
