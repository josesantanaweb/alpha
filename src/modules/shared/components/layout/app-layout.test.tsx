import { render, screen } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { AppLayout } from "./app-layout";

const { layoutState } = vi.hoisted(() => ({
  layoutState: {
    hideBottomNav: false,
    hideHeader: false,
  },
}));

vi.mock("@/modules/shared/stores/use-ui-store", () => ({
  useApp: () => layoutState,
}));

vi.mock("./header", () => ({
  Header: () => <div data-testid="header">Header</div>,
}));

vi.mock("./bottom-nav", () => ({
  BottomNav: () => <nav data-testid="bottom-nav">BottomNav</nav>,
}));

vi.mock("@/modules/cart/components", () => ({
  CartDrawer: () => <aside data-testid="cart-drawer" />,
}));

describe("AppLayout", () => {
  beforeEach(() => {
    layoutState.hideBottomNav = false;
    layoutState.hideHeader = false;
  });

  it("renders the page content and layout controls", () => {
    render(
      <AppLayout>
        <div>Contenido de la página</div>
      </AppLayout>
    );

    expect(screen.getByRole("main")).toBeInTheDocument();
    expect(screen.getByTestId("header")).toBeInTheDocument();
    expect(screen.getByTestId("bottom-nav")).toBeInTheDocument();
    expect(screen.getByTestId("cart-drawer")).toBeInTheDocument();
    expect(
      screen.getByText("Contenido de la página").parentElement
    ).toHaveClass("pt-17.5");
  });

  it("hides the header and bottom navigation when requested", () => {
    layoutState.hideBottomNav = true;
    layoutState.hideHeader = true;

    render(
      <AppLayout>
        <div>Contenido de la página</div>
      </AppLayout>
    );

    expect(screen.queryByTestId("header")).not.toBeInTheDocument();
    expect(screen.queryByTestId("bottom-nav")).not.toBeInTheDocument();
    expect(screen.getByTestId("cart-drawer")).toBeInTheDocument();
    expect(
      screen.getByText("Contenido de la página").parentElement
    ).not.toHaveClass("pt-17.5");
  });
});
