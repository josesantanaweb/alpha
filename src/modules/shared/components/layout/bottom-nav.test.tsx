import type { ComponentProps } from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { BottomNav } from "./bottom-nav";

type MotionDivProps = ComponentProps<"div"> & {
  animate?: { left: number; width: number };
  layout?: boolean;
  transition?: object;
};

const { pathname } = vi.hoisted(() => ({
  pathname: { current: "/" },
}));

vi.mock("next/navigation", () => ({
  usePathname: () => pathname.current,
}));

vi.mock("framer-motion", () => ({
  motion: {
    div: ({
      children,
      animate,
      layout,
      transition,
      ...props
    }: MotionDivProps) => {
      void layout;
      void transition;

      return (
        <div {...props} data-left={animate?.left} data-width={animate?.width}>
          {children}
        </div>
      );
    },
  },
}));

describe("BottomNav", () => {
  beforeEach(() => {
    pathname.current = "/";
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders labeled destinations and highlights the active route", () => {
    pathname.current = "/explorer";

    render(<BottomNav />);

    const links = screen.getAllByRole("link");
    expect(links.map((link) => link.getAttribute("href"))).toEqual([
      "/",
      "/explorer",
      "/favorites",
      "/account",
    ]);
    expect(screen.getByRole("link", { name: "Explorar" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(links[1]).toHaveClass("scale-105", "text-white");
    expect(links[0]).not.toHaveAttribute("aria-current");
  });

  it("marks the parent destination active for nested routes", () => {
    pathname.current = "/account/settings";

    render(<BottomNav />);

    expect(screen.getByRole("link", { name: "Cuenta" })).toHaveAttribute(
      "aria-current",
      "page"
    );
    expect(screen.getByRole("link", { name: "Inicio" })).not.toHaveAttribute(
      "aria-current"
    );
  });

  it("positions the active indicator relative to the navigation", () => {
    pathname.current = "/favorites";
    const { container } = render(<BottomNav />);
    const navigation = container.querySelector("nav > div") as HTMLDivElement;
    const activeLink = screen.getByRole("link", { name: "Favoritos" });

    vi.spyOn(navigation, "getBoundingClientRect").mockReturnValue({
      left: 10,
    } as DOMRect);
    vi.spyOn(activeLink, "getBoundingClientRect").mockReturnValue({
      left: 50,
      width: 80,
    } as DOMRect);

    fireEvent(window, new Event("resize"));

    const indicator = container.querySelector("[data-left]");
    expect(indicator).toHaveAttribute("data-left", "40");
    expect(indicator).toHaveAttribute("data-width", "80");
  });

  it("clears the active indicator on routes outside the navigation", () => {
    pathname.current = "/favorites";
    const { container, rerender } = render(<BottomNav />);
    const navigation = container.querySelector("nav > div") as HTMLDivElement;
    const activeLink = screen.getByRole("link", { name: "Favoritos" });

    vi.spyOn(navigation, "getBoundingClientRect").mockReturnValue({
      left: 10,
    } as DOMRect);
    vi.spyOn(activeLink, "getBoundingClientRect").mockReturnValue({
      left: 50,
      width: 80,
    } as DOMRect);
    fireEvent(window, new Event("resize"));

    pathname.current = "/orders";
    rerender(<BottomNav />);

    const indicator = container.querySelector("[data-left]");
    expect(indicator).toHaveAttribute("data-left", "0");
    expect(indicator).toHaveAttribute("data-width", "0");
    expect(
      screen.queryByRole("link", { current: "page" })
    ).not.toBeInTheDocument();
  });
});
