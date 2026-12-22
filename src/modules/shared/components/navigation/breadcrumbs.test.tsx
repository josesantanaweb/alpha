import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Breadcrumbs } from "./breadcrumbs";

describe("Breadcrumbs", () => {
  it("renders linked ancestors and the current page", () => {
    render(
      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/" },
          { label: "Perfumes", href: "/explorer" },
          { label: "Aura" },
        ]}
      />
    );

    expect(screen.getByRole("link", { name: "Inicio" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByText("Aura")).toHaveAttribute("aria-current", "page");
  });
});
