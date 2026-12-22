import type { ComponentProps, ReactNode } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { CollapsibleSection } from "./collapsible-section";

vi.mock("framer-motion", () => ({
  AnimatePresence: ({ children }: { children: ReactNode }) => children,
  motion: {
    div: ({ children, className }: ComponentProps<"div">) => (
      <div className={className}>{children}</div>
    ),
  },
}));

describe("CollapsibleSection", () => {
  it("shows content by default and collapses it", async () => {
    const user = userEvent.setup();
    render(
      <CollapsibleSection title="Detalles">
        <p>Contenido</p>
      </CollapsibleSection>
    );

    expect(screen.getByText("Contenido")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Detalles" }));
    expect(screen.queryByText("Contenido")).not.toBeInTheDocument();
  });

  it("supports starting closed", async () => {
    const user = userEvent.setup();
    render(
      <CollapsibleSection title="Detalles" defaultOpen={false}>
        <p>Contenido</p>
      </CollapsibleSection>
    );

    expect(screen.queryByText("Contenido")).not.toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Detalles" }));
    expect(screen.getByText("Contenido")).toBeInTheDocument();
  });
});
