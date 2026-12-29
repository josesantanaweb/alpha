import { describe, expect, it } from "vitest";
import { getPerfumeImagePath } from "./get-perfume-image-path";

describe("getPerfumeImagePath", () => {
  it("derives the local WebP path from the perfume name", () => {
    expect(getPerfumeImagePath("Hawas")).toBe("/images/perfumes/hawas.webp");
    expect(getPerfumeImagePath("Khamrah Waha")).toBe(
      "/images/perfumes/khamrah-waha.webp"
    );
  });
});
