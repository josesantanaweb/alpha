import type { Banner } from "@prisma/client";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SliderHome } from "./slider-home";
import { SliderHomeDots } from "./slider-home-dots";
import { SliderHomeSkeleton } from "./slider-home-skeleton";
import { SliderHomeSlide } from "./slider-home-slide";

const { push } = vi.hoisted(() => ({ push: vi.fn() }));

vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));

const banners = [
  {
    id: "banner-1",
    title: "Primer banner",
    text: "Nueva colección",
    image: "/images/banner-1.jpg",
    slug: "/explorer?banner=1",
  },
  {
    id: "banner-2",
    title: "Segundo banner",
    text: "Edición limitada",
    image: "/images/banner-2.jpg",
    slug: "/explorer?banner=2",
  },
] as Banner[];

describe("SliderHome", () => {
  beforeEach(() => push.mockReset());

  it("renders a linked slide and navigates from its action", async () => {
    const user = userEvent.setup();
    render(<SliderHomeSlide banner={banners[0]} />);

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "/explorer?banner=1"
    );
    await user.click(screen.getByRole("button", { name: "Explorar" }));
    expect(push).toHaveBeenCalledWith("/explorer");
  });

  it("changes slides from the navigation dots", async () => {
    const { container } = render(
      <SliderHome banners={banners} loading={false} />
    );

    const dots = container.querySelectorAll("span.cursor-pointer");
    expect(dots).toHaveLength(2);
    fireEvent.click(dots[1]);

    expect(
      await screen.findByRole("heading", { name: "Segundo banner" })
    ).toBeInTheDocument();
  });

  it("invokes goTo with the selected dot", () => {
    const goTo = vi.fn();
    const { container } = render(
      <SliderHomeDots total={3} current={0} goTo={goTo} />
    );

    fireEvent.click(container.querySelectorAll("span.cursor-pointer")[2]);
    expect(goTo).toHaveBeenCalledWith(2);
  });

  it("renders loading and empty states", () => {
    const { container, rerender } = render(
      <SliderHome banners={banners} loading />
    );
    expect(container.querySelector(".animate-pulse")).toBeInTheDocument();

    rerender(<SliderHome banners={[]} loading={false} />);
    expect(container.querySelector(".cursor-pointer")).not.toBeInTheDocument();
  });

  it("renders the standalone slider skeleton", () => {
    const { container } = render(<SliderHomeSkeleton />);

    expect(container.querySelectorAll(".animate-pulse")).toHaveLength(4);
  });
});
