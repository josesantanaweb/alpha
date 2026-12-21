import { describe, expect, it } from "vitest";
import { createMetaDescription } from "./meta-description";

describe("createMetaDescription", () => {
  it("normalizes whitespace and uses the provided text", () => {
    expect(
      createMetaDescription("  Una   descripción\nútil  ", "Fallback")
    ).toBe("Una descripción útil");
  });

  it("limits long descriptions", () => {
    const result = createMetaDescription("a".repeat(180), "Fallback");

    expect(result).toHaveLength(160);
    expect(result.endsWith("...")).toBe(true);
  });

  it("uses a fallback when the text is empty", () => {
    expect(createMetaDescription("", "Descripción alternativa")).toBe(
      "Descripción alternativa"
    );
  });
});
