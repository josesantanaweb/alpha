import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { JsonLd } from "./json-ld";

describe("JsonLd", () => {
  it("serializes structured data and escapes opening tags", () => {
    const { container } = render(
      <JsonLd data={{ "@type": "Product", name: "<Aura>" }} />
    );

    const script = container.querySelector(
      'script[type="application/ld+json"]'
    );
    expect(script).not.toBeNull();
    expect(script?.innerHTML).toContain("\\u003cAura>");
    expect(JSON.parse(script?.textContent ?? "{}")).toEqual({
      "@type": "Product",
      name: "<Aura>",
    });
  });
});
