import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CategoryButton } from "./category-button";

describe("CategoryButton", () => {
  it("renders a named Lucide icon and handles clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<CategoryButton text="Floral" icon="Search" onClick={onClick} />);

    await user.click(screen.getByRole("button", { name: "Floral" }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it("renders custom icons and a fallback for unknown names", () => {
    const { rerender } = render(
      <CategoryButton
        text="Cítrico"
        icon={<span data-testid="custom-icon" />}
      />
    );
    expect(screen.getByTestId("custom-icon")).toBeInTheDocument();

    rerender(<CategoryButton text="Oriental" icon="IconoInexistente" />);
    expect(
      screen.getByRole("button", { name: "Oriental" })
    ).toBeInTheDocument();
  });
});
