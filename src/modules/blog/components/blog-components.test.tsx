import type { Post } from "@prisma/client";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { BlogDetail } from "./blog-detail";
import { BlogList } from "./blog-list";
import { PostCard } from "./post-card";
import { PostCardSkeleton } from "./post-card-skeleton";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
vi.mock("@/modules/shared/components/navigation/back-button", () => ({
  BackButton: () => <button type="button">Volver</button>,
}));

const post = {
  id: "post-1",
  title: "Guía de perfumes",
  slug: "guia-de-perfumes",
  excerpt: "Aprende a elegir tu fragancia.",
  content: "Primer párrafo.\n\nSegundo párrafo.",
  image: "/images/blog.jpg",
  createdAt: new Date("2026-01-15T12:00:00.000Z"),
} as Post;

describe("Blog components", () => {
  beforeEach(() => push.mockReset());

  it("renders the article metadata and paragraphs", () => {
    render(<BlogDetail post={post} />);

    expect(
      screen.getByRole("heading", { name: post.title })
    ).toBeInTheDocument();
    expect(screen.getByText("Primer párrafo.")).toBeInTheDocument();
    expect(screen.getByText("Segundo párrafo.")).toBeInTheDocument();
    expect(screen.getByRole("time")).toHaveAttribute(
      "dateTime",
      post.createdAt.toISOString()
    );
  });

  it("renders a post card with its destination", () => {
    render(
      <PostCard
        image={post.image ?? ""}
        title={post.title}
        date="15 ene 2026"
        excerpt={post.excerpt ?? ""}
        href="/blog/guia-de-perfumes"
      />
    );

    expect(screen.getByRole("img", { name: post.title })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Ver más" })).toHaveAttribute(
      "href",
      "/blog/guia-de-perfumes"
    );
  });

  it("searches articles and renders their total", async () => {
    const user = userEvent.setup();
    render(<BlogList posts={[post]} total={1} />);

    const input = screen.getByPlaceholderText("Buscar artículos...");
    await user.type(input, "  aromas  ");
    fireEvent.submit(screen.getByRole("search"));

    expect(push).toHaveBeenCalledWith("/blog?search=aromas");
    expect(
      screen.getByText("1 artículo", { exact: false })
    ).toBeInTheDocument();
  });

  it("shows an empty search result", () => {
    render(<BlogList posts={[]} total={0} search="amaderado" />);

    expect(
      screen.getByText('No encontramos artículos para "amaderado".')
    ).toBeInTheDocument();
  });

  it("renders the animated post skeleton", () => {
    const { container } = render(<PostCardSkeleton />);

    expect(container.firstChild).toHaveClass("animate-pulse");
  });
});
