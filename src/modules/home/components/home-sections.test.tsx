import type { Post } from "@prisma/client";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { AuraPlus } from "./aura-plus";
import { Blog } from "./blog";
import { Designers } from "./designers";
import { NewPerfumes } from "./new-perfumes/new-perfumes";

vi.mock("@/modules/perfumes/components/perfume-box", () => ({
  PerfumeBox: ({
    perfume,
    onLikeToggle,
  }: {
    perfume: { id: string; name: string };
    onLikeToggle: () => void;
  }) => (
    <button type="button" onClick={onLikeToggle}>
      {perfume.name}
    </button>
  ),
  PerfumeBoxSkeleton: () => <div data-testid="perfume-skeleton" />,
}));

const post = {
  id: "post-1",
  title: "Notas de vainilla",
  slug: "notas-de-vainilla",
  excerpt: "Una nota cálida.",
  image: "/images/post.jpg",
  createdAt: new Date("2026-01-01T12:00:00.000Z"),
} as Post;

describe("Home sections", () => {
  it("renders the Aura+ benefits and action", () => {
    render(<AuraPlus />);

    expect(
      screen.getByRole("heading", { name: "Membresía AURA+" })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Tu crédito llega" })
    ).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "únete" })).toBeInTheDocument();
  });

  it("links the blog section and its posts", () => {
    render(<Blog posts={[post]} />);

    expect(screen.getByRole("link", { name: "Ver todos" })).toHaveAttribute(
      "href",
      "/blog"
    );
    expect(screen.getByRole("link", { name: "Ver más" })).toHaveAttribute(
      "href",
      "/blog/notas-de-vainilla"
    );
  });

  it("renders all decorative designer logos", () => {
    render(<Designers />);

    expect(screen.getAllByRole("img")).toHaveLength(6);
  });

  it("limits new perfumes to six and forwards favorite actions", async () => {
    const user = userEvent.setup();
    const onLikeToggle = vi.fn();
    const perfumes = Array.from({ length: 7 }, (_, index) => ({
      id: `perfume-${index + 1}`,
      name: `Perfume ${index + 1}`,
    })) as never[];
    render(
      <NewPerfumes
        perfumes={perfumes}
        likedIds={new Set()}
        onLikeToggle={onLikeToggle}
        isLoading={false}
      />
    );

    expect(screen.getAllByRole("button", { name: /Perfume / })).toHaveLength(6);
    expect(screen.queryByText("Perfume 7")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Perfume 1" }));
    expect(onLikeToggle).toHaveBeenCalledWith("perfume-1");
  });

  it("shows skeletons while new perfumes load", () => {
    render(
      <NewPerfumes
        perfumes={[]}
        likedIds={new Set()}
        onLikeToggle={vi.fn()}
        isLoading
      />
    );

    expect(screen.getAllByTestId("perfume-skeleton")).toHaveLength(6);
  });
});
