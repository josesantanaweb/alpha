import { describe, expect, it } from "vitest";
import { getDecantImagePath } from "./get-decant-image-path";

describe("getDecantImagePath", () => {
  it.each([
    [5, "/images/5ml.png"],
    [10, "/images/10ml.png"],
  ])("returns the public image for %i ml", (ml, image) => {
    expect(getDecantImagePath(ml)).toBe(image);
  });
});
