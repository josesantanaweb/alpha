import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { VoteCategory } from "@/modules/perfumes/types";
import { StatBar } from "./stat-bar";
import { SEASON_OPTIONS } from "./vote-options";
import { VoteSection } from "./vote-section";

const { vote, activeVote } = vi.hoisted(() => ({
  vote: vi.fn(),
  activeVote: { value: null as string | null },
}));

vi.mock("../../hooks/use-experience-vote", () => ({
  useExperienceVote: () => ({
    vote,
    getUserVote: () => activeVote.value,
  }),
}));

describe("Vote components", () => {
  beforeEach(() => {
    vote.mockReset();
    activeVote.value = null;
  });

  it("renders stat values and forwards clicks", async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    const { container } = render(
      <StatBar
        label="Invierno"
        image="/images/season/winter.svg"
        value={75}
        count={3}
        isActive
        onClick={onClick}
      />
    );

    expect(container.querySelector(".bg-white")).toHaveStyle({ width: "75%" });
    await user.click(screen.getByRole("img", { name: "Invierno" }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it("updates optimistic vote counts", async () => {
    const user = userEvent.setup();
    render(
      <VoteSection
        title="Clima"
        category={VoteCategory.Season}
        perfumeId="perfume-1"
        options={SEASON_OPTIONS.slice(0, 2)}
        data={{}}
      />
    );

    await user.click(screen.getByRole("img", { name: "Primavera" }));

    expect(vote).toHaveBeenCalledWith(VoteCategory.Season, "spring");
    expect(screen.getByText("1")).toBeInTheDocument();
  });

  it("does not submit the same active vote twice", async () => {
    const user = userEvent.setup();
    activeVote.value = "winter";
    render(
      <VoteSection
        title="Clima"
        category={VoteCategory.Season}
        perfumeId="perfume-1"
        options={SEASON_OPTIONS.slice(0, 2)}
        data={{ winter: 1 }}
      />
    );

    await user.click(screen.getByRole("img", { name: "Invierno" }));
    expect(vote).not.toHaveBeenCalled();
  });
});
