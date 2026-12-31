import { describe, expect, it } from "vitest";
import { getSupplyImagePath } from "./get-supply-image-path";

describe("getSupplyImagePath", () => {
  it("derives a PNG path from the supply name", () => {
    expect(getSupplyImagePath("Envase de 10ml")).toBe(
      "/images/supplies/envase-de-10ml.png"
    );
  });

  it("normalizes accents, capitalization and separators", () => {
    expect(getSupplyImagePath("  Etiqueta   Ámbar / Oro  ")).toBe(
      "/images/supplies/etiqueta-ambar-oro.png"
    );
  });

  it("uses a stable fallback for empty names", () => {
    expect(getSupplyImagePath("---")).toBe("/images/supplies/insumo.png");
  });
});
