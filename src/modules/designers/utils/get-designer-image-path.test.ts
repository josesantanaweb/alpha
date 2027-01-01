import { describe, expect, it } from "vitest";
import { getDesignerImagePath } from "./get-designer-image-path";

describe("getDesignerImagePath", () => {
  it("derives a local SVG path from the designer name", () => {
    expect(getDesignerImagePath("Jean Paul Gaultier")).toBe(
      "/images/designers/jean-paul-gaultier.svg"
    );
  });

  it("normalizes accents, capitalization and separators", () => {
    expect(getDesignerImagePath("  Maison   Ámbar / Oro  ")).toBe(
      "/images/designers/maison-ambar-oro.svg"
    );
  });

  it("uses a stable fallback for empty names", () => {
    expect(getDesignerImagePath("---")).toBe(
      "/images/designers/disenador.svg"
    );
  });
});
