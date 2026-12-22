import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { FavoriteButton } from "./favorite-button";

const { toggle, favoritesState } = vi.hoisted(() => ({
  toggle: vi.fn(),
  favoritesState: { liked: false, pending: false },
}));

vi.mock("@/modules/favorites/hooks/use-favorites", () => ({
  useFavorites: () => ({
    toggle,
    isFavorite: () => favoritesState.liked,
    isPending: () => favoritesState.pending,
  }),
}));

describe("FavoriteButton", () => {
  beforeEach(() => {
    toggle.mockReset();
    favoritesState.liked = false;
    favoritesState.pending = false;
  });

  it("toggles the selected perfume", async () => {
    const user = userEvent.setup();
    render(<FavoriteButton perfumeId="perfume-1" />);

    await user.click(screen.getByRole("button"));

    expect(toggle).toHaveBeenCalledWith("perfume-1");
  });

  it("disables the action while the mutation is pending", () => {
    favoritesState.pending = true;
    render(<FavoriteButton perfumeId="perfume-1" />);

    expect(screen.getByRole("button")).toBeDisabled();
  });
});
