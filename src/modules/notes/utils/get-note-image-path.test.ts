import { describe, expect, it } from "vitest";
import { getNoteImagePath } from "./get-note-image-path";

describe("getNoteImagePath", () => {
  it("builds local PNG paths from note names", () => {
    expect(getNoteImagePath("Vainilla")).toBe("/images/notes/vainilla.png");
    expect(getNoteImagePath("Nuez moscada")).toBe(
      "/images/notes/nuez moscada.png"
    );
    expect(getNoteImagePath("Benjuí")).toBe("/images/notes/benjuí.png");
  });
});
